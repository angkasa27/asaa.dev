import { getImage } from "astro:assets";
import type { ImageMetadata } from "astro";
import type { ExperienceItem } from "@/constants/resume";

const logos = import.meta.glob<ImageMetadata>(
  "/src/assets/{companies,schools}/*.{png,jpg,jpeg,webp,svg}",
  { eager: true, import: "default" },
);

export const findLogo = (file: string) =>
  Object.entries(logos).find(([path]) => path.endsWith(`/${file}`))?.[1];

/** The small logo that follows the mouse. */
export const logoUrl = async (file: string) => {
  const src = findLogo(file);
  return src && (await getImage({ src, format: "webp", width: 600 })).src;
};

export const range = (start: string, end: string) => `${start} - ${end}`;

/** "**text**" in a summary is bolded */
export const emphasis = (text: string) =>
  text.split("**").map((part, i) => ({ part, bold: i % 2 === 1 }));

/** Without any text there is nothing to open in a dialog. */
export const hasDetail = (job: ExperienceItem) =>
  Boolean(job.summary || job.roles.some((role) => role.highlights?.length));
