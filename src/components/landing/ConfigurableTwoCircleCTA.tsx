"use client";

import Link from "next/link";
import { buttonVariantClassName } from "@/components/Button/Button";
import SmoothScrollLink from "@/components/SmoothScrollLink";

export type CircleCTAVariant = "primary" | "secondary";

const circleCtaLabelClassName: Record<CircleCTAVariant, string> = {
  primary: buttonVariantClassName.primary.replace(
    "hover:bg-brand-primary-brown/90",
    "group-hover:bg-brand-primary-brown/90",
  ),
  secondary: buttonVariantClassName.secondary.replace(
    "hover:bg-brand-primary-oat-light",
    "group-hover:bg-brand-primary-oat-light",
  ),
};

export type CircleCTAItem = {
  backgroundAsset: string;
  backgroundAlt?: string;
  ctaLabel: string;
  ctaHref: string;
  ctaVariant?: CircleCTAVariant;
};

type ConfigurableTwoCircleCTAProps = {
  circleOne: CircleCTAItem;
  circleTwo: CircleCTAItem;
  className?: string;
};

const circleLinkClassName =
  "group relative flex size-[370px] shrink-0 cursor-pointer items-center justify-center overflow-hidden rounded-full";

function CircleCTA({
  backgroundAsset,
  backgroundAlt = "",
  ctaLabel,
  ctaHref,
  ctaVariant = "secondary",
}: CircleCTAItem) {
  const content = (
    <>
      <img
        src={backgroundAsset}
        alt={backgroundAlt}
        className="absolute inset-0 size-full object-cover transition duration-300 ease-out group-hover:scale-105 group-hover:blur-[3px]"
      />
      <span className={`relative z-10 ${circleCtaLabelClassName[ctaVariant]}`}>
        {ctaLabel}
      </span>
    </>
  );

  if (ctaHref.startsWith("http")) {
    return (
      <a
        href={ctaHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={ctaLabel}
        className={circleLinkClassName}
      >
        {content}
      </a>
    );
  }

  if (ctaHref.includes("#")) {
    return (
      <SmoothScrollLink
        href={ctaHref}
        aria-label={ctaLabel}
        className={circleLinkClassName}
      >
        {content}
      </SmoothScrollLink>
    );
  }

  return (
    <Link href={ctaHref} aria-label={ctaLabel} className={circleLinkClassName}>
      {content}
    </Link>
  );
}

export default function ConfigurableTwoCircleCTA({
  circleOne,
  circleTwo,
  className,
}: ConfigurableTwoCircleCTAProps) {
  return (
    <section
      className={`w-full px-6 py-16 ${className ?? ""}`.trim()}
    >
      <div className="mx-auto flex w-full flex-col items-center justify-center gap-8 sm:flex-row">
        <CircleCTA {...circleOne} />
        <CircleCTA {...circleTwo} />
      </div>
    </section>
  );
}