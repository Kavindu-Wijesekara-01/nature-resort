import { imageFiles } from "@/data/image-files";

export type GalleryCategory = "Rooms" | "Bathrooms" | "Grounds" | "Dining" | "Details";

export type Photo = {
  src: string;
  alt: string;
  width: number;
  height: number;
  category: GalleryCategory;
};

export const galleryCategories = ["All", "Rooms", "Bathrooms", "Grounds", "Dining", "Details"] as const;

const portrait = new Set([81]);

function photo(n: number, category: GalleryCategory, alt: string): Photo {
  return {
    src: `/images/${imageFiles[n - 1]}`,
    alt,
    width: portrait.has(n) ? 506 : 1280,
    height: portrait.has(n) ? 900 : 720,
    category,
  };
}

/** Every photo in /public/images, keyed by its number (001-105). */
const entries: [number, GalleryCategory, string][] = [
  [1, "Grounds", "Dining pavilion lit up at night"],
  [2, "Rooms", "Twin beds with a timber frame and blue curtains"],
  [3, "Rooms", "Room with a double bed, desk and air conditioning"],
  [4, "Grounds", "Courtyard with a large tree and a sandy path"],
  [5, "Rooms", "Double bed with towels folded into swans"],
  [6, "Rooms", "Double bed with a lime runner and green curtains"],
  [7, "Rooms", "Beds with floral cushions and a timber door"],
  [8, "Rooms", "Two beds with a timber frame and blue curtains"],
  [9, "Rooms", "Room with a double bed, a twin bed and blue curtains"],
  [10, "Details", "Tea set on a wooden tray with a potted plant"],
  [11, "Bathrooms", "Bathroom with a basin and tiled wall"],
  [12, "Bathrooms", "Bathroom with a red-framed mirror and black tile"],
  [13, "Details", "Desk, chair and mirror in a room"],
  [14, "Dining", "Orange juice and toast on the breakfast table"],
  [15, "Details", "Tea set and potted plant on a tray"],
  [16, "Rooms", "Room with two beds and a lime runner"],
  [17, "Details", "Tea tray beside a tap, with a potted plant"],
  [18, "Dining", "Fried egg and toast on a breakfast table outdoors"],
  [19, "Grounds", "Plant in the foreground with the building behind"],
  [20, "Bathrooms", "Shower with a wall-mounted water heater"],
  [21, "Details", "Seating area with a round timber table"],
  [22, "Bathrooms", "Toilet and floral tile detail"],
  [23, "Details", "Two chairs by a green-curtained veranda door"],
  [24, "Bathrooms", "Basin and mirror with floral tile"],
  [25, "Rooms", "Beds with a lime runner against a green wall"],
  [26, "Details", "Writing desk and chair"],
  [27, "Dining", "Fried eggs and a jar of honey"],
  [28, "Rooms", "Bed with a lime cushion and green curtains"],
  [29, "Grounds", "Courtyard seating under the trees"],
  [30, "Details", "Lounge with red upholstered seating"],
  [31, "Dining", "Eggs, toast and fruit on a plate"],
  [32, "Details", "Veranda with timber doors and tiled floor"],
  [33, "Dining", "Toast and a water bottle on the breakfast table"],
  [34, "Details", "Lounge with red seating and a ceiling fan"],
  [35, "Bathrooms", "Shower with a rain head and floral tile"],
  [36, "Details", "Timber seating area with cushions and juice"],
  [37, "Rooms", "Air-conditioned room with a double bed"],
  [38, "Dining", "Breakfast table with juice, toast and fruit"],
  [39, "Dining", "Breakfast spread with fruit, toast and eggs"],
  [40, "Dining", "Pineapple and watermelon with toast"],
  [41, "Bathrooms", "Basin with a black and white tiled wall"],
  [42, "Rooms", "Double bed with blue cushions and towel swans"],
  [43, "Bathrooms", "Toilet with a floral tiled wall"],
  [44, "Grounds", "Garden at night"],
  [45, "Grounds", "Open-air dining pavilion with a timber roof"],
  [46, "Grounds", "Courtyard garden with trees and paving"],
  [47, "Dining", "Two fruit juices on a round timber table"],
  [48, "Grounds", "Entrance path at night"],
  [49, "Bathrooms", "Bathroom with a timber-framed mirror"],
  [50, "Rooms", "Double bed against a blue wall"],
  [51, "Details", "Desk, towel rack and patterned curtains"],
  [52, "Details", "Tea corner with a checked curtain"],
  [53, "Details", "Wooden tea tray with cups and a teapot"],
  [54, "Rooms", "Double bed with blue cushions"],
  [55, "Dining", "Breakfast plate with eggs, sausages and toast"],
  [56, "Rooms", "Single bed with a lime runner"],
  [57, "Rooms", "Beds with blue cushions and a timber door"],
  [58, "Rooms", "Bed with a lime cushion and a bedside lamp"],
  [59, "Grounds", "Dining pavilion and courtyard at night"],
  [60, "Dining", "Toast and fried egg with a glass of water"],
  [61, "Rooms", "Room with a white metal bed and ceiling fan"],
  [62, "Rooms", "Room with a lime runner, desk and mirror"],
  [63, "Rooms", "White metal bed against a blue wall"],
  [64, "Rooms", "Bed with floral cushions and a timber door"],
  [65, "Bathrooms", "Bathroom with a toilet and floral tile"],
  [66, "Dining", "Breakfast table seen from above"],
  [67, "Details", "Desk and chair with a mirror"],
  [68, "Dining", "Breakfast at night with juice and fruit"],
  [69, "Dining", "Bananas, toast and honey on the table"],
  [70, "Bathrooms", "Toilet and black tiled wall"],
  [71, "Details", "Tea corner with a kettle and checked curtain"],
  [72, "Rooms", "Room with a white metal bed and mirror"],
  [73, "Bathrooms", "Bathroom with a pedestal basin and mirror"],
  [74, "Grounds", "Pavilion and courtyard with paved seating"],
  [75, "Bathrooms", "Basin with a glass shelf"],
  [76, "Rooms", "Beds with blue cushions and a rolled towel"],
  [77, "Bathrooms", "Bathroom with tiled wall and louvred window"],
  [78, "Rooms", "Air-conditioned room with a double bed and dining table"],
  [79, "Rooms", "Room with a double bed and a twin bed"],
  [80, "Dining", "Sliced pineapple and watermelon"],
  [81, "Dining", "Fruit juice and water on a glass table"],
  [82, "Grounds", "Dining pavilion with string lights at night"],
  [83, "Rooms", "Bed with towel swans and blue cushions"],
  [84, "Dining", "Bananas and juice on the breakfast table"],
  [85, "Details", "Tea tray and iron on a timber table"],
  [86, "Rooms", "Room with green curtains, two beds and a desk"],
  [87, "Details", "Table with a tea tray and potted plant"],
  [88, "Details", "Teapot and cups on a wooden tray"],
  [89, "Rooms", "Double bed and twin bed with a clothes rack"],
  [90, "Dining", "Table setting with a teacup and cutlery"],
  [91, "Bathrooms", "Shower with a rain head"],
  [92, "Bathrooms", "Bathroom with a toilet and pedestal basin"],
  [93, "Rooms", "Double bed with towel swans and lime curtains"],
  [94, "Details", "Kitchenette counter with a kettle and sink"],
  [95, "Bathrooms", "Basin with a glass shelf and soap"],
  [96, "Rooms", "Room with two beds, a desk and a mirror"],
  [97, "Rooms", "Double bed with green curtains and towel swans"],
  [98, "Details", "Desk with a kettle and blue curtains"],
  [99, "Dining", "Watermelon and pineapple on a plate"],
  [100, "Grounds", "Garden driveway under tall trees"],
  [101, "Details", "Tea set and a plant on a wooden tray"],
  [102, "Dining", "Two glasses of orange juice"],
  [103, "Bathrooms", "Bathroom with a black and white striped wall"],
  [104, "Rooms", "Two beds with lime runners and green curtains"],
  [105, "Rooms", "Beds with blue cushions and a timber door"],
];

export const gallery: Photo[] = entries.map(([n, category, alt]) => photo(n, category, alt));

/** Look up a single photo by its number, e.g. pic(46). */
export function pic(n: number): Photo {
  const found = gallery[n - 1];
  if (!found) throw new Error(`Unknown photo ${n}`);
  return found;
}

/** The eight photographs shown first, mixing grounds, rooms and dining. Order matches the editorial grid. */
export const curatedGallery: Photo[] = [46, 97, 39, 82, 45, 29, 54, 68].map(pic);
