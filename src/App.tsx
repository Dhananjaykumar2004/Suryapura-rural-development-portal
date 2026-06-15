import { useState, useEffect } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Statistics from "./components/Statistics";
import Initiatives from "./components/Initiatives";
import Education from "./components/Education";
import Farmers from "./components/Farmers";
import Infrastructure from "./components/Infrastructure";
import Panchayat from "./components/Panchayat";
import SuccessStories from "./components/SuccessStories";
import SocialPromos from "./components/SocialPromos";
import DesignExplanation from "./components/DesignExplanation";
import Footer from "./components/Footer";

export default function App() {
  const [activeSection, setActiveSection] = useState<string>("home");
  const [language, setLanguage] = useState<"hi" | "en">("hi");

  const toggleLanguage = () => {
    setLanguage((prev) => (prev === "hi" ? "en" : "hi"));
  };

  // Track active section during scroll via simple IntersectionObserver representation
  useEffect(() => {
    const sections = ["home", "statistics", "education", "farmers", "infrastructure", "panchayat", "social-media"];
    
    const observerOptions = {
      root: null,
      rootMargin: "-20% 0px -60% 0px", // Detect active elements around upper-middle viewport
      threshold: 0
    };

    const handleIntersection = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(handleIntersection, observerOptions);

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => {
      sections.forEach((id) => {
        const el = document.getElementById(id);
        if (el) observer.unobserve(el);
      });
    };
  }, []);

  return (
    <div className="min-h-screen flex flex-col font-sans selection:bg-amber-100 selection:text-amber-900">
      
      {/* 1. Header with custom responsive active tabs */}
      <Header 
        activeSection={activeSection} 
        onNavigate={setActiveSection} 
        language={language}
        onToggleLanguage={toggleLanguage}
      />

      {/* 2. Hero banner containing Government Ambassador Profile */}
      <Hero onNavigate={setActiveSection} language={language} />

      <main className="flex-grow">
        {/* 3. Stat counters with progress meters */}
        <Statistics language={language} />

        {/* 4. Categorized program details card gallery with interactive modal */}
        <Initiatives language={language} />

        {/* 5. Scholarship details and live student eligibility filter */}
        <Education language={language} />

        {/* 6. Live mandi price tracker and Soil Health Report generator */}
        <Farmers language={language} />

        {/* 7. Rural physical upgrades (Solar, Broadbands, roads) */}
        <Infrastructure language={language} />

        {/* 8. Citizen official certification application window and complaint desk */}
        <Panchayat language={language} />

        {/* 9. Success stories & comprehensive before/after indicators */}
        <SuccessStories language={language} />

        {/* 10. WhatsApp/Social post layouts with interactive mock features */}
        <SocialPromos language={language} />

        {/* 11. Custom design explanation briefing panel */}
        <DesignExplanation language={language} />
      </main>

      {/* 12. State Panchayat Secretariat footer mapping contact helpline */}
      <Footer onNavigate={setActiveSection} language={language} />

    </div>
  );
}
