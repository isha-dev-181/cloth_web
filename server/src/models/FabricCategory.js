import mongoose from 'mongoose';

const fabricCategorySchema = new mongoose.Schema(
  {
    slug: { type: String, required: true, unique: true, trim: true },
    number: { type: String, required: true, trim: true },
    title: { type: String, required: true, trim: true },
    shortTitle: { type: String, required: true, trim: true },
    subtitle: { type: String, required: true, trim: true },
    description: { type: String, required: true, trim: true },
    applications: [{ type: String, trim: true }],
    compositions: [{ type: String, trim: true }],
    denierRange: { type: String, default: '' },
    gsmRange: { type: String, default: '' },
    image: { type: String, required: true },
    businessImage: { type: String, required: true },
    imageAlt: { type: String, default: '' },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export const FabricCategory = mongoose.model('FabricCategory', fabricCategorySchema);
