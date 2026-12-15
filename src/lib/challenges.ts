export interface Challenge {
  id: string;
  title: string;
  description: string;
  type: 'daily' | 'weekly';
  points: number;
  co2SavedKg: number;
  icon: string;
}

export const CHALLENGES: Challenge[] = [
  // Daily
  {
    id: 'd-public-transport',
    title: 'Take public transport today',
    description: 'Use the bus, metro or train for at least one trip instead of a car or bike.',
    type: 'daily',
    points: 15,
    co2SavedKg: 2.5,
    icon: 'Bus',
  },
  {
    id: 'd-lights-off',
    title: 'Lights and fans off when leaving',
    description: 'Switch off every light, fan and AC when leaving a room for the whole day.',
    type: 'daily',
    points: 10,
    co2SavedKg: 0.8,
    icon: 'Lightbulb',
  },
  {
    id: 'd-no-single-use',
    title: 'Zero single-use plastics',
    description: 'Get through the day without buying anything in single-use plastic.',
    type: 'daily',
    points: 15,
    co2SavedKg: 0.5,
    icon: 'ShoppingBag',
  },
  {
    id: 'd-meatless-meal',
    title: 'One plant-based meal',
    description: 'Make at least one meal today fully plant-based.',
    type: 'daily',
    points: 10,
    co2SavedKg: 1.2,
    icon: 'Salad',
  },
  {
    id: 'd-stairs',
    title: 'Take the stairs',
    description: 'Skip the lift or escalator all day and take the stairs instead.',
    type: 'daily',
    points: 5,
    co2SavedKg: 0.3,
    icon: 'MoveVertical',
  },
  {
    id: 'd-short-shower',
    title: '5-minute shower',
    description: 'Keep your shower under 5 minutes — heating water is energy-intensive.',
    type: 'daily',
    points: 10,
    co2SavedKg: 1.0,
    icon: 'Droplets',
  },
  // Weekly
  {
    id: 'w-bike-week',
    title: 'Cycle or walk 3 trips this week',
    description: 'Replace three short car trips with cycling or walking before the week ends.',
    type: 'weekly',
    points: 40,
    co2SavedKg: 6,
    icon: 'Bike',
  },
  {
    id: 'w-compost',
    title: 'Start composting kitchen waste',
    description: 'Set up a small compost bin or collect organic waste separately all week.',
    type: 'weekly',
    points: 50,
    co2SavedKg: 4,
    icon: 'Recycle',
  },
  {
    id: 'w-unplug',
    title: 'Zero-standby week',
    description: 'Unplug or switch off at the wall every charger and appliance this week.',
    type: 'weekly',
    points: 35,
    co2SavedKg: 3.5,
    icon: 'Power',
  },
  {
    id: 'w-ac-24',
    title: 'AC at 24\u00b0C all week',
    description: 'Keep the AC at 24\u00b0C or higher every time you use it this week.',
    type: 'weekly',
    points: 40,
    co2SavedKg: 8,
    icon: 'Thermometer',
  },
  {
    id: 'w-fix-food-waste',
    title: 'Zero food waste week',
    description: 'Plan meals so nothing edible gets thrown away this week.',
    type: 'weekly',
    points: 45,
    co2SavedKg: 5,
    icon: 'UtensilsCrossed',
  },
  {
    id: 'w-plant-something',
    title: 'Plant or adopt a plant',
    description: 'Plant a sapling or care for a plant every day this week.',
    type: 'weekly',
    points: 30,
    co2SavedKg: 2,
    icon: 'Sprout',
  },
];
