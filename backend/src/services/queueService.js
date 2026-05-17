import Queue from '../models/Queue.js';

export const queuePopulate = [
  { path: 'service', select: 'code name description isActive' },
  { path: 'user', select: 'name email studentNumber role' },
  { path: 'processedBy', select: 'name email role' }
];

export const populateQueue = (query) => query.populate(queuePopulate);

export const serializeQueue = (queue) => {
  if (!queue) {
    return null;
  }

  const value = typeof queue.toObject === 'function' ? queue.toObject() : queue;

  return {
    ...value,
    id: value._id,
    serviceCode: value.service?.code,
    serviceName: value.service?.name,
    processedByName: value.processedBy?.name || null
  };
};

export const serializeQueues = (queues) => queues.map((queue) => serializeQueue(queue));

export const getQueueStats = async () => {
  const [waiting, called, serving, completed, cancelled, total] = await Promise.all([
    Queue.countDocuments({ status: 'waiting' }),
    Queue.countDocuments({ status: 'called' }),
    Queue.countDocuments({ status: 'serving' }),
    Queue.countDocuments({ status: 'completed' }),
    Queue.countDocuments({ status: 'cancelled' }),
    Queue.countDocuments()
  ]);

  return { waiting, called, serving, completed, cancelled, total };
};

export const getCurrentQueue = async () => {
  const serving = await populateQueue(
    Queue.findOne({ status: 'serving' }).sort({ servingAt: -1, processedAt: -1, updatedAt: -1 })
  );

  if (serving) {
    return serving;
  }

  return populateQueue(Queue.findOne({ status: 'called' }).sort({ calledAt: -1, processedAt: -1, updatedAt: -1 }));
};

