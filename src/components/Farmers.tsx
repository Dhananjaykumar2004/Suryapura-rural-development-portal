import React, { useState } from "react";
import { Wheat, Award, CloudRain, ShieldAlert, FileText, Check, TrendingUp, TrendingDown, Minus } from "lucide-react";
import { currentCropPrices, representativeGovernmentSchemes } from "../data";

interface FarmersProps {
  language?: "hi" | "en";
}

export default function Farmers({ language = "hi" }: FarmersProps) {
  const [ph, setPh] = useState<number>(6.5);
  const [nitrogen, setNitrogen] = useState<string>("medium");
  const [phosphorus, setPhosphorus] = useState<string>("low");
  const [potassium, setPotassium] = useState<string>("high");
  
  const [checkedCard, setCheckedCard] = useState<boolean>(false);
  const [recommendations, setRecommendations] = useState<string[]>([]);

  const handleGenerateSoilReport = (e: React.FormEvent) => {
    e.preventDefault();
    const advice: string[] = [];
    
    if (ph < 6) {
      advice.push(language === "hi" 
        ? "मिट्टी अम्लीय (Acidic) है। चूना (Lime) का विवेकपूर्ण छिड़काव करें।" 
        : "Soil bed is Acidic. Apply agricultural lime powder selectively.");
    } else if (ph > 7.5) {
      advice.push(language === "hi" 
        ? "मिट्टी क्षारीय (Alkaline) है। जिप्सम (Gypsum) और जैविक खाद की मात्रा बढ़ाएँ।" 
        : "Soil bed is Alkaline. Increase organic compost & gypsum quantities.");
    } else {
      advice.push(language === "hi" 
        ? `PH उत्तम है (${ph})। मिट्टी की गुणवत्ता प्राकृतिक रूप से संतुलित है।` 
        : `PH balance is excellent (${ph}). Soil nutrition is naturally optimized.`);
    }

    if (nitrogen === "low") {
      advice.push(language === "hi" 
        ? "नाइट्रोजन की भारी कमी। गोबर की खाद (organic compost) डालें और दलहनी फसलें उगाएं।" 
        : "Severe Nitrogen deficiency. Add organic farm compost and plant legume crops.");
    } else if (nitrogen === "medium") {
      advice.push(language === "hi" 
        ? "नाइट्रोजन संतुलित है। नीम कोटेड यूरिया धान/गेहूं रोपाई के वक्त न्यूनतम डालें।" 
        : "Sub-optimal Nitrogen. Scatter limited Neem-Coated urea during rice/wheat transplant.");
    }

    if (phosphorus === "low") {
      advice.push(language === "hi" 
        ? "फॉस्फोरस बढ़ाने के लिए सिंगल सुपर फॉस्फेट (SSP/DAP) का आवश्यकतानुसार प्रयोग करें।" 
        : "Low Phosphorus. Apply SSP or granular diammonium phosphate (DAP) during sowing.");
    }

    if (potassium === "high") {
      advice.push(language === "hi" 
        ? "पोटेशियम प्रचुर मात्रा में उपलब्ध है। अतिरिक्त पोटाश उर्वरक खरीद पर पैसे न खर्च करें।" 
        : "High Potassium content. Save core overheads by avoiding extra potash supplements.");
    } else {
      advice.push(language === "hi" 
        ? "संतुलित पोटाश के मिश्रणों का छिड़काव फसल की बालियां निकलने के समय करें।" 
        : "Moderate Potassium. Spray potash mix during grain formation phase.");
    }

    setRecommendations(advice);
    setCheckedCard(true);
  };

  return (
    <section id="farmers" className="py-16 bg-white border-b border-amber-900/5 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs uppercase tracking-widest font-extrabold text-emerald-800 bg-emerald-50 px-3 py-1 rounded">
            {language === "hi" ? "कृषि और किसान" : "Agricultural Support & farmers"}
          </span>
          <h2 className="text-3xl font-bold text-slate-950 mt-3">
            {language === "hi" ? "सशक्त किसान, समृद्ध सूर्यपुरा" : "Empowered Agrarians, Prosperous Suryapura"}
          </h2>
          <p className="text-slate-600 text-sm mt-3">
            {language === "hi" 
              ? "हमारे किसान भाइयों के लिए विशेष डिजिटल सेवाएँ। यहाँ आप अपनी मृदा स्वास्थ्य कार्ड रिपोर्ट देख सकते हैं, मंडी के ताजा भाव देख सकते हैं एवं सरकारी अनुदानों हेतु ऑनलाइन आवेदन कर सकते हैं।"
              : "Bespoke digital solutions for our native farming community. Instantly verify direct soil chemistry indicators, view live market rates, and check central subsidy listings."}
          </p>
        </div>

        {/* 1. Mandi Prices & Scheme lists */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12">
          
          {/* Live Mandi Rates */}
          <div className="lg:col-span-5 bg-slate-50 p-6 rounded-xl border border-slate-200">
            <div className="flex items-center justify-between mb-4 border-b border-slate-200 pb-3">
              <div className="text-left">
                <span className="inline-block w-2.5 h-2.5 bg-red-600 rounded-full animate-ping mr-2"></span>
                <span className="text-xs font-extrabold text-slate-400 uppercase tracking-widest">
                  {language === "hi" ? "ताजा मंडी भाव" : "Live Mandi Rates"}
                </span>
                <h3 className="font-bold text-base text-slate-900">
                  {language === "hi" ? "आज का बाजार मूल्य" : "Today's Market Prices"}
                </h3>
              </div>
              <span className="text-[10px] bg-emerald-100 text-emerald-800 font-bold px-2 py-0.5 rounded uppercase">
                {language === "hi" ? "१५ जून २०२६" : "15 June 2026"}
              </span>
            </div>

            <div className="space-y-3">
              {currentCropPrices.map((crop) => (
                <div 
                  key={crop.id}
                  className="bg-white p-3.5 rounded-lg border border-slate-100 flex items-center justify-between hover:shadow-xs transition-shadow"
                >
                  <div className="text-left">
                    <span className="text-sm font-bold text-slate-900 block">
                      {language === "hi" ? crop.cropNameHindi : crop.cropName}
                    </span>
                    <span className="text-[11px] text-slate-400 block">
                      {language === "hi" ? crop.cropName : crop.cropNameHindi}
                    </span>
                  </div>

                  <div className="flex items-center space-x-4">
                    <div className="text-right">
                      <span className="text-sm font-extrabold text-emerald-800 block">
                        {language === "hi" ? crop.pricePerQuintal : crop.pricePerQuintal.replace("₹", "INR ")}
                      </span>
                      <span className="text-[10px] text-slate-405 text-slate-400 block">
                        {language === "hi" ? "प्रति क्विंटल" : "per Quintal"}
                      </span>
                    </div>

                    {/* Trend Icon */}
                    <div className="p-1.5 rounded-full">
                      {crop.trend === "up" ? (
                        <TrendingUp className="w-4 h-4 text-emerald-600" />
                      ) : crop.trend === "down" ? (
                        <TrendingDown className="w-4 h-4 text-rose-500" />
                      ) : (
                        <Minus className="w-4 h-4 text-blue-500" />
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <p className="text-[10px] text-slate-400 text-left mt-3">
              {language === "hi" 
                ? "*मंडी भाव रोजाना सुबह १० बजे अपडेट होते हैं। सूर्यपुरा सहकारी कृषि विपणन केंद्र द्वारा घोषित।" 
                : "*Mandi pricing catalog is synced daily at 10:00 AM, authorized by the Suryapura Agrarian Marketing Cooperative."}
            </p>
          </div>

          {/* Agriculture Schemes */}
          <div className="lg:col-span-7 flex flex-col justify-between text-left">
            <div className="space-y-5">
              <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-2">
                {language === "hi" ? "विशेष किसान कल्याणकारी नीतियां" : "Active Farmers' Subsidy & Schemes"}
              </h3>

              {representativeGovernmentSchemes.map((scm) => (
                <div 
                  key={scm.id}
                  className="bg-white p-5 rounded-xl border border-slate-200 hover:border-emerald-600/20 transition-all flex flex-col justify-between relative"
                >
                  <div className="absolute top-5 right-5 bg-emerald-50 text-emerald-800 text-[10px] font-bold px-2 py-0.5 rounded capitalize">
                    {scm.department}
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center space-x-2">
                      <div className="p-1 px-2.5 bg-emerald-100 text-emerald-900 rounded font-bold text-xs uppercase font-mono">
                        {language === "hi" ? "योजना" : "Welfare"}
                      </div>
                      <h4 className="font-bold text-sm text-slate-950">
                        {language === "hi" ? scm.titleHindi : scm.title}
                      </h4>
                    </div>

                    <p className="text-xs text-indigo-950 font-bold bg-amber-50 p-2 rounded border border-amber-900/5">
                      {language === "hi" ? "शीर्ष लाभ:" : "Sanctioned Benefit:"} {language === "hi" ? scm.benefitHindi : scm.benefit}
                    </p>

                    <p className="text-[11px] text-slate-500 leading-relaxed">
                      {language === "hi" ? "पात्रता:" : "Eligibility Criteria:"} {language === "hi" ? scm.eligibilityHindi : scm.eligibility}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 2. Soil Health Card Generator (Micro-Module) */}
        <div className="mt-12 bg-amber-50/30 border border-amber-900/10 rounded-2xl p-6 md:p-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Input Form side */}
            <div className="lg:col-span-5 text-left space-y-4">
              <div className="flex items-center space-x-2 text-emerald-800 p-0">
                <Wheat className="w-5 h-5 text-emerald-600" />
                <h3 className="font-bold text-lg">
                  {language === "hi" ? "मृदा स्वास्थ्य कार्ड जनरेटर" : "Digital Soil Health Card Generator"}
                </h3>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                {language === "hi" 
                  ? "किसान भाई अपने खेत की मिट्टी की जांच के औसत आंकड़े यहाँ दर्ज करें। हमारा डिजिटल एल्गोरिद्म तुरंत उत्तम नाइट्रोजन सलाह और रासायनिक/जैविक उर्वरक आवश्यकता प्रदान करेगा।"
                  : "Input your soil's diagnostic readings to simulate balanced chemical requirements, evaluate relative pH metrics, and obtain organic fertilizer compositions."}
              </p>

              <form onSubmit={handleGenerateSoilReport} className="space-y-4 text-xs">
                
                {/* PH Parameter */}
                <div>
                  <div className="flex justify-between mb-1 text-slate-700 font-semibold">
                    <span>{language === "hi" ? "मिट्टी का PH स्तर (Acidity Meter)" : "Soil Potency Index (pH Meter)"}</span>
                    <span className="font-bold text-emerald-800 font-mono">{ph}</span>
                  </div>
                  <input 
                    type="range" 
                    min="4" 
                    max="10" 
                    step="0.1"
                    value={ph}
                    onChange={(e) => setPh(parseFloat(e.target.value))}
                    className="w-full text-emerald-700 bg-slate-100 rounded-lg appearance-none h-2 cursor-pointer accent-emerald-700"
                  />
                  <div className="flex justify-between text-[10px] text-slate-400">
                    <span>4.0 ({language === "hi" ? "अम्लीय" : "Acidic"})</span>
                    <span>7.0 ({language === "hi" ? "उदासीन" : "Neutral"})</span>
                    <span>10.0 ({language === "hi" ? "क्षारीय" : "Alkaline"})</span>
                  </div>
                </div>

                {/* N-P-K Selectors */}
                <div className="grid grid-cols-3 gap-3">
                  <div>
                    <label className="block text-slate-600 font-semibold mb-1">
                      {language === "hi" ? "नाइट्रोजन (N)" : "Nitrogen (N)"}
                    </label>
                    <select 
                      value={nitrogen} 
                      onChange={(e) => setNitrogen(e.target.value)} 
                      className="w-full bg-white border border-slate-200 p-2 rounded-lg font-sans text-xs"
                    >
                      <option value="low">{language === "hi" ? "न्यून" : "Low"}</option>
                      <option value="medium">{language === "hi" ? "मध्यम" : "Medium"}</option>
                      <option value="high">{language === "hi" ? "प्रचुर" : "High"}</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-slate-600 font-semibold mb-1">
                      {language === "hi" ? "फास्फोरस (P)" : "Phosphorous (P)"}
                    </label>
                    <select 
                      value={phosphorus} 
                      onChange={(e) => setPhosphorus(e.target.value)} 
                      className="w-full bg-white border border-slate-200 p-2 rounded-lg font-sans text-xs"
                    >
                      <option value="low">{language === "hi" ? "न्यून" : "Low"}</option>
                      <option value="medium">{language === "hi" ? "मध्यम" : "Medium"}</option>
                      <option value="high">{language === "hi" ? "प्रचुर" : "High"}</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-slate-600 font-semibold mb-1">
                      {language === "hi" ? "पोटाश (K)" : "Potassium (K)"}
                    </label>
                    <select 
                      value={potassium} 
                      onChange={(e) => setPotassium(e.target.value)} 
                      className="w-full bg-white border border-slate-200 p-2 rounded-lg font-sans text-xs"
                    >
                      <option value="low">{language === "hi" ? "न्यून" : "Low"}</option>
                      <option value="medium">{language === "hi" ? "मध्यम" : "Medium"}</option>
                      <option value="high">{language === "hi" ? "प्रचुर" : "High"}</option>
                    </select>
                  </div>
                </div>

                <button 
                  type="submit"
                  className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 rounded-lg text-xs transition-colors cursor-pointer"
                >
                  {language === "hi" ? "डिजिटल हेल्थ रिपोर्ट तैयार करें" : "Generate Digital Soil Health Card"}
                </button>
              </form>
            </div>

            {/* Simulated Live Certificate Side */}
            <div className="lg:col-span-7 flex justify-center">
              <div className="bg-white rounded-xl shadow-lg border border-amber-900/10 p-5 max-w-md w-full relative overflow-hidden text-left font-sans">
                {/* Certificate Background Elements */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-600/5 rounded-full -mr-16 -mt-16"></div>
                <div className="absolute bottom-0 left-0 w-32 h-32 bg-amber-600/5 rounded-full -ml-16 -mb-16"></div>

                {/* Header branding */}
                <div className="border-b border-amber-900/10 pb-3 flex items-center justify-between mb-4">
                  <div>
                    <h4 className="font-extrabold text-xs text-slate-900 tracking-wide uppercase">
                      {language === "hi" ? "मृदा स्वास्थ्य रिपोर्ट" : "Soil Health Report Card"}
                    </h4>
                    <span className="text-[10px] text-slate-400 font-mono">
                      {language === "hi" ? "ग्राम विकास विंग सं. SR-72439" : "Rural Agrarian Dept, ID: SRV-72439"}
                    </span>
                  </div>
                  <Wheat className="w-8 h-8 text-emerald-600" />
                </div>

                {/* User values output */}
                <div className="grid grid-cols-2 gap-4 mb-4 text-xs">
                  <div className="bg-slate-50 p-2.5 rounded border border-slate-100">
                    <span className="text-[10px] text-slate-400 block font-semibold">
                      {language === "hi" ? "जांच का प्रकार (Type):" : "Sample Class:"}
                    </span>
                    <span className="font-bold text-slate-700">
                      {language === "hi" ? "शुष्क मिट्टी" : "Dry Clay Soil Bed"}
                    </span>
                  </div>
                  <div className="bg-slate-50 p-2.5 rounded border border-slate-100">
                    <span className="text-[10px] text-slate-400 block font-semibold">
                      {language === "hi" ? "वितरण दिनांक (Date):" : "Checked Date:"}
                    </span>
                    <span className="font-bold text-slate-700 font-mono">
                      {language === "hi" ? "15 जून, 2026" : "June 15, 2026"}
                    </span>
                  </div>
                </div>

                {/* Parameters list representing high data precision */}
                <div className="space-y-2 mb-4 text-xs font-mono">
                  <div className="flex justify-between items-center bg-slate-50/70 p-2 rounded">
                    <span className="text-slate-500">
                      {language === "hi" ? "हाइड्रोजन मीटर" : "Organic pH Balance"}
                    </span>
                    <span className="font-bold text-slate-800">
                      {ph} ({language === "hi" ? "संतुलित" : "Neutral"})
                    </span>
                  </div>
                  <div className="flex justify-between items-center bg-slate-50/70 p-2 rounded">
                    <span className="text-slate-500">
                      {language === "hi" ? "नाइट्रोजन घटक" : "Nitrogen Component"}
                    </span>
                    <span className="font-bold text-slate-800 uppercase">
                      {language === "hi" ? (nitrogen === "low" ? "न्यून" : nitrogen === "medium" ? "मध्यम" : "प्रचुर") : nitrogen}
                    </span>
                  </div>
                  <div className="flex justify-between items-center bg-slate-50/70 p-2 rounded">
                    <span className="text-slate-500">
                      {language === "hi" ? "फॉस्फेट घटक" : "Phosphate Component"}
                    </span>
                    <span className="font-bold text-slate-800 uppercase">
                      {language === "hi" ? (phosphorus === "low" ? "न्यून" : phosphorus === "medium" ? "मध्यम" : "प्रचुर") : phosphorus}
                    </span>
                  </div>
                  <div className="flex justify-between items-center bg-slate-50/70 p-2 rounded">
                    <span className="text-slate-500">
                      {language === "hi" ? "पोटेशियम घटक" : "Potassium Component"}
                    </span>
                    <span className="font-bold text-slate-800 uppercase">
                      {language === "hi" ? (potassium === "low" ? "न्यून" : potassium === "medium" ? "मध्यम" : "प्रचुर") : potassium}
                    </span>
                  </div>
                </div>

                {/* Recommendations checklist */}
                <div className="border-t border-dashed border-slate-200 pt-3 text-xs">
                  <h5 className="font-bold text-[11px] text-emerald-800 uppercase tracking-wider mb-2">
                    {language === "hi" ? "कृषि सलाहकार अनुदेश" : "Suryapura Agro-Advisory Directives"}
                  </h5>
                  
                  {checkedCard ? (
                    <div className="space-y-1.5 text-[11px] text-slate-600">
                      {recommendations.map((rec, idx) => (
                        <div key={idx} className="flex items-start space-x-2">
                          <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                          <span>{rec}</span>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="p-3 bg-slate-100 text-slate-400 rounded text-center text-[11px] uppercase">
                      {language === "hi" ? 'हेल्थ कार्ड जनरेट करने के लिए फॉर्म जमा करें' : 'Submit core form to display customized agro advice'}
                    </div>
                  )}
                </div>

              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
