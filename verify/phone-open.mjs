/* =====================================================================
   THE DRILLS OPEN AT THEIR TOP, ON A PHONE AND ON A DESK.

       node verify/phone-open.mjs               phone and desk
       node verify/phone-open.mjs --calibrate   each planted fault must fail

   Found 14 December 2026 and fixed 22 December 2026: drawing a problem
   focused its answer box, and the first problem is drawn as the page
   opens. On a phone the box is below the title and the drill list, so the
   browser scrolled down to it and the page opened part way down. A desk
   was unaffected (everything fits).

   What is held, at 390 x 844 and 1400 x 900:
     - the page is still at its top a second after it opens, the title on
       screen, and nothing has the focus;
     - Skip draws a new problem and, where it has an answer box, the box
       has the focus;
     - every drill in the list, picked, does the same.

   --calibrate serves index.html with a fault planted and requires a
   failure: the old focus on the first draw (the live fault), and no focus
   at all.
   ===================================================================== */
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { extname, resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const pw = await import(process.env.PLAYWRIGHT || "/opt/node22/lib/node_modules/playwright/index.mjs");
const { chromium } = pw.default || pw;
const MIME = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".svg": "image/svg+xml",
  ".png": "image/png", ".jpg": "image/jpeg", ".woff2": "font/woff2", ".woff": "font/woff", ".ttf": "font/ttf" };
const FIX = "      if(!opening) inp.focus();";
const PLANTS = { firstdraw: [FIX, "      inp.focus();"], nofocus: [FIX, "      if(false) inp.focus();"] };

async function run(plant) {
  const src = await readFile(resolve(ROOT, "index.html"), "utf8");
  if (plant && !src.includes(PLANTS[plant][0])) throw new Error("plant " + plant + ": its anchor is not in index.html");
  const page = plant ? src.replace(PLANTS[plant][0], PLANTS[plant][1]) : src;
  const srv = createServer(async (req, res) => {
    const rel = decodeURIComponent(req.url.split("?")[0].split("#")[0]).slice(1) || "index.html";
    const p = resolve(ROOT, rel);
    if (!p.startsWith(ROOT)) { res.writeHead(404); res.end(); return; }
    try {
      const body = rel === "index.html" ? page : await readFile(p);
      res.writeHead(200, { "content-type": MIME[extname(p)] || "application/octet-stream" }); res.end(body);
    } catch (e) { res.writeHead(404); res.end(); }
  });
  await new Promise((r) => srv.listen(0, "127.0.0.1", r));
  const base = "http://127.0.0.1:" + srv.address().port + "/";
  const br = await chromium.launch({ executablePath: process.env.CHROME || "/opt/pw-browsers/chromium",
    args: ["--headless=new", "--use-gl=swiftshader", "--enable-unsafe-swiftshader"] });
  const bad = []; let n = 0, drills = 0, boxes = 0;
  const check = (ok, what) => { n++; if (!ok) bad.push(what); };
  const boxFocused = (p) => p.evaluate(() => { const i = document.querySelector(".v6d-input"); return { has: !!i, focused: !!i && document.activeElement === i }; });
  for (const vp of [{ w: 390, h: 844, name: "phone" }, { w: 1400, h: 900, name: "desk" }]) {
    const ctx = await br.newContext({ viewport: { width: vp.w, height: vp.h }, reducedMotion: "reduce" });
    const p = await ctx.newPage(); const errs = []; p.on("pageerror", (e) => errs.push(e.message));
    try {
      await p.goto(base + "index.html", { waitUntil: "load" }); await p.waitForSelector("#v6dEntry *", { timeout: 30000 }); await p.waitForTimeout(1000);
      const top = await p.evaluate(() => { const h = document.querySelector("h2").getBoundingClientRect(); const a = document.activeElement;
        return { y: Math.round(scrollY), t: Math.round(h.top), b: Math.round(h.bottom), idle: !a || a === document.body }; });
      check(top.y === 0 && top.t >= 0 && top.b <= vp.h, `${vp.name}: the page opens at its top with the title on screen (scrolled ${top.y}px, title at ${top.t}px)`);
      check(top.idle, `${vp.name}: nothing has the focus as the page opens`);
      await p.click('[data-role="next"]'); await p.waitForTimeout(150);
      let f = await boxFocused(p);
      check(!f.has || f.focused, `${vp.name}: after Skip the new problem's answer box has the focus`);
      const chips = await p.$$eval(".v6d-chip", (cs) => cs.length);
      for (let i = 0; i < chips; i++) {
        const label = await p.$$eval(".v6d-chip", (cs, k) => cs[k].textContent.trim(), i);
        await p.locator(".v6d-chip").nth(i).click(); await p.waitForTimeout(120);
        f = await boxFocused(p); if (vp.name === "desk") drills++; if (f.has && vp.name === "desk") boxes++;
        check(!f.has || f.focused, `${vp.name}: "${label}" picked: its answer box has the focus`);
      }
      check(!errs.length, `${vp.name}: no page errors${errs.length ? " (" + errs[0] + ")" : ""}`);
    } catch (e) { check(false, `${vp.name}: could not drive it (${String(e.message).split("\n")[0]})`); }
    await ctx.close();
  }
  await br.close(); srv.close();
  return { n, bad, drills, boxes };
}

if (process.argv.includes("--calibrate")) {
  let caught = 0;
  for (const name of Object.keys(PLANTS)) {
    const r = await run(name); const ok = r.bad.length > 0; if (ok) caught++;
    console.log(`  ${name}: ${ok ? "caught" : "MISSED"} (${r.bad.length} of ${r.n} failed${r.bad[0] ? ": " + r.bad[0] : ""})`);
  }
  console.log(`calibration: ${caught} of ${Object.keys(PLANTS).length} planted faults caught`);
  process.exit(caught === Object.keys(PLANTS).length ? 0 : 1);
} else {
  const r = await run(null);
  r.bad.forEach((b) => console.log("  FAIL " + b));
  console.log(`${r.n} checks, phone and desk, ${r.drills} entries in the drill list (${r.boxes} with an answer box); ${r.bad.length} failed`);
  process.exit(r.bad.length ? 1 : 0);
}
