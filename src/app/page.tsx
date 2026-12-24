import HeroVideoWrapper from "@/components/HeroVideo/HeroVideoWrapper";
import ConfigurableMenu from "@/components/landing/ConfigurableMenu";
import Header from "@/components/Header";
import PromoBanner from "@/components/PromoBanner/PromoBanner";
import Footer from "@/components/Footer";
import ConfigurableEmailInput from "@/components/landing/ConfigurableEmailInput";
import ConfigurableHeading from "@/components/landing/ConfigurableHeading";
import ConfigurableHeadingRow from "@/components/landing/ConfigurableHeadingRow";
import ConfigurableProductShowcaseV2 from "@/components/landing/ConfigurableProductShowcaseV2";
import ConfigurableTextAssetRow from "@/components/landing/ConfigurableTextAssetRow";
import ConfigurableScrollableAssetRow from "@/components/landing/ConfigurableScrollableAssetRow";
import ConfigurableTwoCircleCTA from "@/components/landing/ConfigurableTwoCircleCTA";
import ConfigurableWavyTextScroll from "@/components/landing/ConfigurableWavyTextScroll";
import { products, type NutritionInfo } from "@/data/products";
import { filterProductsAvailableNow } from "@/lib/product-availability";

export const dynamic = 'force-dynamic';

/** Landing row copy, CTAs, and assets — edit here to change the homepage rows. */
const homeLanding = {
  headingRow: {
    title:
      "Wholesale. Event catering. Delivery to your door.",
    buttonLabel: "About Ellie's Oats",
  },
  wavyTextScroll: {
    phrases: [
      "DELIVERIES EVERY MON & WED",
      "FUEL YOUR FITNESS GOALS",
      "STOCKED ALL OVER THE NORTH WEST",
    ],
  },
  textAssetRow: {
    title: "Subscribe to our Oat Bowl delivery service & leave Sunday meal prep in the past",
    subtitle:
      "Four Oat Bowls delivered to your door each week. £95 investment with free delivery. No contract, just pay for one month at a time. Enquire now!",
    ctaLabel: "Download Brochure",
    ctaHref: "/subscriptions-27.pdf",
    subscriptionEmail: {
      submitLabel: "Subscribe",
      adminSource: "Homepage subscription row",
    },
  },
  productShowcaseV2: {
    title: "Shop Our Bestsellers",
    tiles: [
      {
        title: "Raspberry & White Chocolate Cheesecake",
        badgeText: "24g Protein",
        badgeColour: "#6B2D3C",
        imageSrc: "/exclusive-april.png",
        imageAlt: "Raspberry & White Chocolate Cheesecake",
        imageWidth: 541,
        imageHeight: 461,
      },
      {
        title: "Lemon & White Chocolate",
        badgeText: "27g Protein",
        badgeColour: "#CC5500",
        imageSrc: "/monthly-special-june.png",
        imageAlt: "Lemon & White Chocolate",
        imageWidth: 432,
        imageHeight: 577,
      },
      {
        title: "Speckled Egg",
        badgeText: "27g Protein",
        badgeColour: "#3A2416",
        imageSrc: "/exclusive-june.png",
        imageAlt: "Speckled Egg",
        imageWidth: 541,
        imageHeight: 461,
      },
    ],
  },
  heading: {
    title: "Events & Catering",
    subtitle:
      "Planning an event or need catering for your team? Click below to enquire about our catering, or give us a message on Instagram.",
  },
  twoCircleCTA: {
    circleOne: {
      backgroundAsset: "/about-me-2.jpg",
      backgroundAlt: "Ellie's Oats at a popup",
      ctaLabel: "Find where we're stocked",
      ctaHref: "https://instagram.com/ellies.oats",
    },
    circleTwo: {
      backgroundAsset: "/about-me-3.jpg",
      backgroundAlt: "Ellie's Oats events and catering",
      ctaLabel: "Interested in our event catering?",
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
    submitLabel: "Enquire Now",
    adminSource: "Homepage events signup (coral block)",
  },
} as const;

const homeMenuMatchaItems = [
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

const homeMenuOatBowlsItems = filterProductsAvailableNow(products).map(
  (product) => {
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
  },
);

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
      <ConfigurableProductShowcaseV2 {...homeLanding.productShowcaseV2} />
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
