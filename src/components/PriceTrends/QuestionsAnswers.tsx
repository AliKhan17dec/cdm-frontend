import Link from "next/link";

export default function QuestionsAnswers() {
  
    return (
    <section className="my-20 px-4 md:mx-20 lg:mx-40 xl:mx-60 "> {/* Top & bottom spacing OUTSIDE the component */}
      <div className="flex justify-center items-center min-h-[300px] ">
        <div className="bg-[#EFE3F5] rounded-xl p-6 md:p-8 w-full xl:py-20">
          <h2 className="text-center text-[#282828] font-bold  text-[36px] md:text-[42px] capitalize">
            Didn't get your question answered?
          </h2>
          <p className="text-center text-gray-700 mb-4">
            Email our PR team atpr@cargurus.com
          </p>

        </div>
      </div>
    </section>
  );
}
