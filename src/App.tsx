import React, { useState } from 'react';
import { Navbar } from './components/common/Navbar';
import { Footer } from './components/common/Footer';
import { WhatsAppFloatingButton } from './components/common/WhatsAppFloatingButton';
import { Hero } from './components/sections/Hero';
import { ClientMarquee } from './components/sections/ClientMarquee';
import { About } from './components/sections/About';
import { ServicesSection } from './components/sections/ServicesSection';
import { WhyBeyondMedia } from './components/sections/WhyBeyondMedia';
import { ProcessSection } from './components/sections/ProcessSection';
import { FAQSection } from './components/sections/FAQSection';
import { ContactSection } from './components/sections/ContactSection';
import { ServiceModal } from './components/modals/ServiceModal';
import { ServiceItem } from './types';

export const App: React.FC = () => {
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);
  const [prefilledInquiry, setPrefilledInquiry] = useState<string>('');

  const scrollToContact = (serviceName?: string) => {
    if (serviceName) {
      setPrefilledInquiry(serviceName);
    }
    const contactElement = document.getElementById('contact');
    if (contactElement) {
      contactElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToServices = () => {
    const servicesElement = document.getElementById('services');
    if (servicesElement) {
      servicesElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#080808] text-[#F3F4F6] selection:bg-[#E50920] selection:text-white relative">
      {/* Navigation */}
      <Navbar onOpenConsultation={() => scrollToContact()} />

      {/* Main Content Sections */}
      <main>
        {/* 1. Hero Section */}
        <Hero
          onExploreServices={scrollToServices}
          onOpenConsultation={() => scrollToContact()}
        />

        <ClientMarquee />

        {/* 2. About Section */}
        <About
          onOpenConsultation={() => scrollToContact()}
        />

        {/* 3. Services Section (9 Core Offerings) */}
        <ServicesSection
          onSelectService={(svc) => setSelectedService(svc)}
          onInquireDirect={(svcName) => scrollToContact(svcName)}
        />

        {/* 4. Why Choose Beyond Media 360 (6 Core Pillars) */}
        <WhyBeyondMedia
          onOpenConsultation={() => scrollToContact()}
        />

        {/* 5. Our 5-Step Process (Discover, Strategize, Create, Execute, Analyze) */}
        <ProcessSection />

        {/* 6. FAQ Section */}
        <FAQSection />

        {/* 7. Contact & Lead Generation Section */}
        <ContactSection prefilledService={prefilledInquiry} />
      </main>

      {/* Footer */}
      <Footer />

      {/* Floating 24/7 WhatsApp Concierge */}
      <WhatsAppFloatingButton />

      {/* Service Detail Deep-Dive Modal */}
      <ServiceModal
        service={selectedService}
        onClose={() => setSelectedService(null)}
        onSelectForInquiry={(svcName) => scrollToContact(svcName)}
      />
    </div>
  );
};

export default App;
