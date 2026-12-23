# TESTES — Layane Santos Nails Designer (Vantora Digital / Produção 03)

**Data/Hora UTC:** `2026-12-22T22:55:12Z`  
**Ambiente real executado:** Servidor HTTP local (`127.0.0.1`) + **Python Playwright** com **Microsoft Edge (`msedge` Chromium headless)** e inspeção visual direta das capturas de tela em desktop, mobile, drawer demonstrativo, simulador 390 px, visão limpa e modal de simulação.

## 1. Resoluções Obrigatórias Testadas (Playwright)

| Resolução | `innerWidth` | `scrollWidth` | Overflow | Largura Barra Demo | Altura Header | Imagens Carregadas | H1 (`Cormorant`) | Body (`Manrope`) | Status |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `375×812` | `375 px` | `375 px` | `0 px` | `375 px` | `77 px` | `8 / 8` | `44px` | `16px` | Aprovado |
| `390×844` | `390 px` | `390 px` | `0 px` | `390 px` | `77 px` | `8 / 8` | `44.46px` | `16px` | Aprovado |
| `768×1024` | `768 px` | `768 px` | `0 px` | `768 px` | `77 px` | `8 / 8` | `57.312px` | `16px` | Aprovado |
| `1024×768` | `1024 px` | `1024 px` | `0 px` | `1024 px` | `77 px` | `8 / 8` | `66.016px` | `16px` | Aprovado |
| `1440×900` | `1440 px` | `1440 px` | `0 px` | `1440 px` | `77 px` | `8 / 8` | `80px` | `16px` | Aprovado |
| `1920×1080` | `1920 px` | `1920 px` | `0 px` | `1920 px` | `77 px` | `8 / 8` | `80px` | `16px` | Aprovado |

## 2. Core Web Vitals (Medição Real via `PerformanceObserver` — Cache Frio & Slow 4G)

| Cenário | LCP | FCP | CLS | `DOMContentLoaded` | Meta do Briefing | Status |
| --- | --- | --- | --- | --- | --- | --- |
| Desktop `1440×900` (rede local) | **`140 ms`** | `140 ms` | **`0,00087`** | `109 ms` | LCP ≤ 2.500 ms; CLS ≤ 0,1 | Aprovado |
| Mobile `390×844` (Slow 4G + 4× CPU + cache desativado) | **`2.172 ms`** | `2.024 ms` | **`0,00053`** | `2.094 ms` | LCP ≤ 2.500 ms; CLS ≤ 0,1 | Aprovado |
| Desktop `1440×900` (Slow 4G + cache desativado) | **`2.120 ms`** | `1.668 ms` | **`0,00047`** | `2.078 ms` | LCP ≤ 2.500 ms; CLS ≤ 0,1 | Aprovado |

## 3. Contraste WCAG AA/AAA (Verificação Matemática)
- Todos os 12 pares cromáticos avaliados nas 3 variações de paleta (`Marfim & Dourado`, `Champagne Quente`, `Branco Galeria`) e na barra demonstrativa Vantora atingiram contraste entre **`5,95:1` e `16,78:1`** (100% aprovados em WCAG AA ≥ 4,5:1).

## 4. Integridade Técnica, Acessibilidade e Controles Demonstrativos Vantora
- **Erros:** `0` erros de console, `0` erros de página, `0` requisições HTTP ≥ 400.
- **Proteção de prévia:** `<meta name="robots" content="noindex, nofollow">` confirmado no DOM.
- **Links:** `28` links totais, `8` links para `https://www.instagram.com/layanesantosnails/` todos com `rel="noopener noreferrer"`, `0` âncoras `#` quebradas.
- **Acessibilidade:** `lang="pt-BR"`, `1` `<h1>`, `13` títulos sem cabeçalhos vazios, `skip-link` funcional, `0` botões sem rótulo acessível, JSON-LD `BeautySalon` válido, `scroll-padding-top` e `scroll-margin-top` dinâmicos acompanhando `--demo-bar-height`.
- **Controles da barra Vantora Digital / Produção 03 verificados:**
  - Abertura do painel **Itens em aprovação (3)**: aprovado.
  - Alternância de paleta (`Marfim & Dourado`, `Champagne Quente`, `Branco Galeria`): aprovado.
  - Alternância de fotografias (`Editorial demonstrativo` × `Molduras reservadas`): aprovado.
  - Simulação de WhatsApp oficial (modal acessível + fechamento por `Escape`): aprovado.
  - Simulador de celular `390 px` no desktop (`Simular celular` / `Sair do celular`): aprovado.
  - Modo limpo (`Ver limpa` → oculta barra + ferramentas de troca de foto e exibe `Modo Prévia • Vantora` → reabertura confirmada): aprovado.
  - Lightbox do portfólio (`1 / 4` → `ArrowRight` → `2 / 4` → `Escape`): aprovado.
  - Drawer móvel em `375×812` + `prefers-reduced-motion: reduce`: aprovado.
- **Revisão visual corrigida nesta rodada:** removido `scrollbar-gutter: stable` global de `html` (que gerava filete claro de 15 px à direita das faixas escuras no Chromium) e substituído por compensação dinâmica de `padding-right` durante abertura de modais/drawers.

## 5. Limitações Declaradas (Sem Dados Simulados)
- **Lighthouse CLI (`Performance`, `Accessibility`, `SEO`, `Best Practices`) e INP de campo:** CLI do Lighthouse não instalada localmente; métricas laboratoriais de LCP, FCP e CLS foram medidas diretamente via `PerformanceObserver` no Edge/Chromium headless com e sem throttling Slow 4G. Recomenda-se rodada complementar no painel Lighthouse do navegador antes da publicação em domínio definitivo.
