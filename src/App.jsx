import React from 'react';
import { DataProvider } from './context/DataContext';
import { Navbar } from './components/Navbar';
import { ParallaxHero } from './components/ParallaxHero';
import { About } from './components/About';
import { StackedCardsSection } from './components/StackedCardsSection';
import { TechStack } from './components/TechStack';
import { Projects } from './components/Projects';
import { Certifications } from './components/Certifications';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

export function App() {
  return (
    <DataProvider>
      <div className="relative min-h-screen bg-[#141416] text-[#f7f5f2] font-sans selection:bg-[#FACC15] selection:text-[#141416]">
        {/* Top Floating Navbar */}
        <Navbar />

        {/* Main Page Content */}
        <main>
          {/* Hero Section */}
          <ParallaxHero />

          {/* About & Education */}
          <About />

          {/* Stacked Cards Capabilities Section */}
          <StackedCardsSection />

          {/* Tech Stack & Toolkit */}
          <TechStack />

          {/* Projects Showcase */}
          <Projects />

          {/* Certifications */}
          <Certifications />

          {/* Contact Form & Direct Connect */}
          <Contact />
        </main>

        {/* Footer */}
        <Footer />
      </div>
    </DataProvider>
  );
}

export default App;
