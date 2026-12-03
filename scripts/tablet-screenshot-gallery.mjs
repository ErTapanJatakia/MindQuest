import { createServer } from "node:http";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, extname, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const appRoot = resolve(root, "app");
const outputRoot = resolve(root, "artifacts/rustore-screenshots");
const mime = { ".html":"text/html; charset=utf-8", ".css":"text/css; charset=utf-8", ".js":"text/javascript; charset=utf-8", ".svg":"image/svg+xml" };
const server = createServer(async (request, response) => {
  try {
    const pathname = decodeURIComponent(new URL(request.url, "http://127.0.0.1").pathname);
    const relative = pathname === "/" ? "index.html" : pathname.slice(1);
    const file = resolve(appRoot, relative);
    if (file !== appRoot && !file.startsWith(appRoot + sep)) return response.writeHead(403).end("Forbidden");
    response.writeHead(200, { "content-type": mime[extname(file)] || "application/octet-stream" });
    response.end(await readFile(file));
  } catch { response.writeHead(404).end("Not found"); }
});

const locales = [
  { code: "en-IN", region: "IN", themes: ["obsidian","midnight","aurora","ocean","forest","ember","royal","rose"] },
  { code: "ru-RU", region: "RU", themes: ["midnight","aurora","ocean","forest","ember","royal","rose","sand"] }
];
const categories = ["Geography","History","Science","Culture"];
const records = [];
const slug = value => value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
let browser;

await mkdir(resolve(outputRoot, "phone"), { recursive: true });
await mkdir(resolve(outputRoot, "tablet"), { recursive: true });

try {
  await new Promise((listen, reject) => { server.once("error", reject); server.listen(4175, "127.0.0.1", listen); });
  browser = await chromium.launch({ headless: true });

  async function newApp(width, height) {
    const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: 1, isMobile: width < height, hasTouch: width < height });
    await page.goto("http://127.0.0.1:4175/", { waitUntil: "networkidle" });
    await page.locator("#splash-dismiss").waitFor({ state: "visible" });
    return page;
  }

  async function capture(page, device, filename, description, locale = "launch") {
    const path = resolve(outputRoot, device, filename);
    await page.screenshot({ path, fullPage: false, animations: "disabled" });
    records.push({ device, filename: `${device}/${filename}`, description, locale, viewport: page.viewportSize(), format: "PNG" });
  }

  async function dismissSplash(page) {
    await page.locator("#splash-dismiss").click();
    await page.locator("#home-view.active").waitFor({ state: "visible" });
  }

  async function configure(page, locale, { category = "all", difficulty = "all", theme = "obsidian", roundLength = "5" } = {}) {
    await page.locator("#settings-open").click();
    await page.locator("#interface-locale").selectOption(locale.code);
    await page.locator("#question-region").selectOption(locale.region);
    await page.locator("#question-locale").selectOption(locale.code);
    await page.locator("#question-category").selectOption(category);
    await page.locator("#question-difficulty").selectOption(difficulty);
    await page.locator("#theme-select").selectOption(theme);
    await page.locator("#round-length").selectOption(roundLength);
    await page.locator("#settings-save").click();
    await page.locator("#home-view.active").waitFor({ state: "visible" });
  }

  async function captureQuiz(device, dimensions, locale, category, theme, filename, description) {
    const page = await newApp(...dimensions);
    await dismissSplash(page);
    await configure(page, locale, { category, theme });
    await page.locator("#play-button").click();
    await page.locator("#quiz-view.active").waitFor({ state: "visible" });
    await page.locator("#question-title").waitFor({ state: "visible" });
    await capture(page, device, filename, description, locale.code);
    await page.close();
  }

  async function generateDevice(device, dimensions) {
    // One authentic launch-screen capture per device class.
    {
      const page = await newApp(...dimensions);
      await capture(page, device, `01-launch-${device}.png`, "MindQuest launch screen");
      await dismissSplash(page);
      await page.close();
    }

    // Localised home and settings views for both requested locale configurations.
    for (const [index, locale] of locales.entries()) {
      const page = await newApp(...dimensions);
      await dismissSplash(page);
      await configure(page, locale);
      await capture(page, device, `${String(2 + index).padStart(2,"0")}-home-${locale.code}.png`,
        `Home dashboard — interface and questions ${locale.code}, ${locale.region} question region`, locale.code);
      await page.locator("#settings-open").click();
      await page.evaluate(() => window.scrollTo(0, 0));
      await capture(page, device, `${String(4 + index).padStart(2,"0")}-settings-${locale.code}.png`,
        `Settings — ${locale.code}, region ${locale.region}, category and theme controls`, locale.code);
      await page.close();
    }

    // Four category combinations per locale, covering all categories and a range of themes.
    let sequence = 6;
    for (const [localeIndex, locale] of locales.entries()) {
      for (const [categoryIndex, category] of categories.entries()) {
        const theme = ["obsidian","ocean","forest","royal"][(categoryIndex + localeIndex) % 4];
        await captureQuiz(device, dimensions, locale, category, theme,
          `${String(sequence++).padStart(2,"0")}-quiz-${locale.code}-${slug(category)}-${theme}.png`,
          `Quiz — ${locale.code}, ${category}, ${theme} theme`);
      }
    }

    // Eight distinct themed quiz views per locale. Together the two sets cover all ten themes.
    sequence = 14;
    for (const locale of locales) {
      for (const [themeIndex, theme] of locale.themes.entries()) {
        const category = categories[themeIndex % categories.length];
        await captureQuiz(device, dimensions, locale, category, theme,
          `${String(sequence++).padStart(2,"0")}-theme-${locale.code}-${theme}-${slug(category)}.png`,
          `Theme and category combination — ${locale.code}, ${theme}, ${category}`);
      }
    }

    // Bottom settings views expose accessibility and round-length controls.
    for (const [index, locale] of locales.entries()) {
      const page = await newApp(...dimensions);
      await dismissSplash(page);
      await configure(page, locale, { roundLength: index === 0 ? "10" : "15", theme: index === 0 ? "paper" : "sand" });
      await page.locator("#settings-open").click();
      await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
      await capture(page, device, `${String(28 + index).padStart(2,"0")}-settings-${locale.code}-accessibility-and-round.png`,
        `${locale.code} settings — accessibility controls and ${index === 0 ? "10" : "15"}-question round`, locale.code);
      await page.close();
    }
    {
      const locale = locales[1];
      const page = await newApp(...dimensions);
      await dismissSplash(page);
      await configure(page, locale, { category: "Science", difficulty: "hard", theme: "sand", roundLength: "15" });
      await page.locator("#settings-open").click();
      await capture(page, device, "30-settings-ru-RU-science-hard.png",
        "Russian settings — Science category, hard difficulty, Desert Sand theme, 15-question round", locale.code);
      await page.close();
    }
  }

  await generateDevice("phone", [432, 768]);
  await generateDevice("tablet", [1280, 800]);

  const phone = records.filter(item => item.device === "phone");
  const tablet = records.filter(item => item.device === "tablet");
  const manifest = {
    generatedAt: new Date().toISOString(),
    source: "MindQuest app source rendered in pinned Playwright Chromium",
    note: "These are genuine browser-rendered captures of the bundled app UI at phone-portrait and tablet-landscape viewports. They are not AI mock-ups, do not include operating-system chrome, and should be reviewed in the RuStore console before submission.",
    counts: { phonePortrait: phone.length, tabletLandscape: tablet.length, total: records.length },
    screenshots: records
  };
  await writeFile(resolve(outputRoot, "gallery-manifest.json"), JSON.stringify(manifest, null, 2));
  if (phone.length !== 30 || tablet.length !== 30) {
    throw new Error(`Screenshot count mismatch: phone=${phone.length}, tablet=${tablet.length}`);
  }
  console.log(`RuStore screenshot gallery generated: ${phone.length} phone + ${tablet.length} tablet = ${records.length} PNGs`);
} finally {
  await browser?.close();
  await new Promise(close => server.close(close));
}
