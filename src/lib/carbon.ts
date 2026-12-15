export type VehicleType = 'car_petrol' | 'car_diesel' | 'car_ev' | 'car_hybrid' | 'bike' | 'bus' | 'train' | 'metro' | 'two_wheeler';

export interface TransportEntry {
  vehicleType: VehicleType;
  kmPerWeek: number;
}

export interface CalculatorInputs {
  transport: TransportEntry[];
  electricityKwhPerMonth: number;
  lpgCylindersPerMonth: number;
  wasteKgPerWeek: number;
  recycleShare: number; // 0-100, share of waste recycled/composted
  diet: 'vegan' | 'vegetarian' | 'nonveg_light' | 'nonveg_heavy';
  shortFlightsPerYear: number;
  longFlightsPerYear: number;
}

export interface CategoryResult {
  key: 'transport' | 'home' | 'waste' | 'food' | 'flights';
  label: string;
  tonsPerYear: number;
  percent: number;
  icon: string;
  color: string;
}

export interface CalculatorResult {
  categories: CategoryResult[];
  totalTonsPerYear: number;
  perDayKg: number;
  worldAvgTons: number;
  indiaAvgTons: number;
  targetTons: number;
  vsWorld: number; // percent above/below world average
}

// Documented approximate emission factors (kg CO2e per unit)
export const EMISSION_FACTORS = {
  transport: {
    car_petrol: { label: 'Car — petrol', factor: 0.171 },
    car_diesel: { label: 'Car — diesel', factor: 0.168 },
    car_ev: { label: 'Electric car', factor: 0.053 },
    car_hybrid: { label: 'Hybrid car', factor: 0.113 },
    bike: { label: 'Motorbike', factor: 0.103 },
    two_wheeler: { label: 'Scooter / two-wheeler', factor: 0.085 },
    bus: { label: 'Public bus', factor: 0.097 },
    train: { label: 'Train', factor: 0.041 },
    metro: { label: 'Metro', factor: 0.033 },
  },
  electricity: { label: 'Grid electricity (per kWh, India avg)', factor: 0.71 },
  lpg: { label: 'Cooking gas LPG (per 14.2 kg cylinder)', factor: 42.5 },
  waste_landfill: { label: 'Waste to landfill (per kg)', factor: 0.58 },
  waste_recycled: { label: 'Waste recycled/composted (per kg)', factor: 0.13 },
  diet: {
    vegan: { label: 'Vegan', factor: 1.1 },
    vegetarian: { label: 'Vegetarian', factor: 1.7 },
    nonveg_light: { label: 'Non-veg (occasional)', factor: 2.5 },
    nonveg_heavy: { label: 'Non-veg (daily)', factor: 3.3 },
  },
  flight_short: { label: 'Short-haul flight (per flight, < 3 hrs)', factor: 250 },
  flight_long: { label: 'Long-haul flight (per flight, > 3 hrs)', factor: 1600 },
} as const;

export const DEFAULT_INPUTS: CalculatorInputs = {
  transport: [{ vehicleType: 'car_petrol', kmPerWeek: 120 }],
  electricityKwhPerMonth: 220,
  lpgCylindersPerMonth: 1,
  wasteKgPerWeek: 8,
  recycleShare: 20,
  diet: 'nonveg_light',
  shortFlightsPerYear: 1,
  longFlightsPerYear: 0,
};

export function calculateEmissions(inputs: CalculatorInputs): CalculatorResult {
  // Transport (weekly -> yearly)
  const transportYear =
    inputs.transport.reduce((sum, t) => {
      const f = EMISSION_FACTORS.transport[t.vehicleType]?.factor ?? 0;
      return sum + (t.kmPerWeek || 0) * f * 52;
    }, 0) / 1000;

  // Home energy (monthly -> yearly)
  const homeYear =
    ((inputs.electricityKwhPerMonth || 0) * EMISSION_FACTORS.electricity.factor * 12 +
      (inputs.lpgCylindersPerMonth || 0) * EMISSION_FACTORS.lpg.factor * 12) /
    1000;

  // Waste (weekly -> yearly), blended factor by recycling share
  const share = Math.min(100, Math.max(0, inputs.recycleShare || 0)) / 100;
  const wasteFactor =
    EMISSION_FACTORS.waste_landfill.factor * (1 - share) + EMISSION_FACTORS.waste_recycled.factor * share;
  const wasteYear = ((inputs.wasteKgPerWeek || 0) * wasteFactor * 52) / 1000;

  // Food (kg CO2e/day -> yearly)
  const foodYear = ((EMISSION_FACTORS.diet[inputs.diet]?.factor ?? 2) * 365) / 1000;

  // Flights
  const flightsYear =
    ((inputs.shortFlightsPerYear || 0) * EMISSION_FACTORS.flight_short.factor +
      (inputs.longFlightsPerYear || 0) * EMISSION_FACTORS.flight_long.factor) /
    1000;

  const raw: Array<[CategoryResult['key'], string, number, string, string]> = [
    ['transport', 'Transport', transportYear, '#2f7755', 'Car'],
    ['home', 'Home Energy', homeYear, '#10b981', 'Zap'],
    ['food', 'Food', foodYear, '#84cc16', 'UtensilsCrossed'],
    ['waste', 'Waste', wasteYear, '#d9a514', 'Trash2'],
    ['flights', 'Flights', flightsYear, '#64748b', 'Plane'],
  ];

  const total = raw.reduce((s, [, , v]) => s + v, 0);
  const categories: CategoryResult[] = raw.map(([key, label, tons, color, icon]) => ({
    key,
    label,
    tonsPerYear: tons,
    percent: total > 0 ? (tons / total) * 100 : 0,
    color,
    icon,
  }));

  const worldAvg = 4.7;
  const indiaAvg = 2.0;
  const target = 2.0;

  return {
    categories,
    totalTonsPerYear: total,
    perDayKg: (total * 1000) / 365,
    worldAvgTons: worldAvg,
    indiaAvgTons: indiaAvg,
    targetTons: target,
    vsWorld: worldAvg > 0 ? ((total - worldAvg) / worldAvg) * 100 : 0,
  };
}
