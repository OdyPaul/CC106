import mongoose from 'mongoose';

const serviceSchema = new mongoose.Schema(
  {
    code: {
      type: String,
      required: [true, 'Service code is required'],
      unique: true,
      trim: true,
      uppercase: true,
      minlength: 2,
      maxlength: 10,
      match: [/^[A-Z0-9]+$/, 'Service code must contain only letters and numbers']
    },
    name: {
      type: String,
      required: [true, 'Service name is required'],
      trim: true,
      validate: {
        validator(value) {
          return value.trim().length > this.code.trim().length;
        },
        message: 'Service name must be longer than the service code'
      }
    },
    description: {
      type: String,
      trim: true,
      default: ''
    },
    isActive: {
      type: Boolean,
      default: true
    }
  },
  { timestamps: true }
);

serviceSchema.pre('save', function normalizeService(next) {
  this.code = this.code.toUpperCase();
  next();
});

export default mongoose.model('Service', serviceSchema);

