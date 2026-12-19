import { chromium, type Browser } from "playwright";
import fs from "node:fs";
import path from "node:path";
import { PROJECTS } from "@/constants/projects";

const toSlug = (value: string) =>
  value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)+/g, "");

const outputDir = path.resolve(process.cwd(), "src", "assets", "projects");

const resolveOutputFilePath = (project: (typeof PROJECTS)[number]) => {
  if (project.imageUrl?.startsWith("/projects/")) {
    return path.resolve(outputDir, project.imageUrl.replace("/projects/", ""));
  }

  const slug = toSlug(project.title);
  return path.join(outputDir, `${slug}.jpg`);
};

const main = async () => {
  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }

  // started only when a project needs a screenshot
  let browser: Browser | undefined;

  for (const project of PROJECTS) {
    if (!project.projectUrl) continue;

    const filePath = resolveOutputFilePath(project);

    if (fs.existsSync(filePath)) {
      console.log(
        `Skipping ${project.title}, image already exists -> ${filePath}`,
      );
      continue;
    }

    browser ??= await chromium.launch();
    const page = await browser.newPage({
      viewport: { width: 1366, height: 768 },
      // 2× pixels, like tools/screenshot-extension: 2732×1536 stays sharp in the dialog
      deviceScaleFactor: 2,
    });

    try {
      console.log(`Capturing ${project.title} -> ${filePath}`);
      await page.goto(project.projectUrl, {
        waitUntil: "networkidle",
        timeout: 45000,
      });
      await page.waitForTimeout(2000);
      await page.screenshot({
        path: filePath,
        type: "jpeg",
        quality: 90,
        fullPage: false,
      });
    } catch (error) {
      console.error(`Failed to capture ${project.title}`, error);
    } finally {
      await page.close();
    }
  }

  await browser?.close();
};

main();
