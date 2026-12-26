const fs = require("fs");
const path = require("path");
const { JSDOM } = require("jsdom");

const root = path.resolve(__dirname, "..");
let html = fs.readFileSync(path.join(root, "index.html"), "utf8").replace(/<script src="[^"]*"><\/script>/g, "");

const dom = new JSDOM(html, { runScripts: "outside-only", url: "https://localhost/" });
const { window } = dom; const doc = window.document;
window.scrollTo = () => {};

// Substitui PREMIACOES por dados de exemplo (somente neste teste) para validar a tabela.
const sample = `const PREMIACOES = [
  { ano: 2025, niveis: {
      1: [ { nome: "Ana", cidade: "Cuiabá", estado: "MT", premio: "ouro", pontos: [7,7,7,7,5] },
           { nome: "Beto", cidade: "São Paulo", estado: "SP", premio: "prata", pontos: [7,6,5,4,3] } ],
      2: [], 3: [] } },
  { ano: 2026, niveis: {
      1: [],
      2: [ { nome: "Carla", cidade: "Recife", estado: "PE", premio: "ouro", pontos: [7,7,7,7,7,7] },
           { nome: "Diego", cidade: "Porto Alegre", estado: "RS", premio: "bronze", pontos: [7,7,0,0,0,0] },
           { nome: "Elisa", cidade: "Belo Horizonte", estado: "MG", premio: "menção honrosa", pontos: [3,3,3,0,0,0] } ],
      3: [] } }
];`;

let code = ["data.js", "regulamento.js", "app.js"]
  .map((f) => fs.readFileSync(path.join(root, "assets/js", f), "utf8")).join("\n;\n");
code = code.replace(/const PREMIACOES = \[[\s\S]*?\n\];/, sample);
window.eval(code);
doc.dispatchEvent(new window.Event("DOMContentLoaded"));

const out = []; const check = (n, c) => out.push((c ? "PASS" : "FAIL") + " - " + n);
const area = doc.getElementById("areaPremiados");

// 2026 Nível 2 padrão
check("tabela 2026 N2 renderiza", area.querySelector("table") !== null);
check("colunas P1..P6 presentes (2026)", /P1/.test(area.innerHTML) && /P6/.test(area.innerHTML));
check("total Carla = 42 (topo)", /42<\/td>/.test(area.innerHTML));

// trocar para 2025 Nível 1 (apenas total, 5 problemas, sem colunas P)
const pAno = doc.getElementById("pAno"); const pNivel = doc.getElementById("pNivel");
pAno.value = "2025"; pAno.dispatchEvent(new window.Event("change"));
pNivel.value = "1"; pNivel.dispatchEvent(new window.Event("change"));
check("2025 N1 sem colunas P1..P6", !/P1/.test(area.innerHTML));
check("2025 N1 mostra Ana (ouro) primeiro", /Ana/.test(area.querySelector("tbody tr td:nth-child(2)").textContent));
check("2025 N1 total Ana = 33", /33<\/td>/.test(area.innerHTML));

console.log(out.join("\n"));
if (out.some((l) => l.startsWith("FAIL"))) { console.log("\n>>> FALHOU"); process.exit(1); }
console.log("\nTABELA DE PREMIADOS OK");
