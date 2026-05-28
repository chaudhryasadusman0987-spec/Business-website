export interface Vehicle {
  id: string
  name: string
  category: string
  seats: number
  dailyRate: number
  weeklyRate: number
  description: string
}

// TODO(dashboard): replace with API call
export const vehicles: Vehicle[] = [
  {
    id: 'economy',
    name: 'Economy Sedan',
    category: 'Car',
    seats: 5,
    dailyRate: 59,
    weeklyRate: 349,
    description: 'Fuel-efficient city runabout, perfect for urban commuting.',
  },
  {
    id: 'suv',
    name: 'Mid-size SUV',
    category: 'SUV',
    seats: 7,
    dailyRate: 99,
    weeklyRate: 599,
    description: 'Comfortable family SUV with ample luggage space.',
  },
  {
    id: 'van',
    name: 'Cargo Van',
    category: 'Van',
    seats: 2,
    dailyRate: 119,
    weeklyRate: 699,
    description: 'Ideal for deliveries and trade use.',
  },
]
