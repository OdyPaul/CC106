import Queue from '../models/Queue.js';
import User from '../models/User.js';
import { populateQueue, serializeQueues } from '../services/queueService.js';
import { ApiError } from '../utils/ApiError.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const getUsers = asyncHandler(async (req, res) => {
  const { role, search } = req.query;
  const query = {};

  if (role) {
    query.role = role;
  }

  if (search) {
    const regex = new RegExp(search, 'i');
    query.$or = [{ name: regex }, { email: regex }, { studentNumber: regex }];
  }

  const users = await User.find(query).sort({ createdAt: -1 }).lean();
  const ids = users.map((user) => user._id);
  const requestCounts = await Queue.aggregate([
    { $match: { user: { $in: ids } } },
    { $group: { _id: '$user', requestCount: { $sum: 1 } } }
  ]);
  const processedCounts = await Queue.aggregate([
    { $match: { processedBy: { $in: ids } } },
    { $group: { _id: '$processedBy', processedCount: { $sum: 1 } } }
  ]);
  const requestCountMap = new Map(requestCounts.map((item) => [item._id.toString(), item.requestCount]));
  const processedCountMap = new Map(processedCounts.map((item) => [item._id.toString(), item.processedCount]));

  res.json({
    users: users.map((user) => ({
      ...user,
      id: user._id,
      requestCount: requestCountMap.get(user._id.toString()) || 0,
      processedCount: processedCountMap.get(user._id.toString()) || 0
    }))
  });
});

export const createUser = asyncHandler(async (req, res) => {
  const { name, email, password, role = 'student', studentNumber } = req.body;

  if (!name || !email || !password) {
    throw new ApiError(400, 'Name, email, and password are required');
  }

  if (role === 'student' && !studentNumber) {
    throw new ApiError(400, 'Student number is required for student accounts');
  }

  const user = await User.create({
    name,
    email,
    password,
    role,
    studentNumber: role === 'student' ? studentNumber : undefined
  });
  res.status(201).json({ user: user.toPublicJSON() });
});

export const updateUser = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id).select('+password');

  if (!user) {
    throw new ApiError(404, 'User not found');
  }

  const fields = ['name', 'email', 'role', 'studentNumber'];
  fields.forEach((field) => {
    if (req.body[field] !== undefined) {
      user[field] = req.body[field];
    }
  });

  if (req.body.password) {
    user.password = req.body.password;
  }

  if (user.role === 'admin') {
    user.studentNumber = undefined;
  }

  await user.save();
  res.json({ user: user.toPublicJSON() });
});

export const deleteUser = asyncHandler(async (req, res) => {
  if (req.params.id === req.user._id.toString()) {
    throw new ApiError(400, 'You cannot delete your own account while signed in');
  }

  const user = await User.findByIdAndDelete(req.params.id);

  if (!user) {
    throw new ApiError(404, 'User not found');
  }

  res.json({ message: 'User deleted' });
});

export const getUserHistory = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id);

  if (!user) {
    throw new ApiError(404, 'User not found');
  }

  const query = user.role === 'admin' ? { processedBy: req.params.id } : { user: req.params.id };
  const queues = await populateQueue(Queue.find(query).sort({ createdAt: -1 }).limit(200));
  res.json({ queues: serializeQueues(queues) });
});
