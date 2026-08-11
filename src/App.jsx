import React from 'react';
import { DataProvider, usePortfolioData } from './context/DataContext';
import { Navbar } from './components/Navbar';
import { ParallaxHero } from './components/ParallaxHero';
import { About } from './components/About';
import { StackedCardsSection } from './components/StackedCardsSection';
import { TechStack } from './components/TechStack';
import { Projects } from './components/Projects';
import { StatsScrollSection } from './components/StatsScrollSection';
import { ComparisonSection } from './components/ComparisonSection';
import { Certifications } from './components/Certifications';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { AdminLoginModal } from './admin/AdminLoginModal';
import { AdminPanel } from './admin/AdminPanel';

const MainPortfolioContent = () => {
  const { isAdminOpen, setIsAdminOpen, isAdminLoggedIn } = usePortfolioData();

  return (
    <div className="relative min-h-screen bg-[#1b1b1b] text-[#f7f5f2] font-sans selection:bg-[#c496ff] selection:text-[#1b1b1b]">
      {/* Top Floating Navbar */}
      <Navbar />

      {/* Main Page Content */}
      <main>
        {/* Parallax Scattered Hero */}
        <ParallaxHero />

        {/* About & Education */}
        <About />

        {/* Sticky Parallax Stacked Cards Deck */}
        <StackedCardsSection />

        {/* Tech Stack & Toolkit */}
        <TechStack />

        {/* Projects Showcase */}
        <Projects />

        {/* Parallax Stats Scroll Section */}
        <StatsScrollSection />

        {/* Comparison Matrix Table */}
        <ComparisonSection />

        {/* Certifications */}
        <Certifications />

        {/* Contact Form & Direct Connect */}
        <Contact />
      </main>

      {/* Footer */}
      <Footer />

      {/* Admin Modals */}
      {isAdminOpen && (
        !isAdminLoggedIn ? (
          <AdminLoginModal onClose={() => setIsAdminOpen(false)} />
        ) : (
          <AdminPanel onClose={() => setIsAdminOpen(false)} />
        )
      )}
    </div>
  );
};

export function App() {
  return (
    <DataProvider>
      <MainPortfolioContent />
    </DataProvider>
  );
}

export default App;
