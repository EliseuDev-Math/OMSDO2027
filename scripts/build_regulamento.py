#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Gera, a partir de UMA única fonte de dados:
  1) assets/js/regulamento.js   -> window.REGULAMENTO = [...]  (usado pelo site)
  2) assets/pdfs/Regulamento_OMSDO_2027.pdf  -> PDF oficial para download

Adaptações em relação ao regulamento de 2026:
  - "2ª" -> "3ª" e todo "2026" -> "2027"
  - Removido o Nível 1 (N1) de participação, estrutura e pontuação
  - Anexo I: removido o conteúdo programático do Nível 1
  - Anexo II: calendário de 2027 (inscrições 10/01 a 07/05; provas 19 e 20/08)
"""
import json
import os
import html

BASE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

REGULAMENTO = [
    {"tipo": "titulo", "texto": "3ª Olimpíada de Matemática dos Soladores de Olimpíadas (OMSDO) – 2027"},
    {"tipo": "subtitulo", "texto": "Regulamento"},

    {"tipo": "secao", "texto": "Disposições Gerais"},
    {"tipo": "artigo", "num": "Art. 1º",
     "texto": "A 3ª Olimpíada de Matemática dos Soladores de Olimpíadas (OMSDO) – 2027 é uma olimpíada livre, de abrangência nacional, destinada a estudantes regularmente matriculados no Ensino Fundamental e no Ensino Médio, organizada de forma independente, com caráter educacional, científico e formativo."},
    {"tipo": "artigo", "num": "Art. 2º",
     "texto": "A OMSDO tem como referência estrutural, conceitual e avaliativa o formato da Olimpíada Brasileira de Matemática (OBM), respeitando-se as adaptações descritas neste regulamento."},
    {"tipo": "artigo", "num": "Art. 3º",
     "texto": "A participação na OMSDO implica a aceitação integral e irrestrita de todas as disposições deste regulamento."},

    {"tipo": "secao", "texto": "Objetivos"},
    {"tipo": "artigo", "num": "Art. 4º",
     "texto": "São objetivos da OMSDO:\nI – Estimular o estudo profundo, rigoroso e criativo da Matemática;\nII – Desenvolver o raciocínio lógico, a capacidade de argumentação e a escrita matemática formal;\nIII – Incentivar a resolução de problemas desafiadores de caráter olímpico;\nIV – Identificar e valorizar talentos matemáticos em diferentes níveis escolares;\nV – Promover uma cultura de excelência, honestidade intelectual e criatividade na resolução de problemas."},

    {"tipo": "secao", "texto": "Níveis de Participação e Fases"},
    {"tipo": "artigo", "num": "Art. 5º",
     "texto": "A OMSDO é composta por fase única, dividida em dois níveis de participação:\nI – Nível 2 (N2): estudantes do 8º e 9º anos do Ensino Fundamental;\nII – Nível 3 (N3): estudantes do Ensino Médio.\nParágrafo único. É vedada a inscrição em nível inferior ao correspondente à série cursada pelo participante."},

    {"tipo": "secao", "texto": "Requisitos para Participação e Inscrição"},
    {"tipo": "artigo", "num": "Art. 6º",
     "texto": "Poderão participar da OMSDO estudantes que:\nI – Estejam regularmente matriculados em instituição de ensino pública ou privada;\nII – Realizem a inscrição dentro do prazo estabelecido pela organização;\nIII – Cumpram todas as exigências deste regulamento."},
    {"tipo": "artigo", "num": "Art. 7º",
     "texto": "A inscrição será individual, gratuita, e realizada exclusivamente por meio dos canais oficiais da OMSDO."},
    {"tipo": "artigo", "num": "Art. 8º",
     "texto": "Não há limite máximo de participantes por escola, instituição ou região."},

    {"tipo": "secao", "texto": "Estrutura e Local de Realização das Provas"},
    {"tipo": "artigo", "num": "Art. 9º",
     "texto": "As provas da OMSDO serão realizadas em formato presencial ou remoto, conforme definido em edital específico, respeitando-se rigorosamente os tempos e formatos estabelecidos neste regulamento."},
    {"tipo": "artigo", "num": "Art. 10.",
     "texto": "A estrutura das provas será a seguinte:\nI – Níveis 2 (N2) e 3 (N3): Duração de 4 (quatro) horas e 30 (trinta) minutos por dia; realização em dois dias consecutivos; número de problemas: 3 (três) problemas por dia, totalizando 6 (seis) problemas."},
    {"tipo": "artigo", "num": "Art. 11.",
     "texto": "Os problemas deverão ser resolvidos com justificativas completas, sendo vedado o uso de qualquer material de consulta, salvo se expressamente autorizado pela organização."},

    {"tipo": "secao", "texto": "Elaboração das Provas e Responsabilidade das Bancas"},
    {"tipo": "artigo", "num": "Art. 12.",
     "texto": "As provas da OMSDO serão elaboradas por uma Banca de Problemas, composta por membros convidados pela organização, com experiência em matemática olímpica."},
    {"tipo": "artigo", "num": "Art. 13.",
     "texto": "A correção será realizada por uma Banca de Correção, independente da Banca de Problemas, seguindo critérios objetivos e padronizados, compatíveis com o modelo da OBM."},
    {"tipo": "artigo", "num": "Art. 14.",
     "texto": "As decisões das bancas são soberanas e irrecorríveis."},

    {"tipo": "secao", "texto": "Pontuação da Fase Única e Critérios para a Premiação"},
    {"tipo": "artigo", "num": "Art. 15.",
     "texto": "Cada problema será avaliado em escala inteira de 0 (zero) a 7 (sete) pontos, conforme os critérios usuais de olimpíadas matemáticas."},
    {"tipo": "artigo", "num": "Art. 16.",
     "texto": "A pontuação máxima possível será:\nI – Níveis 2 e 3: 42 pontos."},
    {"tipo": "artigo", "num": "Art. 17.",
     "texto": "A classificação final será determinada pela soma das pontuações obtidas em todos os problemas.\nParágrafo único. Em caso de empate, poderão ser utilizados critérios técnicos definidos pela banca, incluindo análise qualitativa das soluções."},

    {"tipo": "secao", "texto": "Prêmios"},
    {"tipo": "artigo", "num": "Art. 18.",
     "texto": "A OMSDO não concederá premiação física ou financeira."},
    {"tipo": "artigo", "num": "Art. 19.",
     "texto": "Serão concedidos certificados digitais de:\nI – Participação (a todos os inscritos que realizarem a prova);\nII – Menção Honrosa;\nIII – Medalha de Bronze;\nIV – Medalha de Prata;\nV – Medalha de Ouro."},
    {"tipo": "artigo", "num": "Art. 20.",
     "texto": "Além das certificações, serão concedidos os seguintes prêmios especiais:\nI – Prêmio Aura: concedido ao participante classificado em 1º lugar absoluto de cada nível;\nII – Prêmio Solador: concedido ao participante que apresentar a solução mais criativa, elegante ou inovadora entre todos os níveis, a critério da banca.\nParágrafo único. Os prêmios Aura e Solador consistem em distinções honoríficas, registradas em certificado digital específico."},

    {"tipo": "secao", "texto": "Premiação"},
    {"tipo": "artigo", "num": "Art. 21.",
     "texto": "As faixas de premiação (menção honrosa, bronze, prata e ouro) serão definidas pela organização com base no desempenho global dos participantes, respeitando critérios de excelência e equilíbrio entre os níveis."},
    {"tipo": "artigo", "num": "Art. 22.",
     "texto": "Os certificados digitais serão disponibilizados em plataforma oficial da OMSDO, em data previamente divulgada."},

    {"tipo": "secao", "texto": "Responsabilidades Finais"},
    {"tipo": "artigo", "num": "Art. 23.",
     "texto": "É de responsabilidade do participante:\nI – Garantir a veracidade das informações fornecidas na inscrição;\nII – Cumprir rigorosamente os horários e normas da prova;\nIII – Zelar pela ética, honestidade e autoria das soluções apresentadas."},
    {"tipo": "artigo", "num": "Art. 24.",
     "texto": "Casos de fraude, plágio ou descumprimento deste regulamento implicarão desclassificação imediata, sem direito a certificação."},

    {"tipo": "secao", "texto": "Considerações Finais"},
    {"tipo": "artigo", "num": "Art. 25.",
     "texto": "A organização da OMSDO reserva-se o direito de resolver casos omissos e situações excepcionais não previstas neste regulamento."},
    {"tipo": "artigo", "num": "Art. 26.",
     "texto": "Este regulamento entra em vigor na data de sua publicação."},

    {"tipo": "secao", "texto": "Anexos"},
    {"tipo": "artigo", "num": "Anexo I",
     "texto": "Conteúdos Programáticos por Nível.\nOrganização baseada nas Planilhas Autoavaliativas Oficiais da OMSDO (Níveis 2 e 3)."},

    {"tipo": "anexo_nivel", "nivel": "OLIMPÍADA DE MATEMÁTICA – NÍVEL 2",
     "prereq": "Pré-requisito: domínio completo dos assuntos do Nível 1.",
     "categorias": [
         {"nome": "Álgebra", "itens": [
             "Álgebra Básica", "Produtos Notáveis", "Equações do 2º Grau", "Algarismos",
             "Somas de Newton", "Desigualdades"]},
         {"nome": "Geometria", "itens": [
             "Polígonos", "Semelhança de Triângulos", "Base Média", "Áreas",
             "Ângulos na Circunferência", "Quadriláteros Inscritíveis", "Incentro", "Circuncentro",
             "Exincentro", "Ortocentro", "Colinearidade", "Teorema de Menelaus", "Lei dos Senos",
             "Simetria", "Rotações", "Desigualdades Geométricas", "Máximos e Mínimos em Geometria"]},
         {"nome": "Teoria dos Números", "itens": [
             "Divisibilidade", "Indução", "Teorema Fundamental da Aritmética", "Máximo Divisor Comum",
             "Mínimo Múltiplo Comum", "Aritmética Modular", "Pequeno Teorema de Fermat",
             "Equações Diofantinas", "Função φ de Euler", "Bases", "Função Parte Inteira",
             "Teoria Combinatória dos Números"]},
         {"nome": "Combinatória", "itens": [
             "Paridade", "Contagem", "Princípio das Casas dos Pombos", "Jogos", "Invariantes",
             "Princípio do Elemento Extremo", "Combinações Completas", "Geometria Combinatória"]},
     ]},

    {"tipo": "anexo_nivel", "nivel": "OLIMPÍADA DE MATEMÁTICA – NÍVEL 3",
     "prereq": "Pré-requisito: domínio completo dos assuntos do Nível 2.",
     "categorias": [
         {"nome": "Álgebra", "itens": [
             "Conjuntos Numéricos", "Progressão Aritmética", "Somatórios e Produtórios",
             "Desigualdade das Médias", "Máximos e Mínimos", "Equações Funcionais",
             "Inequações Funcionais", "Polinômios", "Desigualdade das Médias Potenciais",
             "Somatórios Simétricos e Somatórios Cíclicos", "Desigualdade de Muirhead (Bunching)",
             "Teorema do Valor Intermediário"]},
         {"nome": "Geometria", "itens": [
             "Potência de Ponto", "Teorema de Ceva", "Reta de Euler", "Centro de Massa em Geometria",
             "Triângulo Pedal", "Geometria Analítica", "Geometria Projetiva", "Teorema de Brianchon",
             "Circunferência dos Nove Pontos", "Homotetia"]},
         {"nome": "Teoria dos Números", "itens": [
             "Princípio da Boa Ordenação", "Inverso Modular", "Teorema de Euler–Fermat",
             "Teorema Chinês dos Restos", "Ordem", "Resíduos Quadráticos", "Funções Multiplicativas",
             "Equação de Pell", "Lema do Levantamento do Expoente (LTE)"]},
         {"nome": "Combinatória", "itens": [
             "Bijeções", "Contagem Dupla", "Contagem com Recursão", "Máximos e Mínimos em Combinatória",
             "Grafos", "Teorema de Turán", "Continuidade Discreta"]},
     ]},

    {"tipo": "secao", "texto": "Anexo II – Calendário Oficial da OMSDO 2027"},
    {"tipo": "artigo", "num": "Inscrições",
     "texto": "Período de Inscrições: de 10 de janeiro de 2027 até 7 de maio de 2027."},
    {"tipo": "artigo", "num": "Provas",
     "texto": "Data das Provas:\n19 de agosto de 2027\n• Primeiro dia de prova dos Níveis 2 e 3;\n• Horário: das 13h00 às 18h00 (Horário de Brasília), compreendendo o tempo de prova e o tempo para envio das soluções.\n20 de agosto de 2027\n• Segundo dia de prova dos Níveis 2 e 3;\n• Horário: das 13h00 às 18h00 (Horário de Brasília), compreendendo o tempo de prova e o tempo para envio das soluções."},

    {"tipo": "assinatura", "texto": "Mato Grosso, 1º de janeiro de 2027."},
]


def gerar_js():
    out = os.path.join(BASE, "assets", "js", "regulamento.js")
    with open(out, "w", encoding="utf-8") as f:
        f.write("// Gerado automaticamente por scripts/build_regulamento.py\n")
        f.write("// NÃO edite à mão: para alterar o regulamento, edite o script e rode:\n")
        f.write("//   python3 scripts/build_regulamento.py\n")
        f.write("window.REGULAMENTO = ")
        f.write(json.dumps(REGULAMENTO, ensure_ascii=False, indent=2))
        f.write(";\n")
    print("JS  ->", out)


def gerar_pdf():
    from reportlab.lib.pagesizes import A4
    from reportlab.lib.units import cm
    from reportlab.lib.enums import TA_CENTER, TA_JUSTIFY
    from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
    from reportlab.platypus import (SimpleDocTemplate, Paragraph, Spacer,
                                    ListFlowable, ListItem)

    out = os.path.join(BASE, "assets", "pdfs", "Regulamento_OMSDO_2027.pdf")
    doc = SimpleDocTemplate(out, pagesize=A4,
                            leftMargin=2.2 * cm, rightMargin=2.2 * cm,
                            topMargin=2.2 * cm, bottomMargin=2.2 * cm,
                            title="Regulamento OMSDO 2027",
                            author="OMSDO")

    ss = getSampleStyleSheet()
    h_title = ParagraphStyle("h_title", parent=ss["Title"], fontSize=15, leading=19,
                             alignment=TA_CENTER, spaceAfter=2, textColor="#14224a")
    h_sub = ParagraphStyle("h_sub", parent=ss["Normal"], fontSize=11, leading=14,
                           alignment=TA_CENTER, spaceAfter=10, textColor="#555")
    h_sec = ParagraphStyle("h_sec", parent=ss["Heading2"], fontSize=12.5, leading=15,
                           spaceBefore=10, spaceAfter=4, textColor="#14224a")
    body = ParagraphStyle("body", parent=ss["BodyText"], fontSize=10.3, leading=14,
                          alignment=TA_JUSTIFY, spaceAfter=4)
    small = ParagraphStyle("small", parent=ss["BodyText"], fontSize=9.5, leading=13,
                           alignment=TA_CENTER, textColor="#444")
    cat = ParagraphStyle("cat", parent=body, spaceBefore=4, spaceAfter=1,
                         fontName="Helvetica-Bold")

    def esc(t):
        return html.escape(t, quote=False).replace("\n", "<br/>")

    story = []
    for b in REGULAMENTO:
        t = b.get("texto", "")
        if b["tipo"] == "titulo":
            story.append(Paragraph(esc(t), h_title))
        elif b["tipo"] == "subtitulo":
            story.append(Paragraph(esc(t), h_sub))
        elif b["tipo"] == "secao":
            story.append(Paragraph(esc(t), h_sec))
        elif b["tipo"] == "artigo":
            txt = "<b>%s</b> %s" % (esc(b["num"]), esc(t))
            story.append(Paragraph(txt, body))
        elif b["tipo"] == "anexo_nivel":
            story.append(Paragraph(esc(t), h_sec))
            story.append(Paragraph("<i>%s</i>" % esc(b["prereq"]), small))
            for c in b["categorias"]:
                story.append(Paragraph(esc(c["nome"]), cat))
                items = [ListItem(Paragraph(esc(i), body), leftIndent=10) for i in c["itens"]]
                story.append(ListFlowable(items, bulletType="bullet", start="•",
                                          leftIndent=14, bulletFontSize=8))
        elif b["tipo"] == "assinatura":
            story.append(Spacer(1, 10))
            story.append(Paragraph(esc(t), small))
        story.append(Spacer(1, 1))

    doc.build(story)
    print("PDF ->", out)


if __name__ == "__main__":
    gerar_js()
    gerar_pdf()
