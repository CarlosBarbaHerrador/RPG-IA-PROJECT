import { chromium } from "playwright";

const URL = "http://localhost:5174/";
const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
await page.goto(URL, { waitUntil: "networkidle" });
await page.waitForTimeout(500);

const $ = async (sel) => page.waitForSelector(sel, { timeout: 5000 }).catch(() => null);
const click = async (sel) => (await $(sel))?.click();
const text = async (sel) => (await $(sel))?.textContent() || "";

// Step 1: Click Nueva Partida
console.log("=== PASO 1: NUEVA PARTIDA ===");
await click("button:has-text('Nueva Partida')");
await page.waitForTimeout(300);

// Step 2: Pick a race - Humano for simplicity
console.log("=== PASO 2: ELECCIÓN DE RAZA ===");
const races = await page.$$("div[style*='cursor: pointer']");
if (races.length > 0) {
  const raceTexts = await Promise.all(races.map(r => r.textContent()));
  raceTexts.forEach((t, i) => console.log(`  Raza ${i}: ${t?.slice(0, 60)}`));
  // Click Humano (first race)
  await races[0].click();
  console.log("  → Seleccionado: " + (raceTexts[0]?.slice(0, 40)));
}
await page.waitForTimeout(200);

// Step 3: Continue to class
console.log("=== PASO 3: CONTINUAR A CLASE ===");
await click("button:has-text('Continuar')");
await page.waitForTimeout(300);

// Step 4: Pick a class
console.log("=== PASO 4: ELECCIÓN DE CLASE ===");
const classes = await page.$$("div[style*='cursor: pointer']");
if (classes.length > 0) {
  const classTexts = await Promise.all(classes.map(c => c.textContent()));
  classTexts.forEach((t, i) => console.log(`  Clase ${i}: ${t?.slice(0, 60)}`));
  // Click Guerrera
  await classes[0].click();
  console.log("  → Seleccionado: " + (classTexts[0]?.slice(0, 40)));
}
await page.waitForTimeout(200);

// Step 5: Continue to name
console.log("=== PASO 5: CONTINUAR A NOMBRE ===");
await click("button:has-text('Continuar')");
await page.waitForTimeout(300);

// Step 6: Enter name
console.log("=== PASO 6: NOMBRE ===");
const nameInput = await page.$("input");
if (nameInput) {
  await nameInput.fill("Kaelen");
  console.log("  → Nombre: Kaelen");
}
await page.waitForTimeout(200);
await click("button:has-text('Comenzar')");
await page.waitForTimeout(500);

// Step 7: Read initial message
console.log("=== PASO 7: INICIO DE JUEGO ===");
const msgs = await page.$$("div[style*='border-radius: 8px']");
for (const m of msgs) {
  const t = await m.textContent();
  if (t) console.log("  " + t.slice(0, 200) + "...");
}

// Step 8: Send an action
console.log("=== PASO 8: ENVIAR ACCIÓN ===");
const chatInput = await page.$("input[placeholder*='Qué haces']");
if (chatInput) {
  await chatInput.fill("Me dirijo a Vertonia, quiero explorar la ciudad");
  console.log("  → Acción: Me dirijo a Vertonia, quiero explorar la ciudad");
}
await page.waitForTimeout(100);
// Click send button
const buttons = await page.$$("button");
for (const b of buttons) {
  const t = await b.textContent();
  if (t === "⚔️") { await b.click(); break; }
}

// Wait for AI response
console.log("  Esperando respuesta del DM...");
await page.waitForTimeout(5000);

// Read response
const msgs2 = await page.$$("div[style*='border-radius: 8px']");
for (const m of msgs2) {
  const t = await m.textContent();
  if (t && !t.includes("Narrando")) console.log("  DM: " + t?.slice(0, 300));
}

await browser.close();
