import { useEffect, useState } from 'react';
import { api } from '../api/client.js';
import CtaBanner from '../components/CtaBanner.jsx';
import LoomMarquee from '../components/LoomMarquee.jsx';
import HeroSection from '../components/HeroSection.jsx';
import WhoWeAreSection from '../components/WhoWeAreSection.jsx';
import WhatWeDoSection from '../components/WhatWeDoSection.jsx';
import OurVentureSection from '../components/OurVentureSection.jsx';
import ApproachSection from '../components/ApproachSection.jsx';
import ResponsibilitySection from '../components/ResponsibilitySection.jsx';

const FALLBACK_CATEGORIES = [
  {
    slug: 'home-furnishing',
    number: '01',
    title: 'Home furnishing',
    shortTitle: 'Furnishing fabrics',
    description: 'Fabric possibilities for considered interiors and everyday living.',
    applications: ['Curtains & Drapery', 'Sofa Upholstery'],
    image: '/images/products/home-furnishings.png',
    imageAlt: 'Home furnishing fabric in a warm interior',
    gsmRange: '180 – 380 GSM',
  },
  {
    slug: 'fancy-dress-material',
    number: '02',
    title: 'Fancy dress material',
    shortTitle: 'Fashion fabrics',
    description: 'Expressive fabric directions for distinctive apparel and occasion wear.',
    applications: ['Festive Wear', 'Boutique Apparel'],
    image: '/images/products/occasion-fabrics.png',
    imageAlt: 'Decorative fabric for occasion wear',
    gsmRange: '70 – 165 GSM',
  },
  {
    slug: 'shirting',
    number: '03',
    title: 'Shirting',
    shortTitle: 'Shirting fabrics',
    description: 'A versatile fabric category shaped around comfort, finish and use.',
    applications: ['Formal Shirting', 'Smart Casuals'],
    image: '/images/products/shirting-fabrics.png',
    imageAlt: 'Pale blue and white shirting fabric',
    gsmRange: '105 – 155 GSM',
  },
  {
    slug: 'fabrics',
    number: '04',
    title: 'Fabrics',
    shortTitle: 'Custom textile range',
    description: 'A broad textile offering developed around customer requirements.',
    applications: ['Custom Greige', 'Export Garmenting'],
    image: '/images/products/textile-range.png',
    imageAlt: 'A range of woven textile samples',
    gsmRange: '65 – 300 GSM',
  },
];

export default function HomePage() {
  const [categories, setCategories] = useState(FALLBACK_CATEGORIES);

  useEffect(() => {
    api
      .getCategories()
      .then((res) => {
        if (res.data?.length) setCategories(res.data);
      })
      .catch(() => {});
  }, []);

  return (
    <div>
      <HeroSection />

      <LoomMarquee />

      <WhoWeAreSection />

      <WhatWeDoSection categories={categories} />

      <OurVentureSection />

      <ApproachSection />

      <ResponsibilitySection />

      <CtaBanner />
    </div>
  );
}
