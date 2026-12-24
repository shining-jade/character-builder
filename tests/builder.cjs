// Run with Node and Playwright Chromium: node tests/builder.cjs
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { chromium } = require("playwright");
const root = path.resolve(__dirname, "..");

async function checkPortraits(page) {
  const failures = await page.evaluate(async () => {
    const failures = [];
    for (const gender of [0, 1]) {
      const [ages, hairstyles] = portraitPoints[6 + gender];
      for (const [hair, [x, y, d]] of hairstyles.entries()) {
        for (const age of ages.keys()) {
          const model = outfitModel({ graphic: 3, gender, age, hair, haircolor: 1 });
          const { layer } = await fittedHead(model);
          // Count separate dark lines down the centre, below the smile.
          const scale = layer.width / 252;
          const line = layer.getContext("2d").getImageData(Math.round(x * scale),
            Math.round((y + 1.8 * d) * scale), 1, Math.round(1.12 * d * scale)).data;
          let strokes = 0;
          for (let i = 0; i < line.length; i += 4) {
            if (line[i] < 160 && (!i || line[i - 4] >= 160)) strokes++;
          }
          if (strokes !== 1) failures.push({ gender, age, hair, strokes });
        }
      }
    }
    return failures;
  });
  assert.deepEqual(failures, []);
}

async function checkOriginalArtwork(page) {
  const failures = await page.evaluate(async () => {
    const failures = [];
    const pixels = (canvas, start, end) => {
      const data = canvas.getContext("2d").getImageData(0,start,canvas.width,end-start);
      return new Uint32Array(data.data.buffer);
    };
    for (const [row, cuts] of fittingCuts.entries()) {
      const graphic = Math.floor(row/2), gender = row%2;
      for (const [age, [,neck]] of cuts.entries()) {
        const identity = { graphic, gender, age };
        const source = await loadImage(personPath(identity));
        const original = await optionImage(personPath(identity)).ready;
        const raw = document.createElement("canvas");
        raw.width = source.width;
        raw.height = source.height;
        raw.getContext("2d", {willReadFrequently:true}).drawImage(source,0,0);
        const {waist, ankle, legTrim, armTrim} = figureLandmarks(identity);
        // The head and torso must not be resized. Shoes move up as a unit.
        const upper = pixels(original,0,waist);
        const shoes = pixels(original,ankle-legTrim,source.height-legTrim);
        if (pixels(raw,0,waist).some((v,i) => v !== upper[i]) ||
            pixels(raw,ankle,source.height).some((v,i) => v !== shoes[i])) {
          failures.push({ ...identity, error:"Head, torso or footwear changed" });
        }
        if (age === 1 && gender === 1 && (graphic === 1 || graphic === 4)) {
          const fraction = graphic === 1 ? .15 : .20;
          if (Math.abs(legTrim/(ankle-waist)-fraction) > .002 ||
              Math.abs(armTrim/(waist+96-neck)-.05) > .002) {
            failures.push({ ...identity, error:"Unexpected limb length" });
          }
        }
        const check = async (options, start, end = source.height) => {
          const model = outfitModel({ ...identity, ...options });
          const preview = await outfitPreview(model).ready;
          const expected = pixels(original,start,end);
          const actual = pixels(preview,start,end);
          if (preview.width !== source.width || preview.height !== source.height ||
              expected.some((value,i) => value !== actual[i])) {
            failures.push({ ...identity, options, start, end });
          }
        };
        await check({haircolor:1}, neck);
        if (age === 1) {
          await check({glasses:0}, 0);
          await check({glasses:1}, neck);
          await check({hair:3, haircolor:1}, 600);
          await check({top:0, topColor:6}, 700-legTrim);
          await check({bottom:1}, 0, neck + 80);
          await check({shoes:2}, 0, 750-legTrim);
        }
      }
    }
    return failures;
  });
  assert.deepEqual(failures, []);
}

async function checkBuilder(page) {
  const choose = async (key, index) => {
    await page.click('[data-category-key="' + key + '"]');
    await page.locator("#thumbGrid button").nth(index + 1).click();
  };
  const preview = () => page.locator("#mainPreview canvas").evaluate(async canvas => {
    if (!await canvas.ready) throw new Error("Preview failed");
    return canvas.toDataURL();
  });
  const checkPractice = async () => {
    await page.waitForFunction(() => referenceImage.complete && referenceImage.naturalWidth);
    assert.ok(await page.evaluate(() =>
      referenceImage.src === mainPreview.querySelector("canvas").toDataURL()));
  };
  await choose("face", 2);
  const face = await preview();
  await choose("body", 2);
  assert.ok(face !== await preview());
  await choose("top", 4);
  await choose("topColor", 6);
  const first = await preview();
  await page.click("#variationStep");
  await page.click("#trySample");
  await checkPractice();
  await page.evaluate(() => {
    setSingle("usage", 2);
    setSingle("feeling", 3);
    sheets.pose = [];
  });
  await page.click("#baseStep");
  await choose("topColor", 1);
  assert.ok(first !== await preview());
  await page.click("#variationStep");
  await checkPractice();
  await page.click("#baseStep");
  await page.click("#resetAll");
  assert.ok(await page.evaluate(() => referenceImage.hidden &&
    Object.values({ ...single, ...state.selections }).every(value => value === null) &&
    JSON.stringify(sheets) === JSON.stringify(defaultSheets())));

  await page.click("#variationStep");
  await page.setInputFiles("#referenceFile", path.join(root, "assets/options/people/0-f-1.webp"));
  await page.waitForSelector("#referenceImage");
  const upload = await page.getAttribute("#referenceImage", "src");
  assert.match(upload, /^blob:/);
  await page.click("#baseStep");
  await choose("hair", 4);
  await page.click("#resetAll");
  await page.click("#variationStep");
  assert.equal(await page.getAttribute("#referenceImage", "src"), upload);
}

async function main() {
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage({ viewport: { width: 1440, height: 980 } });
    const errors = [];
    page.on("pageerror", e => errors.push(e.message));
    await page.route("**/*", route => {
      const name = new URL(route.request().url()).pathname.slice(1) || "index.html";
      if (!/^(index\.html|wardrobe\.js|assets\/[\w./-]+)$/.test(name) || name.includes("..")) {
        return route.abort();
      }
      const file = path.join(root, name);
      if (fs.existsSync(file)) return route.fulfill({ path: file });
      errors.push("Missing asset " + name);
      return route.abort();
    });
    await page.goto("http://localhost/");
    await checkPortraits(page);
    await checkOriginalArtwork(page);
    await checkBuilder(page);
    await page.addInitScript(() => {
      Object.defineProperty(window, "localStorage", {
        get() { throw new DOMException("Storage blocked", "SecurityError"); }
      });
    });
    await page.setViewportSize({ width: 360, height: 800 });
    await page.goto("http://localhost/?storage=blocked");
    await page.click('[data-category-key="haircolor"]');
    await page.locator("#thumbGrid button").nth(2).click();
    await page.goBack();
    await page.waitForSelector("#categoryList");
    assert.equal(await page.evaluate(() => state.selections.haircolor), 1);
    assert.deepEqual(errors, []);
    console.log("Portrait, original artwork, preview, upload, reset, storage and history checks passed.");
  } finally {
    await browser.close();
  }
}

main().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
