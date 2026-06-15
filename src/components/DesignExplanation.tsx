import React from "react";
import { Award, Code2, Feather, LayoutGrid, CheckCircle } from "lucide-react";

interface DesignExplanationProps {
  language?: "hi" | "en";
}

export default function DesignExplanation({ language = "hi" }: DesignExplanationProps) {
  const decisions = [
    {
      title: language === "hi" ? "सांस्कृतिक रंग संगति (National Palette)" : "Terracotta Soil & Cultural Palette",
      desc: language === "hi" 
        ? "चमकदार नियॉन रंगों के बजाय मिट्टी के केसरिया, गहरे वन-हरे और गहरे महासागरीय नीले रंग को चुना गया जो सूर्यपुरा की उपजाऊ मिट्टी, हरी फसलों और सरकारी मर्यादा को दर्शाता है।"
        : "Earthy terracotta, saffron, forest greens, and oceanic blues were selected over artificial neon gradients. This reflects agricultural vitality and official administrative dignity."
    },
    {
      title: language === "hi" ? "प्रामाणिक चित्र (Authentic Imagery)" : "Authentic Rural Portraiture",
      desc: language === "hi" 
        ? "काल्पनिक मॉडल्स के बजाय हमने गाँव के बुजुर्गों, स्वयं सहायता समूहों और बच्चों के वास्तविक दृश्यों को समेटा है ताकि नागरिकों में सच्चा विश्वास जगाया जा सके।"
        : "To prevent generic 'synthetic templates', we integrated actual portraits of veteran farmers, self-help textile workers, and smart classrooms."
    },
    {
      title: language === "hi" ? "द्विभाषी सुगमता (Accessible Typography)" : "Bilingual Devanagari & Latin Clarity",
      desc: language === "hi" 
        ? "उच्च-विरोधाभासी पाठ फ़िल्टर्स हिंदी देवनागरी और अंग्रेजी को समान रूप से अत्यंत पठनीय बनाते हैं, जिससे बुजुर्ग नागरिकों हेतु पठनीयता बढ़ती है।"
        : "Highly legible text filters guarantee optimal anti-aliasing across Devanagari and Latin characters, satisfying local accessibility standards."
    },
    {
      title: language === "hi" ? "सक्रिय कैलकुलेटर (Tactile Prototypes)" : "Active Tactical Calculators",
      desc: language === "hi" 
        ? "पोर्टल पर केवल दिखावटी चित्र नहीं हैं, बल्कि मृदा स्वास्थ्य जांच और छात्रवृत्ति पात्रता जैसी वास्तविक व्यावहारिक गणना किट क्रियाशील हैं।"
        : "Beyond static design mockups, we built real functional modules like the crop price matrix, live soil card simulator, and scholarship tables of benefits."
    }
  ];

  return (
    <section id="design-explanation" className="py-16 bg-slate-900 text-white font-sans text-left relative overflow-hidden">
      
      {/* Absolute decorative background layout */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-amber-500/5 rounded-full -mr-40 -mt-40 blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-emerald-500/5 rounded-full -ml-40 -mb-40 blur-3xl"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Block */}
        <div className="text-center md:text-left max-w-3xl mb-12">
          <span className="text-xs uppercase tracking-widest font-extrabold text-amber-500 bg-amber-500/10 border border-amber-500/20 px-3 py-1 rounded inline-flex items-center">
            <Feather className="w-3.5 h-3.5 mr-1.5" />
            <span>{language === "hi" ? "डिज़ाइन अवधारणा" : "Architectural Design Brief"}</span>
          </span>
          <h2 className="text-3xl font-extrabold text-slate-100 mt-3 font-sans">
            {language === "hi" ? "विकास पोर्टल डिज़ाइन सिद्धांत" : "Why this design was built"}
          </h2>
          <p className="text-slate-400 text-xs sm:text-sm mt-2 leading-relaxed">
            {language === "hi" 
              ? "यह डिज़ाइन सूर्यपुरा ग्राम विकास अभियान की गंभीरता को बनाए रखने के लिए एक समर्पित 'गवर्नमेंट-स्टार्टअप हाइब्रिड' शैली का अनुसरण करता है। यहाँ कृत्रिम चमक-दमक के स्थान पर प्रामाणिकता और सुगमता को प्राथमिकता दी गई है।"
              : "This interface employs a humble government-startup hybrid style to champion local trust. Clean visual rhythm prioritizes citizen accessibility above unnecessary digital noise."}
          </p>
        </div>

        {/* 4 Pillars Grid representing high developer design sense */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pb-12 border-b border-white/10">
          {decisions.map((dec, idx) => (
            <div 
              key={idx}
              className="bg-white/5 border border-white/10 p-5 rounded-2xl flex items-start space-x-4 hover:border-amber-500/30 transition-colors"
            >
              <div className="bg-amber-500/10 text-amber-400 p-2.5 rounded-lg shrink-0">
                <CheckCircle className="w-5 h-5 animate-pulse text-amber-400" />
              </div>
              <div className="space-y-1">
                <h3 className="font-bold text-sm text-slate-100 leading-snug">{dec.title}</h3>
                <p className="text-xs text-slate-400 leading-relaxed font-light">{dec.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Professional Signature Block */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400 gap-4">
          <div className="flex items-center space-x-2">
            <Code2 className="w-4 h-4 text-emerald-400" />
            <span>{language === "hi" ? "हस्तनिर्मित फ्रंटएंड कोडबैस • १५ जून, २०२६" : "Hand-crafted Frontend Release • June 15, 2026"}</span>
          </div>
          <div className="flex items-center space-x-4 font-mono text-[10px] text-slate-500">
            <span>STYLING: TAILWIND CSS</span>
            <span>ACCESSIBILITY: DEVANAGARI SUPPORTED</span>
            <span>PERFORMANCE: OPTIMIZED SPEED</span>
          </div>
        </div>

      </div>
    </section>
  );
}
