// Statistici locale + resetare (Table). Rulare: node tests/stats.test.mjs <dir>   (rețea blocată, file://)
import {createRequire} from "module"; const require = createRequire(process.env.PW_ROOT || import.meta.url); const {chromium} = require("playwright");
let fails = 0; const check = (n, c, x) => { c ? console.log("  ok  " + n) : (fails++, console.log("FAIL  " + n + (x !== undefined ? "  -> " + JSON.stringify(x) : ""))); };
const b = await chromium.launch({executablePath: process.env.CHROMIUM_PATH || undefined});
const errs = [], net = [];
for (const L of ["ro", "en", "hu"]) {
  const ctx = await b.newContext({locale: L}); await ctx.route(/^https?:/, r => r.abort());
  await ctx.addInitScript(l => localStorage.setItem("table-fara-frontiere.lang", l), L);
  const p = await ctx.newPage(); p.on("pageerror", e => errs.push(String(e))); p.on("request", r => { if (/^https?:/.test(r.url())) net.push(r.url()); });
  await p.goto("file://" + (process.argv[2] || process.cwd()) + "/index.html"); await p.waitForTimeout(800);
  const key = await p.evaluate(() => { const k = Object.keys(VARIANTS)[0]; startVariant(k); return k; });
  await p.waitForTimeout(300);
  await p.evaluate(() => { statsRecord(true); statsRecord(true); statsRecord(false); showWin(false, {winner: ui.human, mult: 1, cube: 1, type: "simplu"}); });
  const line = await p.textContent("#winStats");
  check(L + ": linia arată 2 câștigate și 1 pierdută", /2/.test(line) && /1/.test(line), line);
  check(L + ": buton cu text tradus", (await p.textContent("#winStatReset")).trim().length > 5);
  await p.evaluate(() => document.getElementById("winStatReset").click());
  await p.waitForSelector("dialog.fff-dlg[open]", {timeout: 4000});
  await p.keyboard.press("Escape"); await p.waitForTimeout(300);
  check(L + ": Anulare păstrează datele", await p.evaluate(() => Object.keys(JSON.parse(localStorage.getItem("table-fara-frontiere.stats") || "{}")).length === 1));
  await p.evaluate(() => document.getElementById("winStatReset").click());
  await p.waitForSelector("dialog.fff-dlg[open]");
  const bs = await p.$$("dialog.fff-dlg[open] button"); await bs[bs.length - 1].click(); await p.waitForTimeout(400);
  check(L + ": după confirmare: {} și linia la 0", await p.evaluate(() => localStorage.getItem("table-fara-frontiere.stats") === "{}") && /0/.test(await p.textContent("#winStats")));
  await ctx.close();
}
const c2 = await b.newContext(); await c2.route(/^https?:/, r => r.abort()); await c2.addInitScript(() => localStorage.setItem("table-fara-frontiere.stats", "[1,{\"x\":5}]"));
const p2 = await c2.newPage(); p2.on("pageerror", e => errs.push(String(e))); await p2.goto("file://" + (process.argv[2] || process.cwd()) + "/index.html"); await p2.waitForTimeout(500);
check("stocare coruptă: fără erori, statistici goale", await p2.evaluate(() => Object.keys(statsLoad()).length === 0));
check("0 erori/rețea", errs.length === 0 && net.length === 0, [errs, net]);
await b.close(); console.log(fails ? fails + " eșecuri" : "toate trecute"); process.exit(fails ? 1 : 0);
