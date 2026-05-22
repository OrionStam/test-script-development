import fs from 'fs-extra';
import { chromium, firefox, webkit } from '@playwright/test';

export function getBrowserType(browserName?: string) {
  if (browserName === 'firefox') return firefox;
  if (browserName === 'webkit') return webkit;
  return chromium;
}

export async function attachFailureScreenshot(
  world: any,
  scenarioName: string
)
 {
  if (!world.page) return;
  await fs.ensureDir('reports/screenshots');
  const screenshotName = scenarioName.replace(/[^a-z0-9]/gi, '_');
  const screenshot = await world.page.screenshot({
    path: `reports/screenshots/${screenshotName}.png`,
    fullPage: true,
  });
  await world.attach(screenshot, 'image/png');
}