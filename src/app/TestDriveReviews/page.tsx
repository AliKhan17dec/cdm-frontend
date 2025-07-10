import SellingYourCar from "@/components/TestDriveReviews/SellingYourCar";
import BuyingAUsedCar from "@/components/TestDriveReviews/BuyingAUsedCar";
import TestDriveReviewsHero from "@/components/TestDriveReviews/TestDriveReviewsHero";
import FAQ from "@/app/UsedCar/components/FAQ";

export default function Home() {
  const articles = [
    {
      image: "/Rectangle 15 (12).svg",
      alt: "SUV vehicle",
      title: "The Best Used Cars Under $5,000 in 2025",
      description:
        "Exotic cars notwithstanding, you can get just about any used car you'd like for less than $5,000. We've combed CarGurus' listings for the best possible vehicle for your buck, in every vehicle class we",
      link: "/articles/best-used-cars-under-5000",
    },
    {
      image: "/Rectangle 15 (13).svg",
      alt: "Mercedes-Benz eSprinter",
      title: "2025 Mercedes-Benz eSprinter Pricing, Specs, and Release Dat",
      description:
        "The Mercedes-Benz eSprinter enters its second year of production with multiple updates. Most notable are two propulsion-battery options and a new short-wheelbase variant.",
      link: "/articles/mercedes-benz-esprinter",
    },
    {
      image: "/Rectangle 15 (14).svg",
      alt: "Nissan truck",
      title: "The Best Trucks Under $25,000 in 2025",
      description:
        "New trucks cost more than ever, but the prices of used ones finally seem to be cooling. You still can't find the latest and fanciest full-sizes for budget prices, but fortunately, there are plenty of good",
      link: "/articles/best-trucks-under-25000",
    },
    {
      image: "/Rectangle 15 (15).svg",
      alt: "Toyota Tacoma",
      title: "2023 Toyota Tacoma Towing Capacity",
      description:
        "For 2023, the midsize Toyota Tacoma can tow up to 6,800 pounds.",
      link: "/articles/toyota-tacoma-towing-capacity",
    },
  ];

  const articles2 = [
    {
      image: "/Rectangle 15 (16).svg",
      alt: "SUV vehicle",
      title: "2025 Mercedes-Benz eSprinter Pricing, Specs, and Release ...",
      description:
        "The Mercedes-Benz eSprinter enters its second year of production with multiple updates. Most notable are two propulsion-battery options and a new short-wheelbase variant.",
      link: "/articles/best-used-cars-under-5000",
    },
    {
      image: "/Rectangle 15 (17).svg",
      alt: "Mercedes-Benz eSprinter",
      title: "2025 Mercedes-Benz eSprinter Pricing, Specs, and Release Dat",
      description:
        "The Mercedes-Benz eSprinter enters its second year of production with multiple updates. Most notable are two propulsion-battery options and a new short-wheelbase variant.",
      link: "/articles/mercedes-benz-esprinter",
    },
    {
      image: "/Rectangle 15 (18).svg",
      alt: "Nissan truck",
      title: "The Best Trucks Under $25,000 in 2025",
      description:
        "New trucks cost more than ever, but the prices of used ones finally seem to be cooling. You still can't find the latest and fanciest full-sizes for budget prices, but fortunately, there are plenty of good",
      link: "/articles/best-trucks-under-25000",
    },
    {
      image: "/Rectangle 15 (19).svg",
      alt: "Toyota Tacoma",
      title: "2023 Toyota Tacoma Towing Capacity",
      description:
        "For 2023, the midsize Toyota Tacoma can tow up to 6,800 pounds.",
      link: "/articles/toyota-tacoma-towing-capacity",
    },
  ];

    const articles3 = [
    {
      image: "/Rectangle 15 (21).svg",
      alt: "SUV vehicle",
      title: "The Truth About Trade-Ins",
     
  
    },
    {
      image: "/Rectangle 15 (21).svg",
      alt: "Mercedes-Benz eSprinter",
      title: "Selling a Leased Car: Dealership vs Private vs Online",
      
  
    },
    {
      image: "/Rectangle 15 (22).svg",
      alt: "Nissan truck",
      title: "Understanding Taxes When Buying and Selling a Car",
      
    
    },
    {
      image: "/Rectangle 15 (21).svg",
      alt: "Toyota Tacoma",
      title: "Car Title Signed But Never Transferred: Here’s What to Do",
  
    },
  ];

      const articles4 = [
    {
      image: "/TestDrive/Rectangle 15 (23).svg",
      alt: "SUV vehicle",
      title: "2025 Volkswagen Golf R Review",
     
  
    },
    {
      image: "/TestDrive/Rectangle 15 (24).svg",
      alt: "Mercedes-Benz eSprinter",
      title: "2025 Volkswagen Golf GTI Review and Video",
      
  
    },
    {
      image: "/TestDrive/Rectangle 15 (25).svg",
      alt: "Nissan truck",
      title: "2025 Nissan Pathfinder Review",
      
    
    },
    {
      image: "/TestDrive/Rectangle 15 (26).svg",
      alt: "Toyota Tacoma",
      title: "2025 Chevrolet Traverse Review",
  
    },
  ];

  const articles5 = [
    {
      image: "/TestDrive/Rectangle 15 (27).svg",
      alt: "SUV vehicle",
      title: "2025 Volkswagen Golf R Review",
     
  
    },
    {
      image: "/TestDrive/Rectangle 15 (28).svg",
      alt: "Mercedes-Benz eSprinter",
      title: "2025 Volkswagen Golf GTI Review and Video",
      
  
    },
    {
      image: "/TestDrive/Rectangle 15 (29).svg",
      alt: "Nissan truck",
      title: "2025 Nissan Pathfinder Review",
      
    
    },
    {
      image: "/TestDrive/Rectangle 15 (30).svg",
      alt: "Toyota Tacoma",
      title: "2025 Chevrolet Traverse Review",
  
    },
  ];

   const articles6 = [
    {
      image: "/TestDrive/Rectangle 15 (31).svg",
      alt: "SUV vehicle",
      title: "2025 Volkswagen Golf R Review",
     
  
    },
    {
      image: "/TestDrive/Rectangle 15 (32).svg",
      alt: "Mercedes-Benz eSprinter",
      title: "2025 Volkswagen Golf GTI Review and Video",
      
  
    },
    {
      image: "/TestDrive/Rectangle 15 (33).svg",
      alt: "Nissan truck",
      title: "2025 Nissan Pathfinder Review",
      
    
    },
    {
      image: "/TestDrive/Rectangle 15 (34).svg",
      alt: "Toyota Tacoma",
      title: "2025 Chevrolet Traverse Review",
  
    },
  ];

    const articles7 = [
    {
      image: "/TestDrive/Rectangle 15 (35).svg",
      alt: "SUV vehicle",
      title: "2025 Volkswagen Golf R Review",
     
  
    },
    {
      image: "/TestDrive/Rectangle 15 (36).svg",
      alt: "Mercedes-Benz eSprinter",
      title: "2025 Volkswagen Golf GTI Review and Video",
      
  
    },
    {
      image: "/TestDrive/Rectangle 15 (37).svg",
      alt: "Nissan truck",
      title: "2025 Nissan Pathfinder Review",
      
    
    },
    {
      image: "/TestDrive/Rectangle 15 (31).svg",
      alt: "Toyota Tacoma",
      title: "2025 Chevrolet Traverse Review",
  
    },
  ];

    const articles8 = [
    {
      image: "/TestDrive/Rectangle 15 (38).svg",
      alt: "SUV vehicle",
      title: "2025 Volkswagen Golf R Review",
     
  
    },
    {
      image: "/TestDrive/Rectangle 15 (39).svg",
      alt: "Mercedes-Benz eSprinter",
      title: "2025 Volkswagen Golf GTI Review and Video",
      
  
    },
    {
      image: "/TestDrive/Rectangle 15 (40).svg",
      alt: "Nissan truck",
      title: "2025 Nissan Pathfinder Review",
      
    
    },
    {
      image: "/TestDrive/Rectangle 15 (41).svg",
      alt: "Toyota Tacoma",
      title: "2025 Chevrolet Traverse Review",
  
    },
  ];


  return (
    <>
      <TestDriveReviewsHero />
      <BuyingAUsedCar articles={articles} />
      <BuyingAUsedCar articles={articles2} />
      <SellingYourCar title="Selling your car" articles={articles3} />
      <SellingYourCar title="Latest expert reviews" articles={articles4} />
      <SellingYourCar title="Previews" articles={articles5} />
      <SellingYourCar title="Best by Catogary" articles={articles6} />
      <SellingYourCar title="Shopping & negotiating" articles={articles7} />
      <SellingYourCar title="Shopping & negotiating" articles={articles8} />
      <FAQ />
      
    </>
  );
}
