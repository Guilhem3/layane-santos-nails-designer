# DESIGN SYSTEM — Layane Santos Nails Designer

## Direção Artística
Identidade editorial de beleza e cosméticos de luxo, inspirada em minimalismo arquitetônico, fotografia em destaque, espaçamento generoso, linhas finas (`1px`) e assimetria equilibrada. Sem excessos de gradientes, glassmorphism, sombras pesadas ou cards genéricos.

## Paleta de Cores & Contraste (WCAG AA/AAA)

| Token | Hex | Uso principal | Contraste verificado |
| --- | --- | --- | --- |
| `--color-ivory` | `#FAF8F3` | Fundo principal da página | Base clara |
| `--color-ivory-soft` | `#F4EFE6` | Superfícies alternadas (`Serviços`, `Sobre`, bloco `Instagram`) | Base secundária |
| `--color-champagne` | `#E8DCC9` | Acentos suaves e texto secundário em fundo escuro | 12.2:1 sobre `#211D19` |
| `--color-gold` | `#B59A60` | Linhas decorativas, sublinhados e detalhes editoriais | Uso não textual em fundo claro; 6.3:1 sobre `#211D19` |
| `--color-bronze` | `#79634D` | Legendas e metadados discretos | 5.4:1 sobre `#FAF8F3` |
| `--color-bronze-dark` | `#5A4837` | Corpo de texto secundário e hover de botão primário | 8.1:1 sobre `#FAF8F3` |
| `--color-ebony` | `#211D19` | Tipografia principal, botões primários, seção `Agendamento` e `Rodapé` | 15.8:1 sobre `#FAF8F3` |

## Tipografia
- **Títulos e display:** `Cormorant Garamond` (pesos 400, 500, 600; itálico 400), `line-height: 1.02–1.08`, `text-wrap: balance`.
- **Corpo e interface:** `Manrope` (pesos 400, 500, 600), base `16px`, `line-height: 1.65`, `text-wrap: pretty`.

## Componentes & Microinterações (Emil Design Engineering)
- **Botões (`.btn`):** área mínima de toque de `44–48px`, feedback tátil `transform: scale(0.97)` no `:active` com `160ms cubic-bezier(0.23, 1, 0.32, 1)`. Transições listadas explicitamente (sem `transition: all`).
- **Hover condicional:** todos os estados `:hover` estão protegidos por `@media (hover: hover) and (pointer: fine)` para evitar falsos positivos em telas touch.
- **Acessibilidade de movimento:** suporte completo a `@media (prefers-reduced-motion: reduce)`.
- **Lightbox do portfólio:** diálogo acessível com `role="dialog"`, `aria-modal="true"`, navegação por teclado (`ArrowLeft`, `ArrowRight`, `Escape`) e retorno automático do foco.
- **Drawer móvel:** menu lateral deslizante com `overscroll-behavior: contain`, fechamento por backdrop/`Escape` e retorno do foco.
