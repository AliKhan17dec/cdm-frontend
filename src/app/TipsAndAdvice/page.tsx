import AllArticles from "@/components/TipsAndAdvice/AllArticles";
import ArticleCategories from "@/components/TipsAndAdvice/ArticleCategories";
import ArticlesAdvice from "@/components/TipsAndAdvice/ArticlesAdvice";

export default function Home() {
    const articles8 = [
    {
      image: "/Rectangle 15 (12).svg",
      alt: "SUV vehicle",
      title: "The Best Used Cars Under $5,000 in 2025",
      by: "by Cherise Threewitt",
      description:
        "The Rivian R1T enters its second generation for the 2025 model year, bringing significant refreshes and updates to this luxur...",

    },
    {
      image: "/Rectangle 15 (12).svg",
      alt: "SUV vehicle",
      title: "The Best Used Cars Under $5,000 in 2025",
      by: "by Cherise Threewitt",
      description:
        "The Rivian R1T enters its second generation for the 2025 model year, bringing significant refreshes and updates to this luxur...",

    },
    {
      image: "/Rectangle 15 (12).svg",
      alt: "SUV vehicle",
      title: "The Best Used Cars Under $5,000 in 2025",
      by: "by Cherise Threewitt",
      description:
        "The Rivian R1T enters its second generation for the 2025 model year, bringing significant refreshes and updates to this luxur...",

    },
    {
      image: "/Rectangle 15 (12).svg",
      alt: "SUV vehicle",
      title: "The Best Used Cars Under $5,000 in 2025",
      by: "by Cherise Threewitt",
      description:
        "The Rivian R1T enters its second generation for the 2025 model year, bringing significant refreshes and updates to this luxur...",

    },
    {
      image: "/Rectangle 15 (12).svg",
      alt: "SUV vehicle",
      title: "The Best Used Cars Under $5,000 in 2025",
      by: "by Cherise Threewitt",
      description:
        "The Rivian R1T enters its second generation for the 2025 model year, bringing significant refreshes and updates to this luxur...",

    },
    {
      image: "/Rectangle 15 (12).svg",
      alt: "SUV vehicle",
      title: "The Best Used Cars Under $5,000 in 2025",
      by: "by Cherise Threewitt",
      description:
        "The Rivian R1T enters its second generation for the 2025 model year, bringing significant refreshes and updates to this luxur...",

    },
    {
      image: "/Rectangle 15 (12).svg",
      alt: "SUV vehicle",
      title: "The Best Used Cars Under $5,000 in 2025",
      by: "by Cherise Threewitt",
      description:
        "The Rivian R1T enters its second generation for the 2025 model year, bringing significant refreshes and updates to this luxur...",

    },
    {
      image: "/Rectangle 15 (12).svg",
      alt: "SUV vehicle",
      title: "The Best Used Cars Under $5,000 in 2025",
      by: "by Cherise Threewitt",
      description:
        "The Rivian R1T enters its second generation for the 2025 model year, bringing significant refreshes and updates to this luxur...",

    },
    {
      image: "/Rectangle 15 (12).svg",
      alt: "SUV vehicle",
      title: "The Best Used Cars Under $5,000 in 2025",
      by: "by Cherise Threewitt",
      description:
        "The Rivian R1T enters its second generation for the 2025 model year, bringing significant refreshes and updates to this luxur...",

    },
    
  ];
  return (
    
    <>
      <ArticlesAdvice />
      <ArticleCategories />
      <AllArticles title="All Articles" articles={articles8} />
      
    </>
  );
}
