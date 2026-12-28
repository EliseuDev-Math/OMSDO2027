const fs = require("fs");
const path = require("path");
const { JSDOM } = require("jsdom");

const root = path.resolve(__dirname, "..");
let html = fs.readFileSync(path.join(root, "index.html"), "utf8");

// Remove os <script src> externos; vamos injetá-los manualmente no contexto.
html = html.replace(/<script src="[^"]*"><\/script>/g, "");

const dom = new JSDOM(html, { runScripts: "outside-only", url: "https://localhost/" });
const { window } = dom;
const doc = window.document;
window.scrollTo = () => {};
const errors = [];
window.addEventListener("error", (e) => errors.push(e.error ? e.error.stack : e.message));

// Concatena os 3 JS num único escopo compartilhado e executa no contexto da window.
const code = ["data.js", "regulamento.js", "app.js"]
  .map((f) => fs.readFileSync(path.join(root, "assets/js", f), "utf8"))
  .join("\n;\n");
window.eval(code);
// Dispara DOMContentLoaded para o app.js inicializar.
doc.dispatchEvent(new window.Event("DOMContentLoaded"));

const out = [];
const check = (name, cond) => out.push((cond ? "PASS" : "FAIL") + " - " + name);

const reg = doc.getElementById("regulamentoConteudo");
check("regulamento tem conteúdo", reg && reg.children.length > 5);
check("regulamento sem 'Nível 1 (N1): estudantes' na estrutura", !/Nível 1 \(N1\): estudantes/.test(reg.innerHTML));
check("regulamento menciona 2027", /2027/.test(reg.innerHTML));
check("regulamento calendário 19 de agosto", /19 de agosto de 2027/.test(reg.innerHTML));

const grid = doc.getElementById("gridProvas");
check("grid de provas populado (7)", grid && grid.querySelectorAll(".prova-card").length === 7);
const fAno = doc.getElementById("fAno");
check("filtro de ano: Todos+2025+2026", fAno.options.length === 3);

const fNivel = doc.getElementById("fNivel");
fNivel.value = "1"; fNivel.dispatchEvent(new window.Event("change"));
check("filtro Nível 1 -> 2 provas", grid.querySelectorAll(".prova-card").length === 2);
fNivel.value = "todos"; fNivel.dispatchEvent(new window.Event("change"));

const area = doc.getElementById("areaPremiados");
check("premiados mostra vazio (sem dados)", /Ainda não há premiados/.test(area.innerHTML));

const navPreparar = [...doc.querySelectorAll(".nav-link")].find((a) => a.dataset.nav === "preparar");
navPreparar.dispatchEvent(new window.Event("click"));
check("aba preparar visível após clique", doc.getElementById("preparar").hidden === false);
check("aba inicio escondida após clique", doc.getElementById("inicio").hidden === true);

const tabCal = [...doc.querySelectorAll("#informacoes .subtab")].find((t) => t.dataset.subtab === "calendario");
tabCal.dispatchEvent(new window.Event("click"));
check("subaba calendario visível", doc.getElementById("calendario").hidden === false);
check("subaba regulamento escondida", doc.getElementById("regulamento").hidden === true);

console.log(out.join("\n"));
console.log("\nRuntime errors: " + (errors.length ? errors.join(" | ") : "none"));
if (out.some((l) => l.startsWith("FAIL")) || errors.length) { console.log("\n>>> FALHOU"); process.exit(1); }
console.log("\nTODOS OS TESTES PASSARAM");
