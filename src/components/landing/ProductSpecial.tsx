import ProductSpecialImageFrame from "@/components/landing/ProductSpecialImageFrame";

export type ProductSpecialProps = {
  productOneText: string;
  productOneAsset: string;
  productOneTextColour?: string;
  productOneAlt?: string;
  productTwoText: string;
  productTwoAsset: string;
  productTwoTextColour?: string;
  productTwoAlt?: string;
  className?: string;
};

/** Canonical export size for monthly drink PNGs (e.g. matcha) */
const DRINK_ASSET_WIDTH = 432;
const DRINK_ASSET_HEIGHT = 577;
/** Canonical export size for monthly bowl PNGs */
const BOWL_ASSET_WIDTH = 541;
const BOWL_ASSET_HEIGHT = 461;

const productImageClass =
  "product-special-asset-shadow block h-auto max-h-full w-auto max-w-full object-contain object-bottom";

const productFrameClass =
  "flex w-full items-end justify-center overflow-visible px-2 pb-2";

export default function ProductSpecial({
  productOneText,
  productOneAsset,
  productOneTextColour = "#6B2D3C",
  productOneAlt,
  productTwoText,
  productTwoAsset,
  productTwoTextColour = "#1C3D5A",
  productTwoAlt,
  className,
}: ProductSpecialProps) {
  const oneAlt = productOneAlt ?? productOneText ?? "";
  const twoAlt = productTwoAlt ?? productTwoText ?? "";
  return (
    <div
      className={`relative flex h-full min-h-[280px] w-full items-center justify-center overflow-visible p-6 ${className ?? ""}`.trim()}
    >
      <div
        className="absolute aspect-square w-[min(92%,420px)] rounded-full bg-brand-primary-oat-light"
        aria-hidden
      />

      <div className="relative z-10 flex w-full max-w-[560px] items-end justify-center">
        <div className="relative z-20 w-[50%] max-w-[280px] shrink-0">
          <h2 className="sr-only">{productOneText}</h2>
          <ProductSpecialImageFrame
            corner="top-left"
            badgeText={productOneText}
            badgeColour={productOneTextColour}
            imgSrc={productOneAsset}
            imgAlt={oneAlt}
            imgWidth={BOWL_ASSET_WIDTH}
            imgHeight={BOWL_ASSET_HEIGHT}
            frameClassName={`${productFrameClass} relative z-20 h-[272px] max-w-[280px]`}
            imageClassName={productImageClass}
            loading="eager"
          />
        </div>

        <div className="relative z-10 -ml-[20%] w-[58%] max-w-[300px] shrink-0">
          <h2 className="sr-only">{productTwoText}</h2>
          <ProductSpecialImageFrame
            corner="top-right"
            badgeText={productTwoText}
            badgeColour={productTwoTextColour}
            imgSrc={productTwoAsset}
            imgAlt={twoAlt}
            imgWidth={DRINK_ASSET_WIDTH}
            imgHeight={DRINK_ASSET_HEIGHT}
            frameClassName={`${productFrameClass} relative z-10 h-[400px] max-w-[300px]`}
            imageClassName={productImageClass}
            loading="lazy"
          />
        </div>
      </div>
    </div>
  );
}