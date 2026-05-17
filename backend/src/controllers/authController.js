import User from '../models/User.js';
import { ApiError } from '../utils/ApiError.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { generateToken } from '../utils/generateToken.js';

const sendAuthResponse = (res, user, statusCode = 200) => {
  res.status(statusCode).json({
    token: generateToken(user),
    user: user.toPublicJSON()
  });
};

export const register = asyncHandler(async (req, res) => {
  const { name, email, password, studentNumber } = req.body;

  if (!name || !email || !password || !studentNumber) {
    throw new ApiError(400, 'Name, email, password, and student number are required');
  }

  const existing = await User.findOne({
    $or: [{ email: email.toLowerCase() }, { studentNumber }]
  });

  if (existing) {
    throw new ApiError(409, 'Email or student number is already registered');
  }

  const user = await User.create({
    name,
    email,
    password,
    studentNumber,
    role: 'student'
  });

  sendAuthResponse(res, user, 201);
});

export const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    throw new ApiError(400, 'Email and password are required');
  }

  const user = await User.findOne({ email: email.toLowerCase() }).select('+password');

  if (!user || !(await user.matchPassword(password))) {
    throw new ApiError(401, 'Invalid email or password');
  }

  sendAuthResponse(res, user);
});

export const getMe = asyncHandler(async (req, res) => {
  res.json({ user: req.user.toPublicJSON() });
});

