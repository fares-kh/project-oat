import Button from "@/components/Button/Button";
import ProductSpecial, {
  type ProductSpecialProps,
} from "@/components/landing/ProductSpecial";

type ConfigurableProductShowcaseProps = {
  subtitle: string;
  title: string;
  ctaLabel: string;
  ctaHref: string;
  productSpecial: ProductSpecialProps;
  className?: string;
};

export default function ConfigurableProductShowcase({
  subtitle,
  title,
  ctaLabel,
  ctaHref,
  productSpecial,
  className,
}: ConfigurableProductShowcaseProps) {
  const {
    productOneAsset,
    productTwoAsset,
    ...productRest
  } = productSpecial;

  return (
    <section
      className={`w-full overflow-x-clip bg-brand-off-white pt-12 lg:pt-0 ${className ?? ""}`.trim()}
    >
      <div className="grid h-[650px] min-h-[650px] grid-cols-1 lg:grid-cols-2">
        <div className="flex flex-col items-center justify-center gap-6 px-6 text-center">
          <p className="font-sans text-base font-normal text-brand-primary-brown">
            {subtitle}
          </p>
          <h1 className="font-serif text-4xl font-normal leading-tight text-brand-primary-brown md:text-5xl">
            {title}
          </h1>
          <Button variant="primary" href={ctaHref}>
            {ctaLabel}
          </Button>
        </div>

        <div className="relative h-full min-h-[280px] overflow-x-clip overflow-y-visible lg:min-h-0">
          <ProductSpecial
            productOneAsset={productOneAsset}
            productTwoAsset={productTwoAsset}
            {...productRest}
          />
        </div>
      </div>
    </section>
  );
}
