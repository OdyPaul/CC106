import Queue from '../models/Queue.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const getAnalytics = asyncHandler(async (_req, res) => {
  const since = new Date();
  since.setDate(since.getDate() - 6);
  since.setHours(0, 0, 0, 0);

  const [byStatus, byService, daily, completedQueues] = await Promise.all([
    Queue.aggregate([{ $group: { _id: '$status', count: { $sum: 1 } } }]),
    Queue.aggregate([
      {
        $lookup: {
          from: 'services',
          localField: 'service',
          foreignField: '_id',
          as: 'service'
        }
      },
      { $unwind: '$service' },
      { $group: { _id: '$service.code', name: { $first: '$service.name' }, count: { $sum: 1 } } },
      { $sort: { count: -1 } }
    ]),
    Queue.aggregate([
      { $match: { createdAt: { $gte: since } } },
      {
        $group: {
          _id: {
            $dateToString: {
              format: '%Y-%m-%d',
              date: '$createdAt'
            }
          },
          count: { $sum: 1 }
        }
      },
      { $sort: { _id: 1 } }
    ]),
    Queue.find({ status: 'completed', completedAt: { $ne: null } }).select('createdAt completedAt')
  ]);

  const totalProcessingMinutes =
    completedQueues.reduce((sum, queue) => sum + (queue.completedAt - queue.createdAt) / 60000, 0) || 0;
  const averageProcessingMinutes = completedQueues.length
    ? Math.round((totalProcessingMinutes / completedQueues.length) * 10) / 10
    : 0;

  res.json({
    byStatus,
    byService,
    daily,
    averageProcessingMinutes
  });
});

