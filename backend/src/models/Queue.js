import mongoose from 'mongoose';

const queueSchema = new mongoose.Schema(
  {
    queueNumber: {
      type: String,
      required: true,
      unique: true,
      index: true
    },
    service: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Service',
      required: true
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      default: null
    },
    studentName: {
      type: String,
      required: true,
      trim: true
    },
    studentNumber: {
      type: String,
      trim: true,
      default: 'N/A'
    },
    torGraduate: {
      type: Boolean,
      default: false
    },
    graduateType: {
      type: String,
      enum: ['Candidate', 'Undergraduate', 'Graduate', 'PhD', null],
      default: null
    },
    status: {
      type: String,
      enum: ['waiting', 'called', 'serving', 'completed', 'cancelled'],
      default: 'waiting',
      index: true
    },
    processedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      default: null
    },
    processedAt: {
      type: Date,
      default: null
    },
    calledAt: {
      type: Date,
      default: null
    },
    servingAt: {
      type: Date,
      default: null
    },
    completedAt: {
      type: Date,
      default: null
    },
    cancelledAt: {
      type: Date,
      default: null
    }
  },
  { timestamps: true }
);

queueSchema.index({ service: 1, createdAt: -1 });
queueSchema.index({ user: 1, createdAt: -1 });
queueSchema.index({ status: 1, createdAt: 1 });

export default mongoose.model('Queue', queueSchema);

