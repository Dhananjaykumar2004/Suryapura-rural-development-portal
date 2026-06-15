import React, { useState } from "react";
import { GraduationCap, Award, BookOpen, Search, UserCheck, ArrowRight, Star } from "lucide-react";
import { scholarshipList, studentAchievements } from "../data";

interface EducationProps {
  language?: "hi" | "en";
}

export default function Education({ language = "hi" }: EducationProps) {
  const [attendance, setAttendance] = useState<number>(85);
  const [level, setLevel] = useState<string>("8-12");
  const [isFemale, setIsFemale] = useState<boolean>(true);
  const [eligibleCount, setEligibleCount] = useState<number | null>(null);
  const [eligibleList, setEligibleList] = useState<any[]>([]);

  const handleCheckEligibility = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Check match criteria
    const matches: any[] = [];
    
    if (isFemale && attendance >= 75 && level === "8-12") {
      matches.push(scholarshipList[0]); // Balika Utthan
    }
    
    if (level === "Technical/Higher") {
      matches.push(scholarshipList[1]); // Digital Yuva
      matches.push(scholarshipList[2]); // Ambedkar Agriculture
    } else if (level === "8-12" && attendance >= 85) {
      matches.push({
        id: "sch-gold",
        name: "Gram Panchayat Merit Gold Medal",
        nameHindi: "ग्राम पंचायत मेधावी स्वर्ण पदक",
        benefit: "₹5,000 cash grant & certificate of qualification",
        benefitHindi: "₹5,000 नकद पुरस्कार एवं योग्यता प्रमाण पत्र",
        eligibility: "High school scholars with outstanding monthly participation indexes.",
        eligibilityHindi: "उत्कृष्ट उपस्थिति और योग्यता वाले उच्च विद्यालय के छात्र।"
      });
    }

    setEligibleList(matches);
    setEligibleCount(matches.length);
  };

  return (
    <section id="education" className="py-16 bg-amber-50/20 border-b border-amber-900/5 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs uppercase tracking-widest font-extrabold text-amber-800 bg-amber-100 px-3 py-1 rounded">
            {language === "hi" ? "स्मार्ट शिक्षा" : "Smart Rural Education"}
          </span>
          <h2 className="text-3xl font-bold text-slate-950 mt-3">
            {language === "hi" ? "ज्ञानोदय मिशन: सूर्यपुरा स्मार्ट शिक्षा क्रांति" : "Mission Gyanodaya: Suryapura Smart Education"}
          </h2>
          <p className="text-slate-600 text-sm mt-2">
            {language === "hi" 
              ? "गाँव की बेटियों और बेटों को आधुनिक शिक्षा प्रदान करने हेतु स्थापित स्मार्ट स्कूल नेटवर्क, डिजिटल पुस्तकालय और छात्रवृत्ति सहायता प्रणालियाँ।"
              : "Bridging the regional digital schooling gap. Fully interactive projectors, modern village level libraries, and direct high-merit financial grants."}
          </p>
        </div>

        {/* 1. School Enrollment Indicators Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-xs text-left">
            <div className="flex items-center space-x-3 mb-4">
              <div className="p-2.5 bg-amber-100 text-amber-800 rounded-lg">
                <BookOpen className="w-5 h-5" />
              </div>
              <h3 className="text-sm font-extrabold uppercase text-slate-400">
                {language === "hi" ? "कुल प्राथमिक नामांकन" : "Total Primary Enrollment"}
              </h3>
            </div>
            <div className="flex items-baseline space-x-1.5">
              <span className="text-3xl font-extrabold text-slate-900">३४०</span>
              <span className="text-xs text-slate-500 font-bold">
                {language === "hi" ? "छात्र (सक्रिय)" : "Active Students"}
              </span>
            </div>
            <p className="text-xs text-emerald-700 font-bold mt-2 flex items-center space-x-1">
              <span>{language === "hi" ? "● शत-प्रतिशत वार्षिक उपस्थिति दर" : "● 100% Annual School Retention index"}</span>
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-xs text-left">
            <div className="flex items-center space-x-3 mb-4">
              <div className="p-2.5 bg-emerald-100 text-emerald-800 rounded-lg">
                <Award className="w-5 h-5" />
              </div>
              <h3 className="text-sm font-extrabold uppercase text-slate-400">
                {language === "hi" ? "डिजिटल प्रोजेक्टर क्लास" : "Projector Classrooms"}
              </h3>
            </div>
            <div className="flex items-baseline space-x-1.5">
              <span className="text-3xl font-extrabold text-slate-900">१००%</span>
              <span className="text-xs text-slate-500 font-bold">
                {language === "hi" ? "कवरेज" : "Total Coverage"}
              </span>
            </div>
            <p className="text-xs text-slate-500 mt-2">
              {language === "hi" 
                ? "सभी कक्षाओं में ऑनलाइन विजुअल बोर्ड और वाई-फाई उपलब्ध।" 
                : "Active digital panels & continuous optical fiber in all schools."}
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-xs text-left">
            <div className="flex items-center space-x-3 mb-4">
              <div className="p-2.5 bg-blue-100 text-blue-800 rounded-lg">
                <UserCheck className="w-5 h-5" />
              </div>
              <h3 className="text-sm font-extrabold uppercase text-slate-400">
                {language === "hi" ? "उच्चतर माध्यमिक स्कूल" : "Senior Secondary Girls"}
              </h3>
            </div>
            <div className="flex items-baseline space-x-1.5">
              <span className="text-3xl font-extrabold text-slate-900">१६०+</span>
              <span className="text-xs text-slate-500 font-bold">
                {language === "hi" ? "छात्राएं नामांकित" : "Girls Registered"}
              </span>
            </div>
            <p className="text-xs text-emerald-650 mt-2 text-emerald-700 font-medium">
              {language === "hi" 
                ? "निःशुल्क साइकिल योजना के तहत ४५ नई साइकिलें वितरित।" 
                : "45 high-quality commute cycles distributed gratuitously."}
            </p>
          </div>
        </div>

        {/* 2. Interactive Area: Scholarship Checker & Listed Schemes */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12">
          
          {/* Eligibility Calculator Panel */}
          <div className="lg:col-span-5 bg-white p-6 rounded-xl border border-amber-900/10 shadow-md">
            <div className="flex items-center space-x-2 text-amber-800 mb-4 text-left p-0">
              <GraduationCap className="w-5 h-5 text-amber-600" />
              <h3 className="font-bold text-[15px] uppercase tracking-wide">
                {language === "hi" ? "छात्रवृत्ति पात्रता कैलकुलेटर" : "Scholarship Eligibility evaluation"}
              </h3>
            </div>
            
            <form onSubmit={handleCheckEligibility} className="space-y-4 text-left text-xs text-slate-700">
              
              {/* Gender Radio */}
              <div>
                <label className="block font-semibold text-slate-600 mb-1.5">
                  {language === "hi" ? "विद्यार्थी का लिंग" : "Scholar Gender"}
                </label>
                <div className="flex space-x-4">
                  <label className="flex items-center space-x-2 cursor-pointer">
                    <input 
                      type="radio" 
                      name="isFemale" 
                      checked={isFemale} 
                      onChange={() => setIsFemale(true)}
                      className="text-amber-800 focus:ring-amber-500" 
                    />
                    <span>{language === "hi" ? "छात्रा (Female Student)" : "Female Scholar"}</span>
                  </label>
                  <label className="flex items-center space-x-2 cursor-pointer">
                    <input 
                      type="radio" 
                      name="isFemale" 
                      checked={!isFemale}
                      onChange={() => setIsFemale(false)}
                      className="text-amber-800 focus:ring-amber-500" 
                    />
                    <span>{language === "hi" ? "छात्र (Male Student)" : "Male Scholar"}</span>
                  </label>
                </div>
              </div>

              {/* Study Level */}
              <div>
                <label className="block font-semibold text-slate-600 mb-1">
                  {language === "hi" ? "वर्तमान कक्षा स्तर" : "Current Grade/Level"}
                </label>
                <select 
                  value={level}
                  onChange={(e) => setLevel(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 py-2.5 px-3 rounded-lg focus:outline-none focus:ring-1 focus:ring-amber-500 font-sans"
                >
                  <option value="1-7">{language === "hi" ? "कक्षा १ से ७ (Primary)" : "Grade 1 to 7 (Primary)"}</option>
                  <option value="8-12">{language === "hi" ? "कक्षा ८ से १२ (High School)" : "Grade 8 to 12 (High School)"}</option>
                  <option value="Technical/Higher">{language === "hi" ? "उच्च / तकनीकी संस्थान" : "High School Polytechnic / College"}</option>
                </select>
              </div>

              {/* Attendance Range slider */}
              <div>
                <div className="flex justify-between font-semibold text-slate-600 mb-1">
                  <span>{language === "hi" ? "स्कूल उपस्थिति दर" : "Academic Attendance Rate"}</span>
                  <span className="text-amber-800 font-bold font-mono">{attendance}%</span>
                </div>
                <input 
                  type="range" 
                  min="50" 
                  max="100" 
                  value={attendance}
                  onChange={(e) => setAttendance(parseInt(e.target.value))}
                  className="w-full text-amber-700 bg-slate-100 rounded-lg appearance-none h-2 cursor-pointer accent-amber-700"
                />
                <span className="text-[10px] text-slate-400">
                  {language === "hi" 
                    ? "नोट: छात्रवृत्ति अनुदानों के लिए ७५% या ऊपर उपस्थिति अनिवार्य है।" 
                    : "Mandatory Parameter: Over 75% attendance is required for registered local schemes."}
                </span>
              </div>

              <button 
                type="submit"
                className="w-full bg-amber-800 hover:bg-amber-900 text-white font-bold py-3 rounded-lg transition-colors cursor-pointer text-center flex items-center justify-center space-x-2"
              >
                <span>{language === "hi" ? "पात्रता जाँचें" : "Evaluate Eligibility"}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>

            {/* Results Output Block */}
            {eligibleCount !== null && (
              <div className="mt-5 p-4 bg-emerald-50 rounded-lg border border-emerald-200 text-left animate-fade-in">
                <h4 className="text-xs font-bold text-emerald-950 flex items-center mb-2">
                  <Star className="w-4 h-4 text-emerald-600 mr-1.5" />
                  <span>
                    {language === "hi" 
                      ? `बधाई हो! आप ${eligibleCount} योजनाओं के पात्र हैं` 
                      : `Excellent! You are eligible for ${eligibleCount} registered grant(s)`}
                  </span>
                </h4>
                
                {eligibleList.length > 0 ? (
                  <div className="space-y-3">
                    {eligibleList.map((sch) => (
                      <div key={sch.id} className="border-l-2 border-emerald-500 pl-3">
                        <span className="text-xs font-bold text-slate-900 block">
                          {language === "hi" ? sch.nameHindi : sch.name}
                        </span>
                        <span className="text-[11px] text-slate-600 block">
                          {language === "hi" ? sch.benefitHindi : sch.benefit}
                        </span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-xs text-slate-600">
                    {language === "hi" 
                      ? "आप प्राथमिक सामान्य छात्रवृत्ति के पात्र हैं। अधिक उपस्थिति आपके लाभ को बढ़ा सकती है।" 
                      : "No active high-school scheme matches this filtering. General welfare criteria still apply."}
                  </p>
                )}
              </div>
            )}
          </div>

          {/* Scholarship List Side */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div className="space-y-4">
              <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-2 text-left p-0">
                {language === "hi" ? "पंजीकृत सरकारी छात्रवृत्तियाँ" : "Active Registered Welfare Scholarships"}
              </h3>
              
              {scholarshipList.map((sch) => (
                <div 
                  key={sch.id} 
                  className="bg-white p-4 rounded-xl border border-slate-200/80 hover:border-amber-600/20 text-left flex items-start space-x-4 transition-all"
                >
                  <div className="bg-amber-100 text-amber-900 p-2 rounded-lg font-mono text-xs font-extrabold uppercase">
                    {sch.id}
                  </div>
                  <div className="space-y-1">
                    <h4 className="font-bold text-sm text-slate-950">
                      {language === "hi" ? sch.nameHindi : sch.name}
                    </h4>
                    <p className="text-xs text-emerald-850 text-emerald-800 font-semibold">
                      {language === "hi" ? sch.benefitHindi : sch.benefit}
                    </p>
                    <p className="text-[11px] text-slate-500">
                      {language === "hi" ? sch.eligibilityHindi : sch.eligibility}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 3. Students achievements block */}
        <div className="mt-12 pt-12 border-t border-slate-200">
          <h3 className="text-sm font-bold text-slate-900 uppercase tracking-widest text-center mb-8">
            {language === "hi" ? "मेधावी छात्र उपलब्धियां" : "Inspiring Student Accomplishments"}
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {studentAchievements.map((ach) => (
              <div 
                key={ach.id} 
                className="bg-white rounded-xl p-5 border border-slate-200/80 hover:shadow-md transition-all text-center flex flex-col items-center space-y-3 animate-fade-in"
              >
                <img 
                  src={ach.image} 
                  alt={ach.studentName} 
                  className="w-16 h-16 rounded-full object-cover border-2 border-amber-600 shadow-sm"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <h4 className="font-bold text-sm text-slate-950">
                    {language === "hi" ? ach.studentNameHindi : ach.studentName}
                  </h4>
                  <p className="text-[10px] text-amber-800 font-semibold uppercase">
                    {language === "hi" ? ach.achievementHindi : ach.achievement.split(":")[0]}
                  </p>
                  <p className="text-[11px] text-slate-500 mt-2 leading-relaxed italic">
                    "{language === "hi" ? ach.achievementHindi : ach.achievement}"
                  </p>
                </div>
                <span className="text-[10px] font-mono font-bold bg-slate-100 text-slate-500 py-0.5 px-2 rounded-full">
                  {language === "hi" ? "रजिस्ट्री वर्ष" : "Batch Year"}: {ach.year}
                </span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
