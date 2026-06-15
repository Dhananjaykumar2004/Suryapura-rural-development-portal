import { Users, GraduationCap, Wheat, Milestone, QrCode } from "lucide-react";
import { villageStatistics } from "../data";

interface StatisticsProps {
  language?: "hi" | "en";
}

export default function Statistics({ language = "hi" }: StatisticsProps) {
  // Map icons to statistical elements
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case "Users":
        return <Users className="w-6 h-6 text-emerald-600" />;
      case "GraduationCap":
        return <GraduationCap className="w-6 h-6 text-amber-600" />;
      case "Wheat":
        return <Wheat className="w-6 h-6 text-amber-700" />;
      case "TrendingUp":
        return <Milestone className="w-6 h-6 text-blue-600" />;
      case "QrCode":
        return <QrCode className="w-6 h-6 text-purple-600" />;
      default:
        return <Users className="w-6 h-6 text-emerald-600" />;
    }
  };

  // Add realistic targets to draw progress bars representing real developer craft
  const getProgressTarget = (id: string) => {
    switch (id) {
      case "stat-1": return { current: 4850, target: 5000, label: language === "hi" ? "लक्ष्य: 5,000" : "Target: 5,000" };
      case "stat-2": return { current: 92.4, target: 100, label: language === "hi" ? "लक्ष्य: 100% साक्षरता" : "Target: 100% Lit." };
      case "stat-3": return { current: 1240, target: 1500, label: language === "hi" ? "लक्ष्य: 1,500 किसान" : "Target: 1,500 Farmers" };
      case "stat-4": return { current: 38, target: 45, label: language === "hi" ? "लक्ष्य: 45 किमी" : "Target: 45 km" };
      case "stat-5": return { current: 4620, target: 4850, label: language === "hi" ? "लक्ष्य: 100% कवरेज" : "Target: 100% IDs" };
      default: return { current: 80, target: 100, label: language === "hi" ? "संतोषजनक" : "Satisfactory" };
    }
  };

  return (
    <section id="statistics" className="py-12 bg-amber-50/40 border-b border-amber-900/5 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <span className="text-xs uppercase tracking-widest font-bold text-amber-800 bg-amber-100 px-3 py-1 rounded">
            {language === "hi" ? "सांख्यिकी डेटा" : "Statistical Indicators"}
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-950 mt-3 text-glow">
            {language === "hi" ? "सूर्यपुरा विकास यात्रा: मुख्य सांख्यिकी आंकड़े" : "Suryapura Development Journey: Key Analytics"}
          </h2>
          <p className="text-slate-600 text-sm mt-2">
            {language === "hi" 
              ? "ग्राम पंचायत द्वारा संकलित वास्तविक समय के आंकड़े। ये आंकड़े गाँव की विकास प्रगति, डिजिटल साक्षरता और किसान सशक्तिकरण की जीवंत तस्वीर प्रस्तुत करते हैं।"
              : "Real-time key statistics compiled directly from our digitised registers, outlining village growth, total literacy index, and agrarian digital adoption."}
          </p>
        </div>

        {/* Numbers Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
          {villageStatistics.map((stat) => {
            const progress = getProgressTarget(stat.id);
            const percentage = Math.min(100, (progress.current / progress.target) * 100);

            return (
              <div 
                key={stat.id}
                className="bg-white rounded-xl p-5 border border-amber-900/10 hover:border-amber-600/30 shadow-xs hover:shadow-md transition-all duration-300 flex flex-col justify-between group relative overflow-hidden"
              >
                {/* Decorative Earthy Edge-Bar */}
                <div className="absolute top-0 left-0 right-0 h-[3px] bg-amber-500/15 group-hover:bg-amber-600 transition-all"></div>

                <div className="space-y-4">
                  {/* Icon & Details */}
                  <div className="flex items-center justify-between">
                    <div className="p-2.5 bg-slate-50 rounded-lg group-hover:bg-amber-50 group-hover:scale-105 transition-all">
                      {getIcon(stat.icon)}
                    </div>
                    <span className="text-[10px] bg-slate-100 text-slate-700 font-bold px-1.5 py-0.5 rounded uppercase tracking-wider font-mono">
                      {language === "hi" ? "सत्यापित" : "Verified"}
                    </span>
                  </div>

                  <div>
                    {/* Primary Large Count */}
                    <div className="flex items-baseline">
                      <span className="text-3xl font-extrabold text-slate-900 tracking-tight font-sans">
                        {stat.value}
                      </span>
                      <span className="text-xs font-bold text-slate-500 ml-1">
                        {language === "hi" ? stat.suffix : stat.suffix.replace("नागरिक", " Citizens").replace("आईडी", " IDs").replace("किमी", " km")}
                      </span>
                    </div>

                    <h3 className="text-sm font-semibold text-slate-900 mt-1">
                      {language === "hi" ? stat.labelHindi : stat.label.split(" (")[0]}
                    </h3>
                    <p className="text-[11px] text-slate-400 font-medium tracking-tight">
                      {language === "hi" ? stat.label : stat.label}
                    </p>
                  </div>
                </div>

                {/* Craft Progress Gauge */}
                <div className="mt-5 pt-4 border-t border-slate-100 text-left">
                  <div className="flex justify-between items-center text-[10px] text-slate-500 mb-1 font-medium">
                    <span>{progress.label}</span>
                    <span className="font-mono">{Math.round(percentage)}%</span>
                  </div>
                  <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-emerald-600 rounded-full transition-all duration-500"
                      style={{ width: `${percentage}%` }}
                    ></div>
                  </div>
                  <p className="text-[11px] text-slate-500 mt-2 font-light leading-snug">
                    {language === "hi" ? stat.descriptionHindi : stat.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
