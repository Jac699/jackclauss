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
     Add `scale: 0.5` to show an image at half size inside its usual space.
  4. A series can also have one `note` (medium, paper, size) that applies to every image;
     it shows once at the top on phones and under each image on desktop.
  5. `{ section: "Installation, 2026" }` between images adds a small line above the ones after it.
     Put *asterisks* around a title to set it in italics. Add `at: "end"` to show it after the last one.
  6. `{ row: ["/a.jpg", "/b.jpg"] }` puts images side by side on desktop (scrolling pages).
     Add `together: true` to keep them side by side on phones, `width: 0.75` to make the row smaller.
*/

export type Artwork = {
  src: string; // path inside /public
  title?: string;
  year?: string;
  details?: string; // medium, dimensions, etc.
  scale?: number; // e.g. 0.5 = drawn at half size, keeping the full-size space around it
};

export type Gallery = {
  slug: string; // the web address: /work/<slug>
  label: string; // what shows in the menu
  note?: string; // optional line about the whole series (medium, paper, size…)
  scroll?: boolean; // true = one long scroll on desktop too (used for the film)
  intro?: {
    meta?: string; // e.g. "2026, 35mm, 12 min."
    text?: string[]; // paragraphs
    request?: boolean; // adds "Screening link available on request" + email
  };
  outro?: string[]; // lines shown after the last image (credits, thanks)
  images: (string | Artwork | Section | Row)[];
};

// Images shown side by side on desktop (stacked on phones unless `together`).
export type Row = {
  row: (string | Artwork)[];
  together?: boolean; // stay side by side on phones too
  width?: number; // e.g. 0.75 = the row takes 75% of the column, centred
};

// A short line shown above the images that follow it (e.g. "Installation, 2026").
export type Section = { section: string; at?: "end" }; // at: "end" = after the last image instead

export const email = "jac699@cornell.edu";

export const siteName = "Jack Clauss";

export const galleries: Gallery[] = [
  {
    slug: "donut-of-the-heart",
    label: "Donut of the Heart",
    scroll: true,
    intro: {
      meta: "Short film shot on 35mm in *Prague*. 7:01",
      text: [
        "At the beginning, the sun shines through a doughnut. At the end, that doughnut is teeming with worms. In between, the film's protagonist (whose name is simply O) tries to have a good day. But when the donut he's eating contains a key that seems to open both too much and not enough, O chases after answers. At the heart of the donut, is there a void or a center?",
      ],
      request: true,
    },
    outro: [
      "Special thanks",
      "Nathan Gold, director of photography",
      "Henry Brant-Lewis, producer",
      "Katie Vidian, assistant director and production designer",
    ],
    images: [
      { row: ["/work/donut-of-the-heart/still-01.jpg", "/work/donut-of-the-heart/still-03.jpg"] },
      "/work/donut-of-the-heart/still-02.jpg",
      "/work/donut-of-the-heart/still-04.jpg",
      "/work/donut-of-the-heart/still-05.jpg",
      "/work/donut-of-the-heart/still-06.jpg",
      "/work/donut-of-the-heart/still-07.jpg",
      "/work/donut-of-the-heart/still-08.jpg",
      "/work/donut-of-the-heart/still-09.jpg",
      "/work/donut-of-the-heart/still-10.jpg",
      "/work/donut-of-the-heart/still-11.jpg",
      "/work/donut-of-the-heart/still-12.jpg",
      "/work/donut-of-the-heart/still-13.jpg",
      "/work/donut-of-the-heart/still-14.jpg",
      { row: ["/work/donut-of-the-heart/still-15.jpg", "/work/donut-of-the-heart/still-16.jpg"] },
      "/work/donut-of-the-heart/still-17.jpg",
      "/work/donut-of-the-heart/still-18.jpg",
      "/work/donut-of-the-heart/still-19-bw.jpg",
      "/work/donut-of-the-heart/still-20.jpg",
      "/work/donut-of-the-heart/still-21.jpg",
      { src: "/work/donut-of-the-heart/still-22.jpg", scale: 0.8 },
      "/work/donut-of-the-heart/still-23.jpg",
      {
        section:
          "Installation at Rue Antoine in Montmartre, Paris, 2026, in *Invitation to Love*, a show that turned the gallery into David Lynch's Red Room. Prints shown with film props and other related objects.",
      },
      "/work/donut-of-the-heart/install-01.jpg",
      "/work/donut-of-the-heart/install-02.jpg",
      "/work/donut-of-the-heart/install-04.jpg",
      "/work/donut-of-the-heart/install-05.jpg",
      "/work/donut-of-the-heart/install-06.jpg",
      { row: ["/work/donut-of-the-heart/install-07.jpg", "/work/donut-of-the-heart/install-08.jpg"] },
      "/work/donut-of-the-heart/install-10.jpg",
      "/work/donut-of-the-heart/install-11.jpg",
      "/work/donut-of-the-heart/install-13.jpg",
      { row: ["/work/donut-of-the-heart/install-15.jpg", "/work/donut-of-the-heart/install-16.jpg"], together: true },
      "/work/donut-of-the-heart/install-17.jpg",
      "/work/donut-of-the-heart/install-18.jpg",
    ],
  },
  {
    slug: "work-1",
    label: "Whole",
    images: [
      "/work/work-1/05.jpg",
      { src: "/work/work-1/06.jpg", scale: 0.5 },
      { src: "/work/work-1/03.jpg", scale: 0.7 },
      "/work/work-1/07.jpg",
      "/work/work-1/09.jpg",
      "/work/work-1/04.jpg",
      { src: "/work/work-1/02.jpg", scale: 0.5 },
      "/work/work-1/10.jpg",
      { src: "/work/work-1/11.jpg", scale: 0.8 },
      { section: "Installation, Olive Tjaden Gallery, Cornell University, Fall 2025", at: "end" },
      "/work/work-1/install-07.jpg",
      { src: "/work/work-1/install-08.jpg", scale: 0.5 },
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
    images: [
      {
        src: "/work/work-2/08.jpg",
        details: "Photogravures on two sheets of BFK Rives, 30 × 44 in. each",
      },
      "/work/work-2/05.jpg",
      "/work/work-2/04.jpg",
      "/work/work-2/02.jpg",
      "/work/work-2/01.jpg",
      "/work/work-2/03.jpg",
      "/work/work-2/06.jpg",
      "/work/work-2/07.jpg",
    ],
  },
  {
    slug: "work-3",
    label: "Drawing",
    images: [
      { src: "/work/work-3/01-v2.jpg", year: "2023", details: "Charcoal on paper, 18 × 24 in." },
      { src: "/work/work-3/02-v2.jpg", year: "2023", details: "Charcoal on paper, 18 × 24 in." },
      { src: "/work/work-3/03-v2.jpg", year: "2023", details: "Charcoal on paper, 18 × 24 in." },
      {
        src: "/work/work-3/04.jpg",
        title: "Inferno",
        year: "2022",
        details: "Oil, burlap and trash on canvas, 30 × 44 in.",
      },
      { src: "/work/work-3/07.jpg", year: "2023", details: "Pencil on paper, 18 × 24 in." },
      { src: "/work/work-3/09.jpg", year: "2023", details: "Pencil on paper, 18 × 24 in." },
      {
        src: "/work/work-3/06-v2.jpg",
        title: "Self Portrait 1",
        year: "2022",
        details: "Ink on paper, 18 × 24 in.",
      },
    ],
  },
];

export function getGallery(slug: string) {
  return galleries.find((g) => g.slug === slug);
}

export function toArtwork(item: string | Artwork): Artwork {
  return typeof item === "string" ? { src: item } : item;
}

export function isSection(item: string | Artwork | Section | Row): item is Section {
  return typeof item === "object" && "section" in item;
}

export function isRow(item: string | Artwork | Section | Row): item is Row {
  return typeof item === "object" && "row" in item;
}
