import { 
  Statistic, 
  Initiative, 
  ScholarInfo, 
  Achievement, 
  CropPrice, 
  GovernmentScheme, 
  SuccessStory, 
  SocialMediaPost 
} from "./types";

// 1. Village Statistics (ग्रामीण आंकड़े)
export const villageStatistics: Statistic[] = [
  {
    id: "stat-1",
    label: "कुल जनसंख्या (Population)",
    labelHindi: "कुल जनसंख्या",
    value: "4,850",
    suffix: " नागरिक",
    icon: "Users",
    description: "Suryapura's diverse and progressive citizen body.",
    descriptionHindi: "सूर्यपुरा की प्रगतिशील और एकजुट जनसंख्या।"
  },
  {
    id: "stat-2",
    label: "साक्षरता दर (Literacy Rate)",
    labelHindi: "साक्षरता दर",
    value: "92.4",
    suffix: "%",
    icon: "GraduationCap",
    description: "Reflecting our successful Smart School Mission.",
    descriptionHindi: "स्मार्ट स्कूल मिशन की सफलता का प्रमाण।"
  },
  {
    id: "stat-3",
    label: "पंजीकृत किसान (Farmers Registered)",
    labelHindi: "पंजीकृत किसान",
    value: "1,240",
    suffix: "+",
    icon: "Wheat",
    description: "Farmers empowered with digital soil health cards.",
    descriptionHindi: "किसान जो डिजिटल मृदा स्वास्थ्य कार्ड से जुड़े हैं।"
  },
  {
    id: "stat-4",
    label: "विकसित सड़कें (Roads Developed)",
    labelHindi: "विकसित सड़कें",
    value: "38",
    suffix: " किमी",
    icon: "TrendingUp",
    description: "Fully paved all-weather roads connecting nearby blocks.",
    descriptionHindi: "सभी मौसमों के अनुकूल पक्की और सुरक्षित सड़कें।"
  },
  {
    id: "stat-5",
    label: "डिजिटल आईडी जारी (Digital IDs Issued)",
    labelHindi: "डिजिटल आईडी जारी",
    value: "4,620",
    suffix: " आईडी",
    icon: "QrCode",
    description: "Secure Digital QR Panchayat IDs for direct benefit transfers.",
    descriptionHindi: "प्रत्यक्ष लाभ हस्तांतरण (DBT) हेतु डिजिटल क्यूआर पंचायत कार्ड।"
  }
];

// 2. Village Development Initiatives (विकास पहल)
export const developmentInitiatives: Initiative[] = [
  {
    id: "init-1",
    title: "Smart School Program",
    titleHindi: "स्मार्ट स्कूल कार्यक्रम",
    category: "education",
    description: "Upgrading government primary schools with digital interactive boards, high-speed Wi-Fi, and visual learning aids.",
    descriptionHindi: "डिजिटल इंटरैक्टिव बोर्ड, हाई-स्पीड वाई-फाई और दृश्य-श्रव्य शिक्षण सहायता के साथ सरकारी प्राथमिक विद्यालयों का आधुनिकीकरण।",
    image: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?q=80&w=800",
    icon: "Laptop",
    stats: "2 Full Digital Classrooms Active",
    statsHindi: "2 पूर्ण डिजिटल कक्षाएं सक्रिय"
  },
  {
    id: "init-2",
    title: "Farmer Support Center (Kisan Kendra)",
    titleHindi: "किसान सहायता केंद्र",
    category: "farmers",
    description: "A centralized hub providing real-time crop testing, digital soil quality testing, and dynamic market price updates.",
    descriptionHindi: "वास्तविक समय में फसल परीक्षण, डिजिटल मिट्टी गुणवत्ता जांच और गतिशील मंडी भाव अपडेट प्रदान करने वाला एक केंद्रीकृत केंद्र।",
    image: "https://images.unsplash.com/photo-1592661514330-80a3ef0d6dd9?q=80&w=800",
    icon: "Wheat",
    stats: "1,200+ Soil Cards Issued",
    statsHindi: "1,200+ मृदा स्वास्थ्य कार्ड जारी"
  },
  {
    id: "init-3",
    title: "Digital Panchayat & Services",
    titleHindi: "डिजिटल पंचायत और सेवाएँ",
    category: "panchayat",
    description: "Enabling local citizens to request birth, income, and land certificates online with zero physical queuing.",
    descriptionHindi: "स्थानीय नागरिकों को बिना कतार में लगे जन्म, आय और भूमि प्रमाण पत्र ऑनलाइन प्राप्त करने की सुविधा।",
    image: "https://images.unsplash.com/photo-1607990283143-e81e7a2c93ab?q=80&w=800",
    icon: "FileText",
    stats: "Avg 24hr Processing Time",
    statsHindi: "औसत 24 घंटे प्रोसेसिंग समय"
  },
  {
    id: "init-4",
    title: "Solarized Infrastructure Grid",
    titleHindi: "सौर ऊर्जा ग्रिड बुनियादी ढांचा",
    category: "infrastructure",
    description: "Installing clean, off-grid overhead solar street lights and continuous electricity back-ups across five sub-wards.",
    descriptionHindi: "पांच उप-वार्डों में स्वच्छ, ऑफ-ग्रिड ओवरहेड सोलर स्ट्रीट लाइट और निरंतर बिजली बैक-अप की स्थापना।",
    image: "https://images.unsplash.com/photo-1509391366360-2e959784a276?q=80&w=800",
    icon: "Sun",
    stats: "110 Street Solar Lamps Active",
    statsHindi: "110 स्ट्रीट सोलर लैंप सक्रिय"
  },
  {
    id: "init-5",
    title: "Women & Child Care Clinic",
    titleHindi: "महिला और शिशु स्वास्थ्य क्लिनिक",
    category: "healthcare",
    description: "Equipped with round-the-clock trained auxiliary nurse midwives (ANMs), emergency telemedicine, and free essential medicines.",
    descriptionHindi: "24 घंटे प्रशिक्षित सहायक नर्स मिडवाइव्स (ANMs), आपातकालीन टेलीमेडिसिन और मुफ्त आवश्यक दवाओं से सुसज्जित केंद्र।",
    image: "https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?q=80&w=800",
    icon: "Milestone",
    stats: "24/7 Nurse Presence",
    statsHindi: "24/7 नर्स की उपस्थिति"
  }
];

// 3. Education Section Data
export const scholarshipList: ScholarInfo[] = [
  {
    id: "sch-1",
    name: "Suryapura Balika Utthan Yojana",
    nameHindi: "सूर्यपुरा बालिका उत्थान योजना",
    benefit: "₹10,000 annual education grant & free bicycle",
    benefitHindi: "₹10,000 वार्षिक शिक्षा अनुदान और मुफ्त साइकिल",
    eligibility: "All female students pursuing Grade 8 to 12 with >75% attendance.",
    eligibilityHindi: "कक्षा 8 से 12 तक की सभी छात्राएं जिनकी उपस्थिति >75% है।"
  },
  {
    id: "sch-2",
    name: "Digital Yuva Technical Scholarship",
    nameHindi: "डिजिटल युवा उच्च तकनीकी छात्रवृत्ति",
    benefit: "Free high-performance tablet and study materials",
    benefitHindi: "मुफ्त उच्च प्रदर्शन वाला टैबलेट और अध्ययन सामग्री",
    eligibility: "Students admitted to registered government polytechnics and engineering institutes.",
    eligibilityHindi: "पंजीकृत सरकारी पॉलिटेक्निक और इंजीनियरिंग संस्थानों में प्रवेश पाने वाले छात्र।"
  },
  {
    id: "sch-3",
    name: "Dr. B.R. Ambedkar Krishi Protsahan",
    nameHindi: "डॉ. बी.आर. अम्बेडकर कृषि प्रोत्साहन",
    benefit: "₹8,000 per year supporting agricultural sciences",
    benefitHindi: "कृषि विज्ञान की पढ़ाई के लिए ₹8,000 प्रति वर्ष",
    eligibility: "Students resident in Suryapura studying higher agricultural/horticultural courses.",
    eligibilityHindi: "सूर्यपुरा के निवासी छात्र जो उच्च कृषि/बागवानी पाठ्यक्रमों का अध्ययन कर रहे हैं।"
  }
];

export const studentAchievements: Achievement[] = [
  {
    id: "ach-1",
    studentName: "Priyanjali Sharma",
    studentNameHindi: "प्रियांजलि शर्मा",
    achievement: "Secured Rank 4 in the State Merit Scholarship Exam 2026.",
    achievementHindi: "राज्य स्तरीय मेरिट छात्रवृत्ति परीक्षा 2026 में चौथा स्थान प्राप्त किया।",
    year: "2026",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=300"
  },
  {
    id: "ach-2",
    studentName: "Vivek Yadav",
    studentNameHindi: "विवेक यादव",
    achievement: "Admitted into Indian Institute of Information Technology (IIIT).",
    achievementHindi: "भारतीय सूचना प्रौद्योगिकी संस्थान (IIIT) में प्रवेश प्राप्त किया।",
    year: "2025",
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=300"
  },
  {
    id: "ach-3",
    studentName: "Aman Deep Vishwakarma",
    studentNameHindi: "अमन दीप विश्वकर्मा",
    achievement: "Winner of State-level Rural Innovation Hackathon for Smart Irrigation model.",
    achievementHindi: "स्मार्ट सिंचाई मॉडल के लिए राज्य स्तरीय ग्रामीण नवाचार हैकाथॉन के विजेता।",
    year: "2026",
    image: "https://images.unsplash.com/photo-1607990283143-e81e7a2c93ab?q=80&w=300"
  }
];

// 4. Farmers Section Data
export const currentCropPrices: CropPrice[] = [
  {
    id: "crop-1",
    cropName: "Wheat (Sarbati)",
    cropNameHindi: "गेहूं (शरबती)",
    pricePerQuintal: "₹2,450 - ₹2,620",
    trend: "up",
    marketDemand: "उच्च (High)"
  },
  {
    id: "crop-2",
    cropName: "Paddy (Basmati)",
    cropNameHindi: "धान (बासमती)",
    pricePerQuintal: "₹3,900 - ₹4,250",
    trend: "stable",
    marketDemand: "उच्च (High)"
  },
  {
    id: "crop-3",
    cropName: "Mustard Seeds",
    cropNameHindi: "सरसों के बीज",
    pricePerQuintal: "₹5,650 - ₹5,800",
    trend: "up",
    marketDemand: "उच्च (High)"
  },
  {
    id: "crop-4",
    cropName: "Gram (Chana)",
    cropNameHindi: "चना",
    pricePerQuintal: "₹5,100 - ₹5,350",
    trend: "down",
    marketDemand: "सामान्य (Medium)"
  },
  {
    id: "crop-5",
    cropName: "Potatoes (Desi)",
    cropNameHindi: "आलू (देसी)",
    pricePerQuintal: "₹1,100 - ₹1,350",
    trend: "stable",
    marketDemand: "सामान्य (Medium)"
  }
];

export const representativeGovernmentSchemes: GovernmentScheme[] = [
  {
    id: "scheme-1",
    title: "PM-Kisan Samman Nidhi (Suryapura Premium Add-on)",
    titleHindi: "पीएम-किसान सम्मान निधि (सूर्यपुरा विशेष)",
    eligibility: "Farmers with verified agricultural lands on digital map.",
    eligibilityHindi: "डिजिटल मानचित्र पर सत्यापित कृषि भूमि वाले किसान।",
    benefit: "₹6,000 (Central Govt) + ₹2,000 (Local Gram Panchayat bonus)",
    benefitHindi: "₹6,000 (केंद्र सरकार) + ₹2,000 (स्थानीय ग्राम पंचायत वित्तीय बोनस)",
    department: "Department of Agriculture & Cooperative Cohesion"
  },
  {
    id: "scheme-2",
    title: "Gramin Shisht Sinchai Sahayata",
    titleHindi: "ग्रामीण शिष्ट सिंचाई सहायता योजना",
    eligibility: "Small & marginal co-cooperative smallholders",
    eligibilityHindi: "छोटे और सीमांत सह-सहकारी जोत धारक",
    benefit: "85% Panchayat subsidy on drip and micro-sprinkler installations.",
    benefitHindi: "ड्रिप और सूक्ष्म फुहार सिंचाई प्रणालियों की स्थापना पर ग्राम पंचायत द्वारा 85% की भारी छूट।",
    department: "Water Resource and Irrigation Authority"
  },
  {
    id: "scheme-3",
    title: "Mukhya Mantri Krishak Fasal Bima",
    titleHindi: "मुख्यमंत्री कृषक फसल बीमा",
    eligibility: "All farmers registers under Suryapura Kisan Kendra before sowing seasons.",
    eligibilityHindi: "बुवाई सीजन से पहले सूर्यपुरा किसान केंद्र में पंजीकृत सभी किसान।",
    benefit: "Guaranteed complete relief cover from flood, hails, and localized drought patterns.",
    benefitHindi: "बाढ़, ओलावृष्टि और स्थानीय सूखा जैसी प्राकृतिक आपदाओं में होने वाले नुकसान की पूर्ण भरपाई।",
    department: "Universal Insurance Dev. Dept"
  }
];

// 5. Success Stories (सफलता की कहानियाँ)
export const citizenSuccessStories: SuccessStory[] = [
  {
    id: "story-1",
    citizenName: "Rameshwar Prasad Yadav",
    citizenNameHindi: "रामेश्वर प्रसाद यादव",
    role: "Farmer & Micro-Entrepreneur",
    roleHindi: "प्रगतिशील किसान और उद्यमी",
    quote: "With the Digital Soil Testing Card from Suryapura Kisan Kendra, I reduced urea usage by 35% and increased my basmati harvest by two-fold! I now sell directly to town wholesalers utilizing the Gram Mandi web portal.",
    quoteHindi: "सूर्यपुरा किसान केंद्र के मृदा कार्ड की मदद से मैंने यूरिया का उपयोग 35% कम किया और धान की पैदावार दोगुनी की! अब मैं सीधे मंडी भाव देखकर अच्छी कीमत पर व्यापारियों को फसल बेचता हूँ।",
    achievement: "Recipient of State 'Krishi Ratna' Award 2026",
    achievementHindi: "राज्यीय 'कृषि रत्न' पुरस्कार 2026 प्राप्तकर्ता",
    image: "https://images.unsplash.com/photo-1595974482597-4b8da8879bc5?q=80&w=400"
  },
  {
    id: "story-2",
    citizenName: "Saraswati Devi",
    citizenNameHindi: "सरस्वती देवी",
    role: "Head of 'Saraswati Self-Help Group'",
    roleHindi: "प्रमुख, 'सरस्वती स्वयं सहायता समूह'",
    quote: "Using solarized sewing units facilitated by the Panchayat, our cooperative group of 14 women produces quality textiles post sunset. We have sustained our family incomes and bypassed frequent power-cut interruptions.",
    quoteHindi: "पंचायत द्वारा सौर ऊर्जा संचालित सिलाई मशीनें मिलने से हमारा 14 महिलाओं का समूह सूर्यास्त के बाद भी कपड़े तैयार करता है। अब हम बिना बिजली कटौती की चिंता किए अच्छी कमाई कर रहे हैं।",
    achievement: "Empowered 45+ local rural housewives financially",
    achievementHindi: "45 से अधिक ग्रामीण महिलाओं को आर्थिक रूप से आत्मनिर्भर बनाया",
    image: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?q=80&w=400"
  },
  {
    id: "story-3",
    citizenName: "Master Shivansh Mishra",
    citizenNameHindi: "शिक्षक शिवांश मिश्रा",
    role: "Lead Instructor, Suryapura Digital Primary School",
    roleHindi: "प्रधान शिक्षक, डिजिटल प्राथमिक विद्यालय",
    quote: "Our classrooms now have smart digital visual books. Students no longer feel disconnected from metropolitan children. Attendance rates rose from 68% to 96% within one single scholastic calendar.",
    quoteHindi: "हमारी कक्षाओं में अब स्मार्ट डिजिटल विजुअल बुक हैं। विद्यार्थी अब महानगरीय बच्चों से खुद को पीछे नहीं महसूस करते। स्कूल आने की दर 68% से बढ़कर 96% हो गई है।",
    achievement: "Ranked #1 Smart Rural School in District Assessment",
    achievementHindi: "जिला आकलन में सूर्यपुरा का स्कूल प्रथम स्थान पर नामित",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=400"
  }
];

// 6. Social Media Posts (सोशल मीडिया पोस्ट)
export const promotionalSocialPosts: SocialMediaPost[] = [
  {
    id: "post-1",
    title: "500 Students enrolled under Digital Education Mission",
    titleHindi: "डिजिटल शिक्षा मिशन के तहत 500 से अधिक छात्र नामांकित",
    body: "Suryapura has hit an unprecedented milestone of enrolling over 500 children into our redesigned smart school classrooms with access to virtual tools, high bandwidth internet, and personalized tablet libraries.",
    bodyHindi: "सूर्यपुरा ने वर्चुअल टूल्स, हाई बैंडविड्थ इंटरनेट और टैबलेट पुस्तकालयों से युक्त हमारे पुनर्गठित स्मार्ट स्कूल कक्षाओं में 500 से अधिक बच्चों का नामांकन करके एक अभूतपूर्व मील का पत्थर हासिल किया है।",
    date: "June 10, 2026",
    author: "Shri Devvrat Singh, District Education Officer",
    likes: 342,
    shares: 88,
    image: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?q=80&w=600",
    badge: "शिक्षा क्रांति (Education Reform)"
  },
  {
    id: "post-2",
    title: "New road project completed connecting 3 remote villages",
    titleHindi: "3 दूरदराज के गांवों को जोड़ने वाला नया सड़क मार्ग पूरा",
    body: "Delighted to announce completion of 12.4 km asphalted linkway which bridges remote clusters (Suryapura, Kalyanpur, and Veerpur block) to the state highway. This cuts crop-mandi delivery travel times by over 45 minutes.",
    bodyHindi: "12.4 किमी लंबे डामर सड़क निर्माण के पूरा होने की घोषणा करते हुए खुशी हो रही है, जो सूर्यपुरा, कल्याणपुर और वीरपुर ब्लॉक को सीधे राज्य राजमार्ग से जोड़ती है। इससे फसल मंडी तक पहुंचने का समय 45 मिनट घट गया है।",
    date: "June 14, 2026",
    author: "Suryapura Gram Vikas Authority",
    likes: 512,
    shares: 145,
    image: "https://images.unsplash.com/photo-1589136777351-fdc9c9400c73?q=80&w=600",
    badge: "बुनियादी ढांचा (Infrastructure)"
  }
];
