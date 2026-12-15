import { Inquiry } from '../models/Inquiry.js';

/**
 * POST /api/inquiries
 * Persists a customer enquiry or swatch request in MongoDB.
 */
export async function createInquiry(req, res, next) {
  try {
    const { name, email, phone, company, subject, fabricCategory, fabricItem, requestType, message } = req.body;

    if (!name?.trim() || !email?.trim() || !message?.trim()) {
      return res.status(400).json({
        success: false,
        message: 'Please complete your name, email, and message.',
      });
    }

    const inquiry = await Inquiry.create({
      name: name.trim(),
      email: email.trim(),
      phone: phone?.trim() || '',
      company: company?.trim() || '',
      subject: subject?.trim() || 'Fabric enquiry',
      fabricCategory: fabricCategory?.trim() || '',
      fabricItem: fabricItem?.trim() || '',
      requestType: requestType || 'general',
      message: message.trim(),
    });

    res.status(201).json({
      success: true,
      message: 'Thank you. Your enquiry has been recorded by Ashima Fabrics.',
      data: {
        _id: inquiry._id,
        referenceId: inquiry.referenceId,
        createdAt: inquiry.createdAt,
      },
    });
  } catch (err) {
    if (err.name === 'ValidationError') {
      return res.status(400).json({
        success: false,
        message: Object.values(err.errors)
          .map((e) => e.message)
          .join(', '),
      });
    }
    next(err);
  }
}

/**
 * GET /api/inquiries
 * Returns all enquiries sorted newest-first for the admin view.
 */
export async function getInquiries(req, res, next) {
  try {
    const { status } = req.query;
    const filter = status && status !== 'all' ? { status } : {};
    const inquiries = await Inquiry.find(filter).sort({ createdAt: -1 }).lean();
    res.json({ success: true, count: inquiries.length, data: inquiries });
  } catch (err) {
    next(err);
  }
}

/**
 * PATCH /api/inquiries/:id
 * Updates enquiry status (new | reviewed | responded).
 */
export async function updateInquiryStatus(req, res, next) {
  try {
    const { status } = req.body;
    if (!['new', 'reviewed', 'responded'].includes(status)) {
      return res.status(400).json({ success: false, message: 'Invalid status value' });
    }

    const updated = await Inquiry.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true, runValidators: true }
    ).lean();

    if (!updated) {
      return res.status(404).json({ success: false, message: 'Inquiry not found' });
    }

    res.json({ success: true, data: updated });
  } catch (err) {
    next(err);
  }
}
