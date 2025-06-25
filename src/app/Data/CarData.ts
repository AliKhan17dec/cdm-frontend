interface CarListing {
  id: number;
  year: number;
  make: string;
  model: string;
  price: string;
  originalPrice: string;
  mileage: string;
  engine: string;
  sponsored: string;
  features: string;
  location: string;
  images: string[];      // <-- array for gallery
  isFavorited: boolean;
  deal: string;
  dealerRating?: number; // e.g. 3.0
  dealerReviewCount?: number; // e.g. 17
  dealAmountBelowMarket?: string; // e.g. "$1,552 below market"
}


export const carListings: CarListing[] = [
  {
    id: 1,
    year: 2018,
    make: "Honda",
    model: "CR-V EX-L AWD",
    price: "$17,995",
    originalPrice: "$600/mo",
    mileage: "27,096 mi",
    engine: "187 hp 2.5L I4",
    sponsored: "Sponsored by Avis Chevrolet",
    features: "Adaptive Cruise Control • Alloy Wheels • & more",
    location: "Inwood, NY (20 mi away)",
    images: [
      "/AllCars/Rectangle 37.svg",
      "/AllCars/Rectangle 37 (1).svg",
      "/AllCars/Rectangle 37.svg",
      "/AllCars/Rectangle 37.svg",
      "/AllCars/Rectangle 37.svg"
    ],
    isFavorited: false,
    deal: "Great Deal",
    dealerRating: 3,
    dealerReviewCount: 17,
    dealAmountBelowMarket: "$1,552 below market"
  },
  {
    id: 2,
    year: 2018,
    make: "Honda",
    model: "CR-V EX-L AWD",
    price: "$17,995",
    originalPrice: "$600/mo",
    mileage: "27,096 mi",
    engine: "187 hp 2.5L I4",
    sponsored: "Sponsored by Avis Chevrolet",
    features: "Adaptive Cruise Control • Alloy Wheels • & more",
    location: "Inwood, NY (20 mi away)",
    images: [
      "/AllCars/Rectangle 37.svg",
      "/AllCars/Rectangle 37 (1).svg",
      "/AllCars/Rectangle 37.svg",
      "/AllCars/Rectangle 37.svg",
      "/AllCars/Rectangle 37.svg"
    ],
    isFavorited: false,
    deal: "Great Deal",
    dealerRating: 3,
    dealerReviewCount: 17,
    dealAmountBelowMarket: "$1,552 below market"
  },
  {
    id: 3,
    year: 2018,
    make: "Honda",
    model: "CR-V EX-L AWD",
    price: "$17,995",
    originalPrice: "$600/mo",
    mileage: "27,096 mi",
    engine: "187 hp 2.5L I4",
    sponsored: "Sponsored by Avis Chevrolet",
    features: "Adaptive Cruise Control • Alloy Wheels • & more",
    location: "Inwood, NY (20 mi away)",
    images: [
      "/AllCars/Rectangle 37.svg",
      "/AllCars/Rectangle 37 (1).svg",
      "/AllCars/Rectangle 37.svg",
      "/AllCars/Rectangle 37.svg",
      "/AllCars/Rectangle 37.svg"
    ],
    isFavorited: false,
    deal: "Good Deal",
    dealerRating: 3,
    dealerReviewCount: 17,
    dealAmountBelowMarket: "$1,552 below market"
  },
  // ... more cars
];
