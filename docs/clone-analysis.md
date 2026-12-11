# Análise do clone (Fase 0)

Referência: `src/clone` (vibecloner do era-residence.com, Webflow). **Só estudo.** Aqui ficam registrados o motor de animação e os padrões de movimento que serão reimplementados em TypeScript. Nada da identidade (textos, imagens, vídeos, fontes Typekit, logo, layout de marca) é reaproveitado.

## Bibliotecas

| Lib | Versão no clone | Uso | Decisão |
|---|---|---|---|
| GSAP | 3.15 | core de todas as animações | **Usar** (`gsap` via npm, gratuito incluindo plugins) |
| ScrollTrigger | 3.15 | reveals, parallax, pin, scrub, troca de tema | **Usar** |
| SplitText | 3.15 | split de chars/words/lines com máscara | **Usar** |
| CustomEase | 3.15 | curvas próprias (abaixo) | **Usar** |
| Lenis | 1.3.21 | smooth scroll global (`duration 1.2`) | **Usar** (`lenis` via npm) |
| Barba.js | — | transição entre páginas | Não usar (one-page) |
| Lottie | 5.12 | logo de créditos animado | Não usar |
| Swiper | — | carrossel | Não usar (sem carrossel por enquanto) |
| jQuery / Webflow | — | runtime do Webflow | Não usar |

O código próprio de animação está em `mirror/assets.slater.app/slater/20164/60900.*.js` (minificado). Foi lido e reescrito, sem colar trechos.

## Constantes de tempo

```
durS = 0.4s   durM = 0.8s   durL = 1.2s
stagger = 0.1s   delayReveal = 0.3s   breakPoint = 992px
```

## Easings (CustomEase)

| Nome | Curva | Uso |
|---|---|---|
| `Out` | `0.25,1,0.5,1` | entradas (reveal) |
| `In` | `0.5,0,0.75,0` | saídas |
| `InOut` | `0.75,0,0.25,1` | máscaras de imagem, arco do loader |
| `Ease` | `0.25,0.1,0.25,1` | movimentos neutros, scroll do hero |
| `diveIn` | `0.6,0,0,1` | “mergulho” final do loader |
| `horScroll` | `0.25,0,0.75,1` | scroll horizontal |
| `Write` | `0.333,0,0.667,1` | escrita/traço |

## Padrões encontrados → diretivas

| Padrão no clone | Atributo original | Como funciona | Port |
|---|---|---|---|
| **Loader em arco** | `[data-preloader]` | máscara em arco (`--arch-w`, `--arch-y`) sobe e se abre revelando a página; versão curta se `sessionStorage.hasVisited` | Loader CSS (≤1,1s, 1×/sessão) com arco em `clip-path`, logo com reveal de máscara |
| Texto “a” | `data-scroll-reveal="a"` | chars: `opacity 0, rotateX 90, x 10rem` → 0, `durL`, stagger 0.1, `Out` | `appReveal="chars-a"` (deslocamento reduzido, mais delicado) |
| Título “h” | `data-scroll-reveal="h"` | words+chars: `opacity 0, yPercent 50, rotateY 90` → 0, stagger 0.05 | `appReveal="chars"` |
| Parágrafo “p” | `data-scroll-reveal="p"` | lines com máscara: `yPercent 110` → 0, stagger 0.1 | `appReveal="lines"` |
| Container “ctn” | `data-scroll-reveal="ctn"` | `opacity 0, y 3.33rem` → 0 | `appReveal="fade"` |
| Linha | `data-scroll-reveal="line"` | `clip-path inset` abrindo | `appReveal="line"` / `appDrawSvg` |
| Imagem “slide” | `data-scroll-reveal="slide"` | `clip-path polygon` diagonal + filho `scale 1.5, xPercent 25` → 1/0, `InOut` | `appReveal="slide"` |
| Gatilho | — | `ScrollTrigger start "top bottom", once` | `start "top 88%"` (um pouco mais tarde, para ser visto) |
| Parallax | `data-parallax="img/img-in/img-out/ctn-up/ctn-down"` | `yPercent ±15/20/10`, `scrub 0.5`, desligável no mobile | `appParallax` |
| Zoom do hero | `.hero-scroll-area` | imagem de fundo `scale 1 → 2` em scrub, `transformOrigin 50% 75%` | `appImageZoom` (escala suave 1 → 1.12) |
| Scroll horizontal | `.loc-scroll-area` | trilho com `x: -(scrollWidth - width)`, `scrub 0.25`, só ≥992px | `appHorizontalScroll` (pin + scrub; vira lista vertical <992px) |
| Troca de tema | `data-bg="light/dark/color"` + `[data-theme]` | header muda de cor conforme a seção sob ele | `appBgShift` + signal `headerTheme` |
| Reveal com escala | `.loc-info-w` | `opacity 0, scale .75` → 1 em scrub | mapa da seção Localização |
| Word-spacing scrub | `[data-circle-text]` | `wordSpacing 0 → 10rem` em scrub | Não portado |
| Botão magnético | `[data-magnetic-btn]` | segue o cursor, volta com `elastic.out(1,0.3)` | `appMagnetic` (só `pointer: fine` ≥992px) |
| Hover de link | `[hover-link]` | chars trocam com rotateY + sublinhado `scaleX` | CSS (sublinhado `scaleX` com `Out`) |
| Menu modal | `[data-modal-menu]` | overlay escuro, ícone gira ±45°, textos com reveal | Menu mobile acessível (CSS + foco preso) |
| Accordion | `[data-accordion-card]` | anima `height` | **Não portado como está** (anima `height`): painel abre direto com fade/translate |
| Snap de seções | `[data-snap]` | Lenis rola para a seção mais visível | Não usar (atrapalha leitura) |
| Logo girando | `.header-logo` | rotação contínua acelerada pela velocidade do scroll | Não usar (a marca não é circular) |

## Smooth scroll

```
new Lenis({ duration: 1.2, smoothWheel: true, touchMultiplier: 2,
            easing: t => min(1, 1.001 - 2^(-10t)) })
lenis.on('scroll', ScrollTrigger.update)
gsap.ticker.add(t => lenis.raf(t * 1000)); gsap.ticker.lagSmoothing(0)
```

## Ritmo visual (screenshots)

- Títulos enormes em serifada condensada, centralizados, com muito respiro.
- Alternância de fundos claros, cor e escuro por seção, com header que troca de cor.
- Imagens com reveal em máscara e parallax interno.
- Rótulos pequenos em caixa-alta espaçada.

## O que não foi aproveitado

Vídeos, imagens, textos, nomes, fontes Typekit, logo circular, cookies/UTM/analytics, Barba, Swiper, Lottie, lightbox, filtros e tabs de apartamentos.
