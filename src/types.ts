export interface Statistic {
  id: string;
  label: string;
  labelHindi: string;
  value: string;
  suffix: string;
  icon: string;
  description: string;
  descriptionHindi: string;
}

export interface Initiative {
  id: string;
  title: string;
  titleHindi: string;
  category: "education" | "farmers" | "panchayat" | "infrastructure" | "healthcare";
  description: string;
  descriptionHindi: string;
  image: string;
  icon: string;
  stats: string;
  statsHindi: string;
}

export interface ScholarInfo {
  id: string;
  name: string;
  nameHindi: string;
  benefit: string;
  benefitHindi: string;
  eligibility: string;
  eligibilityHindi: string;
}

export interface Achievement {
  id: string;
  studentName: string;
  studentNameHindi: string;
  achievement: string;
  achievementHindi: string;
  year: string;
  image: string;
}

export interface CropPrice {
  id: string;
  cropName: string;
  cropNameHindi: string;
  pricePerQuintal: string;
  trend: "up" | "down" | "stable";
  marketDemand: "उच्च (High)" | "सामान्य (Medium)" | "कम (Low)";
}

export interface SoilHealthParameters {
  pH: number;
  nitrogen: string; // low, medium, high
  phosphorus: string;
  potassium: string;
  organicCarbon: string;
  recommendations: string[];
}

export interface GovernmentScheme {
  id: string;
  title: string;
  titleHindi: string;
  eligibility: string;
  eligibilityHindi: string;
  benefit: string;
  benefitHindi: string;
  department: string;
}

export interface SuccessStory {
  id: string;
  citizenName: string;
  citizenNameHindi: string;
  role: string;
  roleHindi: string;
  quote: string;
  quoteHindi: string;
  achievement: string;
  achievementHindi: string;
  image: string;
}

export interface SocialMediaPost {
  id: string;
  title: string;
  titleHindi: string;
  body: string;
  bodyHindi: string;
  date: string;
  author: string;
  likes: number;
  shares: number;
  image: string;
  badge: string;
}
