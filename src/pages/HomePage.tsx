import React from 'react';
import { ContactSection } from '../components/ContactSection';
import { HeroSection } from '../components/HeroSection';
import { ManifestoSection } from '../components/ManifestoSection';
import { MetricsSection } from '../components/MetricsSection';
import { ProcessSection } from '../components/ProcessSection';
import { ServicesSection } from '../components/ServicesSection';
import { WorksSection } from '../components/WorksSection';

export const HomePage: React.FC = () => {
  return (
    <>
      <HeroSection />
      <WorksSection />
      <ManifestoSection />
      <ServicesSection />
      <MetricsSection />
      <ProcessSection />
      <ContactSection />
    </>
  );
};
