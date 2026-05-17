export type MarketEvent = {
  id: string;
  category: string;
  question: string;
  yes: number; // price 0..1
  no: number;
  volume: string;
  trend: number[]; // sparkline points 0..38 (y, with 38 = bottom)
};

export const EVENTS: MarketEvent[] = [
  {
    id: "house2026",
    category: "POLITICS",
    question: "Will Democrats win the House in 2026?",
    yes: 0.79,
    no: 0.21,
    volume: "$42,180,650",
    trend: [28, 24, 26, 18, 22, 14, 12, 10, 16, 8, 6, 4],
  },
  {
    id: "btc150k",
    category: "ECONOMY",
    question: "Will Bitcoin hit $150k by end of 2026?",
    yes: 0.47,
    no: 0.53,
    volume: "$18,902,144",
    trend: [30, 28, 22, 24, 18, 20, 12, 10, 14, 8, 10, 6],
  },
  {
    id: "nvidia",
    category: "TECHNOLOGY",
    question: "Will NVIDIA be largest company end of June?",
    yes: 0.86,
    no: 0.14,
    volume: "$9,612,318",
    trend: [28, 30, 24, 26, 18, 22, 14, 18, 10, 14, 8, 4],
  },
  {
    id: "brazil",
    category: "WORLD",
    question: "Will Lula win the 2026 Brazil Presidential Election?",
    yes: 0.43,
    no: 0.57,
    volume: "$6,421,903",
    trend: [30, 26, 28, 20, 24, 16, 18, 12, 16, 8, 12, 6],
  },
  {
    id: "fifa",
    category: "SPORTS",
    question: "Will France win the 2026 FIFA World Cup?",
    yes: 0.18,
    no: 0.82,
    volume: "$3,140,572",
    trend: [30, 32, 28, 30, 24, 28, 22, 24, 18, 22, 16, 14],
  },
  {
    id: "iran",
    category: "GEOPOLITICS",
    question: "US x Iran permanent peace deal by Dec 31?",
    yes: 0.62,
    no: 0.38,
    volume: "$5,820,401",
    trend: [30, 28, 22, 24, 18, 20, 14, 16, 12, 14, 10, 8],
  },
];

export const TRENDING_IDS = ["house2026", "btc150k", "nvidia", "brazil"];
export const ACTIVE_EVENT_ID = "house2026";
