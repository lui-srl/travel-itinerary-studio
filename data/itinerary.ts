
import { Stage } from '../types';

export const itineraryData: Stage[] = [
  {
    id: 1,
    title: "Arrival & Acclimatization",
    region: "Java",
    location: "Jakarta",
    imageUrl: "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?q=80&w=2069&auto=format&fit=crop", // Jakarta Skyline Dusk
    dates: { start: "2025-07-30", end: "2025-08-01" },
    weather: { summary: "Hot & Humid", temperature: "28-33°C", icon: "partly-cloudy" },
    dailyPlan: [
      { 
          day: "30 Jul", 
          locationLabel: "Soekarno-Hatta Int.",
          accommodation: "Mercure Jakarta Batavia",
          activities: [{ time: "18:00", endTime: "20:00", description: "Arrival at Soekarno-Hatta (CGK). Hotel transfer & welcome dinner.", type: 'TRANSPORT', metadata: { transportMode: 'CAR' } }] 
      },
      { 
          day: "31 Jul", 
          locationLabel: "Kota Tua (Old Town)",
          accommodation: "Mercure Jakarta Batavia",
          activities: [
              { time: "09:00", endTime: "12:00", description: "Explore Kota Tua history & Fatahillah Museum.", type: 'ACTIVITY' }, 
              { time: "13:00", endTime: "14:30", description: "Lunch at the colonial Café Batavia.", type: 'ACTIVITY' }, 
              { time: "15:00", endTime: "17:00", description: "Sunda Kelapa Harbor tour.", type: 'ACTIVITY' }
          ] 
      },
      { 
          day: "01 Aug", 
          locationLabel: "Transit Day",
          activities: [
              { time: "08:00", endTime: "11:30", description: "Flight: Jakarta (CGK) -> Medan (KNO).", type: 'FLIGHT', metadata: { flightNumber: 'GA182', transportMode: 'FLIGHT' } }, 
              { time: "12:00", endTime: "16:00", description: "Overland transfer to Bukit Lawang.", type: 'TRANSPORT', metadata: { transportMode: 'CAR' } }
          ] 
      }
    ],
    whatToPack: [{ item: "Universal Power Adapter", checked: false }, { item: "Sunscreen SPF 50+", checked: true }, { item: "Tropical Strength Insect Repellent", checked: true }],
    foodSuggestions: [{ name: "Nasi Goreng", description: "Indonesian fried rice with kecap manis." }, { name: "Sate Ayam", description: "Chicken satay skewers with peanut sauce." }],
    bookingDetails: [
      { id: "b1", type: "FLIGHT", item: "Flight AMS -> CGK", cost: "1200€", costValue: 1200, status: "PAID", confirmationCode: "XYZ123", provider: "Garuda Indonesia", seat: "42A", time: "16:45" },
      { id: "b2", type: "HOTEL", item: "Mercure Jakarta Batavia", cost: "150€", costValue: 150, status: "PAID", confirmationCode: "JKT456", address: "Jl. Kali Besar Tim. No.44, Kota Tua, Jakarta", provider: "Booking.com" },
      { id: "b3", type: "FLIGHT", item: "Flight CGK -> KNO", cost: "80€", costValue: 80, status: "PAID", confirmationCode: "QZ8050", provider: "AirAsia", seat: "12F", gate: "D4" }
    ],
    coords: { lat: -6.1352, lon: 106.8133 }
  },
  {
    id: 2,
    title: "Orangutans & Elephants",
    region: "Sumatra",
    location: "Bukit Lawang",
    imageUrl: "https://images.unsplash.com/photo-1626084582775-47c243f0449a?q=80&w=2070&auto=format&fit=crop", // Jungle River
    dates: { start: "2025-08-01", end: "2025-08-04" },
    weather: { summary: "Tropical Rain", temperature: "25-31°C", icon: "rain" },
    dailyPlan: [
      { 
          day: "02 Aug", 
          locationLabel: "Gunung Leuser Nat. Park",
          accommodation: "Eco Lodge Bukit Lawang",
          activities: [
              { time: "09:00", endTime: "13:00", description: "Jungle trekking: Orangutan spotting.", type: 'ACTIVITY' }, 
              { time: "17:00", description: "River tubing back to lodge.", type: 'ACTIVITY' }
          ] 
      },
      { 
          day: "03 Aug", 
          locationLabel: "Tangkahan",
          accommodation: "Eco Lodge Bukit Lawang",
          activities: [
              { time: "10:00", endTime: "12:30", description: "Tangkahan Elephant Sanctuary.", type: 'ACTIVITY' }, 
              { time: "13:00", endTime: "15:00", description: "River bathing with elephants.", type: 'ACTIVITY' }
          ] 
      },
      { 
          day: "04 Aug", 
          locationLabel: "Transit to Yogyakarta",
          activities: [{ time: "07:00", endTime: "10:00", description: "Transfer to Medan (KNO) -> Flight to Yogyakarta (YIA).", type: 'FLIGHT' }] 
      }
    ],
    whatToPack: [{ item: "Waterproof Hiking Shoes", checked: false }, { item: "Rain Poncho", checked: true }, { item: "Binoculars", checked: false }],
    foodSuggestions: [{ name: "Rendang", description: "Rich, tender coconut beef stew." }, { name: "Gado-gado", description: "Steamed veggies with peanut sauce." }],
    bookingDetails: [
      { id: "b4", type: "HOTEL", item: "Eco Lodge Bukit Lawang", cost: "200€", costValue: 200, status: "PAID", confirmationCode: "BLW789", address: "Bukit Lawang, Bohorok, Langkat Regency", provider: "Direct Booking" },
      { id: "b5", type: "ACTIVITY", item: "Wildlife Tour Guide", cost: "150€", costValue: 150, status: "TO PAY", notes: "Pay in cash (IDR) upon arrival." },
      { id: "b6", type: "FLIGHT", item: "Flight KNO -> YIA", cost: "110€", costValue: 110, status: "PAID", confirmationCode: "GA191", provider: "Garuda Indonesia", seat: "22C" }
    ],
    coords: { lat: 3.5511, lon: 98.1462 }
  },
  {
    id: 3,
    title: "Ancient Temples",
    region: "Java",
    location: "Yogyakarta",
    imageUrl: "https://images.unsplash.com/photo-1596402184320-417e7178b2cd?q=80&w=2070&auto=format&fit=crop", // Borobudur
    dates: { start: "2025-08-04", end: "2025-08-07" },
    weather: { summary: "Sunny", temperature: "24-32°C", icon: "sunny" },
    dailyPlan: [
        { 
            day: "05 Aug", 
            locationLabel: "Borobudur Area",
            accommodation: "Phoenix Hotel Yogyakarta",
            activities: [
                { time: "04:30", endTime: "07:00", description: "Sunrise at Borobudur Temple.", type: 'ACTIVITY' }, 
                { time: "09:00", description: "Pawon & Mendut Temples.", type: 'ACTIVITY' }, 
                { time: "15:00", description: "Sultan's Palace (Kraton).", type: 'ACTIVITY' }
            ] 
        },
        { 
            day: "06 Aug", 
            locationLabel: "Prambanan Area",
            accommodation: "Phoenix Hotel Yogyakarta",
            activities: [
                { time: "09:00", endTime: "12:00", description: "Prambanan Temple Complex.", type: 'ACTIVITY' }, 
                { time: "14:00", description: "Batik making workshop.", type: 'ACTIVITY' }, 
                { time: "19:00", endTime: "21:00", description: "Ramayana Ballet.", type: 'ACTIVITY' }
            ] 
        },
        { 
            day: "07 Aug", 
            locationLabel: "Train Journey",
            activities: [{ time: "08:00", endTime: "13:00", description: "Scenic Train: Yogyakarta -> Malang.", type: 'TRANSPORT', metadata: { transportMode: 'TRAIN' } }] 
        }
    ],
    whatToPack: [{ item: "Sarong (modest dress)", checked: true }, { item: "Sun Hat", checked: true }],
    foodSuggestions: [{ name: "Gudeg", description: "Sweet jackfruit stew." }, { name: "Bakpia", description: "Sweet bean-filled pastries." }],
    bookingDetails: [
      { id: "b7", type: "HOTEL", item: "Phoenix Hotel Yogyakarta", cost: "180€", costValue: 180, status: "PAID", confirmationCode: "YIA101", address: "Jl. Jend. Sudirman No.9, Yogyakarta", provider: "Agoda" },
      { id: "b8", type: "ACTIVITY", item: "Borobudur Sunrise Ticket", cost: "100€", costValue: 100, status: "PAID", confirmationCode: "TOUR555", notes: "Enter via Manohara gate." },
      { id: "b9", type: "TRANSPORT", item: "Train Taksaka Pagi", cost: "30€", costValue: 30, status: "TO PAY", seat: "Exec 4-12A", provider: "KAI Access" }
    ],
    coords: { lat: -7.7956, lon: 110.3695 }
  },
  {
    id: 4,
    title: "Waterfalls & Villages",
    region: "Java",
    location: "Malang",
    imageUrl: "https://images.unsplash.com/photo-1605112622387-8c4e4c711934?q=80&w=2070&auto=format&fit=crop", // Tumpak Sewu
    dates: { start: "2025-08-07", end: "2025-08-09" },
    weather: { summary: "Cool & Fresh", temperature: "20-28°C", icon: "partly-cloudy" },
     dailyPlan: [
      { 
          day: "08 Aug", 
          locationLabel: "Tumpak Sewu",
          accommodation: "Tugu Malang Hotel",
          activities: [
              { time: "07:00", endTime: "09:00", description: "Depart for Tumpak Sewu Waterfall.", type: 'TRANSPORT' }, 
              { time: "10:00", endTime: "13:00", description: "Trek to the 'Thousand Waterfalls'.", type: 'ACTIVITY' }, 
              { time: "15:00", description: "Jodipan Colorful Village.", type: 'ACTIVITY' }
          ] 
      },
      { 
          day: "09 Aug", 
          locationLabel: "Malang City",
          activities: [
              { time: "09:00", description: "Rest & prep for volcano night.", type: 'ACTIVITY' }, 
              { time: "23:00", description: "Jeep pickup for Mt. Bromo.", type: 'TRANSPORT', metadata: { transportMode: 'CAR' } }
          ] 
      }
    ],
    whatToPack: [{ item: "Microfiber Towel", checked: true }, { item: "Waterproof Phone Case", checked: false }],
    foodSuggestions: [{ name: "Bakso Malang", description: "Meatball soup with wontons." }],
    bookingDetails: [
      { id: "b10", type: "HOTEL", item: "Tugu Malang Hotel", cost: "100€", costValue: 100, status: "PAID", confirmationCode: "MLG212", address: "Jl. Tugu No.3, Klojen, Malang", provider: "Booking.com" },
      { id: "b11", type: "ACTIVITY", item: "Tumpak Sewu Guide", cost: "50€", costValue: 50, status: "TO PAY" }
    ],
    coords: { lat: -7.9666, lon: 112.6326 }
  },
  {
    id: 5,
    title: "Ring of Fire",
    region: "Java",
    location: "Bromo & Ijen",
    imageUrl: "https://images.unsplash.com/photo-1588668214407-6ea9a6d8c272?q=80&w=2154&auto=format&fit=crop", // Bromo Crater
    dates: { start: "2025-08-09", end: "2025-08-12" },
    weather: { summary: "Cold Nights", temperature: "5-25°C", icon: "sunny" },
    dailyPlan: [
      { 
          day: "10 Aug", 
          locationLabel: "Mt. Bromo",
          activities: [
              { time: "04:00", endTime: "06:30", description: "Sunrise at Mt. Bromo (Penanjakan).", type: 'ACTIVITY' }, 
              { time: "07:00", endTime: "09:00", description: "Crater Rim Hike.", type: 'ACTIVITY' }, 
              { time: "12:00", description: "Drive to Ijen area.", type: 'TRANSPORT' }
          ] 
      },
      { 
          day: "11 Aug", 
          locationLabel: "Kawah Ijen",
          activities: [
              { time: "01:00", description: "Ijen Night Trek: Blue Flames.", type: 'ACTIVITY' }, 
              { time: "05:00", description: "Acid Lake Sunrise.", type: 'ACTIVITY' }, 
              { time: "14:00", description: "Ferry to Bali.", type: 'TRANSPORT', metadata: { transportMode: 'BOAT' } }
          ] 
      },
      { 
          day: "12 Aug", 
          locationLabel: "Transit to Gili",
          activities: [{ time: "10:00", endTime: "12:30", description: "Fast boat: Bali -> Gili Air.", type: 'TRANSPORT', metadata: { transportMode: 'BOAT' } }] 
      }
    ],
    whatToPack: [{ item: "Heavy Jacket/Fleece", checked: true }, { item: "Gas Mask (Ijen)", checked: false }, { item: "Headlamp", checked: true }],
    foodSuggestions: [{ name: "Jagung Bakar", description: "Grilled corn on the cob." }],
    bookingDetails: [
      { id: "b12", type: "ACTIVITY", item: "Volcano Tour (3D/2N)", cost: "250€", costValue: 250, status: "PAID", confirmationCode: "VOLC321", provider: "Java Adventure", notes: "Includes Jeep and Entrance Fees" },
      { id: "b13", type: "TRANSPORT", item: "Ketapang Ferry", cost: "5€", costValue: 5, status: "TBD", notes: "Buy at harbor" },
      { id: "b14", type: "TRANSPORT", item: "Fast Boat to Gili", cost: "30€", costValue: 30, status: "TO PAY", provider: "Eka Jaya", time: "11:00" }
    ],
    coords: { lat: -7.9425, lon: 112.9530 }
  },
  {
    id: 6,
    title: "Island Paradise",
    region: "Lombok",
    location: "Gili Air & Kuta",
    imageUrl: "https://images.unsplash.com/photo-1573790387438-4da905039392?q=80&w=2025&auto=format&fit=crop", // Gili Beach
    dates: { start: "2025-08-12", end: "2025-08-17" },
    weather: { summary: "Perfect Sun", temperature: "26-32°C", icon: "sunny" },
    dailyPlan: [
      { 
          day: "13 Aug", 
          locationLabel: "Gili Air",
          accommodation: "Manta Dive Resort",
          activities: [
              { time: "10:00", description: "Turtle Snorkeling.", type: 'ACTIVITY' }, 
              { time: "19:00", description: "Beachside BBQ.", type: 'ACTIVITY' }
          ] 
      },
      { 
          day: "14 Aug", 
          locationLabel: "Gili Air",
          accommodation: "Manta Dive Resort",
          activities: [{ time: "All day", description: "Cycle around the island.", type: 'ACTIVITY' }] 
      },
      { 
          day: "15 Aug", 
          locationLabel: "Kuta Lombok",
          accommodation: "Mana Yoga Retreat",
          activities: [
              { time: "11:00", description: "Boat to Lombok -> Drive to Kuta.", type: 'TRANSPORT' }, 
              { time: "15:00", endTime: "18:30", description: "Sunset at Tanjung Aan.", type: 'ACTIVITY' }
          ] 
      },
      { 
          day: "16 Aug", 
          locationLabel: "Selong Belanak",
          accommodation: "Mana Yoga Retreat",
          activities: [{ time: "09:00", endTime: "11:00", description: "Surf lesson at Selong Belanak.", type: 'ACTIVITY' }] 
      },
      { 
          day: "17 Aug", 
          locationLabel: "Transit",
          activities: [{ time: "08:00", description: "Flight: Lombok (LOP) -> Labuan Bajo (LBJ).", type: 'FLIGHT', metadata: { transportMode: 'FLIGHT' } }] 
      }
    ],
    whatToPack: [{ item: "Swimwear", checked: true }, { item: "Reef Shoes", checked: false }, { item: "GoPro", checked: false }],
    foodSuggestions: [{ name: "Ayam Taliwang", description: "Spicy grilled chicken." }, { name: "Ikan Bakar", description: "Grilled fish." }],
    bookingDetails: [
      { id: "b15", type: "HOTEL", item: "Manta Dive Resort", cost: "250€", costValue: 250, status: "PAID", confirmationCode: "GILI432", address: "Gili Air, Lombok", provider: "Direct" },
      { id: "b16", type: "HOTEL", item: "Mana Yoga Retreat", cost: "150€", costValue: 150, status: "TO PAY", address: "Kuta, Lombok", provider: "Booking.com" },
      { id: "b17", type: "FLIGHT", item: "Flight LOP -> LBJ", cost: "70€", costValue: 70, status: "PAID", confirmationCode: "IW1830", provider: "Wings Air", seat: "18A" }
    ],
    coords: { lat: -8.3579, lon: 116.0792 }
  },
  {
    id: 7,
    title: "Dragons & Highlands",
    region: "Flores",
    location: "Komodo & Wae Rebo",
    imageUrl: "https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?q=80&w=2070&auto=format&fit=crop", // Padar Island
    dates: { start: "2025-08-17", end: "2025-08-21" },
    weather: { summary: "Dry Heat", temperature: "27-34°C", icon: "sunny" },
    dailyPlan: [
      { 
          day: "18 Aug", 
          locationLabel: "Komodo National Park",
          accommodation: "Ayana Komodo",
          activities: [{ time: "08:00", endTime: "16:00", description: "Komodo Boat Tour: Rinca (Dragons), Padar Island Hike, Pink Beach.", type: 'ACTIVITY' }] 
      },
      { 
          day: "19 Aug", 
          locationLabel: "Denge Village",
          activities: [{ time: "07:00", description: "Start journey to Wae Rebo.", type: 'TRANSPORT' }] 
      },
      { 
          day: "20 Aug", 
          locationLabel: "Wae Rebo Village",
          accommodation: "Village Homestay",
          activities: [
              { time: "09:00", endTime: "12:00", description: "Wae Rebo traditional village experience.", type: 'ACTIVITY' }, 
              { time: "14:00", description: "Hike down & return to Labuan Bajo.", type: 'ACTIVITY' }
          ] 
      },
      { 
          day: "21 Aug", 
          locationLabel: "Start Overland",
          activities: [{ time: "09:00", description: "Begin Trans-Flores Overland.", type: 'TRANSPORT' }] 
      }
    ],
    whatToPack: [{ item: "Cash (ATMs scarce)", checked: false }, { item: "Power Bank 20k mAh", checked: true }, { item: "Sleeping Bag Liner", checked: false }],
    foodSuggestions: [{ name: "Fresh Seafood", description: "Night market grill in Labuan Bajo." }],
    bookingDetails: [
      { id: "b18", type: "ACTIVITY", item: "Komodo Boat Charter", cost: "80€", costValue: 80, status: "PAID", confirmationCode: "KOMODO654", provider: "Le Pirate", time: "07:30" },
      { id: "b19", type: "ACTIVITY", item: "Wae Rebo Tour", cost: "180€", costValue: 180, status: "TO PAY", notes: "Includes trekking guide" },
      { id: "b20", type: "HOTEL", item: "Ayana Komodo", cost: "120€", costValue: 120, status: "PAID", confirmationCode: "LBJ888", address: "Labuan Bajo, Flores", provider: "Agoda" }
    ],
    coords: { lat: -8.4970, lon: 119.8858 }
  },
  {
    id: 8,
    title: "The Flores Overland",
    region: "Flores",
    location: "Kelimutu Volcano",
    imageUrl: "https://images.unsplash.com/photo-1629196914168-3a9644338eb5?q=80&w=2070&auto=format&fit=crop", // Kelimutu Lakes
    dates: { start: "2025-08-21", end: "2025-08-24" },
    weather: { summary: "Variable", temperature: "18-30°C", icon: "cloudy" },
    dailyPlan: [
      { 
          day: "21 Aug", 
          locationLabel: "Ruteng",
          activities: [{ time: "All day", description: "Drive: LBJ -> Ruteng. Spider web rice fields.", type: 'TRANSPORT' }] 
      },
      { 
          day: "22 Aug", 
          locationLabel: "Bajawa",
          activities: [{ time: "All day", description: "Drive: Ruteng -> Bajawa. Bena Traditional Village.", type: 'TRANSPORT' }] 
      },
      { 
          day: "23 Aug", 
          locationLabel: "Moni",
          activities: [{ time: "All day", description: "Drive: Bajawa -> Moni. Blue stone beach.", type: 'TRANSPORT' }] 
      },
      { 
          day: "24 Aug", 
          locationLabel: "Kelimutu -> Bali",
          activities: [
              { time: "04:30", endTime: "08:00", description: "Kelimutu Tri-colored Lakes Sunrise.", type: 'ACTIVITY' }, 
              { time: "11:00", endTime: "12:30", description: "Flight: Ende (ENE) -> Bali (DPS).", type: 'FLIGHT', metadata: { transportMode: 'FLIGHT' } }
          ] 
      }
    ],
    whatToPack: [{ item: "Sweater", checked: true }, { item: "Motion Sickness Pills", checked: false }],
    foodSuggestions: [{ name: "Flores Coffee", description: "Strong, aromatic local brew." }],
    bookingDetails: [
      { id: "b21", type: "TRANSPORT", item: "Private Driver (4 days)", cost: "400€", costValue: 400, status: "PAID", confirmationCode: "FLORES999", provider: "Flores Road Trip", notes: "Driver: Pak Budi +62812345678" },
      { id: "b22", type: "FLIGHT", item: "Flight ENE -> DPS", cost: "90€", costValue: 90, status: "PAID", confirmationCode: "IW1821", provider: "Wings Air", seat: "5C" }
    ],
    coords: { lat: -8.7473, lon: 121.6433 }
  },
  {
    id: 9,
    title: "The Final Sunset",
    region: "Bali",
    location: "Uluwatu",
    imageUrl: "https://images.unsplash.com/photo-1537953773345-d17276473106?q=80&w=2050&auto=format&fit=crop", // Uluwatu Cliffs
    dates: { start: "2025-08-24", end: "2025-08-28" },
    weather: { summary: "Golden Hour", temperature: "26-31°C", icon: "sunny" },
    dailyPlan: [
      { 
          day: "25 Aug", 
          locationLabel: "Canggu",
          accommodation: "The Slow Canggu",
          activities: [
              { time: "10:00", description: "Canggu vibes.", type: 'ACTIVITY' }, 
              { time: "17:00", description: "Sunset drinks at La Brisa.", type: 'ACTIVITY' }
          ] 
      },
      { 
          day: "26 Aug", 
          locationLabel: "Uluwatu",
          accommodation: "Suarga Padang Padang",
          activities: [
              { time: "09:00", endTime: "11:00", description: "Transfer to Uluwatu.", type: 'TRANSPORT' }, 
              { time: "16:00", endTime: "19:00", description: "Uluwatu Temple & Kecak Fire Dance.", type: 'ACTIVITY' }
          ] 
      },
      { 
          day: "27 Aug", 
          locationLabel: "Uluwatu Beaches",
          accommodation: "Suarga Padang Padang",
          activities: [{ time: "All day", description: "Surf at Padang Padang & Sunday's Beach Club.", type: 'ACTIVITY' }] 
      },
      { 
          day: "28 Aug", 
          locationLabel: "Departure",
          activities: [{ time: "18:00", description: "Airport Transfer (DPS). Home bound.", type: 'TRANSPORT' }] 
      }
    ],
    whatToPack: [{ item: "Party Outfit", checked: false }, { item: "Souvenir Space", checked: false }],
    foodSuggestions: [{ name: "Babi Guling", description: "Roast suckling pig." }, { name: "Smoothie Bowls", description: "Instagrammable breakfast." }],
    bookingDetails: [
      { id: "b23", type: "HOTEL", item: "The Slow Canggu", cost: "200€", costValue: 200, status: "PAID", confirmationCode: "CGU001", address: "Jl. Batu Bolong, Canggu", provider: "Direct" },
      { id: "b24", type: "HOTEL", item: "Suarga Padang Padang", cost: "250€", costValue: 250, status: "TO PAY", address: "Uluwatu, Bali", provider: "Booking.com" },
      { id: "b25", type: "FLIGHT", item: "Flight DPS -> AMS", cost: "TBD", costValue: 0, status: "TBD", provider: "KLM", notes: "Flight not yet booked" }
    ],
    coords: { lat: -8.8152, lon: 115.0884 }
  }
];
