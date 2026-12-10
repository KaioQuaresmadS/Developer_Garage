import { chromium } from "playwright";
import { access, mkdir, readFile, readdir } from "node:fs/promises";
import path from "node:path";
import process from "node:process";

const baseUrl = process.env.BASE_URL ?? "http://127.0.0.1:4200";
const widths = [360, 390, 430, 768, 1024, 1440];
const source = await readFile("src/app/data/projects.ts", "utf8");
const slugs = [...source.matchAll(/slug:\s*'([^']+)'/g)].map(
  (match) => match[1],
);
const routes = [
  "/",
  "/garagem",
  ...slugs.map((slug) => `/projeto/${encodeURIComponent(slug)}`),
];
const outputDir = path.resolve("docs/screenshots");

async function findChromiumExecutable() {
  if (process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE) {
    return process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE;
  }
  if (!process.env.LOCALAPPDATA) return undefined;
  const root = path.join(process.env.LOCALAPPDATA, "ms-playwright");
  try {
    const versions = (await readdir(root, { withFileTypes: true }))
      .filter((entry) => /^chromium-\d+$/.test(entry.name))
      .map((entry) => entry.name)
      .sort((a, b) => Number(b.slice(9)) - Number(a.slice(9)));
    for (const version of versions) {
      const executable = path.join(root, version, "chrome-win64", "chrome.exe");
      try {
        await access(executable);
        return executable;
      } catch {
        // Try the next locally installed Chromium revision.
      }
    }
  } catch {
    // Playwright will use its default browser installation path.
  }
  return undefined;
}

await mkdir(outputDir, { recursive: true });
const executablePath = await findChromiumExecutable();
const browser = await chromium.launch({
  headless: true,
  ...(executablePath ? { executablePath } : {}),
});
let failures = 0;

try {
  for (const width of widths) {
    const context = await browser.newContext({
      viewport: { width, height: 900 },
      deviceScaleFactor: 1,
      hasTouch: width < 600,
      isMobile: width < 600,
    });
    const page = await context.newPage();
    for (const route of routes) {
      const response = await page.goto(new URL(route, baseUrl).toString(), {
        waitUntil: "networkidle",
      });
      await page.evaluate(async () => {
        await document.fonts.load('700 1em "Barlow Condensed"');
        await document.fonts.ready;
      });
      const check = await page.evaluate(() => {
        const titles = [...document.querySelectorAll("h1, h2")];
        return {
          viewport: window.innerWidth,
          scrollWidth: document.documentElement.scrollWidth,
          clippedTitles: titles
            .filter((title) => title.scrollWidth > title.clientWidth)
            .map((title) => title.textContent?.trim()),
          displayFontLoaded: document.fonts.check('700 1em "Barlow Condensed"'),
        };
      });
      const routeLabel =
        route === "/"
          ? "home"
          : route
              .replace(/^\//, "")
              .replaceAll("/", "-")
              .replaceAll("%", "")
              .replaceAll(" ", "-");
      await page.screenshot({
        path: path.join(outputDir, `${width}-${routeLabel}.png`),
        fullPage: true,
        animations: "disabled",
        timeout: 60000,
      });
      const problems = [];
      if (!response?.ok())
        problems.push(`HTTP ${response?.status() ?? "sem resposta"}`);
      if (check.scrollWidth > check.viewport)
        problems.push(
          `overflow horizontal (${check.scrollWidth} > ${check.viewport})`,
        );
      if (check.clippedTitles.length)
        problems.push(
          `título(s) cortado(s): ${check.clippedTitles.join(", ")}`,
        );
      if (!check.displayFontLoaded)
        problems.push("Barlow Condensed não carregou");
      if (problems.length) {
        failures += 1;
        console.error(`[${width}px ${route}] ${problems.join("; ")}`);
      } else {
        console.log(`[${width}px ${route}] OK`);
      }
    }
    if (width === 360 || width === 390) {
      await page.setViewportSize({ width: 740, height: 360 });
      await page.goto(new URL("/garagem", baseUrl).toString(), {
        waitUntil: "networkidle",
      });
      const landscapeCheck = await page.evaluate(() => ({
        scrollWidth: document.documentElement.scrollWidth,
        clippedTitles: [...document.querySelectorAll("h1, h2")]
          .filter((title) => title.scrollWidth > title.clientWidth)
          .map((title) => title.textContent?.trim()),
      }));
      await page.screenshot({
        path: path.join(outputDir, "740-landscape-garagem.png"),
        fullPage: true,
        animations: "disabled",
        timeout: 60000,
      });
      if (
        landscapeCheck.scrollWidth > 740 ||
        landscapeCheck.clippedTitles.length
      ) {
        failures += 1;
        console.error(
          `[paisagem 740x360] ${landscapeCheck.scrollWidth > 740 ? `overflow horizontal (${landscapeCheck.scrollWidth} > 740)` : `título cortado: ${landscapeCheck.clippedTitles.join(", ")}`}`,
        );
      }
    }
    if (width === 390) {
      await page.setViewportSize({ width, height: 900 });
      await page.goto(new URL("/", baseUrl).toString(), {
        waitUntil: "networkidle",
      });
      await page.locator(".gate-handle").tap();
      await page.waitForURL("**/garagem", { timeout: 2500 });
      console.log("[mobile gate tap] OK");
      const closeHandle = page.locator(".close-gate");
      await closeHandle.waitFor({ state: "visible", timeout: 3000 });
      const bounds = await closeHandle.boundingBox();
      if (!bounds)
        throw new Error("O controle para fechar o portão não está visível.");
      const touch = await page.context().newCDPSession(page);
      const x = bounds.x + bounds.width / 2;
      const y = bounds.y + bounds.height / 2;
      await touch.send("Input.dispatchTouchEvent", {
        type: "touchStart",
        touchPoints: [{ x, y, id: 1 }],
      });
      await touch.send("Input.dispatchTouchEvent", {
        type: "touchMove",
        touchPoints: [{ x, y: y + 36, id: 1 }],
      });
      await touch.send("Input.dispatchTouchEvent", {
        type: "touchEnd",
        touchPoints: [],
      });
      await page.waitForURL("**/", { timeout: 2500 });
      console.log("[mobile gate swipe close] OK");
    }
    await context.close();
  }
} finally {
  await browser.close();
}

if (failures) process.exitCode = 1;
