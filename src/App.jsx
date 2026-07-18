import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';

import NotFoundPage from './pages/NotFoundPage';
import AboutPage from './pages/AboutPage';
import AffiliatePolicyPage from './pages/AffiliatePolicyPage';
import AffiliatesPage from './pages/AffiliatesPage';
import AnalyticsPage from './pages/AnalyticsPage';
import BlogDetailsPage from './pages/BlogDetailsPage';
import BlogPage from './pages/BlogPage';
import BrandkitPage from './pages/BrandkitPage';
import CareerDetailsPage from './pages/CareerDetailsPage';
import CareerPage from './pages/CareerPage';
import CaseStudyDetailsPage from './pages/CaseStudyDetailsPage';
import CaseStudyPage from './pages/CaseStudyPage';
import ChangelogPage from './pages/ChangelogPage';
import ContactPage from './pages/ContactPage';
import CustomerDetailsPage from './pages/CustomerDetailsPage';
import CustomerPage from './pages/CustomerPage';
import DocumentationPage from './pages/DocumentationPage';
import DownloadPage from './pages/DownloadPage';
import FaqPage from './pages/FaqPage';
import FeaturesPage from './pages/FeaturesPage';
import GdprPage from './pages/GdprPage';
import GlossaryPage from './pages/GlossaryPage';
import IndexPage from './pages/IndexPage';
import IntegrationPage from './pages/IntegrationPage';
import LegalPage from './pages/LegalPage';
import LoginPage from './pages/LoginPage';
import OurManifestoPage from './pages/OurManifestoPage';
import PressPage from './pages/PressPage';
import PricingPage from './pages/PricingPage';
import PrivacyPolicyPage from './pages/PrivacyPolicyPage';
import ProcessPage from './pages/ProcessPage';
import ReferralProgramPage from './pages/ReferralProgramPage';
import RefundPolicyPage from './pages/RefundPolicyPage';
import SecurityPage from './pages/SecurityPage';
import ServiceDetailsPage from './pages/ServiceDetailsPage';
import ServicesPage from './pages/ServicesPage';
import SignupPage from './pages/SignupPage';
import SuccessStoriesPage from './pages/SuccessStoriesPage';
import SupportPage from './pages/SupportPage';
import TeamDetailsPage from './pages/TeamDetailsPage';
import TeamPage from './pages/TeamPage';
import TermsConditionsPage from './pages/TermsConditionsPage';
import TestimonialPage from './pages/TestimonialPage';
import TutorialPage from './pages/TutorialPage';
import UseCasePage from './pages/UseCasePage';
import WhitepaperDetailsPage from './pages/WhitepaperDetailsPage';
import WhitepaperPage from './pages/WhitepaperPage';
import WhyChooseUsPage from './pages/WhyChooseUsPage';
import WhatsappPage from './pages/WhatsappPage';
import LeadManagementPage from './pages/LeadManagementPage';


function RouteChangeObserver() {
  const location = useLocation();

  useEffect(() => {
    // Re-dispatch DOMContentLoaded event so vanilla scripts re-bind to the new DOM elements on page navigation
    const timer = setTimeout(() => {
      console.log("Route changed to:", location.pathname, "- Re-initializing animations.");
      document.dispatchEvent(new Event('DOMContentLoaded'));
      globalThis.dispatchEvent(new Event('DOMContentLoaded'));
      window.dispatchEvent(new Event('DOMContentLoaded'));
    }, 250);

    return () => clearTimeout(timer);
  }, [location]);

  return null;
}



function App() {
  useEffect(() => {
    const scripts = [
      "/vendor/swiper.min.js",
      "/vendor/leaflet.min.js",
      "/vendor/vanilla-infinite-marquee.min.js",
      "/vendor/split-text.min.js",
      "/vendor/gsap.min.js",
      "/vendor/scroll-trigger.min.js",
      "/vendor/draw-svg.min.js",
      "/vendor/motionpathplugin.min.js",
      "/vendor/lenis.min.js",
      "/vendor/springer.min.js",
      "/vendor/number-counter.js",
      "/vendor/stack-card.min.js",
      "/js/main.js"
    ];

    let isMounted = true;

    const loadScript = (index) => {
      if (index >= scripts.length) {
        if (isMounted) {
          console.log("All scripts loaded. Dispatching initial DOMContentLoaded event.");
          document.dispatchEvent(new Event('DOMContentLoaded'));
          globalThis.dispatchEvent(new Event('DOMContentLoaded'));
          window.dispatchEvent(new Event('DOMContentLoaded'));
        }
        return;
      }

      const src = scripts[index];
      if (document.querySelector(`script[src="${src}"]`)) {
        loadScript(index + 1);
        return;
      }

      const script = document.createElement('script');
      script.src = src;
      script.async = false;
      script.onload = () => {
        loadScript(index + 1);
      };
      script.onerror = () => {
        console.error(`Failed to load script: ${src}`);
        loadScript(index + 1);
      };
      document.body.appendChild(script);
    };

    const timer = setTimeout(() => {
      loadScript(0);
    }, 200);

    return () => {
      isMounted = false;
      clearTimeout(timer);
    };
  }, []);

  return (
    <Router>
      <RouteChangeObserver />
      <Routes>
        <Route path="/404.html" element={<NotFoundPage />} />
        <Route path="/about.html" element={<AboutPage />} />
        <Route path="/affiliate-policy.html" element={<AffiliatePolicyPage />} />
        <Route path="/affiliates.html" element={<AffiliatesPage />} />
        <Route path="/analytics.html" element={<AnalyticsPage />} />
        <Route path="/blog-details.html" element={<BlogDetailsPage />} />
        <Route path="/blog.html" element={<BlogPage />} />
        <Route path="/brandkit.html" element={<BrandkitPage />} />
        <Route path="/career-details.html" element={<CareerDetailsPage />} />
        <Route path="/career.html" element={<CareerPage />} />
        <Route path="/case-study-details.html" element={<CaseStudyDetailsPage />} />
        <Route path="/case-study.html" element={<CaseStudyPage />} />
        <Route path="/changelog.html" element={<ChangelogPage />} />
        <Route path="/contact.html" element={<ContactPage />} />
        <Route path="/customer-details.html" element={<CustomerDetailsPage />} />
        <Route path="/customer.html" element={<CustomerPage />} />
        <Route path="/documentation.html" element={<DocumentationPage />} />
        <Route path="/download.html" element={<DownloadPage />} />
        <Route path="/faq.html" element={<FaqPage />} />
        <Route path="/features.html" element={<FeaturesPage />} />
        <Route path="/gdpr.html" element={<GdprPage />} />
        <Route path="/glossary.html" element={<GlossaryPage />} />
        <Route path="/" element={<IndexPage />} />
        <Route path="/index.html" element={<IndexPage />} />
        <Route path="/integration.html" element={<IntegrationPage />} />
        <Route path="/legal.html" element={<LegalPage />} />
        <Route path="/login.html" element={<LoginPage />} />
        <Route path="/our-manifesto.html" element={<OurManifestoPage />} />
        <Route path="/press.html" element={<PressPage />} />
        <Route path="/pricing.html" element={<PricingPage />} />
        <Route path="/privacy-policy.html" element={<PrivacyPolicyPage />} />
        <Route path="/process.html" element={<ProcessPage />} />
        <Route path="/referral-program.html" element={<ReferralProgramPage />} />
        <Route path="/refund-policy.html" element={<RefundPolicyPage />} />
        <Route path="/security.html" element={<SecurityPage />} />
        <Route path="/service-details.html" element={<ServiceDetailsPage />} />
        <Route path="/services.html" element={<ServicesPage />} />
        <Route path="/signup.html" element={<SignupPage />} />
        <Route path="/success-stories.html" element={<SuccessStoriesPage />} />
        <Route path="/support.html" element={<SupportPage />} />
        <Route path="/team-details.html" element={<TeamDetailsPage />} />
        <Route path="/team.html" element={<TeamPage />} />
        <Route path="/terms-conditions.html" element={<TermsConditionsPage />} />
        <Route path="/testimonial.html" element={<TestimonialPage />} />
        <Route path="/tutorial.html" element={<TutorialPage />} />
        <Route path="/use-case.html" element={<UseCasePage />} />
        <Route path="/whitepaper-details.html" element={<WhitepaperDetailsPage />} />
        <Route path="/whatsapp.html" element={<WhatsappPage />} />
        <Route path="/lead-management.html" element={<LeadManagementPage />} />
        <Route path="/whitepaper.html" element={<WhitepaperPage />} />
        <Route path="/why-choose-us.html" element={<WhyChooseUsPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Router>
  );
}

export default App;
