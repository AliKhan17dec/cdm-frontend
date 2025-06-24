import Image from "next/image";
import Link from "next/link";

type Article = {
  image: string;
  alt: string;
  title: string;
  by: string;
  description: string;
};

type BuyingAUsedCarProps = {
  title: string;
  articles: Article[];
};

export default function AllArticles({ title, articles }: BuyingAUsedCarProps) {
  return (
    <div className="w-full py-12 grid grid-cols-12">
      {/* One column gap on both sides: col-start-2 col-end-12 */}
      <div className="col-span-10 col-start-2">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-10 gap-4 sm:gap-0">
          <div>
            <h2 className="text-3xl font-bold text-gray-800">{title}</h2>
            <div className="h-1 w-32 bg-[#7800B0] mt-2" />
          </div>
          <Link
            href="/articles"
            className="bg-[#7800B0] text-white px-6 py-2 rounded-full hover:bg-purple-700 transition-colors"
          >
            See all articles
          </Link>
        </div>
{/* Cards */}
<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 w-full">
  {articles.map((article, index) => (
    <div
      key={index}
      className="bg-[#EFE3F5] hover:bg-[#F5F1FF] rounded-xl overflow-hidden flex flex-col transition-all duration-300 group"
    >
      <div className="relative w-full aspect-[4/3] overflow-hidden">
        <Image
          src={article.image}
          alt={article.alt}
          fill
          className="object-cover transition-transform duration-500 ease-in-out group-hover:scale-105"
        />
      </div>
      <div className="p-2">
        <h3 className="text-lg font-semibold text-gray-800">
          {article.title}
        </h3>
        <h3 className="text-xs font-semibold text-[#626262] mb-[10px] mt-[10px]">
          {article.by}
        </h3>
        <h3 className="text-sm text-[#282828]">
          {article.description}
        </h3>
      </div>
    </div>
  ))}
</div>

      </div>
    </div>
  );
}
