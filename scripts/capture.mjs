import { chromium } from '/usr/local/share/bun-global/node_modules/playwright/index.mjs';

async function main() {
  const browser = await chromium.launch({
    args: ['--no-sandbox', '--disable-setuid-sandbox'],
  });
  const page = await browser.newPage({
    viewport: { width: 1280, height: 950 },
  });

  console.log('Navigating to http://localhost:3000...');
  await page.goto('http://localhost:3000', { waitUntil: 'networkidle' });
  await page.waitForTimeout(1200);

  console.log('Capturing Overview tab at 1280px...');
  await page.screenshot({ path: 'public/screenshots/overview_1280.png', fullPage: false });
  await page.screenshot({ path: 'public/screenshots/overview_full_1280.png', fullPage: true });
  await page.screenshot({ path: '/.aistudio/artifacts/brain/2d12b871-9b1e-464b-942e-80c27536a537/overview_1280.png', fullPage: false });
  await page.screenshot({ path: '/.aistudio/artifacts/brain/2d12b871-9b1e-464b-942e-80c27536a537/overview_full_1280.png', fullPage: true });

  console.log('Clicking P&L Tables tab...');
  const tablesTab = page.locator('button', { hasText: 'P&L Tables' });
  await tablesTab.click();
  await page.waitForTimeout(800);

  console.log('Capturing P&L Tables tab at 1280px...');
  await page.screenshot({ path: 'public/screenshots/tables_1280.png', fullPage: false });
  await page.screenshot({ path: 'public/screenshots/tables_full_1280.png', fullPage: true });
  await page.screenshot({ path: '/.aistudio/artifacts/brain/2d12b871-9b1e-464b-942e-80c27536a537/tables_1280.png', fullPage: false });
  await page.screenshot({ path: '/.aistudio/artifacts/brain/2d12b871-9b1e-464b-942e-80c27536a537/tables_full_1280.png', fullPage: true });

  await browser.close();
  console.log('Screenshots captured successfully!');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
