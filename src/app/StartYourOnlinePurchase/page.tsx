import CustomerTestimonials from "@/components/StartYourOnlinePurchase/CustomerTestimonials";
import HowItWork from "@/components/StartYourOnlinePurchase/HowItsWork";
import StartYourOnlineHero from "@/components/StartYourOnlinePurchase/StartYouOnlineHero";
import WhyDoMore from "@/components/StartYourOnlinePurchase/WhyDoMore";
import FAQ from "@/app/UsedCar/components/FAQ";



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
