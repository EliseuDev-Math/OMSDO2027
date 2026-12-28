# OMSDO 2027

Site oficial da **OMSDO — Olimpíada de Matemática dos Soladores de Olimpíadas** (3ª edição, 2027).

Site estático (HTML + CSS + JavaScript) publicado automaticamente no **GitHub Pages**
via o workflow em `.github/workflows/pages.yml`.

## Conteúdo do site

- **Início** — propósito da olimpíada e formato (2 dias, 3 problemas/dia, 4h30/dia),
  espelhado na OBM (níveis 2 e 3).
- **Informações Gerais**
  - *Regulamento* — adaptado de 2026 para 2027 (sem Nível 1; calendário atualizado);
    disponível na tela e para download em PDF.
  - *Como Participar* — inscrição gratuita via Google Forms (placeholder até 10/01/2027).
  - *Calendário* — inscrições (10/01–07/05), provas (19 e 20/08, 13h–18h Brasília),
    revisão (07/11) e resultado final (14/11, 19h Brasília).
- **Como se Preparar** — arquivo de provas anteriores com filtro por ano, nível e dia;
  PDFs para download.
- **Quem Somos** — história da iniciativa e tabela de premiados por edição/nível.

## Onde editar o conteúdo

Quase tudo fica em poucos arquivos, pensando em edição incremental:

| O que editar | Arquivo |
| --- | --- |
| Provas anteriores e lista de premiados | `assets/js/data.js` |
| Texto do regulamento (e geração do PDF) | `scripts/build_regulamento.py` |
| Layout, cores e responsividade | `assets/css/style.css` |
| Navegação, filtros e tabelas | `assets/js/app.js` |

### Adicionar alunos premiados
Edite o objeto `PREMIACOES` em `assets/js/data.js` (há comentários explicando cada campo:
nome, cidade, estado, prêmio e pontuação por problema). A ordenação e a tabela são geradas
automaticamente. Em 2025 aparece apenas a pontuação total; a partir de 2026, as notas de
cada problema também são exibidas.

### Alterar o regulamento
Edite `scripts/build_regulamento.py` e rode `python3 scripts/build_regulamento.py`
(instale `reportlab` se necessário). Isso regenera `assets/js/regulamento.js` e
`assets/pdfs/Regulamento_OMSDO_2027.pdf` a partir de uma única fonte.

## Testes locais (opcional)

```bash
npm install      # instala jsdom para os testes
npm test         # valida renderização, filtros e tabela de premiados
```

## Publicação (GitHub Pages)

O deploy é feito pelo workflow `.github/workflows/pages.yml` (GitHub Actions).

**Passo único (feito uma vez, pelo dono do repositório):**
1. No repositório, abra **Settings → Pages → Build and deployment**.
2. Em **Source**, selecione **GitHub Actions**.

A partir daí, qualquer push para `main` (ou para a branch desta edição) dispara o
deploy automaticamente. Para forçar um novo deploy após habilitar o Pages, basta
reexecutar o último *workflow run* ou fazer um novo push.
