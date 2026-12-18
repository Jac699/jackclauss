"use client";

import Image, { getImageProps } from "next/image";
import { email, type Gallery } from "@/lib/galleries";
import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";

export type Slide = {
  src: string;
  width: number;
  height: number;
  title?: string;
  year?: string;
  details?: string;
  scale?: number;
  section?: string; // line shown above this image (start of a group)
  sectionEnd?: string; // line shown after this image (end of a group)
  group?: string; // the group this image belongs to
  row?: number; // images sharing a row number sit side by side on desktop
  rowTogether?: boolean; // keep the row side by side on phones
  rowWidth?: number; // share of the column the row takes (default 1)
};

type Props = {
  label: string;
  note?: string; // one line about the whole series
  intro?: Gallery["intro"];
  outro?: string[];
  scroll?: boolean; // long scroll on desktop too
  slides: Slide[];
};

// "Title, 2023, charcoal on paper, 18 × 24 in." — whichever parts exist, on one line,
// with the title in italics.
function Caption({ s }: { s: Slide }) {
  const lead = Boolean(s.title || s.year);
  const details = s.details && lead ? s.details.charAt(0).toLowerCase() + s.details.slice(1) : s.details;
  const rest = [s.year, details].filter(Boolean).join(", ");
  return (
    <>
      {s.title && <em>{s.title}</em>}
      {s.title && rest && ", "}
      {rest}
    </>
  );
}

function hasCaption(s: Slide) {
  return Boolean(s.title || s.year || s.details);
}

// "*Title*" in a note is shown in italics.
function Inline({ text }: { text: string }) {
  return (
    <>
      {text.split(/(\*[^*]+\*)/).map((part, i) =>
        part.startsWith("*") && part.endsWith("*") ? <em key={i}>{part.slice(1, -1)}</em> : part,
      )}
    </>
  );
}

// --ratio sizes the image's space; --scale (if any) shrinks the image inside that space.
function frameStyle(s: Slide): CSSProperties {
  return { "--ratio": s.width / s.height, "--scale": s.scale ?? 1 } as CSSProperties;
}

// Phones get a full-width image; desktop never shows it wider than 820px.
const SIZES = "(max-width: 720px) 100vw, 820px";
const SWIPE_MIN = 40; // px of horizontal movement that counts as a swipe
const DESKTOP = "(min-width: 721px)";

/*
  Two layouts, chosen by CSS (globals.css):
  - Phones: every image stacked in one long scroll.
  - Desktop/tablet: one image at a time; click/tap the left or right half,
    swipe, or use the arrow keys.
  Images are lazy-loaded, so the hidden layout never downloads anything.
*/
export default function GalleryViewer(props: Props) {
  if (props.scroll) return <PhoneStack {...props} />;
  return (
    <>
      <PhoneStack {...props} />
      <DesktopViewer {...props} />
    </>
  );
}

function Intro({ label, intro }: { label: string; intro: NonNullable<Props["intro"]> }) {
  return (
    <header className="intro">
      <h1 className="introTitle">{label}</h1>
      {intro.meta && (
        <p className="introMeta">
          <Inline text={intro.meta} />
        </p>
      )}
      {intro.text?.map((t, i) => (
        <p key={i} className="introText">
          {t}
        </p>
      ))}
      {intro.request && (
        <p className="introText introRequest">
          Screening link available on request:{" "}
          <a className="infoLink" href={`mailto:${email}?subject=${encodeURIComponent(label)}`}>
            {email}
          </a>
        </p>
      )}
    </header>
  );
}

function PhoneStack({ label, note, intro, outro, scroll, slides }: Props) {
  return (
    <section className={`stack${scroll ? " stackAlways" : ""}`} aria-label={label}>
      {intro && <Intro label={label} intro={intro} />}
      {note && <p className="stackNote">{note}</p>}
      {groupRows(slides).map((group) =>
        group.length === 1 ? (
          <StackItem key={group[0].src} s={group[0]} label={label} total={slides.length} slides={slides} />
        ) : (
          <div
            key={group[0].src}
            className={`stackRow${
              group[0].rowTogether || group.every((s) => s.height > s.width) ? " keepOnPhone" : ""
            }`}
            style={group[0].rowWidth ? ({ "--row-w": group[0].rowWidth } as CSSProperties) : undefined}
          >
            {group.map((s) => (
              <StackItem key={s.src} s={s} label={label} total={slides.length} slides={slides} />
            ))}
          </div>
        ),
      )}
      {outro && (
        <footer className="outro">
          {outro.map((line, i) => (
            <p key={i} className={i === 0 ? "outroTitle" : "outroLine"}>
              {line}
            </p>
          ))}
        </footer>
      )}
    </section>
  );
}

// Consecutive slides with the same row number become one group.
function groupRows(slides: Slide[]): Slide[][] {
  const out: Slide[][] = [];
  for (const s of slides) {
    const last = out[out.length - 1];
    if (s.row !== undefined && last && last[0].row === s.row) last.push(s);
    else out.push([s]);
  }
  return out;
}

function StackItem({ s, label, total, slides }: { s: Slide; label: string; total: number; slides: Slide[] }) {
  const i = slides.indexOf(s);
  return (
    <figure
      className={`stackItem${s.section ? " hasSection" : ""}`}
      style={{ "--ratio": s.width / s.height } as CSSProperties}
    >
      {s.section && (
        <p className="stackSection">
          <Inline text={s.section} />
        </p>
      )}
      <div className="stackFrame" style={frameStyle(s)}>
        <Image
          src={s.src}
          alt={s.title || `${label}, image ${i + 1} of ${total}`}
          width={s.width}
          height={s.height}
          sizes={SIZES}
          loading="lazy"
          fetchPriority={i === 0 ? "high" : undefined}
          className="stackImg"
          draggable={false}
        />
      </div>
      {hasCaption(s) && (
        <figcaption className="stackCaption">
          <Caption s={s} />
        </figcaption>
      )}
      {s.sectionEnd && (
        <p className="stackSection stackSectionEnd">
          <Inline text={s.sectionEnd} />
        </p>
      )}
    </figure>
  );
}

const GRID_SIZES = "(max-width: 1100px) 33vw, 380px";

/*
  Desktop, like Matthew Genitempo's site: left of the image's centre line = previous (← cursor),
  right of it = next (→ cursor), and a narrow strip down the middle of the image itself =
  all images as a grid (↑ cursor). Arrow keys work too; Escape or ↓ leaves the grid.
*/
function DesktopViewer({ label, note, slides }: Props) {
  const [index, setIndex] = useState(0);
  const [grid, setGrid] = useState(false);
  const total = slides.length;
  const slide = slides[index];
  const canNav = total > 1;

  const prev = useCallback(() => setIndex((i) => (i - 1 + total) % total), [total]);
  const next = useCallback(() => setIndex((i) => (i + 1) % total), [total]);
  const openGrid = useCallback(() => {
    setGrid(true);
    window.scrollTo(0, 0);
  }, []);
  const pick = (i: number) => {
    setIndex(i);
    setGrid(false);
    window.scrollTo(0, 0);
  };

  // Keys
  useEffect(() => {
    if (!canNav) return;
    const onKey = (e: KeyboardEvent) => {
      if (!window.matchMedia(DESKTOP).matches) return;
      if (grid) {
        if (e.key === "Escape" || e.key === "ArrowDown") setGrid(false);
        return;
      }
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowUp") {
        e.preventDefault();
        openGrid();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [canNav, grid, prev, next, openGrid]);

  // Quietly load the images on either side so the next click is instant (desktop only).
  useEffect(() => {
    if (!canNav || grid || !window.matchMedia(DESKTOP).matches) return;
    for (const i of [(index + 1) % total, (index - 1 + total) % total]) {
      const s = slides[i];
      const { props } = getImageProps({
        src: s.src,
        alt: "",
        width: s.width,
        height: s.height,
        sizes: SIZES,
      });
      const img = new window.Image();
      if (props.sizes) img.sizes = props.sizes;
      if (props.srcSet) img.srcset = props.srcSet;
      img.src = props.src;
    }
  }, [index, total, slides, canNav, grid]);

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

  if (grid) {
    return (
      <section className="viewer deskViewer gridView" aria-label={`${label}, all images`}>
        <div className="thumbGrid">
          {slides.map((s, i) => (
            <button
              key={s.src}
              type="button"
              className="thumb"
              aria-label={`Show image ${i + 1} of ${total}`}
              onClick={() => pick(i)}
            >
              <Image
                src={s.src}
                alt=""
                fill
                sizes={GRID_SIZES}
                className="thumbImg"
                draggable={false}
              />
            </button>
          ))}
        </div>
      </section>
    );
  }

  const alt = slide.title || `${label}, image ${index + 1} of ${total}`;

  return (
    <section
      className="viewer deskViewer"
      aria-label={label}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      <figure
        className={`slide ${slide.width >= slide.height ? "isLandscape" : "isPortrait"}`}
        style={frameStyle(slide)}
      >
        <Image
          key={slide.src}
          src={slide.src}
          alt={alt}
          width={slide.width}
          height={slide.height}
          sizes={SIZES}
          loading="lazy"
          fetchPriority="high"
          className="slideImg"
          draggable={false}
          onContextMenu={(e) => e.preventDefault()}
        />

        {(hasCaption(slide) || note) && (
          <figcaption className="caption">
            <span className="captionText">
              <span className="captionDetails">{hasCaption(slide) ? <Caption s={slide} /> : note}</span>
            </span>
          </figcaption>
        )}

        {canNav && (
          <button type="button" className="zone zoneUp" aria-label="Show all images" onClick={tap(openGrid)} />
        )}
      </figure>

      {canNav && (
        <nav className="indexRow" aria-label="Images">
          {slides.map((_, i) => (
            <button
              key={i}
              type="button"
              className={`indexNum${i === index ? " current" : ""}`}
              aria-label={`Image ${i + 1} of ${total}`}
              aria-current={i === index ? "true" : undefined}
              onClick={() => setIndex(i)}
            >
              {i + 1}
            </button>
          ))}
        </nav>
      )}

      {(slide.sectionEnd || slide.group) && (
        <p className="groupNote">
          <Inline text={(slide.sectionEnd || slide.group)!} />
        </p>
      )}

      {canNav && (
        <div className="zones">
          <button type="button" className="zone zoneLeft" aria-label="Previous image" onClick={tap(prev)} />
          <button type="button" className="zone zoneRight" aria-label="Next image" onClick={tap(next)} />
        </div>
      )}
    </section>
  );
}
