import CarForum from "@/components/GeneralPage/AllQuestionsPage";
import NewCarHero from "@/app/NewCar/components/NewCarHero";


export default function Home() {
  return (
    <>
      <NewCarHero
        title="General Questions"
        imageSrc="/GeneralQuestions/Rectangle 17 (4).svg"
        imageAlt="Shiny New Car"
      />
      <CarForum />
    </>  
  );
}      