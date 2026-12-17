import type { ButtonHTMLAttributes } from "react";
import Link from "next/link";

export const buttonVariantClassName = {
  primary:
    "inline-flex items-center justify-center border border-brand-primary-brown bg-brand-primary-brown px-6 py-4.5 font-sans text-base font-normal text-text-white transition hover:bg-brand-primary-brown/90",
  secondary:
    "inline-flex items-center justify-center border border-brand-primary-brown bg-background px-6 py-4.5 font-sans text-base font-normal text-brand-primary-brown transition hover:bg-brand-primary-oat-light",
  secondaryOnDark:
    "inline-flex items-center justify-center border border-text-white bg-background px-6 py-4.5 font-sans text-base font-normal text-brand-primary-brown transition hover:bg-brand-primary-oat-light",
} as const;

export type ButtonVariant = keyof typeof buttonVariantClassName;

type ButtonProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, "href"> & {
  variant?: ButtonVariant;
  href?: string;
};

export default function Button({
  variant = "secondary",
  className = "",
  type = "button",
  href,
  children,
  ...props
}: ButtonProps) {
  const combined = `cursor-pointer ${buttonVariantClassName[variant]} ${className}`.trim();

  if (href) {
    return (
      <Link href={href} className={combined}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} className={combined} {...props}>
      {children}
    </button>
  );
}
