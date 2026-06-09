/**
 * Types and Interfaces for PleaseGoVegan application
 */

export interface Testimonial {
  id: string;
  name: string;
  age?: number;
  location: string;
  image: string;
  quote: string;
  timeToTransition: string; // e.g., "Within 2 weeks"
  primaryMotivation: "Animal Welfare" | "Climate Change" | "Health" | "All Core Reasons";
  easyScale: number; // 1-10 difficulty rating post-transition (e.g. 9/10 easier than thought)
}

export interface EnvironmentalImpact {
  months: number;
  animalsSaved: number;
  co2SavedLbs: number;
  waterSavedGallons: number;
  landSavedSqFt: number;
}

export interface DonationTier {
  id: string;
  amount: number;
  monthlyImpact: string;
  oneTimeImpact: string;
  title: string;
}

export interface FactItem {
  id: string;
  title: string;
  metric: string;
  source: string;
  description: string;
  iconName: "Heart" | "Globe" | "ShieldAlert" | "Flame" | "Activity" | "Sprout";
}

export interface ChallengeSignup {
  email: string;
  name?: string;
  startDate: string;
  source: string; // "hero" | "starter_kit" | "modal"
}

export interface DonationRecord {
  amount: number;
  interval: "monthly" | "once";
  donorEmail: string;
  donorName: string;
  timestamp: string;
}
