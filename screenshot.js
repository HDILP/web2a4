const { chromium } = require('playwright');

(async () => {
  const url = process.env.TARGET_URL;

  const browser = await chromium.launch();
  const context = await browser.newContext({
    viewport: { width: 1240, height: 1754 }, // A4 比例
    deviceScaleFactor: 2
  });

  const page = await context.newPage();

  await page.goto(url, { waitUntil: 'networkidle' });

  // 强制页面贴合 A4 宽度（避免乱排版）
  await page.addStyleTag({
    content: `
      body {
        width: 1240px !important;
        margin: 0 auto !important;
      }
    `
  });

  // 可选：模拟打印样式
  await page.emulateMedia({ media: 'print' });

  await page.screenshot({
    path: 'a4.png',
    fullPage: false
  });

  await browser.close();
})();
