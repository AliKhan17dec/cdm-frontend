import BrowseCertifiedPreOwned from "@/components/UsedCar/BrowseCertifiedPreOwned";
import ByMakeAndModalSection from "@/components/UsedCar/ByMakeAndModalSection";
import FAQ from "@/components/UsedCar/FAQ";
import FindGreatDeal from "@/components/UsedCar/FindGreatDeal";
import PopularCars from "@/components/UsedCar/PopularCars";
import SellYourCarYourSelf from "@/components/UsedCar/SellYourCarYourself";
import ShoppingForUsedCar from "@/components/UsedCar/ShoppingForUsedCar";
import TipsAndAdvice from "@/components/UsedCar/TipsAndAdvice";
import UsedCarHero from "@/components/UsedCar/UsedCarHero";
import {cards} from "@/app/Data/BodyTypeData";
export default function Home() {
  return (
    <>
      <UsedCarHero />
      <br />
      <br />
      <br />
      <br />
      <br />
      <ShoppingForUsedCar
         cards={cards}
         heading="Shopping for a Used Car?"
         subheading1="Know more, shop wisely"
         subheading2="By Body Style" // You can remove this to hide it
    />
      <ByMakeAndModalSection />
      <SellYourCarYourSelf />
      <BrowseCertifiedPreOwned />
      <FindGreatDeal />
      <TipsAndAdvice />
      <FAQ />
      <PopularCars />
    </>
  );
}
