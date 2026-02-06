
export type WeatherIconType = 'sunny' | 'cloudy' | 'partly-cloudy' | 'rain' | 'storm';
export type PaymentStatus = 'PAID' | 'TO PAY' | 'TBD';
export type BookingType = 'FLIGHT' | 'HOTEL' | 'TRANSPORT' | 'ACTIVITY';
// Removed 'LOCATION' from ActivityType
export type ActivityType = 'FLIGHT' | 'TRANSPORT' | 'HOTEL' | 'ACTIVITY';

export type TransportMode = 'FLIGHT' | 'BUS' | 'CAR' | 'BOAT' | 'TRAIN' | 'OTHER';

export interface DateRange {
  start: string;
  end: string;
}

export interface WeatherInfo {
  summary: string;
  temperature: string;
  icon: WeatherIconType;
}

export interface ActivityMetadata {
    bookingRef?: string;
    flightNumber?: string;
    seat?: string;
    gate?: string;
    address?: string;
    notes?: string;
    cost?: string;
    provider?: string;
    transportMode?: TransportMode;
    coordinates?: {
        lat: number;
        lon: number;
    };
    startDate?: string; // YYYY-MM-DD
    endDate?: string;   // YYYY-MM-DD
}

export interface Activity { 
  time: string; 
  endTime?: string; 
  description: string;
  type?: ActivityType;
  metadata?: ActivityMetadata;
}

export interface DailyPlan {
  day: string;
  // New fields for Day Context
  locationLabel?: string; // e.g., "Ubud Center" or "Kota Tua"
  accommodation?: string; // e.g., "Mercure Batavia"
  activities: Activity[];
}

export interface PackingItem {
  item: string;
  checked: boolean;
}

export interface FoodItem {
  name: string;
  description: string;
  ingredients?: string[];
  gallery?: string[];
}

export interface Booking {
  id: string;
  type: BookingType;
  item: string;
  cost: string; // e.g., "1200€"
  costValue?: number; // numeric value for calculations
  status: PaymentStatus;
  confirmationCode?: string;
  provider?: string; // e.g., "Garuda Indonesia", "Booking.com"
  seat?: string; // e.g., "12A"
  gate?: string;
  time?: string;
  address?: string; // For hotels
  notes?: string;
}

export interface Stage {
  id: number;
  title: string;
  region: string;
  location: string;
  imageUrl: string;
  dates: DateRange;
  weather: WeatherInfo;
  dailyPlan: DailyPlan[];
  whatToPack: PackingItem[];
  foodSuggestions: FoodItem[];
  bookingDetails: Booking[];
  coords: { lat: number; lon: number };
  localGems?: { title: string; description: string }[];
}
