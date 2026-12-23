# FONTES E EVIDÊNCIAS — Layane Santos Nails Designer

**Timestamp UTC:** `2026-12-22T22:41:00Z`  
**Skill principal aplicada:** `prospeccao-sites` — Skill V18.2 Multiplataforma (`SKILL.md` + `INFRAESTRUTURA.md`)

## 1. Dados Confirmados (Fonte: Briefing da Cliente)
- **Nome profissional:** Layane Santos
- **Marca:** Layane Santos Nails Designer
- **Instagram oficial:** `https://www.instagram.com/layanesantosnails/` (`@layanesantosnails`)
- **Localização confirmada:** Abadia — Uberaba, Minas Gerais
- **Serviços confirmados:** Alongamentos e Manicure
- **Posicionamento confirmado:** Especialista em unhas impecáveis
- **Paleta base:** Marfim (`#FAF8F3`), Champagne (`#E8DCC9`), Dourado (`#B59A60`), Bronze (`#79634D`), Ébano (`#211D19`)

## 2. Origem dos Ativos Visuais
- **Fotografias demonstrativas (`assets/images/*.jpg`):** 8 imagens editoriais (`864×1152`, proporção `3:4`), otimizadas entre `98 KB` e `156 KB`.
- **Transparência comercial:** todas as fotografias exibem legenda explícita identificando-as como `Imagem demonstrativa` ou `Espaço reservado para fotografia oficial de Layane Santos`. Nenhuma imagem de terceiros ou gerada foi apresentada como trabalho autoral da profissional.

## 3. Inventário de Skills Obrigatórias (Classificação V18.2)

| Dependência | Origem / Localização verificada | Classificação V18 | Evidência real de leitura/aplicação | Limitações registradas |
| --- | --- | --- | --- | --- |
| Skill principal V18.2 (`prospeccao-sites` + `INFRAESTRUTURA.md`) | `C:\Users\santo\Downloads\Skill_Multiplataforma_V18_2 (3)\prospeccao-sites\` e `C:\Users\santo\.gemini\config\skills\prospeccao-sites\` | `NATIVA_VERIFICADA` | `SKILL.md` e `INFRAESTRUTURA.md` lidos integralmente; política de compatibilidade V18 e exportação offline (`JSONL`/`CSV` + `docs/`) aplicadas. | Integrações externas Google Drive e CRM não conectadas neste ambiente. |
| `caveman` | `C:\Users\santo\.gemini\config\skills\caveman\SKILL.md` | `NATIVA_VERIFICADA` | `SKILL.md` lido e aplicado na comunicação concisa em chat, preservando linguagem natural nos textos do site e documentos finais (conforme V11). | Cobertura em chats independentes depende de configuração global do host. |
| `find-skills` | `C:\Users\santo\.gemini\config\skills\find-skills\SKILL.md` | `NATIVA_VERIFICADA` | `SKILL.md` lido; triagem executada sem instalar dependências externas não autorizadas. | Nenhuma nova instalação necessária para esta entrega. |
| `grill-me` / `grilling` | `C:\Users\santo\.gemini\config\skills\grill-me\SKILL.md` e `grilling\SKILL.md` | `NATIVA_VERIFICADA` | Ambos lidos; `grill-me` confirmado como wrapper de `grilling`; decisões reversíveis resolvidas autonomamente conforme seção 12 do briefing e pendências reais documentadas. | Sem bloqueio de escopo; perguntas de versão definitiva registradas em `PENDENCIAS.md`. |
| `design-taste-frontend` (Taste Skill 2.6) | `C:\Users\santo\.gemini\config\skills\design-taste-frontend\SKILL.md` | `NATIVA_VERIFICADA` | `SKILL.md` lido e aplicado na direção editorial assimétrica, tipografia, espaço negativo e eliminação de padrões genéricos de IA. | Fluxo de layout aplicado diretamente sobre a identidade e paleta confirmadas no briefing. |
| `emil-design-eng` (+ performance/layout shift) | `C:\Users\santo\.gemini\config\skills\emil-design-eng\SKILL.md` | `NATIVA_VERIFICADA` | `SKILL.md` lido e aplicado (`--ease-out`, `:active scale(0.97)`, `@media (hover: hover) and (pointer: fine)`, `prefers-reduced-motion`, sem `transition: all`). | — |
| `ui-ux-pro-max` | `C:\Users\santo\.gemini\config\skills\ui-ux-pro-max\SKILL.md` + `scripts/search.py` | `NATIVA_VERIFICADA` | `SKILL.md` lido e script executado com sucesso (`python scripts/search.py "luxury beauty salon nail designer editorial" --design-system -p "Layane Santos Nails Designer"`). | Paleta e fontes oficiais do briefing prevaleceram sobre sugestão genérica do gerador. |
| `web-design-guidelines` (Vercel Agent Skills) | `C:\Users\santo\.gemini\config\skills\web-design-guidelines\SKILL.md` + `references/command.md` | `NATIVA_VERIFICADA` | Diretrizes completas lidas e auditadas no código (skip-link, `inert`, `:focus-visible`, `scroll-margin-top`, `width`/`height` explícitos, `translate="no"`, alvos `>=44px`). | `react-best-practices` / `composition-patterns` classificadas como `NAO_APLICAVEL` (stack HTML/CSS/JS puro). |
| `awesome-copilot` | Catálogo oficial `https://awesome-copilot.github.com/` | `CONTEXTUAL_APLICADA` | Diretrizes oficiais de acessibilidade (`a11y.instructions.md`, WCAG 2.2 AA) e estilo HTML/CSS consultadas via web e aplicadas; nenhuma instalação remota executada sem autorização. | Sem plugin Copilot CLI instalado localmente. |
| `superpowers` (`verification-before-completion` e correlatas) | `C:\Users\santo\.gemini\config\skills\verification-before-completion\SKILL.md` | `PARCIAL` | `verification-before-completion` lida e aplicada rigorosamente (evidência real antes de qualquer afirmação). | Coleção completa `obra/superpowers` disponível apenas via skills individuais instaladas localmente. |
| `playwright`, `web-design-reviewer`, `taste-copywriting` | `C:\Users\santo\.gemini\config\skills\{playwright,web-design-reviewer,taste-copywriting}\SKILL.md` | `NATIVA_VERIFICADA` | Lidas e aplicadas com execução real via Python Playwright + Microsoft Edge headless nos 6 viewports obrigatórios. | Lighthouse CLI não instalado localmente; métricas Core Web Vitals medidas diretamente via `PerformanceObserver` no Chromium/Edge. |
| Integrações Google Drive / CRM | — | `INDISPONIVEL` | Pasta e sincronização não simuladas; exportação completa gerada em `docs/` (`Markdown` + `sync_events.jsonl` + `sync_events.csv`). | Requer conector/plugin Google Drive e acesso ao CRM para sincronização definitiva. |
