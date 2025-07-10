export default function DiscoverByBody() {
  // Card data with image URL and title
  const cards = [
    {
      title: "SUVs",
      imgSrc: "Home/carcadsimages/image 5 (1).png",
    },
    {
      title: "Sedon",
      imgSrc: "Home/carcadsimages/image 5 (2).png",
    },
    {
      title: "Sedons",
      imgSrc: "Home/carcadsimages/image 5 (3).png",
    },
    {
      title: "Coupes",
      imgSrc: "Home/carcadsimages/image 5 (4).png",
    },
    {
      title: "Hatchbacks",
      imgSrc: "Home/carcadsimages/image 5 (5).png",
    },
    {
      title: "Convertibles",
      imgSrc: "Home/carcadsimages/image 5 (6).png",
    },
    {
      title: "Wegons",
      imgSrc: "Home/carcadsimages/image 5 (7).png",
    },
    {
      title: "Minivans",
      imgSrc: "Home/carcadsimages/image 5 (8).png",
    },
  ];

  return (
    <section className="flex max-w-full md:max-w-[1612px] mx-auto flex-col items-center gap-12 px-4 md:px-0 mt-30">
      <div className="flex w-full max-w-[1586px] flex-col items-center gap-11 px-2">
        <div className="self-stretch text-[#282828] text-center font-geist-mono text-2xl md:text-[26px] font-bold capitalize">
          Browse by Body Type
        </div>

        {/* Grid container wrapped with extra padding for outer spacing */}
        <div className="w-full px-6 md:px-12 lg:px-32">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 w-full">
  {cards.map(({ title, imgSrc }) => (
    <div
      key={title}
      className="flex flex-col border border-[#EEEEEE] rounded-lg cursor-pointer font-bold text-black hover:text-white transition-colors px-12 group"
    >
      <div className="group-hover:text-[#7800B0] p-4 text-center font-geist-mono text-lg md:text-xl text-black">
        {title}
      </div>
      <img
        src={imgSrc}
        alt={title}
        className="w-full aspect-[4/3] object-contain rounded-t-lg group-hover:scale-160 transform transition-transform duration-300 ease-in-out"
        loading="lazy"
      />
    </div>
  ))}
</div>

        </div>
      </div>
    </section>
  );
}
