# Layane Santos Nails Designer — Demonstração Comercial (Vantora Digital / Produção 03)

**Cliente:** Layane Santos (`@layanesantosnails`)  
**Localização confirmada:** Abadia — Uberaba, Minas Gerais  
**Agência:** Vantora Digital / Produção 03  
**Status:** Prévia gratuita demonstrativa autorizada (não publicada oficialmente — `noindex, nofollow`).

## Como visualizar localmente
Basta abrir `index.html` diretamente no navegador (ou servir a pasta com qualquer servidor HTTP estático). Não exige build, framework ou chaves de API.

## Estrutura do Projeto
- `index.html` — Landing page semântica com as 9 seções do briefing + Barra Demonstrativa Recolhível Vantora Digital.
- `scripts/config.js` — Configuração centralizada de dados da cliente e campos reservados para publicação definitiva.
- `scripts/main.js` — Controles demonstrativos Vantora (simulador 390 px, seletor de paleta, modo/troca local de fotos, simulação de WhatsApp, modo limpo), drawer móvel acessível, lightbox do portfólio e scroll reveal com `prefers-reduced-motion`.
- `styles/tokens.css` — Tokens semânticos, 3 variações tonais da identidade branco/dourado/bege e métricas de fallback tipográfico.
- `styles/base.css` — Reset acessível, foco visível, `scroll-padding-top` dinâmico e animações composite-only.
- `styles/components.css` — Barra Vantora, simulador mobile, botões, header, drawer, lightbox e modal demonstrativo.
- `styles/sections.css` — Composição editorial assimétrica das 9 seções e rodapé com nota demonstrativa.
- `assets/images/` — 8 imagens editoriais demonstrativas (`864×1152`), todas sinalizadas como ilustrativas até o envio das fotos autorais da cliente.
- `docs/` — Registros empresariais V18.2 (`BRIEFING.md`, `DESIGN_SYSTEM.md`, `FONTES_E_EVIDENCIAS.md`, `TESTES.md`, `PENDENCIAS.md`, `HANDOFF.md`, `CHANGELOG.md`, `ESTADO_ATUAL_OPERACIONAL.md`, `sync_events.jsonl`, `sync_events.csv`).
