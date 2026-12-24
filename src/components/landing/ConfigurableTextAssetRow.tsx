import Image from "next/image";
import Button from "@/components/Button/Button";
import LandingEmailSubscribeForm from "@/components/landing/LandingEmailSubscribeForm";

type SecondaryCta = {
  label: string;
  href: string;
};

type SubscriptionEmailPanel = {
  submitLabel?: string;
  adminSource?: string;
};

type TextAssetRowBaseProps = {
  title?: string;
  subtitle?: string;
  ctaLabel?: string;
  ctaHref?: string;
  secondaryCta?: SecondaryCta;
  className?: string;
};

export type ConfigurableTextAssetRowProps = TextAssetRowBaseProps &
  (
    | {
        subscriptionEmail: SubscriptionEmailPanel;
        imageSrc?: never;
        imageAlt?: never;
        imageWidth?: never;
        imageHeight?: never;
      }
    | {
        subscriptionEmail?: undefined;
        imageSrc: string;
        imageAlt: string;
        imageWidth?: number;
        imageHeight?: number;
      }
  );

function TextAssetRowCtas({
  ctaLabel = "Order Now",
  ctaHref = "/order",
  secondaryCta,
}: Pick<
  ConfigurableTextAssetRowProps,
  "ctaLabel" | "ctaHref" | "secondaryCta"
>) {
  return (
    <div className="flex flex-wrap gap-3">
      <Button variant="secondaryOnDark" href={ctaHref}>
        {ctaLabel}
      </Button>
      {secondaryCta ? (
        <Button variant="secondaryOnDark" href={secondaryCta.href}>
          {secondaryCta.label}
        </Button>
      ) : null}
    </div>
  );
}

export default function ConfigurableTextAssetRow(props: ConfigurableTextAssetRowProps) {
  const {
    title = "Lorem ipsum",
    subtitle = "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    ctaLabel = "Order Now",
    ctaHref = "/order",
    secondaryCta,
    subscriptionEmail,
    className,
  } = props;

  const imageSrc = "imageSrc" in props ? props.imageSrc : undefined;
  const imageAlt = "imageAlt" in props ? props.imageAlt : undefined;
  const imageWidth = "imageWidth" in props ? props.imageWidth : 960;
  const imageHeight = "imageHeight" in props ? props.imageHeight : 720;

  const withSubscriptionEmail = Boolean(subscriptionEmail);

  return (
    <section
      className={`w-full overflow-hidden bg-brand-primary-brown text-text-white lg:max-h-[432px] ${className ?? ""}`.trim()}
    >
      <div
        className={`flex min-h-0 flex-col lg:max-h-[432px] lg:flex-row lg:items-stretch ${
          withSubscriptionEmail
            ? "gap-10 p-6 sm:p-10 lg:gap-16 lg:p-16 lg:py-12"
            : "lg:gap-16"
        }`}
      >
        <div
          className={`flex min-h-0 min-w-0 flex-1 flex-col justify-center gap-6 lg:max-h-[432px] lg:overflow-y-auto ${
            withSubscriptionEmail
              ? ""
              : "py-8 pl-16 pr-[47.5px] lg:py-0 lg:pr-[47.5px]"
          }`}
        >
          <h1 className="!text-left font-serif text-4xl font-normal leading-tight text-text-white md:text-5xl">
            {title}
          </h1>
          <p className="max-w-prose text-left font-sans text-base font-normal leading-relaxed text-text-white">
            {subtitle}
          </p>
          <TextAssetRowCtas
            ctaLabel={ctaLabel}
            ctaHref={ctaHref}
            secondaryCta={secondaryCta}
          />
        </div>

        {subscriptionEmail ? (
          <div className="flex w-full min-h-0 shrink-0 items-center justify-center lg:w-1/2 lg:flex-none lg:max-h-[432px]">
            <LandingEmailSubscribeForm
              subscribeApi="subscription"
              inputId="text-asset-subscription-email"
              submitLabel={subscriptionEmail.submitLabel ?? "Subscribe"}
              adminSource={
                subscriptionEmail.adminSource ?? "Website subscription signup"
              }
              messageTone="onDark"
            />
          </div>
        ) : (
          <div className="relative aspect-[4/3] w-full min-h-0 shrink-0 lg:aspect-auto lg:h-full lg:max-h-[432px] lg:w-1/2 lg:flex-none">
            <Image
              src={imageSrc!}
              alt={imageAlt!}
              width={imageWidth}
              height={imageHeight}
              className="size-full object-cover"
              sizes="(min-width: 1024px) 50vw, 100vw"
            />
          </div>
        )}
      </div>
    </section>
  );
}