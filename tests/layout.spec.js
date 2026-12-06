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
async function homeScreenApp(browser, windowH) {
  const ctx = await browser.newContext({ viewport: { width: 393, height: windowH }, isMobile: true, hasTouch: true });
  await ctx.addInitScript(() => {
    Object.defineProperty(navigator, 'standalone', { get: () => true });
    Object.defineProperty(screen, 'width', { get: () => 393 });
    Object.defineProperty(screen, 'height', { get: () => 852 });
  });
  const page = await ctx.newPage();
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  await page.goto(URL);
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
