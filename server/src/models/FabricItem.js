import mongoose from 'mongoose';

const fabricItemSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    code: { type: String, required: true, unique: true, trim: true },
    categorySlug: { type: String, required: true, trim: true, index: true },
    categoryName: { type: String, required: true, trim: true },
    composition: { type: String, required: true, trim: true },
    weaveType: { type: String, required: true, trim: true },
    gsm: { type: String, required: true, trim: true },
    denier: { type: String, required: true, trim: true },
    width: { type: String, default: '58 inches' },
    finish: { type: String, required: true, trim: true },
    useCase: { type: String, required: true, trim: true },
    description: { type: String, required: true, trim: true },
    image: { type: String, required: true },
    isFeatured: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export const FabricItem = mongoose.model('FabricItem', fabricItemSchema);
