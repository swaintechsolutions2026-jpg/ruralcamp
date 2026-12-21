import { IMG } from "@/lib/site";

const stay = import.meta.glob<string>("@/assets/gallery/camp-stay-*.jpg", { eager: true, import: "default" });
import ramachandi from "@/assets/ramachandi.jpg";
import v1 from "@/assets/gallery/campfire-night-1.mp4";
import v1p from "@/assets/gallery/campfire-night-1-poster.jpg";
import v2 from "@/assets/gallery/campfire-night-2.mp4";
import v2p from "@/assets/gallery/campfire-night-2-poster.jpg";

export type GalleryCategory = "camping" | "cottage" | "bonfire" | "nature" | "adventure" | "rural";

export const GALLERY_CATEGORIES: { id: GalleryCategory; label: string }[] = [
  { id: "camping", label: "Camping Experiences" },
  { id: "cottage", label: "Cottage Stay" },
  { id: "bonfire", label: "Bonfire Nights" },
  { id: "nature", label: "Nature & Landscapes" },
  { id: "adventure", label: "Outdoor Adventures" },
  { id: "rural", label: "Rural Life" },
];

/** Portrait (tall) images get a taller tile in the editorial grid. */
export type GalleryItem = {
  type: "photo" | "video";
  src: string;
  poster?: string;
  alt: string;
  category: GalleryCategory;
  tall?: boolean;
};

const stayPhoto = (n: number) => stay[Object.keys(stay).find((k) => k.endsWith(`/camp-stay-${n}.jpg`))!]!;

// To add or replace photos: drop the file in public/images and add one line here.
export const GALLERY: GalleryItem[] = [
  // Camping experiences
  { type: "photo", src: "/images/rani-duduma-tents-bonfire-02.jpg", alt: "Tents and bonfire at Rani Duduma", category: "camping" },
  { type: "photo", src: "/images/camp-ground-tents-shelter-01.jpg", alt: "Dome tents under covered shelters, Thuria Camp Ground 2", category: "camping" },
  { type: "photo", src: "/images/rani-duduma-tree-lights-05.jpg", alt: "A tent beside light-wrapped trees at Rani Duduma", category: "camping", tall: true },
  { type: "photo", src: "/images/rani-duduma-star-lights-04.jpg", alt: "Star-shaped lights at the Rani Duduma camp", category: "camping", tall: true },
  { type: "photo", src: "/images/rani-duduma-dining-hall-01.jpg", alt: "Covered dining area at Rani Duduma", category: "camping" },
  { type: "photo", src: ramachandi, alt: "Beach-side tents at Ramachandi at sunset", category: "camping" },
  // Cottage stay
  { type: "photo", src: "/images/thuria-cottage-valley-05.jpg", alt: "Thuria cottages lit at night in the valley", category: "cottage" },
  { type: "photo", src: "/images/thuria-cottage-twilight-01.jpg", alt: "Mati and tile cottages at twilight, Thuria", category: "cottage", tall: true },
  { type: "photo", src: "/images/thuria-cottage-warli-art-06.jpg", alt: "Cottage verandah with Warli art, Thuria", category: "cottage" },
  { type: "photo", src: stayPhoto(10), alt: "A cottage verandah lit with warm lights", category: "cottage" },
  { type: "photo", src: stayPhoto(8), alt: "Cottages at dusk below the hills", category: "cottage" },
  { type: "photo", src: stayPhoto(1), alt: "Guest relaxing on a lit cottage verandah", category: "cottage", tall: true },
  { type: "photo", src: stayPhoto(2), alt: "Guests in front of a tiled-roof cottage", category: "cottage", tall: true },
  { type: "photo", src: stayPhoto(7), alt: "A row of cottages under a cloudy sky", category: "cottage" },
  { type: "photo", src: stayPhoto(3), alt: "Cottages lit along a path at night", category: "cottage" },
  { type: "photo", src: stayPhoto(5), alt: "Cottage verandah at night", category: "cottage", tall: true },
  { type: "photo", src: "/images/thuria-cottage-night-02.jpg", alt: "Thuria cottages glowing at night", category: "cottage", tall: true },
  // Bonfire nights
  { type: "video", src: v1, poster: v1p, alt: "Campfire night at the camp", category: "bonfire", tall: true },
  { type: "video", src: v2, poster: v2p, alt: "Dancing around the campfire", category: "bonfire", tall: true },
  { type: "photo", src: stayPhoto(6), alt: "Friends around a bonfire outside a cottage", category: "bonfire", tall: true },
  { type: "photo", src: "/images/rani-duduma-tents-bonfire-03.jpg", alt: "Evening bonfire in front of the tents", category: "bonfire" },
  // Nature & landscapes
  { type: "photo", src: IMG.deomali, alt: "Clouds rolling over the Deomali ridges", category: "nature" },
  { type: "photo", src: IMG.talamali, alt: "Talamali Valley grasslands", category: "nature" },
  { type: "photo", src: IMG.duduma, alt: "Duduma Waterfall", category: "nature", tall: true },
  { type: "photo", src: IMG.kolab, alt: "Kolab Dam reservoir", category: "nature" },
  { type: "photo", src: "/images/thuria-cottage-night-03.jpg", alt: "Night sky over the Thuria valley", category: "nature", tall: true },
  // Outdoor adventures
  { type: "photo", src: IMG.koraputRoad, alt: "Valley road through the Koraput hills", category: "adventure" },
  { type: "photo", src: stayPhoto(4), alt: "A traveller resting in the misty hills", category: "adventure", tall: true },
  { type: "photo", src: stayPhoto(9), alt: "Friends sitting out in the mist", category: "adventure", tall: true },
  // Rural life
  { type: "photo", src: IMG.rural, alt: "Tiled-roof rural cottages near Deomali", category: "rural" },
  { type: "photo", src: IMG.kanta, alt: "Kanta Baunsuni Temple", category: "rural" },
  { type: "photo", src: IMG.sabara, alt: "Sabara Srikhetra temple", category: "rural", tall: true },
  { type: "photo", src: IMG.gupteswar, alt: "Inside Gupteswar Cave Temple", category: "rural" },
];

export const GALLERY_VIDEOS = GALLERY.filter((g) => g.type === "video");
