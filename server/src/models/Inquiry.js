import mongoose from 'mongoose';

const inquirySchema = new mongoose.Schema(
  {
    referenceId: {
      type: String,
      unique: true,
      default: () => `ASH-${Date.now().toString(36).toUpperCase()}`,
    },
    name: { type: String, required: true, trim: true, maxlength: 120 },
    email: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
      match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, 'Please provide a valid email address'],
    },
    phone: { type: String, trim: true, default: '', maxlength: 30 },
    company: { type: String, trim: true, default: '', maxlength: 120 },
    subject: { type: String, trim: true, default: 'Fabric enquiry', maxlength: 200 },
    fabricCategory: { type: String, trim: true, default: '' },
    fabricItem: { type: String, trim: true, default: '' },
    requestType: {
      type: String,
      enum: ['general', 'swatch', 'bulk'],
      default: 'general',
    },
    message: { type: String, required: true, trim: true, maxlength: 2000 },
    status: {
      type: String,
      enum: ['new', 'reviewed', 'responded'],
      default: 'new',
    },
  },
  { timestamps: true }
);

export const Inquiry = mongoose.model('Inquiry', inquirySchema);
