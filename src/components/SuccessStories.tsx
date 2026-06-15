import React from "react";
import { Star, MessageSquareCode, Award, TrendingUp } from "lucide-react";
import { citizenSuccessStories } from "../data";

interface SuccessStoriesProps {
  language?: "hi" | "en";
}

export default function SuccessStories({ language = "hi" }: SuccessStoriesProps) {
  const transformationStats = [
    {
      id: "tr-1",
      indicator: language === "hi" ? "बिजली आपूर्ति" : "Grid Power Supply",
      before: language === "hi" ? "२-४ घंटे बिजली कटौती" : "2-4 hrs daily cuts",
      after: language === "hi" ? "२४/७ सौर संचालित ग्रिड ऊर्जा" : "24/7 Off-grid solar power",
      summary: language === "hi" 
        ? "सोलर स्ट्रीट लाइट प्रोजेक्ट के कारण रात्रि व्यापार में ६०% की वृद्धि।" 
        : "Automated streetlamps boosted evening street micro-commerce by 60%."
    },
    {
      id: "tr-2",
      indicator: language === "hi" ? "महिला आय" : "Women Micro-Income",
      before: language === "hi" ? "घरेलू निर्भरता ९०%" : "90% household dependency",
      after: language === "hi" ? "४५ स्वयं सहायता समूह उद्यमी" : "45 Self-Help Group units",
      summary: language === "hi" 
        ? "महिला वस्त्र उत्पादन इकाइयों की स्थापना के चलते पारिवारिक आमदनी ढाई गुना बढ़ी।" 
        : "Local garment manufacturing led to a two and a half fold surge in household financial index."
    },
    {
      id: "tr-3",
      indicator: language === "hi" ? "डिजिटल प्रवेश" : "High-Speed Internet Grid",
      before: language === "hi" ? "शून्य इंटरनेट" : "Zero connectivity",
      after: language === "hi" ? "१००% वाई-फाई हॉटस्पॉट्स सक्रिय" : "100% active fiber hot spots",
      summary: language === "hi" 
        ? "दवा परीक्षण, टेलीमेडिसिन और बैंकिंग कार्य घर बैठे २५ मिनट में पूरा।" 
        : "Tele-medicine consultations and micro-banking cleared within 25 minutes online."
    }
  ];

  return (
    <section id="success-stories" className="py-16 bg-amber-50/20 border-b border-amber-900/5 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 text-left">
          <span className="text-xs uppercase tracking-widest font-extrabold text-amber-800 bg-amber-100 px-3 py-1 rounded">
            {language === "hi" ? "सफलता की गाथा" : "Citizen Success Stories"}
          </span>
          <h2 className="text-3xl font-bold text-slate-950 mt-3 text-center">
            {language === "hi" ? "परिवर्तन की लहर: सूर्यपुरा की आवाज़ें" : "Winds of change: voices of Suryapura"}
          </h2>
          <p className="text-slate-650 text-slate-600 text-sm mt-3 text-center">
            {language === "hi" 
              ? "यह पोर्टल केवल सरकारी योजनाओं का संकलन नहीं है, बल्कि यह कहानी है उन नागरिकों की जिन्होंने ग्राम पंचायत की नई डिजिटल और बुनियादी ढांचा सुविधाओं का उपयोग कर अपनी तकदीर बदली।"
              : "This hub is not a directory of schemes, but a testament to our citizens who leveraged modern infrastructure and solar cells to rewrite their futures."}
          </p>
        </div>

        {/* 1. Transformation Before vs After metrics */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 md:p-8 mb-12 shadow-sm text-left">
          <h3 className="text-sm font-extrabold text-slate-900 uppercase tracking-wider mb-6 flex items-center space-x-2">
            <TrendingUp className="w-5 h-5 text-emerald-600" />
            <span>
              {language === "hi" ? "सूर्यपुरा का रूपांतरण (Village Transformation Indicators)" : "Historical Village Growth Indicators"}
            </span>
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {transformationStats.map((tr) => (
              <div key={tr.id} className="bg-slate-50 p-5 rounded-xl border border-slate-200 flex flex-col justify-between">
                <div>
                  <h4 className="font-extrabold text-xs text-slate-400 uppercase tracking-tight mb-3 font-mono">
                    {tr.indicator}
                  </h4>
                  
                  {/* Before vs After comparison layout */}
                  <div className="grid grid-cols-2 gap-4 text-xs font-semibold mb-4 text-slate-700">
                    <div className="border-r border-slate-200 pr-3">
                      <span className="text-slate-400 block text-[9px] uppercase font-bold">
                        {language === "hi" ? "पहले (Before):" : "Before:"}
                      </span>
                      <span className="text-rose-600 font-bold">{tr.before}</span>
                    </div>
                    <div className="pl-1">
                      <span className="text-slate-400 block text-[9px] uppercase font-bold">
                        {language === "hi" ? "अब (After):" : "After:"}
                      </span>
                      <span className="text-emerald-700 font-bold flex items-center">
                        <span>{tr.after}</span>
                      </span>
                    </div>
                  </div>
                </div>

                <p className="text-[11px] text-slate-500 border-t border-slate-100 pt-3 leading-relaxed">
                  <strong>{language === "hi" ? "परिणाम:" : "Result Outcome:"}</strong> {tr.summary}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* 2. Realistic Citizen Story Testimonials Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {citizenSuccessStories.map((story) => (
            <div 
              key={story.id} 
              className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs hover:shadow-md transition-all duration-300 flex flex-col justify-between text-left group"
            >
              <div className="space-y-4">
                {/* Speech Bubble Icon & Header Info */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <img 
                      src={story.image} 
                      alt={language === "hi" ? story.citizenNameHindi : story.citizenName} 
                      className="w-12 h-12 rounded-full object-cover border-2 border-amber-600 shadow-xs"
                      referrerPolicy="no-referrer"
                    />
                    <div>
                      <h4 className="font-extrabold text-sm text-slate-950">
                        {language === "hi" ? story.citizenNameHindi : story.citizenName}
                      </h4>
                      <span className="text-[10px] text-amber-800 font-bold uppercase block">
                        {language === "hi" ? story.roleHindi : story.role}
                      </span>
                    </div>
                  </div>
                  <div className="p-2 bg-amber-50 rounded-lg">
                    <MessageSquareCode className="w-5 h-5 text-amber-600" />
                  </div>
                </div>

                {/* Story Quote with high-contrast text */}
                <div className="space-y-1">
                  <p className="text-xs text-slate-800 leading-relaxed font-medium">
                    "{language === "hi" ? story.quoteHindi : story.quote}"
                  </p>
                  <p className="text-[10px] text-slate-400 italic font-light pt-1">
                    "{language === "hi" ? story.quote : story.quoteHindi}"
                  </p>
                </div>
              </div>

              {/* Award / Achievement Badge inside story container */}
              <div className="mt-6 pt-4 border-t border-slate-100 flex items-center space-x-2 bg-emerald-50/50 p-2.5 rounded-lg border border-emerald-900/5">
                <Award className="w-4 h-4 text-emerald-600 shrink-0" />
                <span className="text-[10px] text-emerald-800 font-bold">
                  {language === "hi" ? story.achievementHindi : story.achievement}
                </span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
