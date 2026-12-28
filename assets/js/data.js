/* ============================================================================
 *  DADOS DO SITE OMSDO 2027
 *  --------------------------------------------------------------------------
 *  Este arquivo contém TODO o conteúdo dinâmico do site.
 *  Para editar o site, você normalmente só precisa mexer AQUI.
 *
 *  1) PROVAS  -> provas anteriores (aba "Como se Preparar")
 *  2) PREMIACOES -> alunos premiados (aba "Quem Somos > Premiados")
 *
 *  Depois de editar, basta fazer commit/push: o GitHub Pages atualiza sozinho.
 * ==========================================================================*/


/* ----------------------------------------------------------------------------
 * 1) PROVAS ANTERIORES
 * ----------------------------------------------------------------------------
 * Cada prova é um objeto:
 *   ano       -> número do ano (ex.: 2025, 2026)
 *   nivel     -> 1, 2 ou 3
 *   nivelNome -> texto exibido ("Nível 1", "Nível 2", "Nível 3")
 *   dia       -> "unico" | "1" | "2"   (usado para filtrar)
 *   diaNome   -> texto exibido ("Dia único", "1º Dia", "2º Dia")
 *   data      -> texto descritivo da data
 *   problemas -> quantidade de problemas daquela prova
 *   arquivo   -> caminho do PDF (já está em assets/pdfs/)
 *
 * Observação histórica (já tratada nos dados abaixo):
 *   - Em 2025, a OMSDO teve DIA ÚNICO para todos os níveis (5 problemas).
 *   - Em 2026, N2 e N3 passaram a ter 2 dias (3 problemas/dia); N1 seguiu único.
 *   - Em 2027 NÃO haverá prova do Nível 1.
 * --------------------------------------------------------------------------*/
const PROVAS = [
  // ---- Edição 2025 (dia único para todos os níveis) ----
  { ano: 2025, nivel: 1, nivelNome: "Nível 1", dia: "unico", diaNome: "Dia único", data: "8 de setembro de 2025", problemas: 5, arquivo: "assets/pdfs/OMSDO_2025_N1.pdf" },
  { ano: 2025, nivel: 2, nivelNome: "Nível 2", dia: "unico", diaNome: "Dia único", data: "8 de setembro de 2025", problemas: 5, arquivo: "assets/pdfs/OMSDO_2025_N2.pdf" },

  // ---- Edição 2026 ----
  { ano: 2026, nivel: 1, nivelNome: "Nível 1", dia: "unico", diaNome: "Dia único", data: "Julho de 2026", problemas: 5, arquivo: "assets/pdfs/OMSDO_2026_N1_Dia1.pdf" },
  { ano: 2026, nivel: 2, nivelNome: "Nível 2", dia: "1",     diaNome: "1º Dia",  data: "Julho de 2026", problemas: 3, arquivo: "assets/pdfs/OMSDO_2026_N2_Dia1.pdf" },
  { ano: 2026, nivel: 2, nivelNome: "Nível 2", dia: "2",     diaNome: "2º Dia",  data: "Julho de 2026", problemas: 3, arquivo: "assets/pdfs/OMSDO_2026_N2_Dia2.pdf" },
  { ano: 2026, nivel: 3, nivelNome: "Nível 3", dia: "1",     diaNome: "1º Dia",  data: "Julho de 2026", problemas: 3, arquivo: "assets/pdfs/OMSDO_2026_N3_Dia1.pdf" },
  { ano: 2026, nivel: 3, nivelNome: "Nível 3", dia: "2",     diaNome: "2º Dia",  data: "Julho de 2026", problemas: 3, arquivo: "assets/pdfs/OMSDO_2026_N3_Dia2.pdf" },

  // ---- Edição 2027 (adicione aqui as provas quando disponíveis) ----
  // Exemplo (descomente e ajuste quando os PDFs existirem):
  // { ano: 2027, nivel: 2, nivelNome: "Nível 2", dia: "1", diaNome: "1º Dia", data: "19 de agosto de 2027", problemas: 3, arquivo: "assets/pdfs/OMSDO_2027_N2_Dia1.pdf" },
  // { ano: 2027, nivel: 3, nivelNome: "Nível 3", dia: "2", diaNome: "2º Dia", data: "20 de agosto de 2027", problemas: 3, arquivo: "assets/pdfs/OMSDO_2027_N3_Dia2.pdf" },
];


/* ----------------------------------------------------------------------------
 * 2) ALUNOS PREMIADOS
 * ----------------------------------------------------------------------------
 * Para CADA ano e NÍVEL, há uma lista de alunos. Para adicionar um premiado:
 *   1. Copie um objeto { ... } dentro da lista do ano/nível correspondente.
 *   2. Preencha os campos:
 *        nome    -> nome do aluno
 *        cidade  -> cidade do aluno
 *        estado  -> sigla do estado (ex.: MT, SP, RJ)
 *        premio  -> "ouro" | "prata" | "bronze" | "menção honrosa"
 *        pontos  -> ARRAY com a nota de CADA problema (0 a 7).
 *                   A pontuação TOTAL é calculada automaticamente (soma).
 *
 * IMPORTANTE — quantidade de problemas por edição/nível:
 *   - 2025: todos os níveis tiveram 5 problemas  -> pontos: [p1, p2, p3, p4, p5]
 *   - 2026 Nível 1: 5 problemas                  -> pontos: [p1, p2, p3, p4, p5]
 *   - 2026 Nível 2 e 3: 6 problemas              -> pontos: [p1..p6]
 *
 * EXIBIÇÃO: em 2025 aparece SOMENTE a pontuação TOTAL (colunas por problema ocultas);
 * a partir de 2026 são exibidas as notas de CADA problema (P1, P2, ...).
 * (Os "pontos" de 2025 podem ser informados para registro, mas só o total é mostrado.)
 *
 * A ordenação é automática (maior pontuação geral primeiro).
 * As listas abaixo estão VAZIAS de propósito — preencha com os dados reais.
 * --------------------------------------------------------------------------*/
const PREMIACOES = [
  {
    ano: 2025,
    niveis: {
      1: [
        { nome: "José Antônio Cruz Neto", cidade: "Sem informação", estado: "ND", premio: "Ouro", pontos: [7, 7, 7, 7, 12] },
        { nome: "Nicollas Gabriel A. dos Santos", cidade: "São Luís", estado: "MA", premio: "Prata", pontos: [7, 7, 7, 7, 10] },
        { nome: "Vitor Oliveira Filho", cidade: "Sem informação", estado: "ND", premio: "Bronze", pontos: [5, 0, 0, 0, 0] },
      ],
      2: [
         { nome: "Paulo Henrique Pinheiro Tavares", cidade: "Fortaleza", estado: "CE", premio: "Ouro", pontos: [7, 7, 7, 7, 12] },
         { nome: "Maycon da Cruz Aires", cidade: "Sertãozinho", estado: "SP", premio: "Prata", pontos: [7, 7, 7, 7, 4] },
         { nome: "Tales Rodrigues Nonato Lima", cidade: "Petrolina", estado: "PE", premio: "Bronze", pontos: [7, 7, 7, 3, 0] },
      
      ],
      3: [
        // { nome: "Nome do Aluno", cidade: "Cuiabá", estado: "MT", premio: "ouro", pontos: [7, 7, 7, 7, 7] },
      ],
    },
  },
  {
    ano: 2026,
    niveis: {
      1: [
        // { nome: "Nome do Aluno", cidade: "Cuiabá", estado: "MT", premio: "ouro", pontos: [7, 7, 7, 7, 7] },
      ],
      2: [
        // { nome: "Nome do Aluno", cidade: "Cuiabá", estado: "MT", premio: "ouro", pontos: [7, 7, 7, 7, 7, 7] },
      ],
      3: [
        // { nome: "Nome do Aluno", cidade: "Cuiabá", estado: "MT", premio: "ouro", pontos: [7, 7, 7, 7, 7, 7] },
      ],
    },
  },
];
