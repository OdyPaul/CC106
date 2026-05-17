import Queue from '../models/Queue.js';

export const generateQueueNumber = async (service) => {
  const prefix = service.code.toUpperCase();
  let nextNumber = (await Queue.countDocuments({ service: service._id })) + 1;

  while (true) {
    const queueNumber = `${prefix}-${String(nextNumber).padStart(3, '0')}`;
    const existing = await Queue.exists({ queueNumber });

    if (!existing) {
      return queueNumber;
    }

    nextNumber += 1;
  }
};

