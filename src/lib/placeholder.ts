import path from "node:path";
import sharp from "sharp";
import type { ImageMetadata } from "astro";

// every image in src/assets, to find the file behind an imported image
const files = import.meta.glob<ImageMetadata>(
  "/src/assets/**/*.{jpg,jpeg,png,webp}",
  { eager: true, import: "default" },
);
const made = new Map<string, Promise<string>>();

/** A 24px copy of the image as a data URL, inlined so it shows before the real
 *  image loads. globals.css blurs it while the image has data-loading. */
export const placeholder = (image: ImageMetadata) => {
  let url = made.get(image.src);
  if (!url) {
    const file = Object.entries(files).find(
      ([, found]) => found === image || found.src === image.src,
    )?.[0];
    if (!file) throw new Error(`No file in src/assets for ${image.src}`);
    url = sharp(path.join(process.cwd(), file))
      .resize(24)
      .webp({ quality: 40 })
      .toBuffer()
      .then((data) => `data:image/webp;base64,${data.toString("base64")}`);
    made.set(image.src, url);
  }
  return url;
};
