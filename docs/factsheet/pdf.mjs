// Erzeugt public/unterlagen/selbstgemacht-factsheet.pdf aus docs/factsheet/factsheet.html (A4, eine Seite).
// Aufruf im Repo: node docs/factsheet/pdf.mjs  (braucht Playwright mit Chromium: npx playwright install chromium)
import { chromium } from 'playwright';
import { fileURLToPath } from 'node:url';
const html = new URL('./factsheet.html', import.meta.url);
const ziel = fileURLToPath(new URL('../../public/unterlagen/selbstgemacht-factsheet.pdf', import.meta.url));
const browser = await chromium.launch(process.env.CHROME ? { executablePath: process.env.CHROME } : {});
const page = await browser.newPage();
await page.goto(html.href);
await page.evaluate(() => document.fonts.ready);
await page.pdf({ path: ziel, width: '794px', height: '1123px', printBackground: true, pageRanges: '1' });
await browser.close();
console.log('geschrieben:', ziel);
