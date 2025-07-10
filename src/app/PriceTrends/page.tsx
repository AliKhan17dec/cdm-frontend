import CarPricing from "@/components/PriceTrends/CarPricing";
import MyCarWorth from "@/components/PriceTrends/MyCarWorth";
import PriceTrendHero from "@/components/PriceTrends/PriceTrendHero";
import QuestionsAnswers from "@/components/PriceTrends/QuestionsAnswers";
import UsedCarPriceIndex from "@/components/PriceTrends/UsedCarPriceIndex";
import VehiclePricingTable from "@/components/PriceTrends/VehiclePricingTable";
import FAQ from "@/app/UsedCar/components/FAQ";

export default function Home() {
  return (
    <>
      <PriceTrendHero />
      <CarPricing />
      <UsedCarPriceIndex />
      <VehiclePricingTable />
      <MyCarWorth />
      <FAQ />
      <QuestionsAnswers />
    </>
  );
}
