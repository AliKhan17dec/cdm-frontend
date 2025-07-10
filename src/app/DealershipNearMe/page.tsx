import SearchForDealer from "@/components/DearlershipNearMe/SearchForDealer";
import NewCarHero from "@/app/NewCar/components/NewCarHero";

export default function DealershipNearMe() {
  return (
    <>
      <NewCarHero
        title="Find Your Nearest Dealer"
        imageSrc="/Rectangle 17 (3).svg"
        imageAlt="Local dealership banner"
      />
      <SearchForDealer />
    </>
  );
}
