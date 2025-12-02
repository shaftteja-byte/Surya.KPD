export enum Category {
  POLITICS = 'Politics',
  PUBLIC_VOICE = 'Public Voice',
  STATE = 'State News',
  NATIONAL = 'National',
  WORLD = 'World',
  CRIME = 'Crime',
  SPORTS = 'Sports',
  TECH = 'Technology',
  SCHEMES = 'Govt Schemes',
  BUSINESS = 'Business',
  EDUCATION = 'Education',
  ELECTIONS = 'Elections',
  OPINION = 'Opinion',
  FACT_CHECK = 'Fact Check'
}

export interface Article {
  id: string;
  title: string;
  excerpt: string;
  category: Category;
  imageUrl: string;
  author: string;
  timestamp: string;
  isBreaking?: boolean;
  isLive?: boolean;
  isExclusive?: boolean;
  likes: number;
  comments: number;
}

export interface CeoProfile {
  name: string;
  role: string;
  bio: string;
  message: string;
  achievements: string[];
  imageUrl: string;
}

// Live API Types
export interface AudioStreamConfig {
  sampleRate: number;
}