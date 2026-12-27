// Tură fără mutări legale și ordinea liberă a zarurilor. Rulare: node tests/turn-order.test.mjs [dir]
import {createRequire} from "module"; import path from "node:path"; const require = createRequire(process.env.PW_ROOT || import.meta.url); const {chromium} = require("playwright");
const b = await chromium.launch({executablePath: process.env.CHROMIUM_PATH || undefined, args: ["--no-sandbox"]});
const p = await b.newPage(); const errs = []; p.on("pageerror", e => errs.push(String(e)));
await p.goto("file://" + path.resolve(process.argv[2] || process.cwd(), "index.html")); await p.waitForTimeout(800);
const r = await p.evaluate(() => {
  startVariant("backgammon"); ui.opening = false; ui.awaitRoll = false; const s = ui.state; s.turn = ui.human; s.firstMove = false;
  beginSubRoll([3, 1], false); const dice = [...new Set(allowedNext().map(m => m.die))].sort().join();
  beginSubRoll([2, 2], false); const froms = new Set(allowedNext().map(m => m.from)).size;
  const c = ui.human; for (let d = 1; d <= 6; d++) s.points[s.paths[c][d - 1]] = {top: -c, n: 2, trapped: 0}; s.bar[c] = 1;
  const none = genTurns(s, [3, 1]).seqs.length; beginSubRoll([3, 1], false); return {dice, froms, none, human: c};
});
await p.waitForTimeout(2500); const turn = await p.evaluate(() => ui.state.turn);
const ok = r.dice === "1,3" && r.froms > 1 && r.none === 0 && turn === -r.human && !errs.length;
console.log(ok ? "ok" : "FAIL", JSON.stringify({...r, turn, errs})); await b.close(); process.exit(ok ? 0 : 1);
