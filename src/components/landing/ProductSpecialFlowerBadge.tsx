"use client";

import { useLayoutEffect, useRef, useState, type CSSProperties } from "react";

const VIEW_SIZE = 100;
const FLOWER_CX = 50;
const FLOWER_CY = 50;
/** Shallow scallops: smaller gap between valley and lobe tip */
const FLOWER_INNER = 33;
const FLOWER_OUTER = 42;

function buildEightLobeFlowerPath(
  cx: number,
  cy: number,
  innerRadius: number,
  outerRadius: number,
): string {
  const petals = 8;
  const step = (Math.PI * 2) / petals;
  let path = "";

  for (let i = 0; i < petals; i += 1) {
    const angleInStart = i * step - Math.PI / 2;
    const angleOut = (i + 0.5) * step - Math.PI / 2;
    const angleInEnd = (i + 1) * step - Math.PI / 2;

    const xStart = cx + innerRadius * Math.cos(angleInStart);
    const yStart = cy + innerRadius * Math.sin(angleInStart);
    const xOut = cx + outerRadius * Math.cos(angleOut);
    const yOut = cy + outerRadius * Math.sin(angleOut);
    const xEnd = cx + innerRadius * Math.cos(angleInEnd);
    const yEnd = cy + innerRadius * Math.sin(angleInEnd);

    if (i === 0) {
      path += `M ${xStart.toFixed(2)} ${yStart.toFixed(2)}`;
    }
    path += ` Q ${xOut.toFixed(2)} ${yOut.toFixed(2)} ${xEnd.toFixed(2)} ${yEnd.toFixed(2)}`;
  }

  return `${path} Z`;
}

const FLOWER_PATH = buildEightLobeFlowerPath(
  FLOWER_CX,
  FLOWER_CY,
  FLOWER_INNER,
  FLOWER_OUTER,
);

const MIN_BADGE_PX = 168;
const MAX_BADGE_PX = 300;
/** Usable inner circle vs flower valleys (viewBox units) */
const TEXT_AREA_RATIO = ((FLOWER_INNER * 2) / VIEW_SIZE) * 0.78;

type ProductSpecialFlowerBadgeProps = {
  text: string;
  colour: string;
  className?: string;
  style?: CSSProperties;
};

export default function ProductSpecialFlowerBadge({
  text,
  colour,
  className = "",
  style,
}: ProductSpecialFlowerBadgeProps) {
  const measureRef = useRef<HTMLParagraphElement>(null);
  const [badgeSizePx, setBadgeSizePx] = useState(188);
  const [fontSizePx, setFontSizePx] = useState(18);
  const [textBoxPx, setTextBoxPx] = useState(97);

  useLayoutEffect(() => {
    const measureNode = measureRef.current;
    if (!measureNode) {
      return;
    }

    let font = 18;
    let size = 188;
    let box = 97;

    const measureWrapped = (fontPx: number, badgePx: number) => {
      const textMax = Math.floor(badgePx * TEXT_AREA_RATIO);
      measureNode.style.fontSize = `${fontPx}px`;
      measureNode.style.maxWidth = `${textMax}px`;
      measureNode.style.maxHeight = `${textMax}px`;

      const lineHeight = Number.parseFloat(
        getComputedStyle(measureNode).lineHeight || "0",
      );
      const approxLines =
        lineHeight > 0
          ? Math.round(measureNode.scrollHeight / lineHeight)
          : 1;

      const fits =
        measureNode.scrollWidth <= textMax &&
        measureNode.scrollHeight <= textMax;

      return { approxLines, fits, textMax };
    };

    outer: for (font = 18; font >= 9; font -= 1) {
      for (size = MIN_BADGE_PX; size <= MAX_BADGE_PX; size += 4) {
        const result = measureWrapped(font, size);
        box = result.textMax;

        if (result.approxLines > 3) {
          continue outer;
        }
        if (result.fits) {
          break outer;
        }
      }
    }

    const finalMeasure = measureWrapped(font, size);
    if (!finalMeasure.fits) {
      size = MAX_BADGE_PX;
      for (font = 18; font >= 9; font -= 1) {
        const result = measureWrapped(font, size);
        box = result.textMax;
        if (result.fits) {
          break;
        }
      }
    }

    setBadgeSizePx(size);
    setFontSizePx(font);
    setTextBoxPx(box);
  }, [text]);

  return (
    <div
      className={`flex items-center justify-center ${className}`.trim()}
      style={{ ...style, width: badgeSizePx, height: badgeSizePx }}
    >
      <svg
        viewBox={`0 0 ${VIEW_SIZE} ${VIEW_SIZE}`}
        className="absolute inset-0 size-full drop-shadow-[0_8px_18px_rgb(58_36_22/0.14)]"
        aria-hidden
      >
        <path d={FLOWER_PATH} fill={colour} />
        <path
          d={FLOWER_PATH}
          fill="none"
          stroke="var(--text-white)"
          strokeWidth={100 / badgeSizePx}
          strokeLinejoin="round"
          transform="translate(50 50) scale(0.86) translate(-50 -50)"
        />
      </svg>

      <p
        ref={measureRef}
        className="relative z-10 overflow-hidden wrap-break-word text-center font-serif font-normal leading-snug text-text-white"
        style={{
          fontSize: fontSizePx,
          maxWidth: textBoxPx,
          maxHeight: textBoxPx,
        }}
      >
        {text}
      </p>
    </div>
  );
}