import React, { useState } from "react";
import { Laptop, Wheat, FileText, Sun, Heart, Loader2, ArrowUpRight, CheckCircle2, Bookmark } from "lucide-react";
import { developmentInitiatives } from "../data";
import { Initiative } from "../types";

interface InitiativesProps {
  language?: "hi" | "en";
}

export default function Initiatives({ language = "hi" }: InitiativesProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [activeInitiative, setActiveInitiative] = useState<Initiative | null>(null);
  const [loading, setLoading] = useState<string | null>(null);
  const [showModalSuccess, setShowModalSuccess] = useState<boolean>(false);

  const categories = [
    { id: "all", label: language === "hi" ? "सभी विकास कार्य" : "All Initiatives" },
    { id: "education", label: language === "hi" ? "शिक्षा" : "Smart School" },
    { id: "farmers", label: language === "hi" ? "किसान" : "Agriculture" },
    { id: "panchayat", label: language === "hi" ? "डिजिटल पंचायत" : "E-Panchayat" },
    { id: "infrastructure", label: language === "hi" ? "बुनियादी ढांचा" : "Infrastructure" },
    { id: "healthcare", label: language === "hi" ? "महिला एवं स्वास्थ्य" : "Healthcare" }
  ];

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case "Laptop":
        return <Laptop className="w-5 h-5 text-amber-600" />;
      case "Wheat":
        return <Wheat className="w-5 h-5 text-emerald-600" />;
      case "FileText":
        return <FileText className="w-5 h-5 text-blue-600" />;
      case "Sun":
        return <Sun className="w-5 h-5 text-amber-500" />;
      case "Milestone":
        return <Heart className="w-5 h-5 text-rose-500" />;
      default:
        return <CheckCircle2 className="w-5 h-5 text-emerald-600" />;
    }
  };

  const filteredInitiatives = selectedCategory === "all" 
    ? developmentInitiatives 
    : developmentInitiatives.filter(init => init.category === selectedCategory);

  const handleOpenDetails = (init: Initiative) => {
    setLoading(init.id);
    setTimeout(() => {
      setLoading(null);
      setActiveInitiative(init);
    }, 450); // Simulated delay
  };

  const handleRequestInfo = () => {
    setShowModalSuccess(true);
    setTimeout(() => {
      setShowModalSuccess(false);
    }, 4000);
  };

  return (
    <section id="initiatives" className="py-16 bg-white border-b border-amber-900/5 font-sans text-left">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10">
          <div className="max-w-xl text-left">
            <span className="text-xs uppercase tracking-wider font-extrabold text-emerald-800 bg-emerald-50 px-2.5 py-1 rounded inline-block">
              {language === "hi" ? "विकास पहल" : "Development Initiatives"}
            </span>
            <h2 className="text-3xl font-bold text-slate-950 mt-3 tracking-tight">
              {language === "hi" ? "सशक्त ग्राम, समृद्ध भारत: हमारी योजनाएँ" : "Empowered Villages, Prosperous India: Our Initiatives"}
            </h2>
            <p className="text-slate-600 text-sm mt-2">
              {language === "hi" 
                ? "सूर्यपुरा के चहुंमुखी विकास के लिए संचालित पाँच आयाम। शिक्षा, स्वास्थ्य, सोलर ऊर्जा और डिजिटल कनेक्टिविटी का एक अनूठा संगम।"
                : "Five operational dimensions designed for Suryapura's modular growth, blending smart study solutions, agrarian hubs, solarizing infrastructure grids, and dynamic welfare."}
            </p>
          </div>

          {/* Categorical Filtering Tabs */}
          <div className="mt-6 md:mt-0 flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`text-xs font-semibold px-3.5 py-2 rounded-lg transition-all duration-200 cursor-pointer ${
                  selectedCategory === cat.id 
                    ? "bg-amber-800 text-white shadow-md font-bold" 
                    : "bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Dynamic Initiatives Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredInitiatives.map((init) => (
            <div 
              key={init.id}
              className="bg-slate-50 border border-slate-200/60 rounded-xl overflow-hidden hover:shadow-lg transition-all duration-300 flex flex-col justify-between group"
            >
              {/* Card Image Area */}
              <div className="relative h-48 w-full overflow-hidden">
                <img 
                  src={init.image} 
                  alt={language === "hi" ? init.titleHindi : init.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent"></div>
                
                {/* Upper Badge */}
                <span className="absolute top-3 left-3 bg-white/90 backdrop-blur-xs text-amber-950 text-[10px] font-bold px-2 py-1 rounded shadow flex items-center space-x-1">
                  {getIcon(init.icon)}
                  <span>{init.id.toUpperCase()}</span>
                </span>
              </div>

              {/* Card Content Area */}
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-lg font-bold text-slate-950 group-hover:text-amber-800 transition-colors">
                    {language === "hi" ? init.titleHindi : init.title}
                  </h3>
                  <p className="text-xs text-slate-400 font-bold mb-3">{language === "hi" ? init.title : init.titleHindi}</p>
                  
                  <p className="text-xs text-slate-600 leading-relaxed line-clamp-3">
                    {language === "hi" ? init.descriptionHindi : init.description}
                  </p>
                </div>

                {/* Card Action Row */}
                <div className="mt-6 pt-4 border-t border-slate-200 flex items-center justify-between">
                  <div className="flex flex-col">
                    <span className="text-[10px] text-slate-400 uppercase font-bold">
                      {language === "hi" ? "वर्तमान स्थिति" : "Current Status"}
                    </span>
                    <span className="text-xs text-emerald-700 font-extrabold">
                      {language === "hi" ? init.statsHindi : init.stats}
                    </span>
                  </div>

                  <button
                    onClick={() => handleOpenDetails(init)}
                    className="flex items-center space-x-1 bg-amber-100/50 hover:bg-amber-100 text-amber-900 border border-amber-950/5 text-xs font-bold px-3 py-1.5 rounded-lg transition-all cursor-pointer"
                  >
                    {loading === init.id ? (
                      <>
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        <span>{language === "hi" ? "जाँच जारी.." : "Verifying.."}</span>
                      </>
                    ) : (
                      <>
                        <span>{language === "hi" ? "विवरण" : "Details"}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Custom Interactive Details Modal Sheet */}
        {activeInitiative && (
          <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-xl shadow-2xl border border-slate-200 max-w-lg w-full overflow-hidden animate-fade-in divide-y divide-slate-100">
              
              {/* Modal Image */}
              <div className="relative h-48 w-full">
                <img 
                  src={activeInitiative.image} 
                  alt={activeInitiative.title}
                  className="w-full h-full object-cover" 
                />
                <button 
                  onClick={() => { setActiveInitiative(null); setShowModalSuccess(false); }}
                  className="absolute top-3 right-3 bg-black/50 text-white rounded-full p-1.5 hover:bg-black/70 cursor-pointer"
                >
                  <XIcon />
                </button>
                <div className="absolute bottom-4 left-4 text-white">
                  <span className="bg-amber-600 text-[10px] font-bold uppercase rounded px-2 py-0.5 shadow">
                    {language === "hi" ? "पंचायत अधिकृत (Suryapura Approved)" : "Panchayat Endorsed"}
                  </span>
                  <h3 className="text-xl font-bold mt-1 text-slate-55 drop-shadow">
                    {language === "hi" ? activeInitiative.titleHindi : activeInitiative.title}
                  </h3>
                </div>
              </div>

              {/* Informative Grid */}
              <div className="p-5 space-y-4 text-left">
                {showModalSuccess && (
                  <div className="bg-emerald-50 text-emerald-800 text-xs font-semibold p-3 rounded-lg border border-emerald-200 animate-pulse flex items-center space-x-2">
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <span>
                      {language === "hi" 
                        ? `प्रिय नागरिक, ${activeInitiative.titleHindi} योजना हेतु अधिक जानकारी आपके पंजीकृत नंबर पर सफलतापूर्वक भेज दी गई है।`
                        : `Citizen Alert: Information packet for "${activeInitiative.title}" has been successfully queued for your registered device.`}
                    </span>
                  </div>
                )}

                <div>
                  <h4 className="text-xs font-extrabold uppercase text-slate-400 tracking-wider">
                    {language === "hi" ? "परियोजना का विवरण (Mission Statement)" : "Mission Objectives & Statements"}
                  </h4>
                  <p className="text-sm text-slate-700 leading-relaxed mt-1">
                    {language === "hi" ? activeInitiative.descriptionHindi : activeInitiative.description}
                  </p>
                  {language === "hi" && (
                    <p className="text-xs text-slate-400 font-light mt-1.5 italic">
                      {activeInitiative.description}
                    </p>
                  )}
                </div>

                <div className="grid grid-cols-2 gap-4 bg-amber-50/50 p-3 rounded-lg border border-amber-900/5 text-xs">
                  <div>
                    <span className="text-slate-400 block font-semibold">
                      {language === "hi" ? "कुल आवंटित निधि (Budget):" : "Sanctioned Budget:"}
                    </span>
                    <span className="font-extrabold text-amber-900">
                      {language === "hi" ? "₹४.२० लाख (ग्राम कोष)" : "INR 4.20 Lakh (Panchayat Fund)"}
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-400 block font-semibold">
                      {language === "hi" ? "मुख्य अधिकारी (Coordinator):" : "Project Coordinator:"}
                    </span>
                    <span className="font-extrabold text-amber-900">
                      {language === "hi" ? "कौशल किशोर (सुपरवाइजर)" : "Koushal Kishore (Supervisor)"}
                    </span>
                  </div>
                </div>

                {/* Milestone tracking representing high developer precision */}
                <div>
                  <h4 className="text-xs font-bold text-slate-500 uppercase flex items-center space-x-1.5">
                    <Bookmark className="w-3.5 h-3.5 text-amber-600" />
                    <span>{language === "hi" ? "पूर्ण किए गए मील के पत्थर" : "Completed Milestones Completed"}</span>
                  </h4>
                  <div className="mt-3 space-y-2 text-xs">
                    <div className="flex items-center space-x-2 text-emerald-800 bg-emerald-50 py-1.5 px-2.5 rounded border border-emerald-100">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span>
                        {language === "hi" 
                          ? "प्रारंभिक सर्वेक्षण व मैपिंग पूर्ण (१००%)" 
                          : "Preliminary demographic surveys & mapping complete (100%)"}
                      </span>
                    </div>
                    <div className="flex items-center space-x-2 text-emerald-800 bg-emerald-50 py-1.5 px-2.5 rounded border border-emerald-100">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span>
                        {language === "hi"
                          ? "बुनियादी ढांचा स्थापना एवं इंटरनेट केबल्स एक्टिव"
                          : "Primary hardware nodes & local power backups operational"}
                      </span>
                    </div>
                    <div className="flex items-center space-x-2 text-blue-800 bg-blue-50 py-1.5 px-2.5 rounded border border-blue-100">
                      <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse shrink-0"></span>
                      <span>
                        {language === "hi"
                          ? "द्वितीय ऑडिट और नागरिक फीडबैक संग्रह प्रगति पर"
                          : "Stage 2 financial audit & citizen review sessions currently underway"}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-4 bg-slate-50 flex justify-end space-x-2">
                <button 
                  onClick={() => { setActiveInitiative(null); setShowModalSuccess(false); }}
                  className="bg-slate-200 hover:bg-slate-300 text-slate-700 font-semibold px-4 py-2 rounded text-xs cursor-pointer"
                >
                  {language === "hi" ? "बंद करें" : "Close"}
                </button>
                <button 
                  onClick={handleRequestInfo}
                  className="bg-emerald-600 hover:bg-emerald-700 text-white font-semibold px-4 py-2 rounded text-xs cursor-pointer"
                >
                  {language === "hi" ? "जानकारी प्राप्त करें (SMS)" : "Request Live Updates (SMS)"}
                </button>
              </div>

            </div>
          </div>
        )}

      </div>
    </section>
  );
}

// Simple custom X icon for details modal
function XIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="18" y1="6" x2="6" y2="18"></line>
      <line x1="6" y1="6" x2="18" y2="18"></line>
    </svg>
  );
}
