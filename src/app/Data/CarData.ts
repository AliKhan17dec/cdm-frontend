export interface CarListing {
  id: number;
  title: string;
  year: number;
  make: string;
  model: string;
  price: string;
  originalPrice: string;
  mileage: string;
  engine: string;
  horsepower: string;
  drivetrain: string;
  transmission: string;
  fuelType: string;
  mpg: string;
  exteriorColor: string;
  interiorColor: string;

  overview: {
    trim: string;
    condition: string;
    vin: string;
    stockNumber: string;
    bodyType: string;
  };

  fuelEconomy: {
    tankSize: string;
    city: string;
    highway: string;
    combined: string;
  };

  measurements: {
    doors: string;
    frontLegroom: string;
    backLegroom: string;
    cargoVolume: string;
  };

  safety: string[];      // e.g. ["ABS Brakes", "Blind Spot Monitoring", ...]
  options: string[];     // e.g. ["Bluetooth", "Navigation System", ...]
  location: string;
  images: string[];
  isFavorited: boolean;
  deal: string;
  dealerRating?: number;
  dealerReviewCount?: number;
  dealAmountBelowMarket?: string;
  sponsored: string;
  features: string;
}

export const carListings: CarListing[] = [
  {
    id: 1,
    title: "2025 Volkswagen Jetta Reviews, Pricing & Specs",
    year: 2018,
    make: "Honda",
    model: "CR-V EX-L AWD",
    price: "$17,995",
    originalPrice: "$600/mo",
    mileage: "27,098 mi",
    engine: "190 hp 1.5L I4",
    horsepower: "190 hp",
    drivetrain: "All-Wheel Drive",
    transmission: "Automatic",
    fuelType: "Gasoline",
    mpg: "30 MPG",
    exteriorColor: "Basque Red Pearl II",
    interiorColor: "White (Ivory)",
    overview: {
      trim: "EX-L AWD",
      condition: "Used",
      vin: "2HKRW2H86JH609075",
      stockNumber: "609075",
      bodyType: "SUV / Crossover",
    },
    fuelEconomy: {
      tankSize: "14 gal",
      city: "27 MPG",
      highway: "33 MPG",
      combined: "29 MPG",
    },
    measurements: {
      doors: "4 doors",
      frontLegroom: "41 in",
      backLegroom: "40 in",
      cargoVolume: "39 cu ft",
    },
    safety: [
      "ABS Brakes",
      "Curtain Airbags",
      "Adaptive Cruise Control",
      "Driver Airbag",
      "Backup Camera",
      "Front Side Airbags",
      "Blind Spot Monitoring",
      "Passenger Airbag"
    ],
    options: [
      "Alloy Wheels",
      "Navigation System",
      "Bluetooth",
      "Remote Start",
      "Heated Seats",
      "Sunroof/Moonroof",
      "Leather Seats"
    ],
    location: "Inwood, NY (20 mi away)",
    images: [
      "/AllCars/image (2).png",
      "/AllCars/Rectangle 37 (1).svg",
      "/AllCars/Rectangle 37.svg",
      "/AllCars/Rectangle 37.svg",
      "/AllCars/Rectangle 37.svg"
    ],
    isFavorited: false,
    deal: "Great Deal",
    dealerRating: 3,
    dealerReviewCount: 17,
    dealAmountBelowMarket: "$1,552 below market",
    sponsored: "Sponsored by Avis Chevrolet",
    features: "Adaptive Cruise Control • Alloy Wheels • & more"
  },
  {
    id: 2,
    title: "2025 Volkswagen Jetta Reviews, Pricing & Specs",
    year: 2020,
    make: "Suzuki",
    model: "CR-V EX-L AWD",
    price: "$17,999",
    originalPrice: "$600/mo",
    mileage: "27,096 mi",
    engine: "190 hp 1.5L I4",
    horsepower: "190 hp",
    drivetrain: "All-Wheel Drive",
    transmission: "Automatic",
    fuelType: "Gasoline",
    mpg: "30 MPG",
    exteriorColor: "Basque Red Pearl II",
    interiorColor: "White (Ivory)",
    overview: {
      trim: "EX-L AWD",
      condition: "Used",
      vin: "2HKRW2H86JH609075",
      stockNumber: "609075",
      bodyType: "SUV / Crossover",
    },
    fuelEconomy: {
      tankSize: "14 gal",
      city: "27 MPG",
      highway: "33 MPG",
      combined: "29 MPG",
    },
    measurements: {
      doors: "2 doors",
      frontLegroom: "41 in",
      backLegroom: "40 in",
      cargoVolume: "39 cu ft",
    },
    safety: [
      "ABS Brakes",
      "Curtain Airbags",
      "Adaptive Cruise Control",
      "Driver Airbag",
      "Backup Camera",
      "Front Side Airbags",
      "Blind Spot Monitoring",
      "Passenger Airbag"
    ],
    options: [
      "Alloy Wheels",
      "Navigation System",
      "Bluetooth",
      "Remote Start",
      "Heated Seats",
      "Sunroof/Moonroof",
      "Leather Seats"
    ],
    location: "Inwood, NY (20 mi away)",
    images: [
      "/AllCars/image (2).png",
      "/AllCars/Rectangle 37 (1).svg",
      "/AllCars/Rectangle 37.svg",
      "/AllCars/Rectangle 37.svg",
      "/AllCars/Rectangle 37.svg"
    ],
    isFavorited: false,
    deal: "Great Deal",
    dealerRating: 3,
    dealerReviewCount: 17,
    dealAmountBelowMarket: "$1,552 below market",
    sponsored: "Sponsored by Avis Chevrolet",
    features: "Adaptive Cruise Control • Alloy Wheels • & more"
  },
];