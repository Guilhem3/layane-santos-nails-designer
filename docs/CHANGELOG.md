# CHANGELOG — Layane Santos Nails Designer

## [0.2.0-demo] — 2026-12-22
### Adicionado (Padrão Vantora Digital / Produção 03)
- Adicionada a **Barra Demonstrativa Recolhível (`Vantora Digital / Produção 03`)** no mesmo padrão das demonstrações `Studio Malu Bertinoti (Produção 01)` e `Dra. Giovanna Riechelmann (Produção 02)`, harmonizada com a paleta editorial Ébano/Dourado/Champagne/Marfim da cliente.
- Adicionado simulador de celular (`390 px`) no computador (`Simular celular`), modo limpo (`Ver limpa` + botão flutuante `Modo Prévia • Vantora`) e painel **Itens em aprovação (3)** com:
  1. Seletor de variação tonal dentro da identidade branco/dourado/bege (`Marfim & Dourado`, `Champagne Quente`, `Branco Galeria`).
  2. Alternância entre fotografias editoriais demonstrativas e molduras neutras reservadas, além de upload local temporário (`Testar foto` / `Trocar` / `Restaurar`) em todos os 8 espaços de imagem.
  3. Alternância de canal de agendamento entre `Instagram oficial (@layanesantosnails)` (padrão ativo) e `Simular WhatsApp oficial` (com modal acessível sem telefone fictício).
- Adicionado arquivo centralizado `scripts/config.js` com campos reservados para WhatsApp oficial, endereço completo e horários após aprovação da cliente.
- Adicionada nota demonstrativa discreta `Vantora Digital / Produção 03 — Prévia Gratuita Demonstrativa (Site de Teste)` no rodapé e `<meta name="robots" content="noindex, nofollow">` para impedir indexação antes da aprovação.

### Corrigido e Refinado (Skills de Design, Performance & Layout Shift)
- Sincronização dinâmica da altura da barra demonstrativa (`--demo-bar-height`) com `.site-header`, `scroll-padding-top` e `scroll-margin-top` para garantir `focus-not-obscured` (WCAG 2.2 AA).
- Ajustado `--text-muted` para `#6C5742`, elevando o contraste para `6,42:1` em `#FAF8F3` e `5,95:1` em `#F4EFE6`.
- Aplicadas curvas e tempos assimétricos de entrada/saída em modais e drawer (`240–260ms` entrada / `180ms` saída) e stagger não uniforme (`0/50/90/120ms`) nos itens do portfólio.
- Removido filete lateral de 15 px detectado na revisão visual (`scrollbar-gutter: stable`) e implementada compensação dinâmica de scrollbar ao abrir modais/drawers.
- Validado em 6 resoluções + Slow 4G com cache desativado (`LCP 140 ms` local / `2.172 ms` Slow 4G mobile; `CLS 0,00053–0,00087`; `0` erros).

## [0.1.1-demo] — 2026-12-22
### Corrigido e Otimizado
- Eliminado bloqueio de renderização das fontes Google Fonts (`preload` não bloqueante + `<noscript>`) e adicionado preload de `assets/images/hero.jpg` com `fetchpriority="high"`.
- Adicionados `@font-face` de fallback ajustados (`Cormorant Fallback` e `Manrope Fallback`) e atributo `inert` no drawer móvel e lightbox.
- Corrigido alinhamento de `.service-item__body` (`align-items: flex-start`) e altura do lightbox em `768 px`.

## [0.1.0-demo] — 2026-12-22
### Adicionado
- Estrutura completa da landing page editorial com as 9 seções previstas no briefing, design system modular em CSS, 8 imagens demonstrativas otimizadas e documentação local V18.2 em `docs/`.
