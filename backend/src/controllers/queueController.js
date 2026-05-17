import mongoose from 'mongoose';
import Queue from '../models/Queue.js';
import Service from '../models/Service.js';
import { emitQueueEvent } from '../sockets/socket.js';
import { getCurrentQueue, getQueueStats, populateQueue, serializeQueue, serializeQueues } from '../services/queueService.js';
import { ApiError } from '../utils/ApiError.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { generateQueueNumber } from '../utils/queueNumber.js';

const graduateTypes = ['Candidate', 'Undergraduate', 'Graduate', 'PhD'];

const getServiceFromRequest = async ({ serviceId, serviceCode }) => {
  if (serviceId) {
    return Service.findById(serviceId);
  }

  if (serviceCode) {
    return Service.findOne({ code: serviceCode.toUpperCase() });
  }

  return null;
};

export const createQueue = asyncHandler(async (req, res) => {
  const { serviceId, serviceCode, studentName, studentNumber, torGraduate = false, graduateType } = req.body;
  const service = await getServiceFromRequest({ serviceId, serviceCode });

  if (!service || !service.isActive) {
    throw new ApiError(404, 'Active service not found');
  }

  const finalStudentName = req.user?.name || studentName?.trim();
  const finalStudentNumber = req.user?.studentNumber || studentNumber?.trim() || 'N/A';

  if (!finalStudentName) {
    throw new ApiError(400, 'Student name is required for guest queue requests');
  }

  const isTor = service.code === 'TOR';
  const isTorGraduate = isTor && Boolean(torGraduate);

  if (isTorGraduate && !graduateTypes.includes(graduateType)) {
    throw new ApiError(400, 'A valid TOR graduate type is required');
  }

  const queueNumber = await generateQueueNumber(service);
  const queue = await Queue.create({
    queueNumber,
    service: service._id,
    user: req.user?._id || null,
    studentName: finalStudentName,
    studentNumber: finalStudentNumber,
    torGraduate: isTorGraduate,
    graduateType: isTorGraduate ? graduateType : null
  });

  const populated = await populateQueue(Queue.findById(queue._id));
  await emitQueueEvent('queue:new', populated);

  res.status(201).json({ queue: serializeQueue(populated) });
});

export const getQueues = asyncHandler(async (req, res) => {
  const { status, search, service, page = 1, limit = 100 } = req.query;
  const query = {};

  if (status === 'now') {
    query.status = { $in: ['called', 'serving'] };
  } else if (status && status !== 'all') {
    query.status = status;
  }

  if (service) {
    query.service = service;
  }

  if (search) {
    const regex = new RegExp(search, 'i');
    query.$or = [{ queueNumber: regex }, { studentName: regex }, { studentNumber: regex }];
  }

  const pageNumber = Math.max(Number(page), 1);
  const pageSize = Math.min(Math.max(Number(limit), 1), 200);
  const skip = (pageNumber - 1) * pageSize;

  const [queues, total] = await Promise.all([
    populateQueue(Queue.find(query).sort({ createdAt: -1 }).skip(skip).limit(pageSize)),
    Queue.countDocuments(query)
  ]);

  res.json({
    queues: serializeQueues(queues),
    pagination: {
      total,
      page: pageNumber,
      limit: pageSize,
      pages: Math.ceil(total / pageSize) || 1
    }
  });
});

export const getMyQueues = asyncHandler(async (req, res) => {
  const queues = await populateQueue(Queue.find({ user: req.user._id }).sort({ createdAt: -1 }).limit(200));
  res.json({ queues: serializeQueues(queues) });
});

export const getStats = asyncHandler(async (_req, res) => {
  res.json({ stats: await getQueueStats() });
});

export const getCurrent = asyncHandler(async (_req, res) => {
  res.json({ queue: serializeQueue(await getCurrentQueue()) });
});

const updateQueueStatus = async ({ queueId, status, user }) => {
  if (!mongoose.Types.ObjectId.isValid(queueId)) {
    throw new ApiError(400, 'Invalid queue id');
  }

  const queue = await Queue.findById(queueId);

  if (!queue) {
    throw new ApiError(404, 'Queue not found');
  }

  if (queue.status === 'completed' || queue.status === 'cancelled') {
    throw new ApiError(400, 'Completed or cancelled queue items cannot be changed');
  }

  const now = new Date();
  queue.status = status;
  queue.processedBy = user._id;
  queue.processedAt = now;

  if (status === 'called') {
    queue.calledAt = now;
  }

  if (status === 'serving') {
    queue.servingAt = now;
    if (!queue.calledAt) {
      queue.calledAt = now;
    }
  }

  if (status === 'completed') {
    queue.completedAt = now;
  }

  if (status === 'cancelled') {
    queue.cancelledAt = now;
  }

  await queue.save();
  return populateQueue(Queue.findById(queue._id));
};

export const callQueue = asyncHandler(async (req, res) => {
  const queue = await updateQueueStatus({ queueId: req.params.id, status: 'called', user: req.user });
  await emitQueueEvent('queue:called', queue);
  res.json({ queue: serializeQueue(queue) });
});

export const markServing = asyncHandler(async (req, res) => {
  const queue = await updateQueueStatus({ queueId: req.params.id, status: 'serving', user: req.user });
  await emitQueueEvent('queue:serving', queue);
  res.json({ queue: serializeQueue(queue) });
});

export const completeQueue = asyncHandler(async (req, res) => {
  const queue = await updateQueueStatus({ queueId: req.params.id, status: 'completed', user: req.user });
  await emitQueueEvent('queue:completed', queue);
  res.json({ queue: serializeQueue(queue) });
});

export const cancelQueue = asyncHandler(async (req, res) => {
  const queue = await updateQueueStatus({ queueId: req.params.id, status: 'cancelled', user: req.user });
  await emitQueueEvent('queue:cancelled', queue);
  res.json({ queue: serializeQueue(queue) });
});
