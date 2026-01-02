import Card from "./Card";
import { CONTENT } from "@/components/layout";

const cardData = [
  {
    image: "/images/features/1.webp",
    primaryText: "Compare Prices Across Stores",
    secondaryText: "Save time and money by finding the best deals instantly.",
  },
  {
    image: "/images/features/2.webp",
    primaryText: "Personalized Product Tracking",
    secondaryText: "Monitor your wishlist with ease.",
  },
  {
    image: "/images/features/3.webp",
    primaryText: "Get Alerts for Price Drops",
    secondaryText: "Be the first to know when prices drop on your favorite products.",
  },
];

const CardList = () => {
  return (
    <section
      id="features"
      aria-label="Features"
      className={`${CONTENT} flex flex-col sm:flex-row sm:flex-wrap gap-8 md:gap-10 pb-12 md:pb-16 justify-center items-center`}
    >
      {cardData.map((data) => (
        <Card key={data.primaryText} {...data} />
      ))}
    </section>
  );
};

export default CardList;
