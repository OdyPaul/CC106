import Service from '../models/Service.js';
import { ApiError } from '../utils/ApiError.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const getActiveServices = asyncHandler(async (_req, res) => {
  const services = await Service.find({ isActive: true }).sort({ code: 1 });
  res.json({ services });
});

export const getAllServices = asyncHandler(async (_req, res) => {
  const services = await Service.find().sort({ code: 1 });
  res.json({ services });
});

export const createService = asyncHandler(async (req, res) => {
  const { code, name, description, isActive = true } = req.body;

  if (!code || !name) {
    throw new ApiError(400, 'Service code and full name are required');
  }

  const service = await Service.create({ code, name, description, isActive });
  res.status(201).json({ service });
});

export const updateService = asyncHandler(async (req, res) => {
  const service = await Service.findById(req.params.id);

  if (!service) {
    throw new ApiError(404, 'Service not found');
  }

  const fields = ['code', 'name', 'description', 'isActive'];
  fields.forEach((field) => {
    if (req.body[field] !== undefined) {
      service[field] = req.body[field];
    }
  });

  await service.save();
  res.json({ service });
});

export const disableService = asyncHandler(async (req, res) => {
  const service = await Service.findByIdAndUpdate(req.params.id, { isActive: false }, { new: true });

  if (!service) {
    throw new ApiError(404, 'Service not found');
  }

  res.json({ service });
});

export const deleteService = asyncHandler(async (req, res) => {
  const service = await Service.findByIdAndDelete(req.params.id);

  if (!service) {
    throw new ApiError(404, 'Service not found');
  }

  res.json({ message: 'Service deleted' });
});

