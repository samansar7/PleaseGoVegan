import { FactItem, Testimonial, DonationTier } from "./types";

/**
 * Standard environmental impact metrics saved PER DAY being vegan:
 * - 1 Animal Life saved
 * - 1,100 Gallons of Water saved (approximate average footprint reduction)
 * - 20 lbs of CO2 greenhouse gas emissions avoided
 * - 30 Sq Ft of forested land protected from deforestation
 */
export const PLANT_BASED_DAILY_SAVINGS = {
  animals: 1,
  waterGallons: 1100,
  co2Lbs: 20,
  forestSqFt: 30,
};

export const FACTS_DATA: FactItem[] = [
  {
    id: "animal-welfare",
    title: "Animal Mercy",
    metric: "80,000,000,000+",
    source: "UN Food and Agriculture Organization",
    description: "Land animals are raised and slaughtered worldwide each year. Going vegan instantly spares lives from systemic suffering.",
    iconName: "Heart"
  },
  {
    id: "climate-change",
    title: "Global Footprint",
    metric: "14.5% — 16.5%",
    source: "Intergovernmental Panel on Climate Change (IPCC)",
    description: "Of total human greenhouse gas emissions originate from global livestock production—surpassing the world's entire transit sector.",
    iconName: "Globe"
  },
  {
    id: "personal-health",
    title: "Vitality & Health",
    metric: "Up to 32% Lower Plan",
    source: "Harvard T.H. Chan School of Public Health",
    description: "Reduction in coronary heart disease risk and standard metabolic inflammation observed in populations consuming clean plant-centric diets.",
    iconName: "Activity"
  }
];

export const TESTIMONIALS_DATA: Testimonial[] = [
  {
    id: "story-1",
    name: "Marcus Sterling",
    age: 34,
    location: "Chicago, IL",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200&h=200",
    quote: "I thought giving up dairy was going to be an absolute nightmare. Joining the 30-Day Vegan Challenge gave me the exact guide I needed. The starter kits were packed with actionable food swaps that tasted amazing. My athletic stamina went through the roof, and it was so much simpler than I ever feared.",
    timeToTransition: "10 Days",
    primaryMotivation: "Health",
    easyScale: 9
  },
  {
    id: "story-2",
    name: "Elena Rostova",
    age: 28,
    location: "Seattle, WA",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200&h=200",
    quote: "As an environmental advocate, I couldn't ignore the carbon impact of my shopping cart anymore. Stumbling upon PleaseGoVegan showed me that I didn't need to be perfect to make a massive impact. It's been 2 years now, my conscience is clear, and I feel more energetic and connected than ever.",
    timeToTransition: "Immediate",
    primaryMotivation: "Climate Change",
    easyScale: 10
  },
  {
    id: "story-3",
    name: "Derrick Jenkins & Family",
    age: 41,
    location: "Austin, TX",
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=200&h=200",
    quote: "We wanted our children to grow up aligned with values of kindness and stewardship. We joined together as a family project. The free weekly meal planners and kid-friendly vegan recipes totally saved our busy schedule. Now, even our picky eaters have favorite plant-based meals they actively ask for!",
    timeToTransition: "3 Weeks",
    primaryMotivation: "Animal Welfare",
    easyScale: 8
  }
];

export const DONATION_TIERS: DonationTier[] = [
  {
    id: "tier-1",
    amount: 15,
    title: "The Seed",
    monthlyImpact: "spares 15 animals from factory farms every month and distributes 5 educational starter guidebooks.",
    oneTimeImpact: "subsidizes 5 high-impact starter printed books distributed on university campuses."
  },
  {
    id: "tier-2",
    amount: 35,
    title: "Animal Advocate",
    monthlyImpact: "funds medical therapies for 2 rescued farm animals at our partner sanctuary and sponsors local billboard outreach.",
    oneTimeImpact: "directly funds 1 fully structured community documentary screening and public vegan sample banquet."
  },
  {
    id: "tier-3",
    amount: 75,
    title: "Truth Campaigner",
    monthlyImpact: "supports high-impact investigative exposés of animal agriculture facilities to break code omissions.",
    oneTimeImpact: "procures social media outreach advertising seen by over 25,000 potential challenge participants."
  },
  {
    id: "tier-4",
    amount: 150,
    title: "Guardian Partner",
    monthlyImpact: "sponsors comprehensive primary school nutrition assemblies and legal advocacy efforts to alter farm subsidies.",
    oneTimeImpact: "empowers critical emergency undercover sanctuary transport and veterinary intake for 5 abused animals."
  }
];
