
export enum Gender {
  Male = 'Male',
  Female = 'Female',
  NonBinary = 'Non-Binary'
}

export type Language = 'en' | 'zh';

export interface UserInput {
  name: string;
  gender: Gender;
  birthDate: string;
  birthTime?: string;
  mbti?: string;
  enneagram?: string; 
  tarotQuestion?: string;
  selectedTarotCards: string[];
  language: Language;
}

// The 12 Dimensions defined in the prompt
export interface PersonalityVector {
  Extraversion: number;
  Neuroticism: number;
  Conscientiousness: number;
  Openness: number;
  Agreeableness: number;
  Drive: number;
  Risk: number;
  SocialBond: number;
  IntuitionLogic: number; // 0 = Pure Logic, 100 = Pure Intuition
  StabilityVariance: number;
  FundamentalDrive: number;
  TarotEnergy: number;
}

export interface SoulArchetype {
  name: string;
  title: string;
  guardianPower: string;
  shadowSide: string;
  gift: string;
  challenge: string;
  symbol: string;
  theme2025: string;
}

// New Richer Report Structures
export interface DetailedReport {
  insight: string;       // Deep psychological/astrological analysis
  advice: string[];      // Actionable bullet points
  keywords: string[];    // 2-3 punchy tags
  score: number;         // 0-100 favorability score
}

export interface TarotReport {
  reading: string;       // The narrative reading
  past: string;
  present: string;
  future: string;
  action: string;        // Specific action to take
}

export interface AnalysisResult {
  vector: PersonalityVector;
  archetype: SoulArchetype;
  summary: {
    core: string;
    strengths: string[];
    challenges: string[];
    contradiction: string;
    tags: string[];
  };
  reports: {
    love: DetailedReport;
    career: DetailedReport;
    social: DetailedReport;
    health: DetailedReport;
    tarot: TarotReport;
  };
  aiImagePrompt: string;
  generatedImage?: string; // Base64 string of the generated image
}

export const TAROT_DECK = [
  "The Fool", "The Magician", "The High Priestess", "The Empress", "The Emperor",
  "The Hierophant", "The Lovers", "The Chariot", "Strength", "The Hermit",
  "Wheel of Fortune", "Justice", "The Hanged Man", "Death", "Temperance",
  "The Devil", "The Tower", "The Star", "The Moon", "The Sun",
  "Judgement", "The World", "Ace of Wands", "Queen of Cups", "King of Swords",
  "Three of Swords", "Ten of Cups", "Knight of Pentacles", "Ace of Swords",
  "Queen of Wands", "King of Cups", "Ace of Pentacles", "The Moon (Rev)",
  "Two of Cups", "Five of Swords", "Eight of Wands", "Ten of Pentacles"
];
