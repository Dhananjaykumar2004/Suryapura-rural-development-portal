import { ArrowRight, ShieldCheck, Award, Flag } from "lucide-react";

interface HeroProps {
  onNavigate: (sectionId: string) => void;
  language?: "hi" | "en";
}

export default function Hero({ onNavigate, language = "hi" }: HeroProps) {
  const handleScroll = (id: string) => {
    onNavigate(id);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section id="home" className="relative bg-stone-100 overflow-hidden border-b border-amber-900/10">
      {/* Background Village Hero Graphic & Subtle Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1543163521-1bf539c55dd2?q=80&w=1600" 
          alt="Prosperous Developed Indian Indian Village Suryapura" 
          className="w-full h-full object-cover object-bottom filter brightness-[0.35]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-amber-950/85 via-slate-900/80 to-emerald-950/70"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-20 md:py-28 relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Pitch / Message Side */}
        <div className="lg:col-span-7 space-y-6 text-white text-left font-sans">
          
          {/* Badge */}
          <div className="inline-flex items-center space-x-2 bg-amber-500/20 border border-amber-500/40 text-amber-300 py-1 px-3 rounded-full text-xs font-semibold uppercase tracking-wide">
            <Flag className="w-3.5 h-3.5" />
            <span>
              {language === "hi" 
                ? "राजीव गाँधी आदर्श ग्राम पुरस्कार विजेता २०२६" 
                : "Rajiv Gandhi Adarsh Gram Award Winner 2026"}
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-tight">
            {language === "hi" ? (
              <>
                सूर्यपुरा: डिजिटल भारत की ओर <span className="text-amber-400 block sm:inline">बढ़ता गाँव</span>
              </>
            ) : (
              <>
                Suryapura: Empowering <span className="text-amber-400 block sm:inline">Digital Village India</span>
              </>
            )}
          </h1>

          <p className="text-base sm:text-lg lg:text-xl text-stone-200 font-normal leading-relaxed max-w-2xl">
            {language === "hi" 
              ? "शिक्षा, किसान, सड़क, पंचायत और डिजिटल सेवाओं के माध्यम से ग्रामीण विकास। आधुनिक तकनीकों से जुड़ा होकर भी अपनी समृद्ध संस्कृति को सहेजे हमारा सूर्यपुरा विकास का आदर्श मॉडल है।"
              : "Bridging the rural-urban divide with interactive smart classrooms, solarized community microgrids, high-quality physical roads, and fully computerized public service delivery."}
          </p>

          <p className="text-xs sm:text-sm text-stone-300 border-l-2 border-emerald-500 pl-4 italic">
            {language === "hi" 
              ? "\"सूर्यपुरा ग्राम पंचायत: डिजिटल सशक्तिकरण, स्वच्छ सौर ऊर्जा और सुरक्षित बुनियादी ढांचा हमारे विकास की नींव हैं।\""
              : "\"Suryapura: Driving digital transformation with smart schools, sustainable microgrids, robust agrarian infrastructures, and seamless e-governance solutions.\""}
          </p>

          {/* CTA Buttons */}
          <div className="pt-4 flex flex-col sm:flex-row items-stretch sm:items-center space-y-3 sm:space-y-0 sm:space-x-4">
            <button
              onClick={() => handleScroll("farmers")}
              className="bg-amber-600 hover:bg-amber-700 text-white font-semibold px-6 py-3.5 rounded-lg text-sm shadow-lg transition-all hover:shadow-amber-500/20 hover:-translate-y-0.5 duration-200 outline-none flex items-center justify-center space-x-2 cursor-pointer"
            >
              <span>{language === "hi" ? "योजनाएँ देखें" : "Explore Schemes"}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => handleScroll("panchayat")}
              className="bg-emerald-600 hover:bg-emerald-700 text-white font-semibold px-6 py-3.5 rounded-lg text-sm transition-all hover:bg-emerald-700/95 duration-200 flex items-center justify-center space-x-2 cursor-pointer"
            >
              <span>{language === "hi" ? "डिजिटल सेवाएँ" : "Digital Services"}</span>
            </button>
          </div>

          {/* Verification / Security Badges */}
          <div className="pt-6 grid grid-cols-2 sm:grid-cols-3 gap-4 border-t border-white/10 text-xs text-stone-300">
            <div className="flex items-center space-x-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>{language === "hi" ? "१००% सुरक्षित DBT भुगतान" : "100% Secured Direct Transfers"}</span>
            </div>
            <div className="flex items-center space-x-2">
              <Award className="w-4 h-4 text-amber-400" />
              <span>{language === "hi" ? "९२.४% साक्षरता दर" : "92.4% Literacy Rate"}</span>
            </div>
            <div className="hidden sm:flex items-center space-x-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
              <span>{language === "hi" ? "मुफ्त सामुदायिक वाई-फाई" : "Free Public High-speed Wi-Fi"}</span>
            </div>
          </div>
        </div>

        {/* Visionary Rural Development Ambassador side */}
        <div className="lg:col-span-5 flex flex-col items-center">
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-5 border border-white/20 w-full max-w-sm shadow-2xl relative overflow-hidden transition-all hover:border-amber-400/30">
            {/* Ambassador Corner Tag */}
            <div className="absolute top-3 right-3 bg-amber-500 text-amber-950 text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider shadow">
              {language === "hi" ? "राजदूत" : "Ambassador"}
            </div>

            <div className="flex flex-col items-center text-center space-y-4">
              {/* Ambassador Portrait */}
              <div className="relative">
                <img 
                  src="https://images.unsplash.com/photo-1595974482597-4b8da8879bc5?q=80&w=400" 
                  alt="Rural Development Ambassador Devendra Yadav" 
                  className="w-24 h-24 rounded-full object-cover border-4 border-amber-500 shadow-md"
                />
                <span className="absolute bottom-0 right-1 bg-emerald-500 text-white p-1 rounded-full text-xs shadow-md">
                  <Award className="w-4 h-4" />
                </span>
              </div>

              <div>
                <h3 className="text-white font-bold text-lg">
                  {language === "hi" ? "श्री देवेंद्र प्रसाद यादव" : "Shri Devendra Prasad Yadav"}
                </h3>
                <p className="text-amber-400 text-xs font-semibold mb-2">
                  {language === "hi" ? "ग्राम विकास दूत व प्रमुख सामाजिक उद्यमी" : "Rural Welfare Ambassador & Lead Entrepreneur"}
                </p>
                <div className="h-0.5 w-12 bg-amber-500 mx-auto my-2"></div>
                <p className="text-stone-300 text-xs leading-relaxed italic px-2">
                  {language === "hi" 
                    ? "\"हमारा संकल्प है सूर्यपुरा के हर किसान भाई को उत्तम जैविक ज्ञान देना तथा हर बिटिया को डिजिटल शिक्षा की मुख्यधारा से जोड़ना।\""
                    : "\"Our pledge is to empower each farming block with top-tier soil science and secure direct digital access for all school-going girls.\""}
                </p>
              </div>

              <div className="bg-slate-900/60 p-3 rounded-lg w-full text-left font-mono text-[10px] space-y-1 text-slate-300 border border-white/5">
                <div className="flex justify-between">
                  <span className="text-slate-400">{language === "hi" ? "निहित पद (Role):" : "Role:"}</span>
                  <span className="text-emerald-400 font-bold">{language === "hi" ? "आदर्श ग्राम प्रभारी" : "Adarsh Gram Director"}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">{language === "hi" ? "दूत आईडी (ID):" : "Ambassador ID:"}</span>
                  <span className="text-slate-200">SRV/AMB/2026-382</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">{language === "hi" ? "ईमेल संपर्क (Contact):" : "Email Contact:"}</span>
                  <span className="text-amber-300">kendra@suryapura.gov.in</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
