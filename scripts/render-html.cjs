const fs = require('node:fs/promises');
const path = require('node:path');
const { pathToFileURL } = require('node:url');

async function main() {
  const [htmlPath, outputPath, moduleRoot, browserPath] = process.argv.slice(2);
  if (!htmlPath || !outputPath || !moduleRoot || !browserPath) {
    throw new Error('Usage: node render-html.cjs HTML_PATH OUTPUT_PNG MODULE_ROOT BROWSER_PATH');
  }
  const { chromium } = require(require.resolve('playwright', { paths: [moduleRoot] }));
  const browser = await chromium.launch({ executablePath: browserPath, headless: true });
  try {
    const context = await browser.newContext({ viewport: { width: 900, height: 1250 }, deviceScaleFactor: 2 });
    const page = await context.newPage();
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    await page.goto(pathToFileURL(path.resolve(htmlPath)).href, { waitUntil: 'load' });
    await page.evaluate(() => document.fonts.ready);
    const card = page.locator('.page');
    const geometry = await card.evaluate(element => {
      const bounds = element.getBoundingClientRect();
      const outside = [...element.querySelectorAll('h1,h2,h3,p,article,section,footer')].filter(child => {
        const rect = child.getBoundingClientRect();
        return rect.left < bounds.left || rect.top < bounds.top || rect.right > bounds.right + 1 || rect.bottom > bounds.bottom + 1;
      }).map(child => child.tagName + ':' + child.textContent.trim().slice(0, 32));
      return { width: bounds.width, height: bounds.height, scrollHeight: element.scrollHeight, clientHeight: element.clientHeight, outside };
    });
    if (errors.length || geometry.outside.length || geometry.scrollHeight > geometry.clientHeight + 1) {
      throw new Error(JSON.stringify({ errors, geometry }));
    }
    await fs.mkdir(path.dirname(path.resolve(outputPath)), { recursive: true });
    await card.screenshot({ path: path.resolve(outputPath), type: 'png', animations: 'disabled' });
    console.log(JSON.stringify({ html: path.resolve(htmlPath), screenshot: path.resolve(outputPath), geometry, pageErrors: errors }));
    await context.close();
  } finally {
    await browser.close();
  }
}

main().catch(error => { console.error(error.message); process.exitCode = 1; });
