import React, { useEffect } from 'react';
import './index.css';
import { initAnimations } from './animations';
import Preloader from './components/Preloader';
import ResponsiveLeftAlign from './components/ResponsiveLeftAlign';

import HeroSection from './components/01_HeroSection';
import ServiceCategories from './components/02_ServiceCategories';
import HowItWorks from './components/03_HowItWorks';
import ProsSection from './components/04_ProsSection';
import WorkGallery from './components/05_WorkGallery';
import ServiceLocations from './components/06_ServiceLocations';
import TrustPlatform from './components/07_TrustPlatform';
import AppPromo from './components/08_AppPromo';
import FaqSection from './components/09_FaqSection';
import BecomePro from './components/10_BecomePro';
import Footer from './components/11_Footer';

export default function App() {
  useEffect(() => {
    const cleanup = initAnimations();
    return cleanup;
  }, []);

  return (
    <>
      <Preloader duration={1200} />
      <ResponsiveLeftAlign />
      <HeroSection />
      <ServiceCategories />
      <HowItWorks />
      <ProsSection />
      <WorkGallery />
      <ServiceLocations />
      <TrustPlatform />
      <AppPromo />
      <FaqSection />
      <BecomePro />
      <Footer />
    </>
  );
}