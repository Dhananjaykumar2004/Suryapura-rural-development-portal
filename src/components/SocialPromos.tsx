import React, { useState } from "react";
import { Share2, ThumbsUp, Send, Check, Bookmark, Heart, Award, Eye } from "lucide-react";
import { promotionalSocialPosts } from "../data";

interface SocialPromosProps {
  language?: "hi" | "en";
}

export default function SocialPromos({ language = "hi" }: SocialPromosProps) {
  const [likesState, setLikesState] = useState<Record<string, number>>({
    "post-1": 342,
    "post-2": 512
  });
  const [hasLiked, setHasLiked] = useState<Record<string, boolean>>({});
  const [sharesCount, setSharesCount] = useState<Record<string, number>>({
    "post-1": 88,
    "post-2": 145
  });
  const [showSharedMsg, setShowSharedMsg] = useState<string | null>(null);

  const handleLike = (id: string) => {
    if (hasLiked[id]) {
      setLikesState({ ...likesState, [id]: likesState[id] - 1 });
      setHasLiked({ ...hasLiked, [id]: false });
    } else {
      setLikesState({ ...likesState, [id]: likesState[id] + 1 });
      setHasLiked({ ...hasLiked, [id]: true });
    }
  };

  const handleShare = (id: string, name: string) => {
    setSharesCount({ ...sharesCount, [id]: sharesCount[id] + 1 });
    setShowSharedMsg(id);
    setTimeout(() => {
      setShowSharedMsg(null);
    }, 2500);
  };

  return (
    <section id="social-media" className="py-16 bg-white border-b border-amber-900/5 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Headings */}
        <div className="text-center max-w-3xl mx-auto mb-12 text-left">
          <span className="text-xs uppercase tracking-widest font-extrabold text-blue-800 bg-blue-100 px-3 py-1 rounded">
            {language === "hi" ? "सोशल मीडिया और प्रचार" : "Social Broadcast & Promos"}
          </span>
          <h2 className="text-3xl font-bold text-slate-950 mt-3 text-center">
            {language === "hi" ? "साझा करें विकास की गाथा: व्हाट्सप्प/फेसबुक कार्ड्स" : "Broadcast the local development story"}
          </h2>
          <p className="text-slate-650 text-slate-650 text-slate-600 text-sm mt-3 text-center">
            {language === "hi" 
              ? "ये दो कार्ड विशेष रूप से ग्रामीण समाचार साझाकरण और सोशल नेटवर्क संवर्धन के लिए बनाए गए हैं। नागरिक इन्हें डाउनलोड करके डिजिटल क्रांति के गवाह बन सकते हैं।"
              : "Bespoke social sharecards formatted for native mobile sharing. Enable our citizens to download, verify, and broadcast administrative successes and timelines."}
          </p>
        </div>

        {/* 2 Cards layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {promotionalSocialPosts.map((post) => {
            const isPostLiked = hasLiked[post.id];
            
            return (
              <div 
                key={post.id}
                className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex flex-col justify-between hover:shadow-md transition-shadow text-left"
              >
                
                {/* 1. Header with metadata */}
                <div className="p-4 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
                  <div className="flex items-center space-x-3">
                    {/* Tiny state emblem icon profile */}
                    <div className="w-9 h-9 bg-amber-800 text-white rounded-full flex items-center justify-center font-bold text-xs uppercase shadow">
                      {language === "hi" ? "स.पु." : "SY"}
                    </div>
                    <div>
                      <h4 className="font-bold text-xs text-slate-900">
                        {language === "hi" ? (post.author.includes("Officer") ? "श्री देवव्रत सिंह, जिला शिक्षा अधिकारी" : "सूर्यपुरा ग्राम विकास प्राधिकरण") : post.author}
                      </h4>
                      <div className="flex items-center space-x-1 text-[10px] text-slate-405 text-slate-400">
                        <span>{language === "hi" ? post.date.replace("June 10", "१० जून").replace("June 14", "१४ जून") : post.date}</span>
                        <span>•</span>
                        <span className="text-emerald-700 font-bold uppercase">
                          {language === "hi" ? post.badge.split(" (")[0] : post.badge.split(" (")[1]?.replace(")", "") || post.badge}
                        </span>
                      </div>
                    </div>
                  </div>

                  <span className="bg-slate-200/60 text-slate-705 text-slate-700 text-[10px] font-bold py-0.5 px-2 rounded-full font-mono uppercase">
                    {language === "hi" ? "प्रशासकीय" : "Official Release"}
                  </span>
                </div>

                {/* 2. Image Graphic */}
                <div className="relative h-56 w-full overflow-hidden bg-slate-900 border-b border-slate-100">
                  <img 
                    src={post.image} 
                    alt={language === "hi" ? post.titleHindi : post.title} 
                    className="w-full h-full object-cover brightness-[0.7] hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  {/* Embedded Text overlay */}
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950 via-slate-950/70 to-transparent p-4 text-white">
                    <span className="bg-amber-500 text-amber-955 text-amber-950 text-[9px] font-extrabold px-1.5 py-0.5 rounded uppercase tracking-wider mb-2 inline-block font-mono">
                      {language === "hi" ? "#सूर्यपुरा_डिजिटल_मिशन_२०२६" : "#SuryapuraDigital2026"}
                    </span>
                    <h3 className="text-sm font-bold leading-snug drop-shadow">
                      {language === "hi" ? post.titleHindi : post.title}
                    </h3>
                  </div>
                </div>

                {/* 3. Text Message area */}
                <div className="p-5 space-y-3 flex-1 flex flex-col justify-between">
                  <div className="space-y-2">
                    <p className="text-xs text-slate-700 leading-relaxed font-normal">
                      {language === "hi" ? post.bodyHindi : post.body}
                    </p>
                    <p className="text-[10px] text-slate-400 leading-normal italic font-light">
                      "{language === "hi" ? post.body : post.bodyHindi}"
                    </p>
                  </div>

                  {/* 4. Action buttons & counter bar */}
                  <div className="border-t border-slate-100 pt-3.5 space-y-3.5">
                    
                    {/* Metric Counter Row */}
                    <div className="flex items-center justify-between text-[11px] text-slate-400 font-mono">
                      <div className="flex items-center space-x-1.5">
                        <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" />
                        <span>{likesState[post.id]} {language === "hi" ? "पसंद" : "likes"}</span>
                      </div>
                      <div className="flex items-center space-x-3">
                        <span>{sharesCount[post.id]} {language === "hi" ? "साझा" : "shares"}</span>
                        <span className="flex items-center">
                          <Eye className="w-3 h-3 mr-1 text-slate-400" />
                          <span>{language === "hi" ? "१.२K व्यूज" : "1.2K Views"}</span>
                        </span>
                      </div>
                    </div>

                    {/* Interactive Action buttons */}
                    <div className="grid grid-cols-2 gap-2 text-xs">
                      <button
                        onClick={() => handleLike(post.id)}
                        className={`flex items-center justify-center space-x-1.5 py-2.5 rounded-lg border font-bold transition-all cursor-pointer ${
                          isPostLiked 
                            ? "bg-rose-50 border-rose-200 text-rose-600" 
                            : "bg-white border-slate-200 text-slate-600 hover:bg-slate-50"
                        }`}
                      >
                        <ThumbsUp className={`w-4 h-4 ${isPostLiked ? "fill-rose-50" : ""}`} />
                        <span>
                          {isPostLiked 
                            ? (language === "hi" ? "पसंद किया!" : "Liked!") 
                            : (language === "hi" ? "लाइक करें" : "Like")}
                        </span>
                      </button>

                      <button
                        onClick={() => handleShare(post.id, language === "hi" ? post.titleHindi : post.title)}
                        className="flex items-center justify-center space-x-1.5 py-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-bold transition-all cursor-pointer shadow-xs"
                      >
                        <Share2 className="w-4 h-4" />
                        <span>{language === "hi" ? "व्हाट्सप्प शेयर" : "Share"}</span>
                      </button>
                    </div>

                    {/* Share Success Micro feedback */}
                    {showSharedMsg === post.id && (
                      <div className="bg-emerald-50 text-emerald-800 border border-emerald-200 py-1.5 px-3 rounded-lg text-[10px] flex items-center justify-between animate-fade-in font-sans">
                        <span className="font-semibold flex items-center">
                          <Check className="w-3.5 h-3.5 mr-1" />
                          <span>
                            {language === "hi" 
                              ? "साझाकरण लिंक कॉपी की गई! सोशल साझाकरण सफल।" 
                              : "Broadcast URL packet copied to clipboard!"}
                          </span>
                        </span>
                        <span className="text-[9px] font-mono font-bold text-slate-400">
                          {language === "hi" ? "#सत्यप्रमाणित" : "#Verified"}
                        </span>
                      </div>
                    )}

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
