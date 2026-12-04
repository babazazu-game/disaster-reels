// node tools/winter_check.cjs (dev-сервер на 127.0.0.1:5210).
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

function loadPlaywright() {
  for (const candidate of [process.env.PLAYWRIGHT_PATH, 'playwright', path.resolve(__dirname, '../../Одна кнопка/node_modules/playwright'), path.resolve(__dirname, '../../Фура рогалик/node_modules/playwright')]) {
    if (!candidate) continue;
    try { return require(candidate); } catch (error) { if (error.code !== 'MODULE_NOT_FOUND') throw error; }
  }
  throw new Error('Playwright не найден');
}

async function main() {
  const { chromium } = loadPlaywright();
  const browser = await chromium.launch({ headless: true, args: ['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist'] });
  try {
    const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });
    const errors = [];
    page.on('pageerror', (error) => errors.push(error.message));
    await page.goto('http://127.0.0.1:5210/?nofps=1');
    await page.waitForFunction(() => typeof window.__restart === 'function' && document.getElementById('splash')?.classList.contains('done'), null, { timeout: 90000 });

    const rounds = await page.evaluate(() => {
      const W = window, T = W.__THREE, physics = W.__physics, surface = W.__surface;
      const midpoint = (s) => s.box.getCenter(new T.Vector3());
      const near = (a, b) => Math.abs(a - b) < 0.02;
      const dt = 1 / 60;
      const results = [];
      W.__god = true;
      W.__map('winter');
      for (let round = 0; round < 12; round++) {
        W.__restart('easy');
        const trees = physics.solids.filter((s) => s.kind === 'leaf').map((crown) => {
          const center = midpoint(crown);
          const step = physics.solids.find((s) => {
            if (s.kind || !near(s.box.max.y, 0.95) || !near(s.box.max.x - s.box.min.x, 2) || !near(s.box.max.z - s.box.min.z, 2)) return false;
            const p = midpoint(s);
            return near(Math.hypot(center.x - p.x, center.z - p.z), 4.6);
          });
          if (!step) return { x: center.x, z: center.z, step: false, stays: false };
          const from = midpoint(step);
          const direction = center.clone().sub(from).setY(0).normalize();
          const pos = from.addScaledVector(direction, 0.95).setY(step.box.max.y + 0.001);
          const vel = new T.Vector3(0, 13, 0);
          let landed = false;
          // Как в проверке пальм: прыжок с края сугроба на полной скорости к нужной кроне.
          for (let frame = 0; frame < 120; frame++) {
            vel.set(direction.x * 8, vel.y - 34 * dt, direction.z * 8);
            const move = physics.move(pos, vel, dt);
            if (move.grounded) { landed = move.ground === crown; break; }
          }
          let stays = landed;
          vel.set(0, 0, 0);
          for (let frame = 0; frame < 60 && stays; frame++) {
            vel.y -= 34 * dt;
            const move = physics.move(pos, vel, dt);
            stays = move.ground === crown && near(pos.y, crown.box.max.y);
          }
          return { x: center.x, z: center.z, step: true, landed, stays };
        });

        // Проверяем связные пятна, а не количество отдельных замороженных клеток.
        const ice = new Set();
        const p = new T.Vector3();
        for (let i = 0; i < surface.n ** 2; i++) {
          surface.center(i, p);
          if (surface.at(p.x, p.z) === 2) ice.add(i); // Cell.Ice в собранной игре.
        }
        let patches = 0;
        while (ice.size) {
          patches++;
          const pending = [ice.values().next().value];
          ice.delete(pending[0]);
          for (const i of pending) {
            const col = i % surface.n;
            const adjacent = [i - surface.n, i + surface.n];
            if (col > 0) adjacent.push(i - 1);
            if (col < surface.n - 1) adjacent.push(i + 1);
            for (const next of adjacent) if (ice.delete(next)) pending.push(next);
          }
        }
        results.push({ trees, patches, hill: W.__hill().map(([x, z]) => W.__heightAt(x, z)) });
      }
      return results;
    });

    const screenshot = await page.evaluate(() => {
      const W = window, T = W.__THREE, renderer = W.__renderer;
      const camera = new T.PerspectiveCamera(57, renderer.domElement.width / renderer.domElement.height, 0.1, 500);
      const [x, z] = W.__hill().at(-1);
      const back = new T.Vector3(-x, 0, -z).normalize().applyAxisAngle(new T.Vector3(0, 1, 0), 0.32);
      camera.position.copy(back.multiplyScalar(52)).setY(41);
      camera.lookAt(0, -4, 0);
      renderer.render(W.__scene, camera);
      return renderer.domElement.toDataURL('image/jpeg', 0.9).split(',')[1];
    });
    const file = path.resolve(__dirname, '../art/check/winter.jpg');
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, Buffer.from(screenshot, 'base64'));

    for (const [i, round] of rounds.entries()) {
      assert.ok(round.trees.length >= 4 && round.trees.length <= 7, `Раунд ${i + 1}: неожиданное число ёлок`);
      assert.ok(round.patches >= 3 && round.patches <= 6, `Раунд ${i + 1}: пятен льда ${round.patches}`);
      round.hill.forEach((height, j) => assert.ok(Math.abs(height - j - 1) < 0.01, `Раунд ${i + 1}: высоты горы ${round.hill}`));
      assert.ok(round.hill.length === 4, `Раунд ${i + 1}: у горы четыре ступени`);
      for (const tree of round.trees) assert.ok(tree.step && tree.landed && tree.stays, `Раунд ${i + 1}: ${JSON.stringify(tree)}`);
    }
    assert.deepEqual(errors, [], 'Ошибки браузера');
    const total = rounds.reduce((sum, round) => sum + round.trees.length, 0);
    console.log(`Раундов: ${rounds.length}, успешных прыжков: ${total}/${total}. Снимок: ${file}`);
  } finally {
    await browser.close();
  }
}

main().catch((error) => { console.error(error); process.exitCode = 1; });
