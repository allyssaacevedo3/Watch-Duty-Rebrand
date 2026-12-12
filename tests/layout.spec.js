// Layout checks against the Figma frames (file l0LWoehNTdTctZRa6f1f2z, section "Current Flows").
// All numbers are points from the top of the iPhone 16 screen (393 x 852), read off Figma.
// Run: npm test
const { test, expect } = require('@playwright/test');
const path = require('path');

const URL = 'file://' + path.resolve(__dirname, '..', 'index.html');

// Where each element should sit on screen, from Figma.
const FIGMA = {
  tabBar: [760, 852],
  tabIcon: [777, 819],
  homeCardTop: 266, // moved down from 217 to make room for the map buttons (SOS, then 44px buttons)
  carouselTop: 351,
  shelterSheetTop: 689,
  reminderTop: 713,
};

const SHELTER_SCREENS = ['list', 'detail', 'alerts', 'profile'];
const WATCHMAN_SCREENS = ['resp', 'apply', 'thanks', 'wprofile', 'wmap', 'wfeed', 'pick', 'details', 'sent'];
const SOS_SCREENS = ['sosSent', 'sosStatus', 'sosDone'];

// Pretend to be an iPhone 16 home-screen app. `windowH` is the height iOS gives the page:
// 852 with the see-through status bar, 793 (852 minus the 59pt status bar) with the solid one.
async function homeScreenApp(browser, windowH, query = '?nomap') {
  const ctx = await browser.newContext({ viewport: { width: 393, height: windowH }, isMobile: true, hasTouch: true });
  await ctx.addInitScript(() => {
    Object.defineProperty(navigator, 'standalone', { get: () => true });
    Object.defineProperty(screen, 'width', { get: () => 393 });
    Object.defineProperty(screen, 'height', { get: () => 852 });
  });
  // Mapbox sends usage pings; answer them locally so the tests run offline and quietly.
  await ctx.route(/^https:\/\/[a-z.]*mapbox\.com\//, r => r.fulfill({ status: 204, body: '' }));
  const page = await ctx.newPage();
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  await page.goto(URL + query);
  await page.waitForLoadState('load');
  return { ctx, page, errors };
}

async function show(page, name, { watchman = false } = {}) {
  await page.evaluate(([name, watchman]) => {
    S.watchman = watchman;
    if (name === 'sent' && !S.posts.length) { S.posts.unshift({ id: 'p1', text: 'Test', tip: 'Test', title: 'Tornado' }); S.editing = 'p1'; }
    render(name);
  }, [name, watchman]);
}

// Top and bottom of an element on the physical screen (page y + whatever iOS draws above the page).
async function box(page, selector, offset) {
  return page.evaluate(([sel, off]) => {
    const r = document.querySelector(sel).getBoundingClientRect();
    return [Math.round(r.top + off), Math.round(r.bottom + off)];
  }, [selector, offset]);
}

for (const [label, windowH] of [['see-through status bar', 852], ['solid status bar', 793]]) {
  test.describe(`home-screen app, ${label}`, () => {
    const offset = 852 - windowH; // the page starts below iOS's solid status bar

    test('screens sit where Figma puts them', async ({ browser }) => {
      const { ctx, page, errors } = await homeScreenApp(browser, windowH);
      await show(page, 'home');
      expect(await box(page, '#tabbar', offset)).toEqual(FIGMA.tabBar);
      expect(await box(page, '#tabbar button', offset)).toEqual(FIGMA.tabIcon);
      expect((await box(page, '.redcard', offset))[0]).toBe(FIGMA.homeCardTop);

      await show(page, 'list');
      expect((await box(page, '.car', offset))[0]).toBe(FIGMA.carouselTop);
      expect((await box(page, '.peek', offset))[0]).toBe(FIGMA.shelterSheetTop);
      expect((await box(page, '#emodal', offset))[0]).toBe(FIGMA.reminderTop);

      expect(errors).toEqual([]);
      await ctx.close();
    });
  });
}

test('emergency reminder: shelter screens only, never in the Watchman or SOS flow', async ({ browser }) => {
  const { ctx, page, errors } = await homeScreenApp(browser, 852);
  for (const name of SHELTER_SCREENS) {
    await show(page, name);
    expect(await page.locator('#emodal').isHidden(), `reminder should show on ${name}`).toBe(false);
  }
  for (const name of WATCHMAN_SCREENS) {
    await show(page, name, { watchman: !['resp', 'apply', 'thanks'].includes(name) });
    expect(await page.locator('#emodal').isHidden(), `reminder should be hidden on ${name}`).toBe(true);
  }
  for (const name of SOS_SCREENS) {
    await show(page, name);
    expect(await page.locator('#emodal').isHidden(), `reminder should be hidden on ${name}`).toBe(true);
  }
  expect(errors).toEqual([]);
  await ctx.close();
});

test('every screen opens without errors and every image loads', async ({ browser }) => {
  const { ctx, page, errors } = await homeScreenApp(browser, 852);
  const names = await page.evaluate(() => Object.keys(V));
  for (const name of names) {
    await show(page, name, { watchman: WATCHMAN_SCREENS.includes(name) && !['resp', 'apply', 'thanks'].includes(name) });
    await page.waitForFunction(() => [...document.images].every(i => i.complete));
    const broken = await page.evaluate(() => [...document.images].filter(i => !i.naturalWidth).map(i => i.getAttribute('src')));
    expect(broken, `broken images on ${name}`).toEqual([]);
  }
  expect(errors).toEqual([]);
  await ctx.close();
});

test('home map: warning zone, your location, and the reminder carries the popup buttons', async ({ browser }) => {
  const { ctx, page, errors } = await homeScreenApp(browser, 852);
  await page.evaluate(() => { S.alertMin = true; render('home'); });
  // Zone outline from Figma "Seeking Shelter Flow 7" (node 9643:4132): its box is x -24..434.5, y 101..750.
  const zone = await page.evaluate(() => { const r = document.querySelector('.zone').getBoundingClientRect(); return [r.left, r.top, r.right, r.bottom].map(Math.round); });
  expect(zone).toEqual([-24, 101, 435, 750]);
  await expect(page.locator('.map .melocation')).toHaveText('Your location');
  expect(await page.locator('.map .melocation').evaluate(el => Math.round(el.getBoundingClientRect().width))).toBeGreaterThan(100);
  // The swipe-up reminder has the same two buttons as the popup.
  await expect(page.locator('#embtns button')).toHaveText([/More info/, /Find shelters/]);
  // Tapping the zone brings the warning popup back.
  await page.locator('.zone').dispatchEvent('click');
  expect(await page.evaluate(() => S.alertMin)).toBe(false);
  expect(errors).toEqual([]);
  await ctx.close();
});

test('real map: opens with pins, zone and your location where Figma has them, and drags', async ({ browser }) => {
  // ?mapstyle=test swaps the online tiles for a plain background, so this runs offline.
  const { ctx, page, errors } = await homeScreenApp(browser, 852, '?mapstyle=test');
  await page.evaluate(() => { S.alertMin = true; render('home'); });
  await page.waitForFunction(() => MAPS.home && MAPS.home.ready);
  await page.waitForTimeout(200);
  expect(await page.locator('.map.real canvas').count()).toBe(1);
  // Shelter pins open at their Figma positions (HOME_PINS), within a point.
  const pins = await page.evaluate(() => Object.fromEntries([...document.querySelectorAll('.map [data-pin]')].map(p => {
    const r = p.getBoundingClientRect(); return [p.dataset.pin, [Math.round(r.left + r.width/2), Math.round(r.top + r.height/2)]];
  })));
  for (const [id, [x, y]] of Object.entries({ trini:[257,92], bay:[337,676], canne:[43,687] })) {
    expect(Math.abs(pins[id][0] - x), id).toBeLessThanOrEqual(1);
    expect(Math.abs(pins[id][1] - y), id).toBeLessThanOrEqual(1);
  }
  const you = await page.locator('.melocation').evaluate(el => { const r = el.getBoundingClientRect(); return [Math.round(r.left), Math.round(r.top)]; });
  expect(you).toEqual([150, 380]);
  expect(await page.evaluate(() => !!MAPS.home.map.getLayer('zone-fill'))).toBe(true);
  // The zone is labelled where Figma-space (150, 215) lands, and the label moves with the map.
  const zl = await page.locator('.zlabel').evaluate(el => { const r = el.getBoundingClientRect(); return [Math.round(r.left + r.width/2), Math.round(r.top + r.height/2)]; });
  expect(Math.abs(zl[0] - 150)).toBeLessThanOrEqual(1);
  expect(Math.abs(zl[1] - 215)).toBeLessThanOrEqual(1);
  await expect(page.locator('.zlabel')).toHaveText('Hurricane warning zone');
  // Dragging moves the map and the pins with it.
  await page.mouse.move(200, 500); await page.mouse.down(); await page.mouse.move(150, 420, { steps: 8 }); await page.mouse.up();
  await page.waitForTimeout(300);
  const after = await page.locator('[data-pin="bay"]').evaluate(el => { const r = el.getBoundingClientRect(); return [Math.round(r.left + r.width/2), Math.round(r.top + r.height/2)]; });
  expect(after[0]).toBeLessThan(300);
  expect(after[1]).toBeLessThan(620);
  expect(errors).toEqual([]);
  await ctx.close();
});

test('Watchman real map: live, not red, pins and your location where Figma has them', async ({ browser }) => {
  const { ctx, page, errors } = await homeScreenApp(browser, 852, '?mapstyle=test');
  await page.evaluate(() => { S.watchman = true; render('wmap'); });
  await page.waitForFunction(() => MAPS.wmap && MAPS.wmap.ready);
  await page.waitForTimeout(200);
  expect(await page.locator('.map.real canvas').count()).toBe(1);
  // Its own grey style, never the red one, and no warning zone.
  expect(await page.evaluate(() => MAPS.wmap.map.getPaintProperty('bg', 'background-color'))).toBe('#F0F1F3');
  expect(await page.evaluate(() => !!MAPS.wmap.map.getLayer('zone-fill'))).toBe(false);
  const pins = await page.evaluate(() => Object.fromEntries([...document.querySelectorAll('.map [data-pin]')].map(p => {
    const r = p.getBoundingClientRect(); return [p.dataset.pin, [Math.round(r.left + r.width/2), Math.round(r.top + r.height/2)]];
  })));
  for (const [id, [x, y]] of Object.entries({ trini:[232,292], bay:[328,512], canne:[88,498] })) {
    expect(Math.abs(pins[id][0] - x), id).toBeLessThanOrEqual(1);
    expect(Math.abs(pins[id][1] - y), id).toBeLessThanOrEqual(1);
  }
  const you = await page.locator('.map .mk.tl').evaluate(el => { const r = el.getBoundingClientRect(); return [Math.round(r.left), Math.round(r.top)]; });
  expect(you).toEqual([150, 380]);
  expect(errors).toEqual([]);
  await ctx.close();
});

test('escape route: Get directions to Trini draws a route around the warning zone', async ({ browser }) => {
  const { ctx, page, errors } = await homeScreenApp(browser, 852, '?mapstyle=test');
  await page.evaluate(() => { S.alertMin = true; render('list'); });
  await page.locator('.ccard[data-card="trini"] [data-act="route"]').click({ force: true });
  expect(await page.evaluate(() => current)).toBe('route');
  await expect(page.locator('.rcard')).toContainText('Safest route');
  await expect(page.locator('.rcard')).toContainText('Trini Shelter');
  await expect(page.locator('.rcard')).toContainText('Goes around the hurricane warning zone');
  expect(await page.evaluate(() => document.getElementById('emodal').hidden)).toBe(true);
  // The route never enters the zone: no point inside it, and no leg crosses its edge.
  const clear = await page.evaluate(() => {
    const Z = ZONES.home[0].d.match(/-?\d+(\.\d+)?/g).map(Number), P = []; for (let i = 0; i < Z.length; i += 2) P.push([Z[i], Z[i+1]]);
    const inside = ([x, y]) => { let c = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++) { const [a, b] = [P[i], P[j]]; if ((a[1] > y) !== (b[1] > y) && x < (b[0]-a[0])*(y-a[1])/(b[1]-a[1]) + a[0]) c = !c; } return c; };
    const cross = (p, q, r, s) => { const d = (a, b, c) => (b[0]-a[0])*(c[1]-a[1]) - (b[1]-a[1])*(c[0]-a[0]); return d(p,q,r)*d(p,q,s) < 0 && d(r,s,p)*d(r,s,q) < 0; };
    const R = routeOf('trini').pts;
    return R.every(p => !inside(p)) && R.slice(1).every((q, i) => P.every((a, k) => !cross(R[i], q, a, P[(k+1) % P.length])));
  });
  expect(clear).toBe(true);
  // Live map: the route is a line layer, and the whole route sits between the top buttons and the card.
  await page.waitForFunction(() => MAPS.route && MAPS.route.ready && MAPS.route.map.getLayer('route-core'));
  await page.waitForTimeout(200);
  const fit = await page.evaluate(() => { const m = MAPS.route.map, r = m.getContainer().getBoundingClientRect();
    const ys = routeOf('trini').pts.map(p => m.project(toLL(...p)).y + r.top); return [Math.min(...ys), Math.max(...ys), document.querySelector('.rcard').getBoundingClientRect().top]; });
  expect(fit[0]).toBeGreaterThan(40);
  expect(fit[1]).toBeLessThan(fit[2] - 40);
  // Drive, Bike, Walk: each gives its own time and tip, and the route still fits above the card.
  const drive = await page.locator('#rmeta').textContent();
  expect(drive).toMatch(/min drive/);
  await page.locator('[data-act="mode"][data-id="walk"]').click();
  expect(await page.locator('[data-act="mode"][data-id="walk"]').getAttribute('aria-checked')).toBe('true');
  const walk = await page.locator('#rmeta').textContent();
  expect(walk).toMatch(/min walk/);
  expect(parseInt(walk)).toBeGreaterThan(parseInt(drive));
  await expect(page.locator('.rcard')).toContainText('power lines');
  await page.locator('[data-act="mode"][data-id="bike"]').click();
  expect(await page.locator('#rmeta').textContent()).toMatch(/min bike/);
  await page.waitForTimeout(200);
  const fit2 = await page.evaluate(() => { const m = MAPS.route.map, r = m.getContainer().getBoundingClientRect();
    const ys = routeOf('trini').pts.map(p => m.project(toLL(...p)).y + r.top); return [Math.min(...ys), Math.max(...ys), document.querySelector('.rcard').getBoundingClientRect().top]; });
  expect(fit2[0]).toBeGreaterThan(40);
  expect(fit2[1]).toBeLessThan(fit2[2] - 40);
  // End route goes back.
  await page.locator('.rcard [data-back]').click();
  expect(await page.evaluate(() => current)).toBe('list');
  expect(errors).toEqual([]);
  await ctx.close();
});
