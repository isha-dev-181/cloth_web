import dotenv from 'dotenv';
import { fileURLToPath } from 'url';
import { connectDB } from '../config/db.js';
import { FabricCategory } from '../models/FabricCategory.js';
import { FabricItem } from '../models/FabricItem.js';

dotenv.config();

export const CATEGORIES = [
  {
    slug: 'home-furnishing',
    number: '01',
    title: 'Home furnishing',
    shortTitle: 'Furnishing fabrics',
    subtitle: 'Upholstery, drapery & interior textiles',
    description:
      'Fabric possibilities for considered interiors and everyday living. Engineered for drape, colour fastness and tactile warmth across residential and hospitality spaces.',
    applications: ['Curtains & Drapery', 'Sofa Upholstery', 'Cushion Covers', 'Hospitality Interiors'],
    compositions: ['Polyester', 'Cationic Blend', 'Polyester-Cotton'],
    denierRange: '150D – 600D',
    gsmRange: '180 – 380 GSM',
    image: '/images/products/home-furnishings.png',
    businessImage: '/images/products/business-home-furnishing.png',
    imageAlt: 'Home furnishing fabric in a warm interior',
    order: 1,
  },
  {
    slug: 'fancy-dress-material',
    number: '02',
    title: 'Fancy dress material',
    shortTitle: 'Fashion fabrics',
    subtitle: 'Occasion wear, festive & boutique textiles',
    description:
      'Expressive fabric directions for distinctive apparel and occasion wear. Combining rich surface texture, fluid fall and vibrant dyeability.',
    applications: ['Festive & Bridal Wear', 'Designer Tunics', 'Dupattas & Stoles', 'Boutique Apparel'],
    compositions: ['Polyester', 'Nylon Blend', 'Cationic Blend'],
    denierRange: '30D – 150D',
    gsmRange: '70 – 165 GSM',
    image: '/images/products/occasion-fabrics.png',
    businessImage: '/images/products/business-occasion.png',
    imageAlt: 'Decorative fabric for occasion wear',
    order: 2,
  },
  {
    slug: 'shirting',
    number: '03',
    title: 'Shirting',
    shortTitle: 'Shirting fabrics',
    subtitle: 'Structured comfort for everyday & formal wear',
    description:
      'A versatile fabric category shaped around comfort, finish and use. Woven for breathability, crisp structure and reliable wash-and-wear performance.',
    applications: ['Formal Shirting', 'Smart Casuals', 'Uniforms', 'Resort Shirts'],
    compositions: ['Polyester-Viscose', 'Polyester-Cotton', 'Micro Polyester'],
    denierRange: '50D – 120D',
    gsmRange: '105 – 155 GSM',
    image: '/images/products/shirting-fabrics.png',
    businessImage: '/images/products/business-shirting.png',
    imageAlt: 'Pale blue and white shirting fabric',
    order: 3,
  },
  {
    slug: 'fabrics',
    number: '04',
    title: 'Fabrics',
    shortTitle: 'Custom textile range',
    subtitle: 'Grey & finished fabrics tailored to specification',
    description:
      'A broad textile offering developed around customer requirements—spanning greige, dyed and custom-finished weaves on water-jet and rapier looms.',
    applications: ['Apparel Lining', 'Technical Base Cloth', 'Custom Greige', 'Export Garmenting'],
    compositions: ['Polyester', 'Cationic Blend', 'Nylon Blend'],
    denierRange: '40D – 300D',
    gsmRange: '65 – 300 GSM',
    image: '/images/products/textile-range.png',
    businessImage: '/images/products/business-fabrics.png',
    imageAlt: 'A range of woven textile samples',
    order: 4,
  },
];

export const FABRIC_ITEMS = [
  {
    name: 'Surat Linen-Look Drapery',
    code: 'ASH-HF-101',
    categorySlug: 'home-furnishing',
    categoryName: 'Home furnishing',
    composition: 'Polyester & Cationic Blend',
    weaveType: 'Rapier Slub Weave',
    gsm: '240 GSM',
    denier: '300D × 300D',
    width: '54 / 58 inches',
    finish: 'Soft Matt & Anti-Crease',
    useCase: 'Curtains, sheer-lined drapery & residential interiors',
    description:
      'Two-tone cationic slub texture offering natural linen aesthetics with high dimensional stability and sunlight resistance.',
    image: '/images/products/home-furnishings.png',
    isFeatured: true,
  },
  {
    name: 'Heritage Jacquard Upholstery',
    code: 'ASH-HF-104',
    categorySlug: 'home-furnishing',
    categoryName: 'Home furnishing',
    composition: '100% Texturized Polyester',
    weaveType: 'Heavy Rapier Jacquard',
    gsm: '340 GSM',
    denier: '450D × 600D',
    width: '54 inches',
    finish: 'Abrasion-Tested Back-Coated',
    useCase: 'Sofa upholstery, accent chairs & hospitality seating',
    description:
      'Dense, tactile upholstery textile engineered for durability and warm architectural tones.',
    image: '/images/products/business-home-furnishing.png',
    isFeatured: false,
  },
  {
    name: 'Zari-Touch Festive Organza',
    code: 'ASH-FD-201',
    categorySlug: 'fancy-dress-material',
    categoryName: 'Fancy dress material',
    composition: 'Nylon & Polyester Blend',
    weaveType: 'Water-Jet Plain & Dobby',
    gsm: '85 GSM',
    denier: '40D × 50D',
    width: '44 / 58 inches',
    finish: 'Lustrous Crisp Finish',
    useCase: 'Occasion wear, ethnic ensembles & layered silhouettes',
    description:
      'Translucent, luminous weave with delicate sheen and clean structure for structured festive garments.',
    image: '/images/products/occasion-fabrics.png',
    isFeatured: true,
  },
  {
    name: 'Cationic Dobby Silk-Feel',
    code: 'ASH-FD-206',
    categorySlug: 'fancy-dress-material',
    categoryName: 'Fancy dress material',
    composition: 'Cationic Polyester Blend',
    weaveType: 'Rapier Dobby',
    gsm: '135 GSM',
    denier: '75D × 100D',
    width: '44 inches',
    finish: 'Silk-Soft Enzyme Wash',
    useCase: 'Kurtis, festive dress material & boutique separates',
    description:
      'Rich cross-dyed depth with fluid drape and subtle micro-geometric dobby motifs.',
    image: '/images/products/business-occasion.png',
    isFeatured: false,
  },
  {
    name: 'Breeze Micro-Twill Shirting',
    code: 'ASH-SH-301',
    categorySlug: 'shirting',
    categoryName: 'Shirting',
    composition: 'Polyester-Cotton Blend',
    weaveType: 'Fine 2/1 Twill',
    gsm: '125 GSM',
    denier: '80D × 40s Ne',
    width: '58 inches',
    finish: 'Easy-Care & Breathable Peach',
    useCase: 'Formal shirts, corporate uniforms & smart casuals',
    description:
      'Balanced air permeability and crisp collar-hold performance tailored for all-day comfort.',
    image: '/images/products/shirting-fabrics.png',
    isFeatured: true,
  },
  {
    name: 'Katargam Oxford Classic',
    code: 'ASH-SH-305',
    categorySlug: 'shirting',
    categoryName: 'Shirting',
    composition: 'Cationic & Micro Polyester',
    weaveType: 'Basket Oxford',
    gsm: '145 GSM',
    denier: '100D × 100D',
    width: '58 inches',
    finish: 'Wrinkle-Resistant Finish',
    useCase: 'Everyday shirting, overshirts & travel wear',
    description:
      'Subtle heather basket weave combining structured handfeel with low-maintenance recovery.',
    image: '/images/products/business-shirting.png',
    isFeatured: false,
  },
  {
    name: 'Sayan Water-Jet Greige Base',
    code: 'ASH-FB-401',
    categorySlug: 'fabrics',
    categoryName: 'Fabrics',
    composition: '100% Filament Polyester',
    weaveType: 'High-Density Water-Jet Plain',
    gsm: '95 GSM',
    denier: '75D × 75D',
    width: '58 / 60 inches',
    finish: 'Greige / RFD (Ready for Dyeing)',
    useCase: 'Printing base, garment lining & custom dyeing',
    description:
      'Uniform reed-to-pick consistency for digital printing, piece dyeing and commercial converting.',
    image: '/images/products/textile-range.png',
    isFeatured: true,
  },
  {
    name: 'Nylon-Poly Technical Matte',
    code: 'ASH-FB-408',
    categorySlug: 'fabrics',
    categoryName: 'Fabrics',
    composition: 'Nylon & Polyester Blend',
    weaveType: 'Rapier Matte Ripstop',
    gsm: '160 GSM',
    denier: '150D × 150D',
    width: '58 inches',
    finish: 'Calendered & Water-Repellent Ready',
    useCase: 'Outerwear shells, utility apparel & structured panels',
    description:
      'High-tenacity blend engineered for tear resistance and clean matte surface uniformity.',
    image: '/images/products/business-fabrics.png',
    isFeatured: false,
  },
];

/**
 * Idempotent seed helper: inserts categories and fabric items if empty (or resets when force=true).
 */
export async function seedDatabase({ force = false } = {}) {
  const existingCount = await FabricCategory.countDocuments();
  if (existingCount > 0 && !force) {
    return { seeded: false, categories: existingCount };
  }

  if (force) {
    await FabricCategory.deleteMany({});
    await FabricItem.deleteMany({});
  }

  await FabricCategory.insertMany(CATEGORIES);
  await FabricItem.insertMany(FABRIC_ITEMS);

  return {
    seeded: true,
    categories: CATEGORIES.length,
    fabrics: FABRIC_ITEMS.length,
  };
}

const isDirectRun = process.argv[1] === fileURLToPath(import.meta.url);
if (isDirectRun) {
  connectDB()
    .then(() => seedDatabase({ force: true }))
    .then((result) => {
      console.log('Seed complete:', result);
      process.exit(0);
    })
    .catch((err) => {
      console.error('Seed failed:', err);
      process.exit(1);
    });
}
