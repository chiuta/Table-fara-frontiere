// Table fără frontiere 2.2.6 — bilanț local pe variantă. Rulare: node tests/stats.test.mjs <dir>   (rețea blocată, file://)
import {createRequire} from "module"; const require = createRequire(process.env.PW_ROOT || import.meta.url); const {chromium} = require("playwright");
let fails = 0; const check = (n, c, x) => { c ? console.log("  ok  " + n) : (fails++, console.log("FAIL  " + n + (x !== undefined ? "  -> " + JSON.stringify(x) : ""))); };
const b = await chromium.launch({executablePath: process.env.CHROMIUM_PATH || undefined});
async function open(stats) {
  const ctx = await b.newContext(); const net = []; await ctx.route(/^https?:/, r => { net.push(r.request().url()); r.abort(); });
  if (stats !== undefined) await ctx.addInitScript(s => localStorage.setItem("table-fara-frontiere.stats", s), stats);
  const p = await ctx.newPage(); const errs = []; p.on("pageerror", e => errs.push(String(e)));
  await p.goto("file://" + (process.argv[2] || process.cwd()) + "/index.html"); await p.waitForTimeout(700);
  return {ctx, p, errs, net};
}
let {ctx, p, errs, net} = await open();
const k = await p.evaluate(() => Object.keys(VARIANTS)[0]);
let r = await p.evaluate(k => { statsRec(k, true); statsRec(k, true); statsRec(k, false); return statsGet(k); }, k);
check("2 victorii + 1 înfrângere se însumează", r.w === 2 && r.l === 1, r);
check("separat pe variante", await p.evaluate(k => { const o = Object.keys(VARIANTS)[1]; return statsGet(o).w === 0; }, k));
check("se păstrează după reîncărcare", await (async () => { await p.reload(); await p.waitForTimeout(500); return (await p.evaluate(k => statsGet(k), k)).w === 2; })());
// afișare în fereastra de final
await p.evaluate(k => { ui.key = k; ui.score = {1: 0, '-1': 0}; ui.human = 1; ui.state = ui.state || {v: VARIANTS[k]}; showWin(false, {winner: 1, mult: 1, cube: 1, type: 'simplu'}); }, k).catch(e => check("showWin", false, String(e)));
const txt = await p.textContent("#winRec");
check("fereastra de final arată bilanțul ", /2 won · 1 lost/.test(txt), txt);
await p.evaluate(() => setLang && setLang('en')).catch(() => {});
check("0 erori / 0 rețea", errs.length === 0 && net.length === 0, {errs, net}); await ctx.close();
for (const v of ["null", "5", "[1]", "{", '{"x":5,"y":"z"}']) { const o = await open(v); const ok = await o.p.evaluate(() => { try { const a = statsRec('zz', true); return a.w === 1; } catch (e) { return String(e); } }); check("stats corupte tolerate: " + v, ok === true && o.errs.length === 0, [ok, o.errs]); await o.ctx.close(); }
const par = await (async () => { const o = await open(); const x = await o.p.evaluate(() => ['ro','en','fr','it','es','pt','de','hu'].map(l => /\{w\}/.test(I18N[l]['win.rec']) && /\{l\}/.test(I18N[l]['win.rec']))); await o.ctx.close(); return x; })();
check("paritate i18n win.rec în 8 limbi", par.length === 8 && par.every(Boolean), par);
await b.close(); console.log(fails ? fails + " eșecuri" : "toate trecute"); process.exit(fails ? 1 : 0);
