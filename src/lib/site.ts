// Images are imported from the files in src/assets so Vite bundles them. This works in local
// preview and on any host (the older *.asset.json links only resolve on Lovable's CDN).
import koraputRoad from "@/assets/koraput-road.jpg";
import deomaliClouds from "@/assets/deomali-clouds.jpg";
import rural from "@/assets/rural.jpeg";
import kanta from "@/assets/kanta_bhasuni_temple.jpg";
import sabara from "@/assets/sabara_temple.jpeg";
import kolab from "@/assets/kolab_dam.jpg";
import gupteswar from "@/assets/gupteswar_temple.jpeg";
import duduma from "@/assets/duduma_waterfall.jpg";
import talamali from "@/assets/talamali1.jpeg";

export const CONTACT = {
  phone: "+91 6371211372",
  tel: "tel:+916371211372",
  whatsapp: "https://wa.me/916371211372",
  instagram: "https://www.instagram.com/rural__camps/",
  facebook: "https://www.facebook.com/ruralcamps/",
  address: ["L-213, Phase-3, Dumuduma,", "Bhubaneswar, Odisha – 751019, India"],
};

export const IMG = {
  koraputRoad: koraputRoad,
  deomali: deomaliClouds,
  rural: rural,
  kanta: kanta,
  sabara: sabara,
  kolab: kolab,
  gupteswar: gupteswar,
  duduma: duduma,
  talamali: talamali,
};

/** Main navigation, in the order shown in the header. */
export const NAV = [
  { to: "/", label: "Home" },
  { to: "/camping", label: "Camping Locations" },
  { to: "/experiences", label: "Experiences" },
  { to: "/destinations", label: "Destinations" },
  { to: "/rural-stay", label: "Rural Stay" },
  { to: "/gallery", label: "Gallery" },
  { to: "/about", label: "About Us" },
  { to: "/contact", label: "Contact" },
] as const;

export const whatsappLink = (text: string) =>
  `${CONTACT.whatsapp}?text=${encodeURIComponent(text)}`;
