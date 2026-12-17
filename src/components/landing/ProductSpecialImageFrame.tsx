"use client";

import ProductSpecialFlowerBadge from "@/components/landing/ProductSpecialFlowerBadge";
import { useLayoutEffect, useRef, useState } from "react";

type Corner = "top-left" | "top-right";

type ProductSpecialImageFrameProps = {
  corner: Corner;
  badgeText: string;
  badgeColour: string;
  imgSrc: string;
  imgAlt: string;
  imgWidth: number;
  imgHeight: number;
  frameClassName: string;
  imageClassName: string;
  loading?: "eager" | "lazy";
};

export default function ProductSpecialImageFrame({
  corner,
  badgeText,
  badgeColour,
  imgSrc,
  imgAlt,
  imgWidth,
  imgHeight,
  frameClassName,
  imageClassName,
  loading = "lazy",
}: ProductSpecialImageFrameProps) {
  const frameRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const [anchor, setAnchor] = useState<{
    top: number;
    insetInline: number;
  } | null>(null);

  useLayoutEffect(() => {
    const update = () => {
      const frame = frameRef.current;
      const img = imgRef.current;
      if (!frame || !img) {
        return;
      }

      const frameRect = frame.getBoundingClientRect();
      const imageRect = img.getBoundingClientRect();
      const top = imageRect.top - frameRect.top;

      if (corner === "top-left") {
        setAnchor({
          top,
          insetInline: imageRect.left - frameRect.left,
        });
        return;
      }

      setAnchor({
        top,
        insetInline: frameRect.right - imageRect.right,
      });
    };

    update();

    const frame = frameRef.current;
    const img = imgRef.current;
    const observer = new ResizeObserver(update);

    if (frame) {
      observer.observe(frame);
    }
    if (img) {
      observer.observe(img);
      img.addEventListener("load", update);
    }

    window.addEventListener("resize", update);

    return () => {
      observer.disconnect();
      img?.removeEventListener("load", update);
      window.removeEventListener("resize", update);
    };
  }, [corner, imgSrc]);

  return (
    <div ref={frameRef} className={frameClassName}>
      <img
        ref={imgRef}
        src={imgSrc}
        alt={imgAlt}
        width={imgWidth}
        height={imgHeight}
        className={imageClassName}
        loading={loading}
        decoding="async"
      />
      {anchor ? (
        <ProductSpecialFlowerBadge
          text={badgeText}
          colour={badgeColour}
          className="pointer-events-none absolute z-30"
          style={
            corner === "top-left"
              ? {
                  top: anchor.top,
                  left: anchor.insetInline,
                  transform: "translate(-32%, -32%) rotate(-20deg)",
                  transformOrigin: "center",
                }
              : {
                  top: anchor.top,
                  right: anchor.insetInline,
                  transform: "translate(32%, -32%) rotate(20deg)",
                  transformOrigin: "center",
                }
          }
        />
      ) : null}
    </div>
  );
}