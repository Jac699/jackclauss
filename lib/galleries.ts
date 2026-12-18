/*
  HOW TO ADD WORK
  ---------------
  1. Put the image files in /public/work/<slug>/ (for example /public/work/work-5/01.jpg).
     Full-resolution JPGs are fine: the site makes phone- and desktop-sized copies automatically.
  2. Add or edit a block in `galleries` below. The order here is the order in the menu,
     and the order of `images` is the order they appear.
  3. An image can be just its path, or an object with a caption:
       { src: "/work/work-5/01.jpg", title: "Untitled", year: "2026", details: "Charcoal on paper, 50 × 70 cm" }
     Anything you leave out simply isn't shown.
  4. A series can also have one `note` (medium, paper, size) that applies to every image;
     it shows once at the top on phones and under each image on desktop.
*/

export type Artwork = {
  src: string; // path inside /public
  title?: string;
  year?: string;
  details?: string; // medium, dimensions, etc.
};

export type Gallery = {
  slug: string; // the web address: /work/<slug>
  label: string; // what shows in the menu
  note?: string; // optional line about the whole series (medium, paper, size…)
  images: (string | Artwork)[];
};

export const siteName = "Jack Clauss";

export const galleries: Gallery[] = [
  {
    slug: "work-1",
    label: "Whole",
    images: [
      "/work/work-1/05.jpg",
      "/work/work-1/06.jpg",
      "/work/work-1/03.jpg",
      "/work/work-1/07.jpg",
      "/work/work-1/09.jpg",
      "/work/work-1/04.jpg",
      "/work/work-1/02.jpg",
      "/work/work-1/10.jpg",
      "/work/work-1/11.jpg",
      "/work/work-1/install-07.jpg",
      "/work/work-1/install-08.jpg",
      "/work/work-1/install-06.jpg",
      "/work/work-1/install-05.jpg",
      "/work/work-1/install-09.jpg",
      "/work/work-1/install-04.jpg",
      "/work/work-1/install-10.jpg",
      "/work/work-1/install-02.jpg",
    ],
  },
  {
    slug: "work-2",
    label: "Figure",
    note: "Photogravures on two sheets of BFK Rives, 30 × 44 in. each",
    images: [
      "/work/work-2/05.jpg",
      "/work/work-2/04.jpg",
      "/work/work-2/02.jpg",
      "/work/work-2/01.jpg",
      "/work/work-2/08.jpg",
    ],
  },
  {
    slug: "work-3",
    label: "Drawing",
    images: [
      { src: "/work/work-3/01.jpg", details: "Charcoal on paper, 18 × 25 in." },
      { src: "/work/work-3/02.jpg", details: "Charcoal on paper, 18 × 25 in." },
      { src: "/work/work-3/03.jpg", details: "Charcoal on paper, 18 × 25 in." },
      { src: "/work/work-3/04.jpg", year: "2022", details: "Oil, burlap and trash on canvas, 30 × 44 in." },
      { src: "/work/work-3/07.jpg", year: "2023", details: "Pencil on newsprint" },
      { src: "/work/work-3/09.jpg", year: "2023", details: "Pencil on newsprint" },
    ],
  },
];

export function getGallery(slug: string) {
  return galleries.find((g) => g.slug === slug);
}

export function toArtwork(item: string | Artwork): Artwork {
  return typeof item === "string" ? { src: item } : item;
}
