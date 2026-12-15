import type { CalculatorResult } from './carbon';

export interface Recommendation {
  id: string;
  title: string;
  description: string;
  category: 'Transport' | 'Home Energy' | 'Waste' | 'Food' | 'Flights' | 'Lifestyle';
  icon: string;
  savingsKgPerYear: number;
  difficulty: 'Easy' | 'Medium' | 'Hard';
}

const KG_PER_TON = 1000;

export function generateRecommendations(result: CalculatorResult, householdSize = 3): Recommendation[] {
  const recs: Recommendation[] = [];
  const per = (kg: number) => kg / Math.max(1, householdSize);

  const byKey = Object.fromEntries(result.categories.map((c) => [c.key, c]));

  // Transport recommendations
  const transport = byKey['transport'];
  if (transport && transport.tonsPerYear > 0.3) {
    recs.push({
      id: 'public-transport',
      title: 'Switch 2 weekly trips to public transport',
      description:
        'Replacing ~40 km/week of car travel with bus or metro cuts most of that trip\u2019s emissions, since buses and metros emit far less per passenger-km.',
      category: 'Transport',
      icon: 'Bus',
      savingsKgPerYear: Math.round(per(40 * 0.08 * 52)),
      difficulty: 'Medium',
    });
    recs.push({
      id: 'carpool',
      title: 'Carpool to work or college twice a week',
      description:
        'Sharing a ride halves (or better) the per-person emissions of those trips. Two carpool days a week makes a real dent in a petrol or diesel commute.',
      category: 'Transport',
      icon: 'Users',
      savingsKgPerYear: Math.round(per(30 * 0.09 * 52)),
      difficulty: 'Easy',
    });
  }
  if (transport && transport.tonsPerYear > 0.8) {
    recs.push({
      id: 'ev-switch',
      title: 'Consider an electric vehicle for your next upgrade',
      description:
        'EVs emit roughly a third as much per km as a petrol car on India\u2019s grid, and the gap widens as the grid gets cleaner.',
      category: 'Transport',
      icon: 'Zap',
      savingsKgPerYear: Math.round(per(120 * 0.12 * 52)),
      difficulty: 'Hard',
    });
    recs.push({
      id: 'eco-driving',
      title: 'Smooth driving and tyre pressure checks',
      description:
        'Aggressive acceleration and under-inflated tyres can burn 10\u201315% more fuel. Gentle driving is a free, instant saving.',
      category: 'Transport',
      icon: 'Gauge',
      savingsKgPerYear: Math.round(per(120 * 0.171 * 0.12 * 52)),
      difficulty: 'Easy',
    });
  }

  // Home energy recommendations
  const home = byKey['home'];
  if (home && home.tonsPerYear > 0.4) {
    recs.push({
      id: 'led-swap',
      title: 'Switch remaining bulbs to LED',
      description:
        'LEDs use up to 80% less electricity than incandescent bulbs and last years longer. One of the cheapest wins available.',
      category: 'Home Energy',
      icon: 'Lightbulb',
      savingsKgPerYear: Math.round(per(15 * 0.71 * 12)),
      difficulty: 'Easy',
    });
    recs.push({
      id: 'standby-kill',
      title: 'Eliminate standby power drain',
      description:
        'Devices on standby can add ~5\u201310% to a electricity bill. Switching off set-top boxes and chargers at the wall saves both energy and money.',
      category: 'Home Energy',
      icon: 'Power',
      savingsKgPerYear: Math.round(per(20 * 0.71 * 12)),
      difficulty: 'Easy',
    });
  }
  if (home && home.tonsPerYear > 0.9) {
    recs.push({
      id: 'ac-24',
      title: 'Set AC to 24\u00b0C instead of 18\u00b0C',
      description:
        'Each degree higher cuts AC energy use by roughly 6%. Setting 24\u00b0C is barely noticeable but trims a big chunk off summer bills.',
      category: 'Home Energy',
      icon: 'Thermometer',
      savingsKgPerYear: Math.round(per(60 * 0.71 * 12 * 0.3)),
      difficulty: 'Easy',
    });
    recs.push({
      id: 'solar',
      title: 'Rooftop solar or a green tariff',
      description:
        'If feasible, rooftop solar can offset most household grid emissions and pays back over a few years in most Indian states.',
      category: 'Home Energy',
      icon: 'Sun',
      savingsKgPerYear: Math.round(per(150 * 0.71 * 12 * 0.7)),
      difficulty: 'Hard',
    });
  }

  // Waste recommendations
  const waste = byKey['waste'];
  if (waste && waste.tonsPerYear > 0.05) {
    recs.push({
      id: 'compost',
      title: 'Compost kitchen waste at home',
      description:
        'Organic waste in landfills releases methane, a greenhouse gas far stronger than CO\u2082. Composting removes most of that impact.',
      category: 'Waste',
      icon: 'Recycle',
      savingsKgPerYear: Math.round(per(3 * 0.45 * 52)),
      difficulty: 'Medium',
    });
    recs.push({
      id: 'carry-bag',
      title: 'Carry a reusable bag and bottle',
      description:
        'Single-use plastics are emissions-heavy to produce and almost never recycled. A bag and bottle eliminate most of it effortlessly.',
      category: 'Waste',
      icon: 'ShoppingBag',
      savingsKgPerYear: Math.round(per(0.5 * 0.45 * 52 + 6)),
      difficulty: 'Easy',
    });
  }

  // Food recommendations
  const food = byKey['food'];
  if (food && food.tonsPerYear > 0.6) {
    recs.push({
      id: 'meatless-day',
      title: 'Go meat-free one day a week',
      description:
        'Meat — especially red meat — is far more emissions-intensive per meal. One plant-based day a week cuts food emissions meaningfully.',
      category: 'Food',
      icon: 'Salad',
      savingsKgPerYear: Math.round(per(0.8 * 52)),
      difficulty: 'Easy',
    });
  }
  if (food && food.tonsPerYear > 1.1) {
    recs.push({
      id: 'local-seasonal',
      title: 'Eat local and seasonal produce',
      description:
        'Out-of-season produce often travels far or grows in heated greenhouses. Seasonal local food is lower-carbon and usually cheaper.',
      category: 'Food',
      icon: 'Carrot',
      savingsKgPerYear: Math.round(per(0.3 * 365 * 0.1)),
      difficulty: 'Easy',
    });
  }

  // Flights recommendations
  const flights = byKey['flights'];
  if (flights && flights.tonsPerYear > 0.2) {
    recs.push({
      id: 'train-swap',
      title: 'Take the train for short trips',
      description:
        'For routes under 500 km, trains emit a small fraction of what a flight does — often at lower cost with city-centre stations.',
      category: 'Flights',
      icon: 'Train',
      savingsKgPerYear: Math.round(250 * 0.7),
      difficulty: 'Medium',
    });
  }

  // Always-available lifestyle recs
  recs.push({
    id: 'repair-reuse',
    title: 'Repair and reuse before replacing',
    description:
      'Extending the life of phones, clothes and appliances avoids the large embedded emissions of manufacturing new ones.',
    category: 'Lifestyle',
    icon: 'Wrench',
    savingsKgPerYear: Math.round(per(0.2 * KG_PER_TON * 0.1)),
    difficulty: 'Easy',
  });

  return recs.sort((a, b) => b.savingsKgPerYear - a.savingsKgPerYear);
}
