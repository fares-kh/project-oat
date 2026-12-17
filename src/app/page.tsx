import HeroVideoWrapper from "@/components/HeroVideo/HeroVideoWrapper";
import ConfigurableMenu from "@/components/landing/ConfigurableMenu";
import Header from "@/components/Header";
import PromoBanner from "@/components/PromoBanner/PromoBanner";
import Footer from "@/components/Footer";
import ConfigurableEmailInput from "@/components/landing/ConfigurableEmailInput";
import ConfigurableHeading from "@/components/landing/ConfigurableHeading";
import ConfigurableHeadingRow from "@/components/landing/ConfigurableHeadingRow";
import ConfigurableProductShowcase from "@/components/landing/ConfigurableProductShowcase";
import ConfigurableTextAssetRow from "@/components/landing/ConfigurableTextAssetRow";
import ConfigurableScrollableAssetRow from "@/components/landing/ConfigurableScrollableAssetRow";
import ConfigurableTwoCircleCTA from "@/components/landing/ConfigurableTwoCircleCTA";
import ConfigurableWavyTextScroll from "@/components/landing/ConfigurableWavyTextScroll";
import SpecialCard from "@/components/SpecialCard/SpecialCard";
import { products, oatBites, type NutritionInfo } from "@/data/products";

export const dynamic = 'force-dynamic';

/** Landing row copy, CTAs, and assets — edit here to change the homepage rows. */
const homeLanding = {
  headingRow: {
    title:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed a ex quis sapien bibendum tincidunt.",
    buttonLabel: "About Ellie's Oats",
  },
  wavyTextScroll: {
    phrases: [
      "DELIVERIES EVERY WED & MON",
      "FUEL YOUR FITNESS GOALS",
      "MONTHLY SPECIALS",
      "NATURAL INGREDIENTS",
    ],
  },
  textAssetRow: {
    title: "Lorem ipsum",
    subtitle:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    ctaLabel: "Order Now",
    ctaHref: "/order",
    imageSrc: "/sticky-mango.png",
    imageAlt: "Oat bowl",
  },
  productShowcase: {
    subtitle: "Our November",
    title: "Monthly Specials",
    ctaLabel: "Order now",
    ctaHref: "/order",
    productSpecial: {
      productOneText: "Hazelnut Chocolate",
      productOneAsset: "/monthly-special-november.png",
      productOneTextColour: "#6B2D3C",
      productTwoText: "Carrot Cake",
      productTwoAsset: "/monthly-special-matcha.png",
      productTwoTextColour: "#CC5500",
    },
  },
  heading: {
    title: "Events & Catering",
    subtitle:
      "Planning an event or need catering for your team? Give us an Instagram message or email us to see how we can help.",
  },
  twoCircleCTA: {
    circleOne: {
      backgroundAsset: "/about-me-2.jpg",
      backgroundAlt: "Ellie's Oats at a popup",
      ctaLabel: "Upcoming Popups",
      ctaHref: "https://instagram.com/ellies.oats",
    },
    circleTwo: {
      backgroundAsset: "/about-me-3.jpg",
      backgroundAlt: "Ellie's Oats events and catering",
      ctaLabel: "Subscribe to Events",
      ctaHref: "/#events-subscribe",
    },
  },
  scrollableAssetRow: {
    assets: [
      { src: "/scrollable-asset-1.png", alt: "Ellie's Oats highlight 1" },
      { src: "/scrollable-asset-2.png", alt: "Ellie's Oats highlight 2" },
      { src: "/scrollable-asset-3.png", alt: "Ellie's Oats highlight 3" },
      { src: "/scrollable-asset-4.png", alt: "Ellie's Oats highlight 4" },
    ],
  },
  emailInput: {
    title: "Interested in our events packages?",
    subtitle:
      "Enter your email to receive more information about our catering services for events, corporate gatherings, and special occasions.",
    submitLabel: "Subscribe",
  },
} as const;

const homeMenuMatchaItems = [
  {
    name: "Carrot Cake Matcha Latte",
    description:
      "Cream cheese frosting, carrot cake base and cream cheese cold foam. Topped with ceremonial matcha.",
  },
  { name: "Classic Ceremonial (vg)", description: "" },
  { name: "Vanilla (vg)", description: "" },
  { name: "Strawberry (vg)", description: "" },
  {
    name: "Banana Cream (vg)",
    description: "Banana matcha, banana cold foam",
  },
  {
    name: "Cotton Cloud",
    description: "White chocolate matcha, raspberry cold foam",
  },
  {
    name: "Vanilla Protein",
    description: "Vegan protein shake with a serving of matcha",
  },
] as const;

const homeMenuOatBowlsItems = [...products, oatBites].map((product) => {
  const p = product as {
    name: string;
    description: string;
    nutrition?: NutritionInfo;
    nutritionVariants?: { nutrition: NutritionInfo }[];
  };
  return {
    name: p.name,
    description: p.description,
    nutrition: p.nutrition ?? p.nutritionVariants?.[0]?.nutrition,
  };
});

export default function Home() {
  return (
    <div className="min-h-screen overflow-x-clip bg-brand-off-white font-sans">
      <Header />
      
      <PromoBanner />
      <section
        id="hero"
        className="relative w-full min-h-[max(1200px,100svh)] overflow-hidden"
      >
        <HeroVideoWrapper />
      </section>
      <ConfigurableHeadingRow {...homeLanding.headingRow} />
      <ConfigurableWavyTextScroll phrases={homeLanding.wavyTextScroll.phrases} />
      <ConfigurableTextAssetRow {...homeLanding.textAssetRow} />
      <ConfigurableProductShowcase {...homeLanding.productShowcase} />
      <div id="catering" className="w-full bg-brand-primary-oat-light">
        <ConfigurableHeading {...homeLanding.heading} />
        <ConfigurableTwoCircleCTA {...homeLanding.twoCircleCTA} />
      </div>
      <ConfigurableScrollableAssetRow
        assets={[...homeLanding.scrollableAssetRow.assets]}
      />
      <ConfigurableMenu
        title="Our Menu"
        matcha={{
          items: [...homeMenuMatchaItems],
          assetSrc: "/monthly-special-matcha.png",
          assetAlt: "Matcha latte",
        }}
        oatBowls={{
          items: homeMenuOatBowlsItems,
          assetSrc: "/monthly-special-may.png",
          assetAlt: "Oat bowl",
        }}
      />
      <ConfigurableEmailInput {...homeLanding.emailInput} />
      <Footer />
    </div>
  );
}
