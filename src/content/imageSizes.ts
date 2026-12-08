/**
 * Real pixel size of every project cover, so cards and case-study heroes can
 * show the whole image at its own shape instead of cropping it into a fixed box.
 * Update the numbers here whenever a cover image is replaced
 * (`sips -g pixelWidth -g pixelHeight public/<path>` prints them).
 */
const sizes: Record<string, { width: number; height: number }> = {
  "/projects/rybo/cover.webp": { width: 1600, height: 1000 },
  "/projects/agentic-assistant/cover.webp": { width: 1600, height: 900 },
  "/projects/abhyas/cover.webp": { width: 1440, height: 900 },
  "/projects/igautopilot/cover.webp": { width: 1440, height: 900 },
  "/projects/techpluse/cover.webp": { width: 800, height: 600 },
  "/projects/job-radar/cover.webp": { width: 1600, height: 900 },
  "/projects/data-pipeline/cover.webp": { width: 1600, height: 900 },
  "/image/auth_hero.png": { width: 1318, height: 970 },
  "/image/krishiSakhi.png": { width: 1280, height: 720 },
  "/image/clg_img.png": { width: 1574, height: 818 },
  "/image/FYTTRK.png": { width: 1742, height: 907 },
  "/image/smg.jpg": { width: 1658, height: 853 },
};

export function imageSize(src: string) {
  return sizes[src] ?? { width: 1600, height: 1000 };
}
