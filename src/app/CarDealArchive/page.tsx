import AllCarsListing from "@/components/AllCars/AllCarsListing";
import NewCarHero from "@/components/NewCar/NewCarHero";

export default function CarDealArchive() {
  return (
    <>
      <NewCarHero
        title="Learn more about vehicle"
        imageSrc="/Rectangle 17 (5).svg"
        imageAlt="Shiny New Car"
      />
      <br />
      <br />
      <AllCarsListing />
    </>
  );
}