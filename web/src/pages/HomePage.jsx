import { STATIC_CATEGORIES } from '../data/fabricsData.js';
import CtaBanner from '../components/CtaBanner.jsx';
import LoomMarquee from '../components/LoomMarquee.jsx';
import HeroSection from '../components/HeroSection.jsx';
import WhoWeAreSection from '../components/WhoWeAreSection.jsx';
import WhatWeDoSection from '../components/WhatWeDoSection.jsx';
import OurVentureSection from '../components/OurVentureSection.jsx';
import ApproachSection from '../components/ApproachSection.jsx';
import ResponsibilitySection from '../components/ResponsibilitySection.jsx';

export default function HomePage() {
  return (
    <div>
      <HeroSection />

      <LoomMarquee />

      <WhoWeAreSection />

      <WhatWeDoSection categories={STATIC_CATEGORIES} />

      <OurVentureSection />

      <ApproachSection />

      <ResponsibilitySection />

      <CtaBanner />
    </div>
  );
}
