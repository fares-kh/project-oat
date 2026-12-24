"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { LANDING_HORIZONTAL_SCROLL_SPEED_PX_PER_S } from "@/lib/landing-scroll";

const ITEM_SIZE_PX = 370;
const GAP_PX = 32;

export type ScrollableAssetItem = {
  src: string;
  alt?: string;
};

export type ConfigurableScrollableAssetRowProps = {
  assets: [
    ScrollableAssetItem,
    ScrollableAssetItem,
    ScrollableAssetItem,
    ScrollableAssetItem,
  ];
  className?: string;
};

function sequenceLengthPx(itemCount: number): number {
  if (itemCount <= 0) {
    return 0;
  }
  return itemCount * ITEM_SIZE_PX + (itemCount - 1) * GAP_PX;
}

function AssetTile({ src, alt = "" }: ScrollableAssetItem) {
  return (
    <div className="size-[370px] shrink-0 overflow-hidden bg-brand-primary-oat-light">
      <img src={src} alt={alt} className="size-full object-cover" />
    </div>
  );
}

export default function ConfigurableScrollableAssetRow({
  assets,
  className,
}: ConfigurableScrollableAssetRowProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef(0);
  const rafRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number | null>(null);

  const [offsetPx, setOffsetPx] = useState(0);
  const [viewportWidth, setViewportWidth] = useState(0);
  const [motionEnabled, setMotionEnabled] = useState(true);

  const sequencePx = sequenceLengthPx(assets.length);
  const copyCount =
    sequencePx > 0 && viewportWidth > 0
      ? Math.max(2, Math.ceil(viewportWidth / sequencePx) + 2)
      : 2;

  const trackAssets = Array.from({ length: copyCount }, (_, copy) =>
    assets.map((asset, index) => ({
      ...asset,
      key: `${copy}-${index}`,
    })),
  ).flat();

  useLayoutEffect(() => {
    const container = containerRef.current;
    if (!container) {
      return;
    }

    const updateWidth = () => {
      setViewportWidth(container.clientWidth);
    };

    updateWidth();
    const observer = new ResizeObserver(updateWidth);
    observer.observe(container);

    return () => observer.disconnect();
  }, []);

  const updateFrame = useCallback(
    (scroll: number) => {
      if (sequencePx <= 0) {
        return;
      }
      const loopOffset =
        ((scroll % sequencePx) + sequencePx) % sequencePx;
      setOffsetPx(-loopOffset);
    },
    [sequencePx],
  );

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    setMotionEnabled(!prefersReducedMotion);

    if (prefersReducedMotion || sequencePx <= 0) {
      return;
    }

    const tick = (time: number) => {
      if (lastTimeRef.current !== null) {
        const delta = (time - lastTimeRef.current) / 1000;
        scrollRef.current += delta * LANDING_HORIZONTAL_SCROLL_SPEED_PX_PER_S;
        updateFrame(scrollRef.current);
      }
      lastTimeRef.current = time;
      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);

    return () => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
      }
      lastTimeRef.current = null;
    };
  }, [sequencePx, updateFrame]);

  useEffect(() => {
    updateFrame(scrollRef.current);
  }, [updateFrame]);

  return (
    <section
      className={`w-full overflow-hidden py-6 ${className ?? ""}`.trim()}
      aria-label="Scrolling product highlights"
    >
      <div
        ref={containerRef}
        className="relative h-[370px] w-full overflow-hidden"
      >
        {motionEnabled ? (
          <div
            className="flex w-max gap-8 will-change-transform"
            style={{ transform: `translateX(${offsetPx}px)` }}
          >
            {trackAssets.map((asset) => (
              <AssetTile key={asset.key} src={asset.src} alt={asset.alt} />
            ))}
          </div>
        ) : (
          <div className="flex justify-center gap-8 px-6">
            {assets.map((asset, index) => (
              <AssetTile key={index} {...asset} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}