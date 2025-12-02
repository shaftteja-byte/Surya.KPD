import { Article, Category, CeoProfile } from './types';

export const NAV_ITEMS = Object.values(Category);

export const BREAKING_NEWS = [
  "Breaking: State Government Announces New Education Policy for 2025",
  "Live: Election Commission Press Conference Underway",
  "Tech Alert: Global Chip Shortage Ends, Markets Rally",
  "Sports: National Cricket Team Announces Squad for World Cup",
  "Public Voice: Citizens Demand Better Road Infrastructure in Capital City"
];

export const CEO_DATA: CeoProfile = {
  name: "K. Surya",
  role: "CEO & Editor-in-Chief",
  bio: "A veteran journalist with over 20 years of experience in investigative reporting and digital media transformation.",
  message: "At GK News, our mission is to empower the public voice. We believe in unbiased, bold, and factual reporting that drives change.",
  achievements: [
    "Best Digital Journalist 2023",
    "Founded 'Voice of Truth' NGO",
    "Led 5 Major Investigative Exposés"
  ],
  imageUrl: "https://picsum.photos/id/1005/400/400"
};

export const ARTICLES: Article[] = [
  {
    id: '1',
    title: "Historic Voter Turnout Recorded in State Elections",
    excerpt: "Citizens have come out in record numbers to cast their votes, signaling a massive shift in political engagement.",
    category: Category.ELECTIONS,
    imageUrl: "https://picsum.photos/id/10/800/600",
    author: "R. Sharma",
    timestamp: "10 mins ago",
    isBreaking: true,
    likes: 1240,
    comments: 342
  },
  {
    id: '2',
    title: "New Metro Line Approved: Relief for Commuters",
    excerpt: "The government has finally greenlit the Phase 4 metro expansion, promising to reduce traffic congestion by 40%.",
    category: Category.STATE,
    imageUrl: "https://picsum.photos/id/188/800/600",
    author: "A. Verma",
    timestamp: "1 hour ago",
    likes: 890,
    comments: 120
  },
  {
    id: '3',
    title: "Public Voice: Water Crisis in Northern Districts",
    excerpt: "Residents of the northern districts share their struggles with acute water shortages as summer approaches.",
    category: Category.PUBLIC_VOICE,
    imageUrl: "https://picsum.photos/id/204/800/600",
    author: "Citizen Reporter",
    timestamp: "2 hours ago",
    isExclusive: true,
    likes: 2100,
    comments: 560
  },
  {
    id: '4',
    title: "Tech Giants Unveil AI Regulations",
    excerpt: "Leading tech companies have agreed on a new framework for ethical AI development.",
    category: Category.TECH,
    imageUrl: "https://picsum.photos/id/180/800/600",
    author: "S. Jobs (Contributor)",
    timestamp: "3 hours ago",
    likes: 4500,
    comments: 890
  },
  {
    id: '5',
    title: "National Sports Complex Renovation Completed",
    excerpt: "The state-of-the-art facility is now open for athletes preparing for the upcoming Olympics.",
    category: Category.SPORTS,
    imageUrl: "https://picsum.photos/id/158/800/600",
    author: "K. Dev",
    timestamp: "4 hours ago",
    likes: 670,
    comments: 45
  },
  {
    id: '6',
    title: "Opinion: Why Digital Literacy is Crucial",
    excerpt: "In an age of misinformation, understanding how to verify news is a fundamental skill.",
    category: Category.OPINION,
    imageUrl: "https://picsum.photos/id/160/800/600",
    author: "K. Surya",
    timestamp: "5 hours ago",
    likes: 1500,
    comments: 230
  }
];
