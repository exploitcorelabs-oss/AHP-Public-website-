import { chromium } from "@playwright/test";
import { existsSync } from "node:fs";

export async function launchBrowser() {
  const path =
    process.env.CHROME_PATH ||
    (existsSync("/usr/bin/chromium") ? "/usr/bin/chromium" : undefined);
  if (path) {
    return chromium.launch({
      headless: true,
      executablePath: path,
      args: ["--no-sandbox"],
    });
  }
  // Vercel and other minimal build images cannot run the stock Playwright
  // browser; the serverless build ships its own binary and libraries.
  const { default: serverless } = await import("@sparticuz/chromium");
  return chromium.launch({
    headless: true,
    executablePath: await serverless.executablePath(),
    args: [...serverless.args, "--no-sandbox"],
  });
}
