export interface LocalPhoto {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
  position?: string; // CSS object-position for cropped thumbnails
}

// Downtown Bryan photos taken by Mark Whitfill.
export const BRYAN_PHOTOS: LocalPhoto[] = [
  {
    src: "/bryan/first-friday-mural.jpg",
    alt: "Colorful First Friday mural on a downtown Bryan, Texas wall, with a smiling child in a Bryan Texas shirt",
    caption: "The First Friday mural, downtown Bryan",
    width: 1600,
    height: 1200,
  },
  {
    src: "/bryan/queen-theatre-downtown-bryan.jpg",
    alt: "The Queen Theatre marquee and crown tower on Main Street in downtown Bryan, Texas",
    caption: "The Queen Theatre on Main Street",
    width: 1200,
    height: 1600,
    position: "50% 30%",
  },
  {
    src: "/bryan/lasalle-hotel-baseball-statues.jpg",
    alt: "Bronze statues of a coach and two children playing baseball outside The LaSalle Hotel in downtown Bryan",
    caption: "Bronze baseball statues outside The LaSalle Hotel",
    width: 1600,
    height: 1200,
  },
  {
    src: "/bryan/bronze-reading-statue-bryan.jpg",
    alt: "Bronze statue of a man reading a book to two children on a bench in downtown Bryan, Texas",
    caption: "A reading statue in a downtown Bryan plaza",
    width: 1600,
    height: 1200,
  },
];
