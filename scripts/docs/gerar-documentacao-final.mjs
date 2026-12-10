// Gera a Documentação Final (PDF e Word) a partir do Markdown único em
// docs/entregas/Documentação Final/. Visual inspirado no modelo
// docs/referencias/modelo/Licita.AI – Termo de Abertura do Projeto v1.4.pdf:
// capa institucional, controle de versão, sumário com páginas, títulos
// numerados em azul, tabelas com cabeçalho azul, cabeçalho e rodapé.
//
// Uso: node scripts/docs/gerar-documentacao-final.mjs [--sem-doc]
// Precisa de Node 22+, npx (marked, com internet na primeira vez),
// google-chrome (ou CHROME=...), pdftotext (poppler) e, para o Word,
// LibreOffice (ou SOFFICE=...).
//
// O sumário é montado em duas passagens: a primeira gera o PDF com as
// páginas em branco, o pdftotext descobre onde cada título caiu, e a segunda
// gera o PDF final com os números certos.

import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { pathToFileURL } from "node:url";

const CHROME = process.env.CHROME ?? "google-chrome";
const SOFFICE = process.env.SOFFICE ?? "soffice";
const PASTA = "docs/entregas/Documentação Final";
const MD = path.join(PASTA, "Documentação Final.md");
const PDF = path.join(PASTA, "Documentação Final.pdf");
const DOCX = path.join(PASTA, "Documentação Final.docx");
const VERSAO = "v2.0";
const AZUL = "#1f5f99";

const CSS = `
@page {
  size: A4;
  margin: 24mm 20mm 22mm 25mm;
  @top-right { content: "Formandos – Projeto de Software"; font: 9pt "Liberation Serif", serif; color: #777; vertical-align: bottom; padding-bottom: 3mm; border-bottom: 0.6pt solid #bbb; }
  @bottom-center { content: "Formandos  |  ${VERSAO}  |  Página " counter(page); font: 9pt "Liberation Serif", serif; color: #777; }
}
@page :first { @top-right { content: none; border: 0; } @bottom-center { content: none; } }
* { box-sizing: border-box; }
html { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
body { font-family: "Liberation Serif", "Times New Roman", serif; font-size: 11.5pt; line-height: 1.45; color: #111; text-align: justify; hyphens: auto; }
h1, h2, h3, h4 { font-family: "Liberation Serif", serif; color: ${AZUL}; text-align: left; break-after: avoid; }
h1 { font-size: 20pt; margin: 0 0 12pt; break-before: page; }
h2 { font-size: 15pt; margin: 18pt 0 6pt; }
h3 { font-size: 12.5pt; margin: 14pt 0 4pt; }
h4 { font-size: 11.5pt; margin: 10pt 0 4pt; color: #333; }
p { margin: 0 0 7pt; orphans: 3; widows: 3; }
ul, ol { margin: 0 0 7pt; padding-left: 20pt; }
li { margin: 2pt 0; }
table { border-collapse: collapse; width: 100%; margin: 8pt 0 2pt; font-size: 10pt; line-height: 1.3; text-align: left; break-inside: auto; }
tr { break-inside: avoid; }
th { background: ${AZUL}; color: #fff; font-weight: bold; text-align: center; }
th, td { border: 0.8pt solid #9aa5b1; padding: 4pt 6pt; vertical-align: top; }
.ident td:first-child, .matriz td:first-child { background: #e8eef7; font-weight: bold; width: 32%; }
.legenda { text-align: center; font-style: italic; font-size: 10pt; color: #333; margin: 3pt 0 12pt; }
.entrega { font-size: 10.5pt; color: #555; border-left: 3pt solid ${AZUL}; padding: 2pt 8pt; margin: -4pt 0 12pt; text-align: left; }
code { font-family: "Liberation Mono", monospace; font-size: 9.5pt; background: #f1f3f6; padding: 0 2pt; }
pre { background: #f6f8fa; border: 0.8pt solid #d0d7de; padding: 8pt; font-size: 8.8pt; line-height: 1.3; white-space: pre-wrap; text-align: left; break-inside: avoid; }
pre code { background: none; padding: 0; }
blockquote { margin: 8pt 0; padding: 6pt 12pt; border-left: 4pt solid ${AZUL}; background: #eef3f9; }
blockquote p { margin: 0; }
a { color: ${AZUL}; text-decoration: none; }
hr { border: 0; border-top: 0.8pt solid #bbb; margin: 14pt 0; }

/* Capa */
.capa { height: 247mm; display: flex; flex-direction: column; align-items: center; text-align: center; break-after: page; }
.capa .inst { font-size: 15pt; font-weight: bold; margin-top: 6mm; }
.capa .curso { font-size: 12.5pt; margin-top: 2mm; }
.capa img { width: 88mm; margin: 8mm 0 6mm; }
.capa .produto { font-size: 34pt; letter-spacing: 1pt; margin-top: 4mm; }
.capa .tipo { font-size: 17pt; font-weight: bold; margin-top: 3mm; }
.capa .disc { font-size: 12pt; margin-top: 3mm; color: #333; }
.capa .equipe { margin-top: 10mm; font-size: 12.5pt; line-height: 1.55; }
.capa .equipe b { display: block; margin-bottom: 2mm; }
.capa .data { margin-top: 10mm; font-size: 12.5pt; }
.capa .versao { margin-top: 5mm; font-size: 12.5pt; }

/* Figuras (telas do produto) */
.figura { break-inside: avoid; margin: 10pt 0 6pt; text-align: center; }
.figura .tela { display: block; width: 100%; margin: 0 auto 2pt; border: 0.8pt solid #c5ccd6; }
.figura .tela.celular { width: 62mm; }

/* Páginas de abertura */
.controle { break-after: page; padding-top: 30mm; }
.titulo-solto { font-size: 20pt; color: ${AZUL}; font-weight: bold; margin: 0 0 12pt; text-align: left; }
.sumario { break-after: page; }
.sumario .linha { display: flex; align-items: baseline; text-align: left; margin: 0; line-height: 1.55; }
.sumario .linha .txt { white-space: nowrap; overflow: hidden; }
.sumario .linha .pontos { flex: 1; border-bottom: 1pt dotted #888; margin: 0 4pt; transform: translateY(-3pt); }
.sumario .n1 { font-weight: bold; margin-top: 5pt; }
.sumario .n2 { padding-left: 16pt; font-size: 10.5pt; }
.sumario .n3 { padding-left: 32pt; font-size: 10pt; }
`;

// O marked grava em arquivo (-o): pela saída padrão, documentos longos podem
// chegar cortados, porque o processo termina antes de esvaziar o pipe.
function marked(arquivo, tmp) {
  const saida = path.join(tmp, "corpo.html");
  execFileSync("npx", ["--yes", "marked@14", "--gfm", "-i", arquivo, "-o", saida], { stdio: "ignore" });
  return fs.readFileSync(saida, "utf8");
}

const limpar = (s) => s.replace(/<[^>]+>/g, "").replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">").trim();

// Dá id aos h1/h2 e devolve a lista de títulos para o sumário.
function marcarTitulos(html) {
  const titulos = [];
  let i = 0;
  const saida = html.replace(/<h([123])([^>]*)>([\s\S]*?)<\/h\1>/g, (_, nivel, attrs, texto) => {
    const id = `t${i++}`;
    titulos.push({ id, nivel: Number(nivel), texto: limpar(texto) });
    return `<h${nivel}${attrs} id="${id}">${texto}</h${nivel}>`;
  });
  return { saida, titulos };
}

function sumario(titulos, paginas) {
  const linhas = titulos.map((t, k) => {
    const pag = paginas ? String(paginas[k] ?? "") : "00";
    return `<p class="linha n${t.nivel}"><span class="txt">${t.texto}</span><span class="pontos"></span><span class="pag">${pag}</span></p>`;
  });
  return `<div class="sumario"><p class="titulo-solto">Sumário</p>${linhas.join("")}</div>`;
}

const normalizar = (s) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-zA-Z0-9]+/g, " ").trim().toLowerCase();

// Procura cada título no texto das páginas, em ordem, a partir do fim do sumário.
function acharPaginas(pdf, titulos) {
  const total = Number(/Pages:\s+(\d+)/.exec(execFileSync("pdfinfo", [pdf]).toString())[1]);
  const textos = [];
  for (let p = 1; p <= total; p++) {
    textos.push(normalizar(execFileSync("pdftotext", ["-f", String(p), "-l", String(p), "-layout", pdf, "-"]).toString()));
  }
  // O corpo começa na página cujo texto, depois do cabeçalho, abre com o primeiro título.
  const cabecalho = normalizar("Formandos – Projeto de Software");
  const primeiro = normalizar(titulos[0].texto);
  const inicioCorpo = textos.findIndex((t) => t.replace(cabecalho, "").trim().startsWith(primeiro));
  let p = Math.max(inicioCorpo, 0);
  return titulos.map((t) => {
    const alvo = normalizar(t.texto);
    for (let q = p; q < textos.length; q++) {
      if (textos[q].includes(alvo)) {
        p = q;
        return q + 1;
      }
    }
    return "";
  });
}

// O Chrome sem interface às vezes grava o PDF cortado no meio de um documento
// longo. Por isso cada impressão confere se o último título chegou ao PDF e
// tenta de novo, até 4 vezes.
function imprimir(html, saida, tmp, ultimoTitulo) {
  const arquivoHtml = path.join(tmp, "doc.html");
  fs.writeFileSync(arquivoHtml, html);
  const alvo = normalizar(ultimoTitulo);
  for (let tentativa = 1; tentativa <= 4; tentativa++) {
    execFileSync(CHROME, [
      "--headless=new",
      "--no-sandbox",
      "--disable-gpu",
      "--no-pdf-header-footer",
      "--allow-file-access-from-files",
      "--run-all-compositor-stages-before-draw",
      "--virtual-time-budget=15000",
      `--user-data-dir=${path.join(tmp, `perfil-${tentativa}`)}`,
      `--print-to-pdf=${path.resolve(saida)}`,
      pathToFileURL(arquivoHtml).href,
    ], { stdio: "ignore" });
    const texto = normalizar(execFileSync("pdftotext", [saida, "-"], { maxBuffer: 50 * 1024 * 1024 }).toString());
    // O título aparece uma vez no sumário e outra no corpo.
    if (texto.split(alvo).length - 1 >= 2) return;
    console.warn(`⚠️  PDF cortado na tentativa ${tentativa}; imprimindo de novo.`);
  }
  console.error("❌ O Chrome cortou o PDF nas 4 tentativas.");
  process.exit(1);
}

const base = pathToFileURL(path.resolve(PASTA) + "/").href;
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "docfinal-"));
const corpoBruto = marked(MD, tmp);
const [antes, depois] = corpoBruto.split("<!-- SUMARIO -->");
if (depois === undefined) {
  console.error("Falta o marcador <!-- SUMARIO --> no Markdown.");
  process.exit(1);
}
const { saida: corpo, titulos } = marcarTitulos(depois);
const pagina = (sum) => `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><base href="${base}"><title>Formandos – Documentação Final</title><style>${CSS}</style></head><body>${antes}${sum}${corpo}</body></html>`;

const ultimo = titulos.at(-1).texto;
imprimir(pagina(sumario(titulos, null)), PDF, tmp, ultimo);
const paginas = acharPaginas(PDF, titulos);
const html = pagina(sumario(titulos, paginas));
imprimir(html, PDF, tmp, ultimo);
const faltando = titulos.filter((_, k) => !paginas[k]).map((t) => t.texto);
if (faltando.length) console.warn(`⚠️  Títulos sem página no sumário: ${faltando.join(" · ")}`);
console.log(`✅ ${PDF} (${/Pages:\s+(\d+)/.exec(execFileSync("pdfinfo", [PDF]).toString())[1]} páginas)`);

if (!process.argv.includes("--sem-doc")) {
  // O LibreOffice não entende flexbox nem @page com margem; o Word sai com o
  // mesmo conteúdo e formatação simples.
  // A imagem vai embutida: o LibreOffice não segue o <base> do HTML.
  // O CSS também é outro, mais simples, que o importador do LibreOffice entende.
  const CSS_DOC = `
body { font-family: "Liberation Serif", "Times New Roman", serif; font-size: 11.5pt; line-height: 1.4; color: #111; }
h1, h2, h3, h4 { color: ${AZUL}; }
h1 { font-size: 20pt; page-break-before: always; }
h2 { font-size: 15pt; } h3 { font-size: 12.5pt; } h4 { font-size: 11.5pt; color: #333; }
p { margin: 0 0 6pt; text-align: justify; }
table { border-collapse: collapse; width: 100%; font-size: 10pt; }
th { background-color: ${AZUL}; color: #ffffff; text-align: left; }
th, td { border: 1px solid #9aa5b1; padding: 3pt 5pt; vertical-align: top; text-align: left; }
.legenda { text-align: center; font-style: italic; font-size: 10pt; }
.figura { text-align: center; }
.entrega { font-size: 10.5pt; color: #555555; border-left: 3pt solid ${AZUL}; padding-left: 6pt; }
.capa, .controle, .sumario { page-break-after: always; text-align: center; }
.controle, .sumario { text-align: left; }
.capa div { text-align: center; margin: 4pt 0; }
.capa .inst { font-size: 15pt; font-weight: bold; }
.capa .produto { font-size: 30pt; margin-top: 18pt; }
.capa .tipo { font-size: 17pt; font-weight: bold; }
.capa .equipe { margin-top: 24pt; }
.titulo-solto { font-size: 20pt; color: ${AZUL}; font-weight: bold; }
.sumario .linha { margin: 0; text-align: left; }
.sumario .n1 { font-weight: bold; margin-top: 4pt; }
.sumario .n2 { margin-left: 16pt; }
.sumario .n3 { margin-left: 32pt; }
.sumario .pontos::before { content: " · "; }
code { font-family: "Liberation Mono", monospace; font-size: 9.5pt; }
pre { font-family: "Liberation Mono", monospace; font-size: 8.5pt; background-color: #f6f8fa; border: 1px solid #d0d7de; padding: 6pt; }
blockquote { border-left: 4pt solid ${AZUL}; background-color: #eef3f9; padding: 6pt 10pt; }
`;
  // O importador só respeita quebra de página e borda de tabela escritas
  // direto no elemento. As páginas do sumário são as do PDF; no Word, saem.
  const quebra = `<p style="page-break-before: always"></p>`;
  const htmlDoc = html
    .replace(/<style>[\s\S]*?<\/style>/, `<style>${CSS_DOC}</style>`)
    .replace(/<span class="pontos"><\/span><span class="pag">[^<]*<\/span>/g, "")
    .replace(/<div class="(controle|sumario)">/g, `${quebra}<div class="$1">`)
    .replace(/<h1 /g, `${quebra}<h1 `)
    .replace(/<table>/g, `<table border="1" cellpadding="4" cellspacing="0" width="100%">`)
    .replace(/<img src="([^"]+\.png)"( class="([^"]*)")?/g, (_, arquivo, _c, classe = "") => {
      const dados = fs.readFileSync(path.join(PASTA, arquivo)).toString("base64");
      // Logotipo da capa 340 px; telas na largura da página; celular estreito.
      const largura = classe.includes("celular") ? 230 : classe.includes("tela") ? 600 : 340;
      return `<img width="${largura}" src="data:image/png;base64,${dados}"`;
    });
  const arquivoHtml = path.join(tmp, "Documentação Final.html");
  fs.writeFileSync(arquivoHtml, htmlDoc);
  execFileSync(SOFFICE, ["--headless", "--norestore", `-env:UserInstallation=file://${path.join(tmp, "lo")}`, "--convert-to", "docx:MS Word 2007 XML", "--outdir", tmp, arquivoHtml], { stdio: "ignore", timeout: 300000 });
  const gerado = path.join(tmp, "Documentação Final.docx");
  if (fs.existsSync(gerado)) {
    fs.copyFileSync(gerado, DOCX);
    console.log(`✅ ${DOCX}`);
  } else {
    console.error("❌ O LibreOffice não gerou o .docx");
  }
}
fs.rmSync(tmp, { recursive: true, force: true });
