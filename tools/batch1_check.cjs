// Проверка первой пачки (аудит 04.12): один СТОП на первом барабане, честное число, «Новая карточка!»,
// метеор в круг, таймер стоит после гибели, цель-персонаж на итоге.   node tools/batch1_check.cjs (dev-сервер на 5210)
const path = require('path');
function loadPlaywright() {
  for (const t of [process.env.PLAYWRIGHT_PATH, 'playwright', path.resolve(__dirname, '../../Одна кнопка/node_modules/playwright'), path.resolve(__dirname, '../../Фура рогалик/node_modules/playwright')]) { if (!t) continue; try { return require(t); } catch { /* дальше */ } }
  throw new Error('playwright не найден');
}
const { chromium } = loadPlaywright();
const shot = (n) => path.resolve(__dirname, `../art/check/batch1_${n}.jpg`);
(async () => {
  const browser = await chromium.launch({ headless: true, args: ['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist'] });
  const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
  await page.goto('http://127.0.0.1:5210/?nofps=1');
  await page.waitForFunction(() => typeof window.__restart === 'function' && document.getElementById('splash')?.classList.contains('done'), null, { timeout: 90000 });
  const ok = (name, cond, extra = '') => console.log(`${cond ? 'OK  ' : 'FAIL'} ${name} ${extra}`);

  // 1) один СТОП: свежий раунд, ждём барабан, жмём E один раз — встают все три ленты
  await page.evaluate(() => { localStorage.clear(); window.__god = true; window.__restart('easy'); });
  await page.waitForFunction(() => window.__reels.open, null, { timeout: 5000 });
  const tOpen = await page.evaluate(() => performance.now());
  await page.waitForTimeout(400);
  await page.keyboard.press('KeyE');
  await page.waitForFunction(() => !window.__reels.spinning, null, { timeout: 4000 }).catch(() => {});
  const one = await page.evaluate(() => ({ spinning: window.__reels.spinning, st: window.__state() }));
  ok('один СТОП останавливает все ленты', !one.spinning, `(${Math.round(performance.now ? 0 : 0)}${JSON.stringify(one.st.reels)})`);
  await page.waitForTimeout(250);
  await page.screenshot({ path: shot('1_reel'), quality: 80 });
  // 2) честное число: фраза = фактическое число (сравниваем с creatures.count)
  const honest = await page.evaluate(() => {
    const C = window.__creatures; const L = [];
    for (const n of [3, 5, 7, 10]) for (const noun of ['chicken', 'cat', 'meteor']) for (const adj of ['plain', 'giant']) L.push(`${n} ${adj} ${noun} -> ${C.count({ n, adj, noun })}`);
    return L;
  });
  console.log('     число на арене (лёгкий):', honest.filter((s) => /chicken|meteor/.test(s)).slice(0, 8).join('; '));
  // 3) «Новая карточка!»
  await page.waitForFunction(() => document.querySelector('.rui-newcard.show'), null, { timeout: 3000 }).then(() => ok('всплывашка «Новая карточка!»', true)).catch(() => ok('всплывашка «Новая карточка!»', false));
  await page.screenshot({ path: shot('2_card'), quality: 80 });
  // 4) метеор в игрока через ~2,6 с
  await page.waitForTimeout(2600);
  const met = await page.evaluate(() => window.__creatures.waves.some((w) => w.r.noun === 'meteor' && w.r.n === 1) || window.__creatures.mobs.some((m) => m.live && m.kind === 'meteor'));
  ok('первый метеор в игрока', met);
  await page.screenshot({ path: shot('3_meteor'), quality: 80 });
  // 5) гибель: время стоит
  await page.evaluate(() => { window.__god = false; window.__die(); });
  const t0 = await page.evaluate(() => window.__state().t);
  await page.waitForTimeout(2000);
  const t1 = await page.evaluate(() => window.__state().t);
  ok('после гибели таймер стоит', Math.abs(t1 - t0) < 0.01, `(${t0.toFixed(2)} → ${t1.toFixed(2)})`);
  // 6) цель на итоге
  await page.waitForTimeout(600);
  const goal = await page.evaluate(() => { const b = document.querySelector('.mnu-goal'); return b && !b.hidden ? b.textContent : null; });
  ok('цель-персонаж на итоге', !!goal, `(${goal})`);
  await page.screenshot({ path: shot('4_result'), quality: 85 });
  // 7) реклама: первое «Ещё раз» — без ролика (раунд стартует сразу)
  await page.evaluate(() => document.querySelector('.mnu-result .mnu-primary').click());
  await page.waitForTimeout(400);
  ok('«Ещё раз» без рекламы', await page.evaluate(() => window.__mode() === 'round'));
  if (errors.length) console.log('ОШИБКИ:', errors); else console.log('ошибок в консоли нет');
  await browser.close();
})();
