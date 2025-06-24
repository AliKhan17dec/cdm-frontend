import WhyChoose from "@/components/HomePage/WhyChoose";
import CustomerTestimonials from "@/components/StartYourOnlinePurchase/CustomerTestimonials";
import HowItWork from "@/components/StartYourOnlinePurchase/HowItsWork";
import StartYourOnlineHero from "@/components/StartYourOnlinePurchase/StartYouOnlineHero";
import WhyDoMore from "@/components/StartYourOnlinePurchase/WhyDoMore";
import FAQ from "@/components/UsedCar/FAQ";
import Wrapper from "@/lib/shared/Wrapper";


export default function Home() {
  return (
    <>
      
        <StartYourOnlineHero />
        <WhyDoMore />
        <CustomerTestimonials />
        <HowItWork />
        <FAQ />
    </>  
  );
}
