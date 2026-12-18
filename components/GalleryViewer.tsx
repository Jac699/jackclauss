"use client";

import Image, { getImageProps } from "next/image";
import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";

export type Slide = {
  src: string;
  width: number;
  height: number;
  title?: string;
  year?: string;
  details?: string;
};

type Props = {
  label: string;
  note?: string; // one line about the whole series
  slides: Slide[];
};

// "Title, 2023, charcoal on paper, 18 × 25 in." — whichever parts exist, on one line.
function captionLine(s: Slide): string {
  const head = [s.title, s.year].filter(Boolean).join(", ");
  if (!s.details) return head;
  if (!head) return s.details;
  return `${head}, ${s.details.charAt(0).toLowerCase()}${s.details.slice(1)}`;
}

// Phones get a full-width image; desktop never shows it wider than 820px.
const SIZES = "(max-width: 720px) 100vw, 820px";
const QUALITY = 80;
const SWIPE_MIN = 40; // px of horizontal movement that counts as a swipe
const DESKTOP = "(min-width: 721px)";

/*
  Two layouts, chosen by CSS (globals.css):
  - Phones: every image stacked in one long scroll.
  - Desktop/tablet: one image at a time; click/tap the left or right half,
    swipe, or use the arrow keys.
  Images are lazy-loaded, so the hidden layout never downloads anything.
*/
export default function GalleryViewer({ label, note, slides }: Props) {
  return (
    <>
      <PhoneStack label={label} note={note} slides={slides} />
      <DesktopViewer label={label} note={note} slides={slides} />
    </>
  );
}

function PhoneStack({ label, note, slides }: Props) {
  return (
    <section className="stack" aria-label={label}>
      {note && <p className="stackNote">{note}</p>}
      {slides.map((s, i) => {
        const text = captionLine(s);
        return (
          <figure key={s.src} className="stackItem">
            <Image
              src={s.src}
              alt={s.title || `${label}, image ${i + 1} of ${slides.length}`}
              width={s.width}
              height={s.height}
              sizes={SIZES}
              quality={QUALITY}
              loading="lazy"
              fetchPriority={i === 0 ? "high" : undefined}
              className="stackImg"
              draggable={false}
            />
            {text && <figcaption className="stackCaption">{text}</figcaption>}
          </figure>
        );
      })}
    </section>
  );
}

function DesktopViewer({ label, note, slides }: Props) {
  const [index, setIndex] = useState(0);
  const total = slides.length;
  const slide = slides[index];
  const canNav = total > 1;

  const prev = useCallback(() => setIndex((i) => (i - 1 + total) % total), [total]);
  const next = useCallback(() => setIndex((i) => (i + 1) % total), [total]);

  // Arrow keys
  useEffect(() => {
    if (!canNav) return;
    const onKey = (e: KeyboardEvent) => {
      if (!window.matchMedia(DESKTOP).matches) return;
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [canNav, prev, next]);

  // Quietly load the images on either side so the next click is instant (desktop only).
  useEffect(() => {
    if (!canNav || !window.matchMedia(DESKTOP).matches) return;
    for (const i of [(index + 1) % total, (index - 1 + total) % total]) {
      const s = slides[i];
      const { props } = getImageProps({
        src: s.src,
        alt: "",
        width: s.width,
        height: s.height,
        sizes: SIZES,
        quality: QUALITY,
      });
      const img = new window.Image();
      if (props.sizes) img.sizes = props.sizes;
      if (props.srcSet) img.srcset = props.srcSet;
      img.src = props.src;
    }
  }, [index, total, slides, canNav]);

  // Swipe left/right (tablets). A swipe swallows the tap that follows it.
  const touch = useRef<{ x: number; y: number } | null>(null);
  const swiped = useRef(false);

  const onTouchStart = (e: React.TouchEvent) => {
    if (e.touches.length !== 1) {
      touch.current = null; // pinch-zoom: leave it alone
      return;
    }
    touch.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
    swiped.current = false;
  };

  const onTouchEnd = (e: React.TouchEvent) => {
    const start = touch.current;
    touch.current = null;
    if (!start || !canNav) return;
    const t = e.changedTouches[0];
    const dx = t.clientX - start.x;
    const dy = t.clientY - start.y;
    if (Math.abs(dx) > SWIPE_MIN && Math.abs(dx) > Math.abs(dy) * 1.2) {
      swiped.current = true;
      if (dx < 0) next();
      else prev();
    }
  };

  const tap = (go: () => void) => () => {
    if (swiped.current) {
      swiped.current = false;
      return;
    }
    go();
  };

  if (!slide) return null;

  const caption = captionLine(slide) || note;
  const alt = slide.title || `${label}, image ${index + 1} of ${total}`;

  return (
    <section className="viewer deskViewer" aria-label={label}>
      <figure
        className="slide"
        style={{ "--ratio": slide.width / slide.height } as CSSProperties}
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
      >
        <Image
          key={slide.src}
          src={slide.src}
          alt={alt}
          width={slide.width}
          height={slide.height}
          sizes={SIZES}
          quality={QUALITY}
          loading="lazy"
          fetchPriority="high"
          className="slideImg"
          draggable={false}
          onContextMenu={(e) => e.preventDefault()}
        />

        {canNav && (
          <>
            <button type="button" className="hotzone left" aria-label="Previous image" onClick={tap(prev)} />
            <button type="button" className="hotzone right" aria-label="Next image" onClick={tap(next)} />
          </>
        )}

        <figcaption className="caption" aria-live="polite">
          <span className="captionText">
            {caption && <span className="captionDetails">{caption}</span>}
          </span>
          {canNav && (
            <span className="counter">
              {index + 1} / {total}
            </span>
          )}
        </figcaption>
      </figure>
    </section>
  );
}
