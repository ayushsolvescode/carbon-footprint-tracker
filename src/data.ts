export interface CarbonCoefficient {
  id: string;
  name: string;
  category: 'energy' | 'transport' | 'consumption';
  value: number; // kg of CO2e per unit
  unit: string;
}

export const CARBON_MULTIPLIERS: CarbonCoefficient[] = [
  // Consumption
  { id: 'beef-meal', name: 'Red Meat (Beef/Lamb) Meal', category: 'consumption', value: 6.0, unit: 'serving' },
  { id: 'pork-poultry-meal', name: 'Poultry / Pork Meal', category: 'consumption', value: 2.2, unit: 'serving' },
  { id: 'vegetarian-meal', name: 'Vegetarian Meal', category: 'consumption', value: 1.2, unit: 'serving' },
  { id: 'vegan-meal', name: 'Vegan/Plant-based Meal', category: 'consumption', value: 0.4, unit: 'serving' },
  { id: 'plastic-waste', name: 'Single-use Plastic Purchase', category: 'consumption', value: 0.5, unit: 'item' },
  { id: 'imported-goods', name: 'Imported/Processed Goods', category: 'consumption', value: 1.8, unit: 'item' },

  // Energy
  { id: 'electricity', name: 'Electricity (Grid Mains)', category: 'energy', value: 0.38, unit: 'kWh' },
  { id: 'natural-gas', name: 'Natural Gas Heating', category: 'energy', value: 0.18, unit: 'kWh' },
  { id: 'lpg-heating', name: 'Butane/Propane Heating', category: 'energy', value: 0.24, unit: 'kWh' },

  // Transport
  { id: 'petrol-car', name: 'Petrol Passenger Vehicle', category: 'transport', value: 0.17, unit: 'km' },
  { id: 'diesel-car', name: 'Diesel Passenger Vehicle', category: 'transport', value: 0.15, unit: 'km' },
  { id: 'hybrid-car', name: 'Hybrid Petrol-Electric Vehicle', category: 'transport', value: 0.09, unit: 'km' },
  { id: 'ev-car', name: 'Electric Vehicle (Green Grid)', category: 'transport', value: 0.04, unit: 'km' },
  { id: 'city-bus', name: 'Standard City Bus', category: 'transport', value: 0.06, unit: 'km' },
  { id: 'metro-rail', name: 'Metro / Underground Train', category: 'transport', value: 0.03, unit: 'km' },
  { id: 'intercity-train', name: 'Intercity Rail Transit', category: 'transport', value: 0.02, unit: 'km' },
  { id: 'bicycle-walk', name: 'Bicycle, Scooter, or Foot Travel', category: 'transport', value: 0.00, unit: 'km' },
];

export interface LogEntry {
  id: string;
  date: string; // ISO String or YYYY-MM-DD
  category: 'energy' | 'transport' | 'consumption';
  name: string;
  sourceId: string;
  quantity: number;
  emissions: number; // calculated emissions in kg CO2e
  saved?: number; // optional kg saved vs baseline
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface QuizModule {
  id: string;
  title: string;
  description: string;
  emoji: string;
  badgeId: string;
  badgeName: string;
  badgeEmoji: string;
  difficulty: 'Beginner' | 'Eco-Advocate' | 'Carbon Expert';
  readTime: string;
  content: string[];
  questions: QuizQuestion[];
}

export const QUIZ_MODULES: QuizModule[] = [
  {
    id: 'eco-diet',
    title: 'Sustainable Diets & Carbon Foodprints',
    description: 'Learn how meat production impacts climate change and the power of local sourcing.',
    emoji: '🥗',
    badgeId: 'leaf-eater',
    badgeName: 'Leaf Eater',
    badgeEmoji: '🥗',
    difficulty: 'Beginner',
    readTime: '3 min read',
    content: [
      'The global food system is responsible for roughly 26% to 34% of human-made greenhouse gas emissions.',
      'Red meat (especially beef and lamb) uses huge amounts of land and produces high levels of methane, a potent greenhouse gas. In comparison, plant-based proteins release up to 90% fewer greenhouse gases.',
      'Shipping food long distances contributes to "food miles." Choosing locally grown, seasonal produce significantly reduces transport emissions.'
    ],
    questions: [
      {
        id: 'diet-q1',
        question: 'Which of the following foods has the highest carbon emissions intensity per kilogram?',
        options: ['Beef & Mutton', 'Poultry (Chicken)', 'Wheat and Barley', 'Tofu & Beans'],
        correctIndex: 0,
        explanation: 'Ruminants like beef cattle produce large amounts of methane through enteric fermentation, and require massive land margins.'
      },
      {
        id: 'diet-q2',
        question: 'Approximately what percentage of global greenhouse emissions are produced by our food systems?',
        options: ['Less than 5%', 'About 12%', 'Between 25% and 34%', 'Nearly 75%'],
        correctIndex: 2,
        explanation: 'Overall agriculture and food logistics represent nearly a third of all human-induced greenhouse gases.'
      }
    ]
  },
  {
    id: 'transit-power',
    title: 'The Clean Commute Challenge',
    description: 'Evaluate trains, buses, EVs, and human-powered transport options.',
    emoji: '🚌',
    badgeId: 'transit-pro',
    badgeName: 'Transit Pro',
    badgeEmoji: '🚌',
    difficulty: 'Eco-Advocate',
    readTime: '4 min read',
    content: [
      'Transport accounts for roughly one-fifth of global carbon emissions. The primary driver is passenger cars and heavy goods vehicles.',
      'Taking a subway or train instead of a single-occupancy petrol vehicle can reduce your transport emissions status by over 80%.',
      'While electric vehicles (EVs) have zero tailpipe emissions, their true carbon footprint is tied to the electrical grid used to charge them.'
    ],
    questions: [
      {
        id: 'transit-q1',
        question: 'How much lower are the emissions of commuting by subway rail compared to driving a standard petrol vehicle?',
        options: ['Practically the same', 'About 20% lower', 'Roughly 80% to 90% lower', 'Only 5% lower'],
        correctIndex: 2,
        explanation: 'High capacity electric rail transit has an ultra-low intensity per passenger-kilometer, saving more than 80% of emissions.'
      },
      {
        id: 'transit-q2',
        question: 'What is the absolute cleanest form of commute for a 5-kilometer work trip?',
        options: ['A public hybrid bus', 'Riding a bicycle or walking', 'Taking a high-efficiency electric car', 'Taking an express subway'],
        correctIndex: 1,
        explanation: 'Bicycle riding and walking emit zero operational carbon, and burn personal calories rather than fossil fuels.'
      }
    ]
  },
  {
    id: 'energy-saver',
    title: 'Smart Meters & Domestic Efficiency',
    description: 'Uncover vampire electronics energy draw and optimal heating settings.',
    emoji: '⚡',
    badgeId: 'volt-saver',
    badgeName: 'Volt Saver',
    badgeEmoji: '⚡',
    difficulty: 'Carbon Expert',
    readTime: '3 min read',
    content: [
      '"Vampire power" or phantom electricity draw affects appliances while plugged in on standby mode. This accounts for up to 10% of standard home utility bills.',
      'Lowering your domestic thermostat by just 1°C in winter can reduce your heating energy usage by around 10%.',
      'LED lighting utilizes 75% less energy and lasts up to 25 times longer than traditional incandescent bulbs.'
    ],
    questions: [
      {
        id: 'energy-q1',
        question: 'What is "Phantom Draw" (vampire load)?',
        options: [
          'Electricity consumed when appliances are in standby mode',
          'Energy leaked from standard wall sockets',
          'Power surges caused by thunderstorms',
          'Electricity stolen by neighbors'
        ],
        correctIndex: 0,
        explanation: 'Many devices (TVs, chargers, microwaves) draw continuous power when plugged in, even while turned off.'
      },
      {
        id: 'energy-q2',
        question: 'Lowering your home heater thermostat by 1°C reduces heating energy consumption by approximately:',
        options: ['1%', '3%', '10%', '30%'],
        correctIndex: 2,
        explanation: 'Maintaining a slightly lower temperature delivers around 10% savings on heating cost and thermal carbon.'
      }
    ]
  }
];

export interface InsightCard {
  id: string;
  emoji: string;
  title: string;
  description: string;
  savingsKg: number;
  category: 'energy' | 'consumption' | 'transport';
  difficulty: 'Easy' | 'Medium' | 'Challenging';
  rewardPoints: number;
}

export const INSIGHTS: InsightCard[] = [
  {
    id: 'insight-bike',
    emoji: '🚲',
    title: 'Cycle to the Shop',
    description: 'The weather is great! Swap your standard 6km car drive with a pleasant bicycle trip today.',
    savingsKg: 2.1,
    category: 'transport',
    difficulty: 'Easy',
    rewardPoints: 15
  },
  {
    id: 'insight-standby',
    emoji: '🔌',
    title: 'Banish Vampire Draw',
    description: 'Unplug your TV, game console, and microwave standby plugs tonight to save baseline kilowatt hours.',
    savingsKg: 0.8,
    category: 'energy',
    difficulty: 'Easy',
    rewardPoints: 10
  },
  {
    id: 'insight-meatless',
    emoji: '🥗',
    title: 'Embrace Vegan Lunch',
    description: 'Swap a beef lunch with seasonal lentil soup or bean burritos for an impactful 4.5kg savings.',
    savingsKg: 4.5,
    category: 'consumption',
    difficulty: 'Medium',
    rewardPoints: 20
  },
  {
    id: 'insight-coldwash',
    emoji: '🧺',
    title: 'Eco Cold Laundry Wash',
    description: 'Set your regular washing machine cycle to cold (30°C or 20°C) instead of hot water parsing.',
    savingsKg: 1.2,
    category: 'energy',
    difficulty: 'Easy',
    rewardPoints: 12
  },
  {
    id: 'insight-transit',
    emoji: '🚌',
    title: 'Ride the Express Bus',
    description: 'Sit back, read a book, and let the city bus guide your workday route. Avoid tollway traffic.',
    savingsKg: 3.2,
    category: 'transport',
    difficulty: 'Medium',
    rewardPoints: 18
  },
];

export interface LeaderboardUser {
  rank: number;
  name: string;
  avatarSeed: string;
  offsetTotalKg: number;
  points: number;
  isSelf?: boolean;
}

export const INITIAL_LEADERBOARD: LeaderboardUser[] = [
  { rank: 1, name: 'Juliet Vance', avatarSeed: 'Juliet', offsetTotalKg: 232.0, points: 540 },
  { rank: 2, name: 'Sarah Jenkins', avatarSeed: 'Sarah', offsetTotalKg: 215.4, points: 480 },
  { rank: 3, name: 'You', avatarSeed: 'Felix', offsetTotalKg: 194.2, points: 390, isSelf: true },
  { rank: 4, name: 'Marcus Thorne', avatarSeed: 'Marcus', offsetTotalKg: 165.1, points: 310 },
  { rank: 5, name: 'Dina Shore', avatarSeed: 'Dina', offsetTotalKg: 142.8, points: 275 },
];

export interface TransitRouteSimulation {
  id: string;
  name: string;
  from: string;
  to: string;
  distanceKm: number;
}

export const POPULAR_TRANSIT_ROUTES: TransitRouteSimulation[] = [
  { id: 'london-route-1', name: 'Work Commute (Kensington to City Center)', from: 'Kensington Station', to: 'Bank Station', distanceKm: 9.6 },
  { id: 'london-route-2', name: 'Grocery Run (High Street to Farmer Market)', from: 'High Street Residential', to: 'Borough Market', distanceKm: 4.8 },
  { id: 'london-route-3', name: 'Weekend Leisure (Greenwich to Hyde Park)', from: 'Greenwich Observatory', to: 'Hyde Park Corner', distanceKm: 15.2 },
];
