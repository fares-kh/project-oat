import Button from "@/components/Button/Button";
import ProductSpecialFlowerBadge from "@/components/landing/ProductSpecialFlowerBadge";

export type BestsellerShowcaseTile = {
  /** Product name — tile heading */
  title: string;
  /** Flower badge label (can be shorter than the title) */
  badgeText: string;
  badgeColour: string;
  imageSrc: string;
  imageAlt?: string;
  imageWidth?: number;
  imageHeight?: number;
};

/** Fixed height (4 lines) so tiles stay even; extra pr clears the corner badge */
const tileTitleSlotClass =
  "relative z-10 mb-5 flex h-[7rem] shrink-0 items-start pr-24 md:h-[7.25rem] md:pr-28";
const tileImageFrameClass =
  "relative z-0 flex h-[300px] w-full shrink-0 items-end justify-center";

export type BestsellerShowcaseTilesTuple = readonly [
  BestsellerShowcaseTile,
  BestsellerShowcaseTile,
  BestsellerShowcaseTile,
];

type ConfigurableProductShowcaseV2Props = {
  title?: string;
  tiles: BestsellerShowcaseTilesTuple;
  ctaLabel?: string;
  ctaHref?: string;
  className?: string;
};

const tileImageClass =
  "product-special-asset-shadow block h-auto max-h-full w-auto max-w-full object-contain object-bottom";

function BestsellerTile({
  title,
  badgeText,
  badgeColour,
  imageSrc,
  imageAlt,
  imageWidth = 541,
  imageHeight = 461,
  eager,
}: BestsellerShowcaseTile & { eager?: boolean }) {
  const alt = imageAlt ?? title;

  return (
    <article className="relative flex h-full min-h-0 min-w-0 flex-col overflow-visible rounded-2xl bg-background p-6 shadow-sm">
      <ProductSpecialFlowerBadge
        text={badgeText}
        colour={badgeColour}
        className="pointer-events-none absolute right-0 top-0 z-20"
        style={{
          transform: "translate(32%, -32%) rotate(20deg)",
          transformOrigin: "center",
        }}
      />

      <div className={tileTitleSlotClass}>
        <h2 className="!text-left font-serif text-lg font-bold leading-snug text-brand-primary-brown md:text-xl">
          {title}
        </h2>
      </div>

      <div className={tileImageFrameClass}>
        <img
          src={imageSrc}
          alt={alt}
          width={imageWidth}
          height={imageHeight}
          className={tileImageClass}
          loading={eager ? "eager" : "lazy"}
          decoding="async"
        />
      </div>
    </article>
  );
}

export default function ConfigurableProductShowcaseV2({
  title = "Shop Our Bestsellers",
  tiles,
  ctaLabel = "Order Now",
  ctaHref = "/order",
  className,
}: ConfigurableProductShowcaseV2Props) {
  return (
    <section
      className={`w-full bg-brand-off-white px-6 py-16 md:py-20 ${className ?? ""}`.trim()}
    >
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-12">
        <h1 className="text-center font-serif text-brand-primary-brown">
          {title}
        </h1>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3 md:items-stretch md:gap-8">
          {tiles.map((tile, index) => (
            <BestsellerTile
              key={`${tile.title}-${index}`}
              {...tile}
              eager={index === 0}
            />
          ))}
        </div>

        <div className="flex justify-center">
          <Button variant="secondary" href={ctaHref}>
            {ctaLabel}
          </Button>
        </div>
      </div>
    </section>
  );
}