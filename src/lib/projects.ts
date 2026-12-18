import type { ImageMetadata } from "astro";
import type { Project } from "@/constants/projects";

const images = import.meta.glob<ImageMetadata>(
  "/src/assets/projects/*.{jpg,jpeg,png,webp}",
  { eager: true, import: "default" },
);

export const toSlug = (value: string) =>
  value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)+/g, "");

const find = (file: string) => images[`/src/assets/projects/${file}`];

/** The main screenshot: imageUrl if set, otherwise a file named after the title. */
export const projectCover = ({ title, imageUrl }: Project) =>
  (imageUrl ? images[`/src/assets${imageUrl}`] : undefined) ??
  ["jpg", "jpeg", "png", "webp"]
    .map((ext) => find(`${toSlug(title)}.${ext}`))
    .find(Boolean);

/** The main screenshot followed by the extra ones. */
export const projectScreenshots = (project: Project) => {
  const extra = (project.screenshots ?? []).map((file) => {
    const image = find(file);
    if (!image)
      throw new Error(
        `${project.title}: src/assets/projects/${file} not found`,
      );
    return image;
  });
  const cover = projectCover(project);
  return cover ? [cover, ...extra] : extra;
};
