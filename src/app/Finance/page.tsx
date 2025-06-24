import FinanceCalculator from "@/components/Finance/FinanceCalculator";
import FinanceContactSection from "@/components/Finance/FinanceContactSection";
import FinanceFAQs from "@/components/Finance/FinanceFaqs";
import FinanceFeatures from "@/components/Finance/FinanceFeatures";
import FinanceHero from "@/components/Finance/FinanceHero";

export default function Home() {
  return (
    <>
     <FinanceHero />
     <FinanceFeatures />
     <FinanceCalculator />
     <FinanceFAQs />
     <FinanceContactSection />
    </>  
  );
}
