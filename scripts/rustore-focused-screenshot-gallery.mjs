import { createServer } from "node:http";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, extname, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const appRoot = resolve(root, "app");
const outputRoot = resolve(root, "artifacts/rustore-focused-screenshots");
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

const profiles = {
  en: { interfaceLocale:"en-IN", region:"IN", questionLocale:"en-IN" },
  ru: { interfaceLocale:"ru-RU", region:"RU", questionLocale:"ru-RU" }
};
const records = [];
const slug = value => value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
let browser;

await mkdir(resolve(outputRoot, "phone"), { recursive:true });
await mkdir(resolve(outputRoot, "tablet"), { recursive:true });

try {
  await new Promise((listen, reject) => { server.once("error", reject); server.listen(4175, "127.0.0.1", listen); });
  browser = await chromium.launch({ headless:true });

  async function newApp(width, height) {
    const page = await browser.newPage({ viewport:{ width, height }, deviceScaleFactor:1, isMobile:width < height, hasTouch:width < height });
    await page.goto("http://127.0.0.1:4175/", { waitUntil:"networkidle" });
    await page.locator("#splash-dismiss").waitFor({ state:"visible" });
    return page;
  }

  async function capture(page, device, filename, description, locale = "launch") {
    const path = resolve(outputRoot, device, filename);
    await page.screenshot({ path, fullPage:false, animations:"disabled" });
    records.push({ device, filename:`${device}/${filename}`, description, locale, viewport:page.viewportSize(), format:"PNG" });
  }

  async function dismissSplash(page) {
    await page.locator("#splash-dismiss").click();
    await page.locator("#home-view.active").waitFor({ state:"visible" });
  }

  async function configure(page, profile, options = {}) {
    await page.locator("#settings-open").click();
    await page.locator("#interface-locale").selectOption(profile.interfaceLocale);
    await page.locator("#question-region").selectOption(profile.region);
    await page.locator("#question-locale").selectOption(profile.questionLocale);
    await page.locator("#question-category").selectOption(options.category || "all");
    await page.locator("#question-difficulty").selectOption(options.difficulty || "all");
    await page.locator("#theme-select").selectOption(options.theme || "obsidian");
    await page.locator("#round-length").selectOption(options.roundLength || "5");
    await page.locator("#settings-save").click();
    await page.locator("#home-view.active").waitFor({ state:"visible" });
  }

  async function captureQuiz(device, dimensions, profile, options, filename, description) {
    const page = await newApp(...dimensions);
    await dismissSplash(page);
    await configure(page, profile, options);
    await page.locator("#play-button").click();
    await page.locator("#quiz-view.active").waitFor({ state:"visible" });
    await page.locator("#question-title[data-question-id]").waitFor({ state:"visible" });
    await capture(page, device, filename, description, profile.interfaceLocale);
    await page.close();
  }

  async function selectAnswer(page, wantCorrect) {
    const questionId = await page.locator("#question-title").getAttribute("data-question-id");
    const correctKey = await page.evaluate(id => {
      const bank = window.MINDQUEST_QUESTIONS;
      const item = Array.isArray(bank) ? bank.find(question => question.id === id) : null;
      if (!item || !["a","b","c","d"].includes(item.correct)) throw new Error("Current question is not available in the bundled bank");
      return item.correct;
    }, questionId);
    const keys = await page.locator("#answers button.answer-option").evaluateAll(nodes => nodes.map(node => node.dataset.answer));
    const chosenKey = wantCorrect ? correctKey : keys.find(key => key !== correctKey);
    if (!chosenKey || !keys.includes(chosenKey)) throw new Error("Could not select the requested answer state");
    await page.locator(`#answers button.answer-option[data-answer="${chosenKey}"]`).click();
    await page.locator(wantCorrect ? "#feedback.good" : "#feedback.bad").waitFor({ state:"visible" });
    await page.locator(wantCorrect ? "#answers button.answer-option.correct" : "#answers button.answer-option.incorrect").waitFor({ state:"visible" });
  }

  async function captureAnswerState(device, dimensions, profile, wantCorrect, filename, description) {
    const page = await newApp(...dimensions);
    await dismissSplash(page);
    await configure(page, profile, { category:"all", difficulty:"all", theme:profile.interfaceLocale === "ru-RU" ? "ocean" : "aurora", roundLength:"5" });
    await page.locator("#play-button").click();
    await page.locator("#quiz-view.active").waitFor({ state:"visible" });
    await selectAnswer(page, wantCorrect);
    await capture(page, device, filename, description, profile.interfaceLocale);
    await page.close();
  }

  async function captureRoundComplete(device, dimensions, profile, filename, description) {
    const page = await newApp(...dimensions);
    await dismissSplash(page);
    await configure(page, profile, { category:"all", difficulty:"all", theme:profile.interfaceLocale === "ru-RU" ? "royal" : "forest", roundLength:"5" });
    await page.locator("#play-button").click();
    await page.locator("#quiz-view.active").waitFor({ state:"visible" });
    for (let index = 0; index < 5; index += 1) {
      await selectAnswer(page, index % 2 === 0);
      await page.locator("#next-button").click();
      if (index < 4) await page.locator("#question-title[data-question-id]").waitFor({ state:"visible" });
    }
    await page.locator("#result-view.active").waitFor({ state:"visible" });
    await page.locator("#result-title").waitFor({ state:"visible" });
    if ((await page.locator("#result-title").innerText()).trim().length === 0) throw new Error("Round-complete title is missing");
    await page.evaluate(() => window.scrollTo(0, 0));
    await capture(page, device, filename, description, profile.interfaceLocale);
    await page.close();
  }

  async function generateDevice(device, dimensions) {
    {
      const page = await newApp(...dimensions);
      await capture(page, device, "01-launch-screen.png", "MindQuest launch screen");
      await dismissSplash(page);
      await page.close();
    }
    {
      const page = await newApp(...dimensions);
      await dismissSplash(page);
      await configure(page, profiles.en);
      await capture(page, device, "02-home-en-IN.png", "Home — English (India) interface, India question region and en-IN questions", "en-IN");
      await page.close();
    }
    const settingsCases = [
      { profile:profiles.en, options:{ category:"History", difficulty:"hard", theme:"obsidian" }, filename:"03-settings-en-IN.png", description:"Settings — English interface, India region, en-IN questions; History and Hard filters" },
      { profile:profiles.ru, options:{ category:"Science", difficulty:"medium", theme:"ocean" }, filename:"04-settings-ru-RU.png", description:"Настройки — Russian interface, Russia region, ru-RU questions; Science and Medium filters" },
      { profile:{ interfaceLocale:"en-IN", region:"RU", questionLocale:"ru-RU" }, options:{ category:"Geography", difficulty:"easy", theme:"aurora" }, filename:"05-settings-independent-en-interface-ru-questions.png", description:"Independent language controls — English interface with Russia region and Russian questions" },
      { profile:{ interfaceLocale:"ru-RU", region:"IN", questionLocale:"en-IN" }, options:{ category:"Culture", difficulty:"hard", theme:"rose" }, filename:"06-settings-independent-ru-interface-en-questions.png", description:"Независимый выбор — Russian interface with India region and English questions" }
    ];
    for (const item of settingsCases) {
      const page = await newApp(...dimensions);
      await dismissSplash(page);
      await configure(page, item.profile, item.options);
      await page.locator("#settings-open").click();
      await page.locator("#question-category").scrollIntoViewIfNeeded();
      await capture(page, device, item.filename, item.description, item.profile.interfaceLocale);
      await page.close();
    }

    const quizCases = [
      { profile:profiles.en, options:{ category:"Geography", difficulty:"easy", theme:"obsidian" }, filename:"07-quiz-en-IN-geography-easy-obsidian.png", description:"Quiz — en-IN, India, Geography, Easy, Obsidian" },
      { profile:profiles.en, options:{ category:"History", difficulty:"medium", theme:"aurora" }, filename:"08-quiz-en-IN-history-medium-aurora.png", description:"Quiz — en-IN, India, History, Medium, Aurora" },
      { profile:profiles.en, options:{ category:"Science", difficulty:"hard", theme:"ember" }, filename:"09-quiz-en-IN-science-hard-ember.png", description:"Quiz — en-IN, India, Science, Hard, Ember" },
      { profile:profiles.ru, options:{ category:"Geography", difficulty:"easy", theme:"ocean" }, filename:"10-quiz-ru-RU-geography-easy-ocean.png", description:"Викторина — ru-RU, Russia, Geography, Easy, Deep Ocean" },
      { profile:profiles.ru, options:{ category:"History", difficulty:"medium", theme:"forest" }, filename:"11-quiz-ru-RU-history-medium-forest.png", description:"Викторина — ru-RU, Russia, History, Medium, Forest" },
      { profile:profiles.ru, options:{ category:"Culture", difficulty:"hard", theme:"royal" }, filename:"12-quiz-ru-RU-culture-hard-royal.png", description:"Викторина — ru-RU, Russia, Culture, Hard, Royal" },
      { profile:profiles.en, options:{ category:"Culture", difficulty:"medium", theme:"sand" }, filename:"13-theme-en-IN-desert-sand.png", description:"Theme showcase — en-IN, Culture, Desert Sand" },
      { profile:profiles.ru, options:{ category:"Science", difficulty:"easy", theme:"rose" }, filename:"14-theme-ru-RU-rose-quartz.png", description:"Тема — ru-RU, Science, Rose Quartz" }
    ];
    for (const item of quizCases) {
      await captureQuiz(device, dimensions, item.profile, item.options, item.filename, item.description);
    }

    await captureAnswerState(device, dimensions, profiles.en, true, "15-answer-correct-en-IN.png", "Correct answer selected — English interface and en-IN question language");
    await captureAnswerState(device, dimensions, profiles.en, false, "16-answer-wrong-en-IN.png", "Incorrect answer selected — English interface and en-IN question language");
    await captureAnswerState(device, dimensions, profiles.ru, true, "17-answer-correct-ru-RU.png", "Выбран правильный ответ — Russian interface and ru-RU question language");
    await captureAnswerState(device, dimensions, profiles.ru, false, "18-answer-wrong-ru-RU.png", "Выбран неправильный ответ — Russian interface and ru-RU question language");

    await captureRoundComplete(device, dimensions, profiles.en, "19-round-complete-en-IN.png", "Well played! — completed five-question en-IN round with answer review");
    await captureRoundComplete(device, dimensions, profiles.ru, "20-round-complete-ru-RU.png", "Отлично сыграно! — completed five-question ru-RU round with answer review");
  }

  await generateDevice("phone", [432,768]);
  await generateDevice("tablet", [1280,800]);

  const phone = records.filter(item => item.device === "phone");
  const tablet = records.filter(item => item.device === "tablet");
  if (phone.length !== 20 || tablet.length !== 20) throw new Error(`Expected 20 per device; got phone=${phone.length}, tablet=${tablet.length}`);
  const manifest = {
    generatedAt:new Date().toISOString(),
    source:"MindQuest application source rendered in pinned Playwright Chromium",
    note:"Authentic browser-rendered captures of the bundled application UI; not AI mock-ups and not Android operating-system screenshots. Review final media selection in RuStore before submission.",
    counts:{ phonePortrait:phone.length, tabletLandscape:tablet.length, total:records.length },
    screenshots:records
  };
  await writeFile(resolve(outputRoot, "gallery-manifest.json"), JSON.stringify(manifest, null, 2));
  console.log(`Focused RuStore gallery generated: ${phone.length} phone + ${tablet.length} tablet = ${records.length} PNGs`);
} finally {
  await browser?.close();
  await new Promise(close => server.close(close));
}
