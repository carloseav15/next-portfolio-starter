import { chromium } from "@playwright/test";
import { copyFile, readFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import { extname } from "node:path";

const browser = await chromium.launch({ channel: existsSync(chromium.executablePath()) ? "chromium" : "chrome" });
try {
  const page = await browser.newPage();
  page.setDefaultTimeout(10000);
  const types = {
    ".js": "application/javascript",
    ".html": "text/html; charset=utf-8",
    ".css": "text/css",
    ".woff2": "font/woff2",
  };
  await page.route("**/*", async (route) => {
    const url = new URL(route.request().url());
    const type = types[extname(url.pathname)];
    if (!type || url.origin !== "https://www.carlos-arancibia.com") return route.abort();
    await route.fulfill({ contentType: type, body: await readFile("out" + url.pathname) });
  });
  for (const variant of ["", "/mobile"]) {
    await page.goto("https://www.carlos-arancibia.com/resume/print" + variant + ".html");
    await page.emulateMedia({ media: "print" });
    await page.locator(".cv h1").waitFor();
    await page.evaluate(() => document.fonts.ready);
    const href = await page.locator("main a[download]").getAttribute("href");
    if (!href?.startsWith("/resume/")) throw new Error("Missing resume link");
    await page.pdf({ path: "public" + href, preferCSSPageSize: true, printBackground: true, tagged: true });
    await copyFile("public" + href, "out" + href);
  }
} finally {
  await browser.close();
}
