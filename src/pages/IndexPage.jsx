import React from 'react';
import MainLayout from '../components/layout/MainLayout';
import HeroSection from '../components/sections/home/HeroSection';
import TextBlock from '../components/sections/home/TextBlock';
import FeatureShowcase from '../components/sections/home/FeatureShowcase';
import Section3 from '../components/sections/home/Section3';

function IndexPage() {
  return (
    <MainLayout>
      <HeroSection />
      <TextBlock />
      <FeatureShowcase />
      <Section3 />
    </MainLayout>
  );
}

export default IndexPage;
