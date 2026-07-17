import React, { useEffect } from 'react';
import MainLayout from '../components/layout/MainLayout';
import Section1 from '../components/sections/whatsapp/Section1';
import Section2 from '../components/sections/whatsapp/Section2';
import Section4 from '../components/sections/whatsapp/Section4';
import Section5 from '../components/sections/whatsapp/Section5';
import Section6 from '../components/sections/whatsapp/Section6';
import Section9 from '../components/sections/whatsapp/Section9';

export default function WhatsappPage() {
  useEffect(() => {
    // Reset/initialize animations on mount
    if (window.initRevealElements) {
      window.initRevealElements();
    }
  }, []);

  return (
    <MainLayout>
      <Section1 />
      <Section2 />
      <Section4 />
      <Section5 />
      <Section6 />
      <Section9 />
    </MainLayout>
  );
}
