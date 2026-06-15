import React from "react";
import { Zap, Sun, Wifi, ShieldCheck, MapPin, Milestone } from "lucide-react";

interface InfrastructureProps {
  language?: "hi" | "en";
}

export default function Infrastructure({ language = "hi" }: InfrastructureProps) {
  const infraItems = [
    {
      id: "inf-1",
      titleHindi: "हर-मौसम पक्की सड़कें",
      title: "All-Weather Paved Linkways",
      metricHindi: "३८ किमी विकसित मार्ग",
      metricEn: "38 km Paved Highways",
      percentage: 100,
      descriptionHindi: "गाँव के अंतिम घर को तहसील मुख्यालय और राष्ट्रीय राजमार्ग से जोड़ने वाली शत-प्रतिशत पक्की सड़कें। मुख्य मंडियों तक जाना हुआ सुगम।",
      descriptionEn: "All-weather asphalt roads linking every home safely to the main marketplace and central state highway systems.",
      image: "https://images.unsplash.com/photo-1589136777351-fdc9c9400c73?q=80&w=600",
      icon: Milestone,
      color: "border-amber-500 text-amber-800 bg-amber-50"
    },
    {
      id: "inf-2",
      titleHindi: "शुद्ध पेय जल - नल जल योजना",
      title: "Tap Water Micro-Grid",
      metricHindi: "95% परिवारों में कनेक्शन",
      metricEn: "95% Households Integrated",
      percentage: 95,
      descriptionHindi: "स्वच्छ पेयजल आपूर्ति हेतु १०,००० लीटर क्षमता के सामुदायिक सौर जल शोधन संयंत्र एवं सीधे घरों तक सुरक्षित पाइप सुविधा।",
      descriptionEn: "10,000-liter centralized solar water filtration plant and seamless pipes feeding safe drinking water directly into houses.",
      image: "https://images.unsplash.com/photo-1473116763269-25541579ffbe?q=80&w=600",
      icon: ShieldCheck,
      color: "border-blue-500 text-blue-800 bg-blue-50"
    },
    {
      id: "inf-3",
      titleHindi: "सौर सड़क बत्तियां",
      title: "Off-Grid Solar Light Network",
      metricHindi: "110+ सौर खम्भे सक्रिय",
      metricEn: "110+ Automated Poles",
      percentage: 91,
      descriptionHindi: "बिजली कटौती से पूरी राहत। गली-चौराहों पर सामुदायिक सौर लाइट्स जो सूर्यास्त होते ही स्व-संवेदक (automatic) मोड में उजाला बिखेरती हैं।",
      descriptionEn: "Never face load-shedding. Robust grid-independent lights on alleys equipped with daylight sensors for absolute safety.",
      image: "https://images.unsplash.com/photo-1509391366360-2e959784a276?q=80&w=600",
      icon: Sun,
      color: "border-yellow-500 text-yellow-800 bg-yellow-50"
    },
    {
      id: "inf-4",
      titleHindi: "भारतनेट हाई-स्पीड ब्रॉडबैंड",
      title: "BharatNet Public Wi-Fi Mesh",
      metricHindi: "१०० एमबीपीएस स्पीड",
      metricEn: "100 Mbps Active Speed",
      percentage: 84,
      descriptionHindi: "ग्राम पंचायत भवन और विद्यालय परिसर में ३०० मीटर के दायरे में डिजिटल शिक्षा और बैंकिंग हेतु निःशुल्क वाई-फाई हॉटस्पॉट नेटवर्क क्रियाशील।",
      descriptionEn: "High bandwidth free hotspots within 300 meters of public schools and panchayat blocks powering digital schooling.",
      image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=600",
      icon: Wifi,
      color: "border-emerald-500 text-emerald-800 bg-emerald-50"
    }
  ];

  return (
    <section id="infrastructure" className="py-16 bg-amber-50/40 border-b border-amber-900/5 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-12 text-left">
          <span className="text-xs uppercase tracking-widest font-extrabold text-blue-800 bg-blue-100 px-3 py-1 rounded">
            {language === "hi" ? "बुनियादी ढांचा" : "Rural Infrastructure"}
          </span>
          <h2 className="text-3xl font-bold text-slate-950 mt-3 text-center">
            {language === "hi" ? "ग्राम पुनर्निर्माण: सूर्यपुरा बुनियादी ढांचा और ऊर्जा" : "Suryapura Master-Plan: Infrastructure & Energy Core"}
          </h2>
          <p className="text-slate-605 text-slate-600 text-sm mt-2 text-center">
            {language === "hi" 
              ? "एक आदर्श गाँव की रीढ़ उसका सुदृढ़ ढांचा है। हमने पक्की सड़कों, स्वच्छ पाइप जल, अटूट सौर ग्रिड एवं तेज भारतनेट ब्रॉडबैंड को हकीकत बनाया है।"
              : "Rebuilding our village from the grassroots, equipping physical links, high capacitance solar networks, and stable fiber-to-the-home links."}
          </p>
        </div>

        {/* Info Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left animate-fade-in">
          {infraItems.map((item) => {
            const Icon = item.icon;
            return (
              <div 
                key={item.id}
                className="bg-white rounded-2xl border border-slate-200/80 overflow-hidden hover:shadow-lg transition-all duration-300 grid grid-cols-1 sm:grid-cols-12 gap-0"
              >
                {/* Horizontal side image */}
                <div className="sm:col-span-4 relative h-48 sm:h-auto min-h-[160px]">
                  <img 
                    src={item.image} 
                    alt={language === "hi" ? item.titleHindi : item.title} 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  {/* Decorative mappin indicator overlay */}
                  <div className="absolute top-3 left-3 bg-slate-900/70 p-1.5 rounded-full text-white">
                    <MapPin className="w-4 h-4 text-amber-500" />
                  </div>
                </div>

                {/* Info block side */}
                <div className="sm:col-span-8 p-6 flex flex-col justify-between">
                  <div className="space-y-3">
                    <div className="flex items-center space-x-2.5">
                      <div className={`p-1.5 rounded-lg border border-solid ${item.color}`}>
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="font-extrabold text-slate-900 text-sm sm:text-base leading-tight">
                          {language === "hi" ? item.titleHindi : item.title}
                        </h3>
                        <span className="text-[10px] text-slate-400 font-bold block">
                          {language === "hi" ? item.title : item.titleHindi}
                        </span>
                      </div>
                    </div>

                    <p className="text-xs text-slate-600 leading-relaxed font-light">
                      {language === "hi" ? item.descriptionHindi : item.descriptionEn}
                    </p>
                  </div>

                  {/* Progress panel representing exact completeness */}
                  <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between">
                    <div className="flex-1 mr-4">
                      <div className="flex justify-between items-center text-[10px] text-slate-500 mb-1 font-bold">
                        <span>{language === "hi" ? "कार्य पूर्ण स्थिति (Completion):" : "Project Progress Index:"}</span>
                        <span>{item.percentage}%</span>
                      </div>
                      <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-slate-800 rounded-full"
                          style={{ width: `${item.percentage}%` }}
                        ></div>
                      </div>
                    </div>
                    <span className="bg-amber-100 text-amber-900 text-[10px] font-extrabold py-1 px-2.5 rounded shadow-xs shrink-0 inline-block font-mono">
                      {language === "hi" ? item.metricHindi : item.metricEn}
                    </span>
                  </div>

                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
