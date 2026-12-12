export type GalleryImage = { src: string; alt: string; w: number; h: number };

const g = (n: string, alt: string, w: number, h: number): GalleryImage => ({
  src: `/Images/gallery/${n}.webp`,
  alt,
  w,
  h,
});

export const gallery: GalleryImage[] = [
  g(
    "tropical-picnic",
    "Tropical can with mango and pineapple at a sunny park picnic",
    1024,
    1024,
  ),
  g(
    "tropical-pool",
    "Chilled Tropical can and tropical fruit beside a swimming pool",
    1024,
    1024,
  ),
  g(
    "tropical-gamer",
    "Tropical can with fruit on a Minecraft-inspired gaming desk",
    1024,
    1024,
  ),
  g(
    "tropical-beach",
    "Tropical can chilled in an ice cooler at a sunny picnic",
    1024,
    1024,
  ),
  g(
    "tropical-summer",
    "Yellow Tropical can with mango and orange at a sunny picnic",
    1672,
    945,
  ),
  g(
    "tropical-gaming",
    "Yellow Tropical can with fruit on a Minecraft-themed gaming desk",
    1672,
    945,
  ),
  g(
    "minecraft-world",
    "Chorus Fruit Golden Apple Melon can on a stone platform in a Minecraft-style world",
    1168,
    880,
  ),
  g(
    "meadow",
    "Chorus Fruit Golden Apple Melon can in a blocky Minecraft-style meadow with a pig and a creeper",
    1024,
    1536,
  ),
  g(
    "gaming-setup",
    "Minecraft Drinks can on a gaming desk with keyboard, mouse and headset",
    1168,
    880,
  ),
  g(
    "expo-booth",
    "Minecraft Drinks can on a counter in front of a Minecraft expo stand",
    1024,
    1536,
  ),
  g(
    "beach-cooler",
    "Minecraft Drinks cans in a cooler box with ice on a sunny beach",
    1168,
    880,
  ),
  g(
    "expo-gamer",
    "Gamer holding a Minecraft Drinks can at a games expo",
    1024,
    1365,
  ),
  g("checkout", "Minecraft Drinks can at a shop checkout counter", 1168, 880),
  g(
    "gaming-desk",
    "Minecraft Drinks can next to a gaming keyboard and Minecraft on screen",
    1168,
    880,
  ),
  g(
    "fan-at-expo",
    "Smiling fan holding a Minecraft Drinks can at a games expo",
    1024,
    1536,
  ),
];

export const homeGallery = [
  "tropical-summer",
  "tropical-gaming",
  "minecraft-world",
  "gaming-setup",
].map((n) => gallery.find((i) => i.src.includes(n))!);
