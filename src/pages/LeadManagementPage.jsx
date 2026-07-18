import React from 'react';
import MainLayout from '../components/layout/MainLayout';
import Hero from '../components/sections/lead-management/Hero';
import Clients from '../components/sections/lead-management/Clients';
import Solutions from '../components/sections/lead-management/Solutions';
import Experience from '../components/sections/lead-management/Experience';
import Pricing from '../components/sections/lead-management/Pricing';
import Ecosystem from '../components/sections/lead-management/Ecosystem';
import Testimonial from '../components/sections/lead-management/Testimonial';
import Blog from '../components/sections/lead-management/Blog';
import CTA from '../components/sections/lead-management/CTA';
import '../styles/neural-networks.css';

export default function LeadManagementPage() {
  return (
    <MainLayout>
      <div className="lead-management-theme">
        <main className="bg-background-8">
          <Hero />
          <Clients />
          <Solutions />
          <Experience />
          <Pricing />
          <Ecosystem />
          <Testimonial />
          <Blog />
          <CTA />
        </main>
      </div>
    </MainLayout>
  );
}
