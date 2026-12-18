import path from "node:path";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { imageSizeFromFile } from "image-size/fromFile";
import { galleries, getGallery, isRow, isSection, toArtwork, type Artwork } from "@/lib/galleries";
import GalleryViewer, { type Slide } from "@/components/GalleryViewer";

type Params = Promise<{ slug: string }>;

// Every gallery page is built ahead of time; unknown addresses 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return galleries.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const gallery = getGallery(slug);
  return gallery ? { title: gallery.label } : {};
}

export default async function WorkPage({ params }: { params: Params }) {
  const { slug } = await params;
  const gallery = getGallery(slug);
  if (!gallery) notFound();

  // A { section } entry labels the images that follow it: above the first one,
  // or after the last one when it says `at: "end"`.
  let group: string | undefined;
  let pending: string | undefined;
  let endNote: string | undefined;
  const items: {
    art: Artwork;
    section?: string;
    sectionEnd?: string;
    group?: string;
    row?: number;
    rowTogether?: boolean;
    rowWidth?: number;
  }[] = [];
  let rows = 0;
  for (const item of gallery.images) {
    if (isSection(item)) {
      if (endNote && items.length) items[items.length - 1].sectionEnd = endNote;
      endNote = undefined;
      if (item.at === "end") {
        group = pending = undefined;
        endNote = item.section;
      } else {
        group = pending = item.section;
      }
      continue;
    }
    if (isRow(item)) {
      rows += 1;
      item.row.forEach((r, i) =>
        items.push({
          art: toArtwork(r),
          section: i === 0 ? pending : undefined,
          group,
          row: rows,
          rowTogether: item.together,
          rowWidth: item.width,
        }),
      );
    } else {
      items.push({ art: toArtwork(item), section: pending, group });
    }
    pending = undefined;
  }
  if (endNote && items.length) items[items.length - 1].sectionEnd = endNote;

  // Read each image's pixel size at build time so the layout never jumps.
  const slides: Slide[] = await Promise.all(
    items.map(async ({ art, section, sectionEnd, group, row, rowTogether, rowWidth }) => {
      const size = await imageSizeFromFile(path.join(process.cwd(), "public", art.src));
      const rotated = size.orientation !== undefined && size.orientation >= 5;
      return {
        ...art,
        section,
        sectionEnd,
        group,
        row,
        rowTogether,
        rowWidth,
        width: rotated ? size.height : size.width,
        height: rotated ? size.width : size.height,
      };
    }),
  );

  return (
    <GalleryViewer
      key={gallery.slug}
      label={gallery.label}
      note={gallery.note}
      intro={gallery.intro}
      outro={gallery.outro}
      scroll={gallery.scroll}
      slides={slides}
    />
  );
}
