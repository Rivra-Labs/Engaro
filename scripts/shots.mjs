// Capturas responsivas con emulación móvil real (Edge/Chrome headless no baja de ~500 px de ventana).
// SHOTS_EVAL="js" ejecuta código en la página antes de capturar.
// Uso: node scripts/shots.mjs <url> [outDir] [anchos separados por coma] [scrollY o selector CSS]
// Imprime "OVERFLOW" si la página es más ancha que la pantalla (RNF-01).
import { spawn } from "node:child_process";
import { mkdirSync, writeFileSync, existsSync } from "node:fs";
import { join } from "node:path";
import { tmpdir } from "node:os";

const [url, outDir = "shots", widthsArg = "360,768,1024,1440", scrollArg = "0"] = process.argv.slice(2);
if (!url) throw new Error("Falta la URL");
const browser = [
  process.env.BROWSER,
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/usr/bin/google-chrome",
].find((p) => p && existsSync(p));
if (!browser) throw new Error("No encontré Edge/Chrome; define BROWSER");

const port = 9300 + Math.floor(Math.random() * 500);
const proc = spawn(browser, ["--headless=new", "--disable-gpu", `--remote-debugging-port=${port}`, `--user-data-dir=${join(tmpdir(), `shots-${port}`)}`, "about:blank"], { stdio: "ignore" });

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let target;
for (let i = 0; i < 50 && !target; i++) {
  await sleep(200);
  target = await fetch(`http://127.0.0.1:${port}/json`).then((r) => r.json()).then((l) => l.find((t) => t.type === "page")).catch(() => undefined);
}
const ws = new WebSocket(target.webSocketDebuggerUrl);
await new Promise((r) => ws.addEventListener("open", r, { once: true }));
let id = 0;
const pending = new Map();
ws.addEventListener("message", (e) => {
  const msg = JSON.parse(e.data);
  if (!pending.has(msg.id)) return;
  pending.get(msg.id)(msg);
  pending.delete(msg.id);
});
const send = (method, params = {}) => new Promise((r) => { pending.set(++id, r); ws.send(JSON.stringify({ id, method, params })); });
const evaluate = async (expression) => (await send("Runtime.evaluate", { expression, returnByValue: true })).result.result.value;

mkdirSync(outDir, { recursive: true });
const name = new URL(url).pathname.replace(/\W+/g, "-").replace(/^-|-$/g, "") || "home";
const scrollY = Number(scrollArg);
const selector = Number.isNaN(scrollY) ? scrollArg : null;
for (const w of widthsArg.split(",").map(Number)) {
  await send("Emulation.setDeviceMetricsOverride", { width: w, height: w < 768 ? 800 : 900, deviceScaleFactor: 1, mobile: w < 1024 });
  // Menos de 1024 se emula táctil: (hover: none) como en un teléfono real.
  await send("Emulation.setTouchEmulationEnabled", { enabled: w < 1024, maxTouchPoints: w < 1024 ? 5 : 0 });
  await send("Page.navigate", { url });
  await sleep(2500);
  if (selector) { await evaluate(`document.querySelector(${JSON.stringify(selector)})?.scrollIntoView({ block: "start" }); scrollBy(0, -90)`); await sleep(600); }
  else if (scrollY) { await evaluate(`scrollTo(0, ${scrollY})`); await sleep(600); }
  // SHOTS_EVAL: JS opcional antes de la captura (p. ej. enviar un formulario para ver errores).
  if (process.env.SHOTS_EVAL) { await evaluate(process.env.SHOTS_EVAL); await sleep(800); }
  const { sw, cw } = await evaluate("({ sw: document.documentElement.scrollWidth, cw: document.documentElement.clientWidth })");
  const shot = await send("Page.captureScreenshot", { format: "png" });
  const suffix = selector ? `-${selector.replace(/\W+/g, "")}` : scrollY ? `-y${scrollY}` : "";
  const file = join(outDir, `${name}-${w}${suffix}.png`);
  writeFileSync(file, Buffer.from(shot.result.data, "base64"));
  console.log(`${w}px ${sw > cw ? `OVERFLOW (${sw}px de ancho)` : "ok"} → ${file}`);
  if (sw > cw) {
    // Los elementos más externos que se salen por la derecha, para ubicar la causa.
    const culprits = await evaluate(`[...document.querySelectorAll("body *")]
      .filter((el) => el.getBoundingClientRect().right > ${cw} + 1 && !(el.parentElement?.getBoundingClientRect().right > ${cw} + 1))
      .filter((el) => { for (let a = el.parentElement; a; a = a.parentElement) if (/auto|scroll|hidden|clip/.test(getComputedStyle(a).overflowX)) return false; return true; })
      .slice(0, 5)
      .map((el) => el.tagName.toLowerCase() + " ." + String(el.className).slice(0, 90) + " → " + Math.round(el.getBoundingClientRect().right) + "px")`);
    culprits.forEach((c) => console.log("   ", c));
  }
}
ws.close();
proc.kill();
