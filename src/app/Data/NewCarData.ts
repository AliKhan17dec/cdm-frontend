export interface CarListing {
  id: number;
  title: string;
  year: number;
  make: string;
  model: string;
  price: string;
  mileage: string;
  images: string[];
  deal: string;
}

export const carListings: CarListing[] = [
  {
     id: 1,
     title: "2025 Volkswagen Jetta Reviews, Pricing & Specs",
    year: 2025,
    make: "Volkswagen",
    model: "Jetta",
    price: "22,495",
    mileage: "99,203",
    images: [
      "/AllCars/image (2).png",
      "/AllCars/Rectangle 37 (1).svg",
      "/AllCars/Rectangle 37.svg",
      "/AllCars/Rectangle 37.svg",
      "/AllCars/Rectangle 37.svg"
    ],
    deal: "Great Deal"
  },
];