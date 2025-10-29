import React from "react";
import Navbar from "./components/Navbar";
import Header from "./components/Header";
import AboutSection from "./components/AboutSection";
import SkillsSection from "./components/SkillsSection";
import PortfolioSection from "./components/PortfolioSection";
import ContactSection from "./components/ContactSection";

function App() {
  return (
    <div className="font-sans bg-gray-50 min-h-screen">
      <Navbar />
      <Header />
      <AboutSection />
      <SkillsSection />
      <PortfolioSection />
      <ContactSection />
      <footer className="text-center py-6 bg-purple-100 text-gray-600 text-sm">
        © 2025 MyPortfolio. Built with React & Tailwind CSS.
      </footer>
    </div>
  );
}

export default App;
