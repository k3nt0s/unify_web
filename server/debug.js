import { chromium } from 'playwright';
import fs from 'fs';

const nickname = process.argv[2] || 'kento5';

const browser = await chromium.launch({
  headless: true,
  args: ['--no-sandbox', '--disable-blink-features=AutomationControlled'],
});

const context = await browser.newContext({
  userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
  locale: 'ru-RU',
  viewport: { width: 1920, height: 1080 },
});

const page = await context.newPage();
await page.addInitScript(() => {
  Object.defineProperty(navigator, 'webdriver', { get: () => undefined });
});

console.log(`Открываю https://www.faceit.com/ru/players/${nickname} ...`);
await page.goto(`https://www.faceit.com/ru/players/${nickname}`, {
  waitUntil: 'domcontentloaded',
  timeout: 45000,
});

// Даём странице целых 8 секунд на рендер
await page.waitForTimeout(8000);

const text = await page.evaluate(() => document.body.innerText);
console.log('=== ДЛИНА ТЕКСТА:', text.length, 'символов ===');
console.log(text.slice(0, 2500));
console.log('=== КОНЕЦ ФРАГМЕНТА ===');

fs.writeFileSync('debug-output.txt', text, 'utf8');
console.log('Полный текст сохранён в server/debug-output.txt');

await browser.close();

// === END OF FILE ===