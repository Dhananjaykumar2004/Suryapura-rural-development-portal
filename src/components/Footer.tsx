import React from "react";
import { Landmark, Mail, Phone, MapPin, Heart } from "lucide-react";

interface FooterProps {
  onNavigate: (sectionId: string) => void;
  language?: "hi" | "en";
}

export default function Footer({ onNavigate, language = "hi" }: FooterProps) {
  const handleScroll = (id: string) => {
    onNavigate(id);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <footer className="bg-stone-900 text-stone-300 pt-16 pb-8 border-t border-amber-950/20 font-sans text-left">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-12 gap-8 pb-12 border-b border-stone-800">
        
        {/* Brand sector (left 4 columns) */}
        <div className="md:col-span-4 space-y-4">
          <div className="flex items-center space-x-3 cursor-pointer" onClick={() => handleScroll("home")}>
            <div className="bg-amber-600 p-2 rounded-lg text-white">
              <Landmark className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-extrabold text-white text-base tracking-tight leading-tight">
                {language === "hi" ? "सूर्यपुरा विकास" : "Suryapura Portal"}
              </h3>
              <p className="text-[10px] text-stone-500 uppercase font-bold">
                {language === "hi" ? "Suryapura Gram Development" : "Suryapura Rural Development"}
              </p>
            </div>
          </div>

          <p className="text-xs text-stone-405 text-stone-400 font-light leading-relaxed">
            {language === "hi" 
              ? "डिजिटल भारत पहल के तहत सूर्यपुरा ग्राम पंचायत का आधिकारिक नागरिक सूचना व ई-गवर्नेंस सेवा केंद्र। हम न्यूनतम कागजी कार्रवाई और अधिकतम नागरिक सुख-सुविधाओं के प्रति प्रतिबद्ध हैं।"
              : "The official citizen information hub for the Suryapura Gram Panchayat under the Digital India Initiative, committed to minimized bureaucracy and maximized public welfare utilities."}
          </p>

          <div className="bg-stone-800 p-3 rounded-lg border border-stone-700/50 text-[11px] text-stone-400 space-y-1">
            <span className="font-bold text-amber-500 block uppercase tracking-wider text-[10px]">
              {language === "hi" ? "नागरिक सूचना:" : "Citizen Alert Board:"}
            </span>
            <p>
              {language === "hi" 
                ? "वार्ड २ पेयजल पाइपलाइन सुधार पूरा हो चुका है। वर्तमान में स्ट्रीट लाइट रोटेशन की जांच सामान्य है।" 
                : "Water pipeline service in Ward Block 2 is fully restored. Automated solar illumination grids show optimal operational telemetry."}
            </p>
          </div>
        </div>

        {/* Sitemap links (center 4 columns) */}
        <div className="md:col-span-4 space-y-4 md:pl-8">
          <h4 className="font-extrabold text-white text-xs uppercase tracking-widest border-l-2 border-amber-500 pl-3">
            {language === "hi" ? "त्वरित लिंक्स" : "System Sitemap"}
          </h4>
          <ul className="grid grid-cols-2 gap-2 text-xs font-semibold">
            <li>
              <button onClick={() => handleScroll("home")} className="hover:text-amber-500 transition-colors cursor-pointer">
                {language === "hi" ? "मुख्यपृष्ठ (Home)" : "Home"}
              </button>
            </li>
            <li>
              <button onClick={() => handleScroll("statistics")} className="hover:text-amber-500 transition-colors cursor-pointer">
                {language === "hi" ? "ग्राम आंकड़े" : "Census Stats"}
              </button>
            </li>
            <li>
              <button onClick={() => handleScroll("initiatives")} className="hover:text-amber-500 transition-colors cursor-pointer">
                {language === "hi" ? "विकास कार्य" : "Key Initiatives"}
              </button>
            </li>
            <li>
              <button onClick={() => handleScroll("education")} className="hover:text-amber-500 transition-colors cursor-pointer">
                {language === "hi" ? "स्मार्ट शिक्षा" : "Smart Schools"}
              </button>
            </li>
            <li>
              <button onClick={() => handleScroll("farmers")} className="hover:text-amber-500 transition-colors cursor-pointer">
                {language === "hi" ? "किसान सहायता" : "Farmer Hub"}
              </button>
            </li>
            <li>
              <button onClick={() => handleScroll("infrastructure")} className="hover:text-amber-500 transition-colors cursor-pointer">
                {language === "hi" ? "बुनियादी ढांचा" : "Asset Grid"}
              </button>
            </li>
            <li>
              <button onClick={() => handleScroll("panchayat")} className="hover:text-amber-500 transition-colors cursor-pointer">
                {language === "hi" ? "पंचायत खिड़की" : "Digital Panchayat"}
              </button>
            </li>
            <li>
              <button onClick={() => handleScroll("social-media")} className="hover:text-amber-500 transition-colors cursor-pointer">
                {language === "hi" ? "सोशल प्रोमो" : "Social Share"}
              </button>
            </li>
          </ul>
        </div>

        {/* Contact info (right 4 columns) */}
        <div className="md:col-span-4 space-y-4">
          <h4 className="font-extrabold text-white text-xs uppercase tracking-widest border-l-2 border-amber-500 pl-3">
            {language === "hi" ? "संपर्क सूत्र" : "Official Contacts"}
          </h4>
          
          <ul className="space-y-2.5 text-xs">
            <li className="flex items-start space-x-3 text-stone-400">
              <MapPin className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
              <span>
                {language === "hi" 
                  ? "ग्राम पंचायत मुख्यालय, पुराना तालाब रोड, वार्ड सं. ३, सूर्यपुरा, पिन - ४८२००१, भारत" 
                  : "Gram Panchayat Headquarters, Ward Block 3, Tallab Marg, Suryapura, PIN-482001, India"}
              </span>
            </li>
            <li className="flex items-center space-x-3 text-stone-400">
              <Phone className="w-4 h-4 text-emerald-500" />
              <span>
                {language === "hi" 
                  ? "हेल्पलाइन: +91 7421-298300 (सुबह १० - शाम ५)" 
                  : "Helpline: +91 7421-298300 (10 AM - 5 PM)"}
              </span>
            </li>
            <li className="flex items-center space-x-3 text-stone-400">
              <Mail className="w-4 h-4 text-blue-500" />
              <span>vikas@suryapura.gov.in</span>
            </li>
          </ul>
        </div>

      </div>

      {/* Extreme Footer Notice row */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 flex flex-col sm:flex-row items-center justify-between text-[11px] text-stone-500 gap-4">
        <p className="leading-relaxed">
          &copy; {language === "hi" 
            ? "२०२६ सूर्यपुरा ग्राम पंचायत प्रशासनिक पोर्टल। सर्वाधिकार सुरक्षित।" 
            : "2026 Gram Panchayat Suryapura Digital Secretariat. All rights reserved."}
        </p>
        
        <div className="flex flex-col sm:flex-row items-center gap-3 font-semibold text-stone-400">
          <div className="flex items-center space-x-1">
            <span>{language === "hi" ? "आत्मनिर्भर भारत" : "Empowered for a modern sustainable India"}</span>
            <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500 shrink-0" />
          </div>
          <span className="hidden sm:inline text-stone-700">|</span>
          <span className="text-amber-500 font-bold tracking-wide">Designed &amp; Developed by Dhananjay Yadav</span>
        </div>
      </div>
    </footer>
  );
}
