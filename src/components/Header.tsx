import { useState, useEffect } from "react";
import { Menu, X, Landmark, GraduationCap, Wheat, FileText, Milestone, Settings, Star } from "lucide-react";

interface HeaderProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
  language: "hi" | "en";
  onToggleLanguage: () => void;
}

export default function Header({ activeSection, onNavigate, language, onToggleLanguage }: HeaderProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { id: "home", label: language === "hi" ? "मुख्य (Home)" : "Home", icon: Landmark },
    { id: "statistics", label: language === "hi" ? "आंकड़े (Stats)" : "Stats", icon: Star },
    { id: "education", label: language === "hi" ? "शिक्षा (Education)" : "Education", icon: GraduationCap },
    { id: "farmers", label: language === "hi" ? "किसान (Farmers)" : "Farmers", icon: Wheat },
    { id: "infrastructure", label: language === "hi" ? "बुनियादी ढांचा (Infra)" : "Infrastructure", icon: Milestone },
    { id: "panchayat", label: language === "hi" ? "पंचायत सेवाएं (Panchayat)" : "Panchayat", icon: FileText },
    { id: "social-media", label: language === "hi" ? "सोशल पोस्ट्स (Promos)" : "Promos", icon: Settings }
  ];

  const handleNavItemClick = (id: string) => {
    onNavigate(id);
    setIsMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <>
      {/* Upper Official State Bar */}
      <div className="bg-amber-900/90 text-amber-50 py-1.5 px-4 text-xs font-medium flex justify-between items-center z-50 relative">
        <div className="flex items-center space-x-3 max-w-7xl mx-auto w-full justify-between">
          <div className="flex items-center space-x-2">
            <span className="inline-block w-2 h-2 bg-green-400 rounded-full animate-ping"></span>
            <span>
              {language === "hi" 
                ? "भारत सरकार • ग्रामीण विकास पहल | सूर्यपुरा डिजिटल ग्राम पंचायत" 
                : "Govt. of India • Rural Welfare Initiative | Suryapura Digital Panchayat"}
            </span>
          </div>
          <div className="hidden md:flex items-center space-x-4 text-[11px]">
            <span>
              {language === "hi" 
                ? "कार्यालय समय: सुबह 10 बजे - शाम 5 बजे (IST)" 
                : "Office Hours: 10:00 AM - 5:00 PM (IST)"}
            </span>
            <span className="border-l border-amber-800 pl-4 text-amber-200">
              {language === "hi" ? "ISO 9001:2015 प्रमाणित ग्राम" : "ISO 9001:2015 Certified"}
            </span>
          </div>
        </div>
      </div>

      <header 
        className={`sticky top-0 z-40 transition-all duration-300 w-full ${
          scrolled 
            ? "bg-white/95 backdrop-blur-md shadow-md py-3 border-b border-amber-100" 
            : "bg-white py-4 border-b border-slate-100"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Brand/Seal Portion */}
          <div 
            onClick={() => handleNavItemClick("home")}
            className="flex items-center space-x-3 cursor-pointer group"
          >
            <div className="bg-amber-600 hover:bg-amber-700 text-white p-2.5 rounded-lg transition-transform group-hover:scale-105 duration-200 shadow-md">
              <Landmark className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-baseline space-x-1">
                <span className="text-xl font-bold tracking-tight text-slate-900">
                  {language === "hi" ? "सूर्यपुरा" : "Suryapura"}
                </span>
                <span className="text-[11px] font-semibold bg-emerald-100 text-emerald-800 px-1.5 py-0.5 rounded uppercase">
                  {language === "hi" ? "विकास पोर्टल" : "Dev Portal"}
                </span>
              </div>
              <p className="text-[11px] font-medium text-slate-500 tracking-wide uppercase">
                {language === "hi" ? "Suryapura Village Dev Portal" : "Gram Panchayat Secretariat"}
              </p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-1 font-sans">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavItemClick(item.id)}
                  className={`relative flex items-center space-x-1.5 px-3 py-2 rounded-md text-sm font-medium transition-all duration-200 ${
                    isActive 
                      ? "text-amber-800 bg-amber-50/80 font-bold" 
                      : "text-slate-600 hover:text-amber-700 hover:bg-amber-50/30"
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? "text-amber-600" : "text-slate-400 group-hover:text-amber-600"}`} />
                  <span>{item.label}</span>
                </button>
              );
            })}

            {/* Premium Language Switcher Toggle Pill */}
            <div className="ml-4 flex items-center bg-stone-100 p-0.5 rounded-lg border border-stone-200 shadow-inner">
              <button
                onClick={() => language !== "hi" && onToggleLanguage()}
                className={`px-2.5 py-1 text-[11px] font-extrabold rounded-md transition-all ${
                  language === "hi"
                    ? "bg-amber-600 text-white shadow-sm"
                    : "text-stone-600 hover:text-stone-900"
                }`}
              >
                हिन्दी
              </button>
              <button
                onClick={() => language !== "en" && onToggleLanguage()}
                className={`px-2.5 py-1 text-[11px] font-extrabold rounded-md transition-all ${
                  language === "en"
                    ? "bg-amber-600 text-white shadow-sm"
                    : "text-stone-600 hover:text-stone-900"
                }`}
              >
                EN
              </button>
            </div>

            <button 
              onClick={() => handleNavItemClick("panchayat")}
              className="ml-4 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs px-4 py-2 rounded shadow transition-all hover:shadow-md cursor-pointer"
            >
              {language === "hi" ? "ऑनलाइन आवेदन" : "Apply Online"}
            </button>
          </nav>

          {/* Mobile Hamburger Toggle with Quick Language Switcher */}
          <div className="flex items-center lg:hidden space-x-2">
            <button
              onClick={() => onToggleLanguage()}
              className="flex items-center space-x-1 border border-amber-200 bg-amber-50 text-amber-800 font-extrabold text-[11px] px-2.5 py-1.5 rounded-lg shadow-sm"
            >
              <span>{language === "hi" ? "English" : "हिन्दी"}</span>
            </button>
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-slate-600 hover:text-amber-600 p-2 rounded-md focus:outline-none"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Slide Navigation */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden font-sans">
          {/* Backdrop */}
          <div 
            className="fixed inset-0 bg-slate-900/60 transition-opacity duration-300"
            onClick={() => setIsMobileMenuOpen(false)}
          ></div>
          
          <div className="fixed inset-y-0 right-0 max-w-xs w-full bg-white shadow-xl flex flex-col z-50 overflow-y-auto animate-fade-in divide-y divide-slate-100">
            <div className="p-4 flex items-center justify-between bg-amber-950 text-amber-50">
              <div className="flex items-center space-x-2">
                <Landmark className="w-5 h-5 text-amber-400" />
                <span className="font-bold text-sm">
                  {language === "hi" ? "सूर्यपुरा प्रशासन" : "Suryapura Govt."}
                </span>
              </div>
              <button 
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-amber-200 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="py-4 px-3 space-y-1">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => handleNavItemClick(item.id)}
                    className={`w-full flex items-center space-x-3 px-3 py-3 rounded-md text-left text-sm font-medium transition-colors ${
                      isActive 
                        ? "text-amber-800 bg-amber-100/70 font-semibold" 
                        : "text-slate-700 hover:text-amber-700 hover:bg-slate-50"
                    }`}
                  >
                    <Icon className="w-5 h-5 text-amber-600" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="p-4 space-y-4">
              <div className="flex items-center justify-between bg-stone-50 p-3 rounded-lg border border-stone-200">
                <span className="text-xs font-bold text-stone-500">भाषा / Language</span>
                <div className="flex items-center bg-stone-200 p-0.5 rounded-lg text-xs font-bold">
                  <button 
                    onClick={() => language !== "hi" && onToggleLanguage()} 
                    className={`px-3 py-1 rounded-md transition-colors ${language === "hi" ? "bg-amber-600 text-white shadow-sm" : "text-stone-600"}`}
                  >
                    हिन्दी
                  </button>
                  <button 
                    onClick={() => language !== "en" && onToggleLanguage()} 
                    className={`px-3 py-1 rounded-md transition-colors ${language === "en" ? "bg-amber-600 text-white shadow-sm" : "text-stone-600"}`}
                  >
                    EN
                  </button>
                </div>
              </div>

              <button
                onClick={() => handleNavItemClick("panchayat")}
                className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-center py-2.5 rounded-lg text-sm transition-colors shadow-sm"
              >
                {language === "hi" ? "ऑनलाइन सेवाएँ" : "Online Services"}
              </button>
              <p className="mt-3 text-center text-[11px] text-slate-400">
                {language === "hi" 
                  ? "सूर्यपुरा ग्राम पंचायत प्रशासनिक पोर्टल • २०२६" 
                  : "Suryapura Gram Panchayat Portal • 2026"}
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
