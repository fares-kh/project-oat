"use client";

import Image from "next/image";
import Link from "next/link";
import SmoothScrollLink from "@/components/SmoothScrollLink";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const navLinkClass =
  "font-sans text-base font-bold text-inherit transition hover:opacity-80";

const MOBILE_MENU_TRANSITION_MS = 320;

const mobileMenuHeadingClass =
  "!text-left font-serif text-4xl font-normal text-brand-primary-brown";

const mobileMenuLinkClass = "text-inherit hover:opacity-80";

function BurgerIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={28}
      height={28}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      aria-hidden
      className={className}
    >
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  );
}

function CloseIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={28}
      height={28}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      aria-hidden
      className={className}
    >
      <path d="M6 6l12 12M18 6 6 18" />
    </svg>
  );
}

export default function Header() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [heroInView, setHeroInView] = useState(isHome);
  const [mobileMenuMounted, setMobileMenuMounted] = useState(false);
  const [mobileMenuVisible, setMobileMenuVisible] = useState(false);

  const openMobileMenu = () => {
    setMobileMenuMounted(true);
    requestAnimationFrame(() => {
      setMobileMenuVisible(true);
    });
  };

  const closeMobileMenu = () => {
    setMobileMenuVisible(false);
    window.setTimeout(() => {
      setMobileMenuMounted(false);
    }, MOBILE_MENU_TRANSITION_MS);
  };

  useEffect(() => {
    const prefetch = (src: string) => {
      const img = new window.Image();
      img.src = src;
    };
    prefetch("/logos/brandmark-oat-light.png");
    prefetch("/logos/brandmark-brown.png");
  }, []);

  useEffect(() => {
    if (!isHome) {
      setHeroInView(false);
      return;
    }

    const hero = document.getElementById("hero");
    if (!hero) {
      setHeroInView(false);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        setHeroInView(entry.isIntersecting);
      },
      { threshold: 0, rootMargin: "0px 0px -1px 0px" },
    );

    observer.observe(hero);
    return () => observer.disconnect();
  }, [isHome, pathname]);

  useEffect(() => {
    closeMobileMenu();
  }, [pathname]);

  useEffect(() => {
    if (!mobileMenuMounted) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [mobileMenuMounted]);

  const overHeroVideo = isHome && heroInView;
  const positionClass = isHome ? "fixed top-0 left-0 right-0" : "sticky top-0";

  return (
    <>
      <header
      className={`z-50 py-4 transition-[background-color] duration-300 ease-in-out ${positionClass} ${
        overHeroVideo ? "bg-transparent" : "bg-brand-off-white"
      }`}
    >
      <div
        key={overHeroVideo ? "hero-chrome" : "solid-chrome"}
        className={`mx-auto flex w-full max-w-screen-xl animate-header-chrome items-center justify-between gap-6 px-6 ${
          overHeroVideo
            ? "text-brand-primary-oat-light"
            : "text-brand-primary-brown"
        }`}
      >
        <Link href="/" className="shrink-0 cursor-pointer">
          <Image
            src={
              overHeroVideo
                ? "/logos/brandmark-oat-light.png"
                : "/logos/brandmark-brown.png"
            }
            alt="Ellie's Oats"
            width={61}
            height={45}
            className="h-[45px] w-[61px]"
            priority
          />
        </Link>

        <nav className="hidden flex-1 justify-center md:flex">
          <ul className="flex list-none gap-10">
            <li>
              <SmoothScrollLink href="/#menu" className={navLinkClass}>
                Menu
              </SmoothScrollLink>
            </li>
            <li>
              <Link href="/about" className={navLinkClass}>
                About Us
              </Link>
            </li>
            <li>
              <SmoothScrollLink href="/#catering" className={navLinkClass}>
                Catering
              </SmoothScrollLink>
            </li>
          </ul>
        </nav>

        <Link
          href="/order"
          className={`${navLinkClass} hidden shrink-0 whitespace-nowrap md:inline-flex`}
        >
          ■ Order Now
        </Link>

        <button
          type="button"
          className="inline-flex cursor-pointer items-center justify-center border-0 bg-transparent p-1 md:hidden"
          aria-label="Open menu"
          aria-expanded={mobileMenuVisible}
          aria-controls="mobile-main-menu"
          onClick={openMobileMenu}
        >
          <BurgerIcon />
        </button>
      </div>
    </header>

      {mobileMenuMounted ? (
        <div
          id="mobile-main-menu"
          className={`fixed inset-0 z-[60] flex flex-col bg-brand-off-white transition-opacity duration-300 ease-out md:hidden ${
            mobileMenuVisible ? "opacity-100" : "pointer-events-none opacity-0"
          }`}
          style={{ transitionDuration: `${MOBILE_MENU_TRANSITION_MS}ms` }}
          role="dialog"
          aria-modal="true"
          aria-label="Main menu"
          aria-hidden={!mobileMenuVisible}
        >
          <div className="flex justify-end p-6">
            <button
              type="button"
              onClick={closeMobileMenu}
              className="cursor-pointer border-0 bg-transparent p-1 text-brand-primary-brown"
              aria-label="Close menu"
            >
              <CloseIcon />
            </button>
          </div>

          <nav
            className={`flex flex-1 flex-col items-start justify-center gap-5 px-6 pb-24 pl-8 transition-all ease-out ${
              mobileMenuVisible
                ? "translate-y-0 opacity-100"
                : "translate-y-3 opacity-0"
            }`}
            style={{ transitionDuration: `${MOBILE_MENU_TRANSITION_MS}ms` }}
          >
          <h1 className={mobileMenuHeadingClass}>
            <Link
              href="/order"
              className={mobileMenuLinkClass}
              onClick={closeMobileMenu}
            >
              Order
            </Link>
          </h1>
          <h1 className={mobileMenuHeadingClass}>
            <SmoothScrollLink
              href="/#menu"
              className={mobileMenuLinkClass}
              onNavigate={closeMobileMenu}
            >
              Menu
            </SmoothScrollLink>
          </h1>
          <h1 className={mobileMenuHeadingClass}>
            <Link
              href="/about"
              className={mobileMenuLinkClass}
              onClick={closeMobileMenu}
            >
              About Us
            </Link>
          </h1>
          <h1 className={mobileMenuHeadingClass}>
            <SmoothScrollLink
              href="/#catering"
              className={mobileMenuLinkClass}
              onNavigate={closeMobileMenu}
            >
              Catering
            </SmoothScrollLink>
          </h1>
          </nav>
        </div>
      ) : null}
    </>
  );
}