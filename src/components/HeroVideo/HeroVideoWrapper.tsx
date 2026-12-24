"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import "./styles.css";

const HeroVideo = dynamic(() => import("./HeroVideo"), { ssr: false });

export default function HeroVideoWrapper() {
  return (
    <>
      <HeroVideo />
      <div className="hero-overlay" />
      <div className="hero-content">
        <Image
          src="/logos/secondary-brandmark-oat-light.png"
          alt="Ellie's Oats"
          width={353}
          height={228}
          className="h-auto w-[min(353px,85vw)]"
          priority
        />
      </div>
    </>
  );
}