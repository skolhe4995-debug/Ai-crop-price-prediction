export type Language = 'en' | 'hi' | 'mr';

export type SeasonType = 'Kharif' | 'Rabi' | 'Zaid';
export type SupplyLevel = 'low' | 'moderate' | 'high' | 'glut';
export type DemandLevel = 'low' | 'moderate' | 'high' | 'very_high';
export type RecommendationAction = 'SELL_NOW' | 'WAIT_MONITOR' | 'HOLD_BETTER_PRICE';
export type PriceTrend = 'rising' | 'falling' | 'stable';

export interface MandiPriceItem {
  mandiName: string;
  district: string;
  state: string;
  distanceKm: number;
  currentPrice: number; // in ₹/quintal
  arrivalTons: number;
  variety: string;
  transportCostPerQuintal: number;
  netRealization: number;
}

export interface CropMetadata {
  id: string;
  nameEn: string;
  nameHi: string;
  nameMr: string;
  category: 'Cereals' | 'Pulses' | 'Oilseeds' | 'Vegetables' | 'Commercial';
  defaultSeason: SeasonType;
  msp2024_25: number; // Govt Minimum Support Price ₹/quintal
  typicalPriceRange: [number, number];
  unit: string;
  harvestMonths: number[];
  optimalTempRange: [number, number];
  humidityTolerance: number;
  spoilageDays: number;
  diseaseRisks: Array<{
    name: string;
    condition: string;
    riskLevel: 'Low' | 'Medium' | 'High';
    advisory: string;
  }>;
}

export interface PredictionInput {
  cropId: string;
  state: string;
  district: string;
  mandi: string;
  currentPrice: number;
  expectedHarvestDate: string;
  season: SeasonType;
  recentRainfall: number; // mm
  expectedRainfall: number; // mm
  temperature: number; // °C
  humidity: number; // %
  marketArrival: SupplyLevel;
  cropDemand: DemandLevel;
  quantityQuintals?: number;
}

export interface DayForecast {
  day: number;
  date: string;
  predictedPrice: number;
  lowerBound: number;
  upperBound: number;
  supplyFactor: number;
  demandFactor: number;
  weatherImpact: number;
}

export interface ModelMetrics {
  name: string;
  type: string;
  mae: number;
  rmse: number;
  r2Score: number;
  mape: number;
  description: string;
}

export interface FeatureImportance {
  feature: string;
  importancePercent: number;
  impactDirection: 'positive' | 'negative' | 'neutral';
}

export interface PredictionResult {
  input: PredictionInput;
  crop: CropMetadata;
  currentPrice: number;
  predicted7Days: number;
  predicted15Days: number;
  predicted30Days: number;
  priceTrend: PriceTrend;
  confidenceScore: number; // 0 - 100
  trendPercentage7d: number;
  trendPercentage30d: number;
  recommendation: RecommendationAction;
  recommendationReason: {
    en: string;
    hi: string;
    mr: string;
  };
  keyFactors: {
    en: string[];
    hi: string[];
    mr: string[];
  };
  actionPoints: {
    en: string[];
    hi: string[];
    mr: string[];
  };
  dailyForecast: DayForecast[];
  historical30Days: Array<{ date: string; price: number; arrivalTons: number }>;
  modelComparison: {
    selectedModel: string;
    models: ModelMetrics[];
    featureImportances: FeatureImportance[];
    trainSamplesCount: number;
    testSamplesCount: number;
  };
  nearbyMandis: MandiPriceItem[];
  weatherAlerts: Array<{
    type: 'rain' | 'heat' | 'humidity' | 'pest';
    severity: 'info' | 'warning' | 'critical';
    title: { en: string; hi: string; mr: string };
    detail: { en: string; hi: string; mr: string };
  }>;
  profitCalculation?: {
    sellNowTotal: number;
    sellPeakEstimatedTotal: number;
    potentialGainLoss: number;
    suggestedSellDate: string;
  };
  disclaimer: {
    en: string;
    hi: string;
    mr: string;
  };
}

export interface PriceAlert {
  id: string;
  cropId: string;
  cropName: string;
  mandi: string;
  condition: 'ABOVE' | 'BELOW';
  targetPrice: number;
  createdAt: string;
  triggered: boolean;
  currentPrice: number;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant' | 'system';
  text: string;
  timestamp: string;
  language?: Language;
  suggestedPrompts?: string[];
}
