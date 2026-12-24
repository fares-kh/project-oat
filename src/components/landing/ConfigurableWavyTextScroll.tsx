"use client";

import {
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import Row from "@/components/landing/Row";
import { LANDING_HORIZONTAL_SCROLL_SPEED_PX_PER_S } from "@/lib/landing-scroll";
import "./ConfigurableWavyTextScroll.css";

const DEFAULT_PHRASES = [
  "DELIVERIES EVERY WED & MON",
  "FUEL YOUR FITNESS GOALS",
  "MONTHLY SPECIALS",
  "NATURAL INGREDIENTS",
] as const;

const LOGO_SRC = "/logos/brandmark-oat-light.png";
const LOGO_SIZE = 20;
const PHRASE_GAP = 24;
const FONT_SIZE = 36;
const WAVE_AMPLITUDE = 22;
const WAVE_LENGTH = 520;
const PATH_STEP = 6;
const SVG_HEIGHT = 132;
const BASELINE_Y = 66;
const EDGE_BUFFER = 80;

type ConfigurableWavyTextScrollProps = {
  phrases?: readonly string[];
  className?: string;
};

type LogoAnchor = {
  key: string;
  offset: number;
};

function buildWavePath(width: number): string {
  if (width <= 0) {
    return `M 0 ${BASELINE_Y}`;
  }

  let path = `M 0 ${BASELINE_Y + WAVE_AMPLITUDE * Math.sin(0)}`;
  for (let x = PATH_STEP; x <= width; x += PATH_STEP) {
    const y =
      BASELINE_Y + WAVE_AMPLITUDE * Math.sin((2 * Math.PI * x) / WAVE_LENGTH);
    path += ` L ${x} ${y}`;
  }
  return path;
}

function buildGapSpacer(
  measureElement: SVGTextElement,
  targetWidth: number,
): string {
  measureElement.setAttribute("font-size", String(FONT_SIZE));
  measureElement.setAttribute("class", "wavy-text-scroll-text");

  let spacer = "";
  measureElement.textContent = spacer;

  while (measureElement.getComputedTextLength() < targetWidth) {
    spacer += "\u2003";
    measureElement.textContent = spacer;
  }

  return spacer;
}

function buildSequenceLayout(
  phrases: readonly string[],
  measureElement: SVGTextElement,
): {
  sequenceLength: number;
  streamText: string;
  logoAnchors: LogoAnchor[];
} {
  const logoAnchors: LogoAnchor[] = [];
  const gapSpacer = buildGapSpacer(
    measureElement,
    PHRASE_GAP + LOGO_SIZE + PHRASE_GAP,
  );
  measureElement.textContent = gapSpacer;
  const gapWidth = measureElement.getComputedTextLength();
  measureElement.setAttribute("font-size", String(FONT_SIZE));
  measureElement.setAttribute("class", "wavy-text-scroll-text");

  let streamText = "";

  phrases.forEach((phrase, index) => {
    streamText += phrase;
    measureElement.textContent = streamText;
    const afterPhrase = measureElement.getComputedTextLength();

    streamText += gapSpacer;
    measureElement.textContent = streamText;
    const afterGap = measureElement.getComputedTextLength();

    logoAnchors.push({
      key: `logo-${index}`,
      offset: afterGap - gapWidth / 2,
    });
  });

  measureElement.textContent = streamText;
  const sequenceLength = measureElement.getComputedTextLength();

  return {
    sequenceLength,
    streamText,
    logoAnchors,
  };
}

function placeOnPath(
  path: SVGPathElement,
  distance: number,
): { x: number; y: number; rotate: number } | null {
  const totalLength = path.getTotalLength();
  if (distance < 0 || distance > totalLength) {
    return null;
  }

  const point = path.getPointAtLength(distance);
  const ahead = path.getPointAtLength(Math.min(distance + 1, totalLength));
  const rotate =
    (Math.atan2(ahead.y - point.y, ahead.x - point.x) * 180) / Math.PI;

  return { x: point.x, y: point.y, rotate };
}

function logoPathInstances(
  anchorKey: string,
  anchorOffset: number,
  loopOffset: number,
  sequenceLength: number,
  pathLength: number,
): { key: string; pathOffset: number }[] {
  const raw = anchorOffset - loopOffset;
  const minCopy = Math.floor(
    (-EDGE_BUFFER - raw) / sequenceLength,
  );
  const maxCopy = Math.ceil(
    (pathLength + EDGE_BUFFER - raw) / sequenceLength,
  );
  const instances: { key: string; pathOffset: number }[] = [];

  for (let copy = minCopy; copy <= maxCopy; copy += 1) {
    const pathOffset = raw + copy * sequenceLength;
    if (
      pathOffset >= -EDGE_BUFFER &&
      pathOffset <= pathLength + EDGE_BUFFER
    ) {
      instances.push({
        key: `${anchorKey}-${copy}`,
        pathOffset,
      });
    }
  }

  return instances;
}

function streamRepeatCount(
  sequenceLength: number,
  pathLength: number,
): number {
  if (sequenceLength <= 0) {
    return 3;
  }
  return Math.max(3, Math.ceil(pathLength / sequenceLength) + 3);
}

export default function ConfigurableWavyTextScroll({
  phrases = DEFAULT_PHRASES,
  className,
}: ConfigurableWavyTextScrollProps) {
  const pathId = useId().replace(/:/g, "");
  const containerRef = useRef<HTMLDivElement>(null);
  const measureRef = useRef<SVGTextElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const scrollRef = useRef(0);
  const rafRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number | null>(null);

  const [viewportWidth, setViewportWidth] = useState(0);
  const [pathLength, setPathLength] = useState(0);
  const [sequence, setSequence] = useState<{
    sequenceLength: number;
    streamText: string;
    logoAnchors: LogoAnchor[];
  } | null>(null);
  const [textStartOffset, setTextStartOffset] = useState(0);
  const [visibleLogos, setVisibleLogos] = useState<
    { key: string; pathOffset: number }[]
  >([]);

  const phraseKey = useMemo(() => phrases.join("|"), [phrases]);
  const pathD = useMemo(() => buildWavePath(viewportWidth), [viewportWidth]);
  const repeatedStream = useMemo(() => {
    if (!sequence || pathLength <= 0) {
      return sequence?.streamText ?? "";
    }

    const repeats = streamRepeatCount(
      sequence.sequenceLength,
      pathLength,
    );
    return sequence.streamText.repeat(repeats);
  }, [pathLength, sequence]);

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

  useLayoutEffect(() => {
    let cancelled = false;

    const measure = () => {
      const measureElement = measureRef.current;
      if (!measureElement || cancelled) {
        return;
      }

      setSequence(buildSequenceLayout(phrases, measureElement));
    };

    void document.fonts.ready.then(measure);
    measure();

    return () => {
      cancelled = true;
    };
  }, [phraseKey, phrases]);

  useLayoutEffect(() => {
    const path = pathRef.current;
    if (!path) {
      return;
    }
    setPathLength(path.getTotalLength());
  }, [pathD, viewportWidth]);

  const updateFrame = useCallback(
    (scroll: number) => {
      if (!sequence || pathLength <= 0) {
        return;
      }

      const loopOffset =
        ((scroll % sequence.sequenceLength) + sequence.sequenceLength) %
        sequence.sequenceLength;

      setTextStartOffset(-loopOffset);

      const logos = sequence.logoAnchors.flatMap((anchor) =>
        logoPathInstances(
          anchor.key,
          anchor.offset,
          loopOffset,
          sequence.sequenceLength,
          pathLength,
        ),
      );

      setVisibleLogos(logos);
    },
    [pathLength, sequence],
  );

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (prefersReducedMotion || !sequence || pathLength <= 0) {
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
  }, [sequence, pathLength, updateFrame]);

  useEffect(() => {
    updateFrame(scrollRef.current);
  }, [updateFrame]);

  const logoTransforms = useMemo(() => {
    const path = pathRef.current;
    if (!path) {
      return [];
    }

    return visibleLogos.flatMap((logo) => {
      const placement = placeOnPath(path, logo.pathOffset);
      if (!placement) {
        return [];
      }

      return [
        {
          key: logo.key,
          x: placement.x,
          y: placement.y,
          rotate: placement.rotate,
        },
      ];
    });
  }, [visibleLogos]);

  return (
    <Row className={`overflow-hidden !px-0 py-6 ${className ?? ""}`.trim()}>
      <div
        ref={containerRef}
        className="relative w-full overflow-hidden"
        style={{ height: SVG_HEIGHT }}
        aria-label="Scrolling highlights"
      >
        <svg
          aria-hidden
          className="pointer-events-none absolute h-0 w-0 overflow-hidden"
        >
          <text ref={measureRef} />
        </svg>

        {sequence && viewportWidth > 0 ? (
          <svg
            width="100%"
            height={SVG_HEIGHT}
            viewBox={`0 0 ${viewportWidth} ${SVG_HEIGHT}`}
            role="img"
            aria-label={phrases.join(", ")}
          >
            <path ref={pathRef} id={pathId} d={pathD} fill="none" />

            <text
              className="wavy-text-scroll-text heading-2"
              dominantBaseline="middle"
            >
              <textPath
                href={`#${pathId}`}
                startOffset={textStartOffset}
                textAnchor="start"
              >
                {repeatedStream}
              </textPath>
            </text>

            {logoTransforms.map((logo) => (
              <g
                key={logo.key}
                transform={`translate(${logo.x} ${logo.y}) rotate(${logo.rotate})`}
              >
                <image
                  href={LOGO_SRC}
                  x={-LOGO_SIZE / 2}
                  y={-LOGO_SIZE / 2}
                  width={LOGO_SIZE}
                  height={LOGO_SIZE}
                  aria-hidden
                />
              </g>
            ))}
          </svg>
        ) : (
          <div className="heading-2 px-6 text-center text-brand-primary-oat-light">
            {phrases.join(" · ")}
          </div>
        )}
      </div>
    </Row>
  );
}
