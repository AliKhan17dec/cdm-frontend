import AboutOurCar from "@/components/HomePage/AboutOurCar";
import WhyDoMore from "@/components/StartYourOnlinePurchase/WhyDoMore";
import BuyersResources from "@/components/UsedCarValue/BuyersResources";
import HowItsWorkUsedCar from "@/components/UsedCarValue/HowItsWorkUsedCarValue";
import SellersResources from "@/components/UsedCarValue/SellersResources";
import SellYourCarWithCarDeal from "@/components/UsedCarValue/SellYourCarWithCarDeal";
import UsedCarValueHero from "@/components/UsedCarValue/UsedCardValueHero";

const customFeatures = [
  {
    logo: "/History 2.svg",
    title: "Get a real-time valuation",
    description: "See your car's current market value powered by real-time pricing data.",
  },
  {
    logo: "/image 3 (traced) (1).svg",
    title: "Track your car’s value",
    description: "Receive monthly emails with your car's updated value and market insights.",
  },
  {
    logo: "/image 2 (traced) (1).svg",
    title: "Know when to buy or sell",
    description: "Make informed decisions with the latest trends, sales, and up-to-date pricing.",
  },
];

export default function Home() {
  return (
    <>
      <UsedCarValueHero />

      <WhyDoMore
        title="Why Choose Our Online Car Buying Experience?"
        features={customFeatures}
      />
      <HowItsWorkUsedCar />
      <SellYourCarWithCarDeal />
      <AboutOurCar />
      <SellersResources />
      <BuyersResources />
    </>
  );
}
