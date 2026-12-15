git addimport { FabricCategory } from '../models/FabricCategory.js';
import { FabricItem } from '../models/FabricItem.js';

/**
 * GET /api/categories
 * Returns all fabric categories ordered by display sequence.
 */
export async function getCategories(req, res, next) {
  try {
    const categories = await FabricCategory.find().sort({ order: 1 }).lean();
    res.json({ success: true, data: categories });
  } catch (err) {
    next(err);
  }
}

/**
 * GET /api/fabrics
 * Supports filtering by categorySlug, composition, and text search.
 */
export async function getFabrics(req, res, next) {
  try {
    const { category, composition, search, featured } = req.query;
    const filter = {};

    if (category && category !== 'all') {
      filter.categorySlug = category;
    }
    if (composition && composition !== 'all') {
      filter.composition = { $regex: composition, $options: 'i' };
    }
    if (featured === 'true') {
      filter.isFeatured = true;
    }
    if (search && search.trim()) {
      const q = search.trim();
      filter.$or = [
        { name: { $regex: q, $options: 'i' } },
        { code: { $regex: q, $options: 'i' } },
        { composition: { $regex: q, $options: 'i' } },
        { weaveType: { $regex: q, $options: 'i' } },
        { useCase: { $regex: q, $options: 'i' } },
      ];
    }

    const fabrics = await FabricItem.find(filter).sort({ isFeatured: -1, code: 1 }).lean();
    res.json({ success: true, count: fabrics.length, data: fabrics });
  } catch (err) {
    next(err);
  }
}

/**
 * GET /api/fabrics/:id
 */
export async function getFabricById(req, res, next) {
  try {
    const fabric = await FabricItem.findById(req.params.id).lean();
    if (!fabric) {
      return res.status(404).json({ success: false, message: 'Fabric item not found' });
    }
    res.json({ success: true, data: fabric });
  } catch (err) {
    next(err);
  }
}
