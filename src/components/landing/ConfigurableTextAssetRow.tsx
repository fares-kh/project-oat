import Image from "next/image";
import Button from "@/components/Button/Button";

type ConfigurableTextAssetRowProps = {
  title?: string;
  subtitle?: string;
  ctaLabel?: string;
  ctaHref?: string;
  imageSrc: string;
  imageAlt: string;
  imageWidth?: number;
  imageHeight?: number;
  className?: string;
};

export default function ConfigurableTextAssetRow({
  title = "Lorem ipsum",
  subtitle = "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
  ctaLabel = "Order Now",
  ctaHref = "/order",
  imageSrc,
  imageAlt,
  imageWidth = 960,
  imageHeight = 720,
  className,
}: ConfigurableTextAssetRowProps) {
  return (
    <section
      className={`w-full overflow-hidden bg-brand-primary-brown text-text-white lg:max-h-[432px] ${className ?? ""}`.trim()}
    >
      <div className="flex min-h-0 flex-col lg:max-h-[432px] lg:flex-row lg:items-stretch lg:gap-16">
        <div className="flex min-h-0 min-w-0 flex-1 flex-col justify-center gap-6 py-8 pl-16 pr-[47.5px] lg:max-h-[432px] lg:overflow-y-auto lg:py-0 lg:pr-[47.5px]">
          <h1 className="!text-left font-serif text-4xl font-normal leading-tight text-text-white md:text-5xl">
            {title}
          </h1>
          <p className="max-w-prose text-left font-sans text-base font-normal leading-relaxed text-text-white">
            {subtitle}
          </p>
          <div>
            <Button variant="secondaryOnDark" href={ctaHref}>
              {ctaLabel}
            </Button>
          </div>
        </div>

        <div className="relative aspect-[4/3] w-full min-h-0 shrink-0 lg:aspect-auto lg:h-full lg:max-h-[432px] lg:w-1/2 lg:flex-none">
          <Image
            src={imageSrc}
            alt={imageAlt}
            width={imageWidth}
            height={imageHeight}
            className="size-full object-cover"
            sizes="(min-width: 1024px) 50vw, 100vw"
          />
        </div>
      </div>
    </section>
  );
}
