# AGENTS.md — Drª. Rebeca Pontes

Guia de trabalho para qualquer agente de IA (Claude, Codex, Cursor etc.) neste repositório. **Leia este arquivo inteiro antes de qualquer alteração.**

## 1. Visão geral do projeto

Landing page da **Drª. Rebeca Pontes**, cirurgiã-dentista em Salvador – BA, com foco em ortodontia.

| Item | Valor |
|---|---|
| Nome de exibição | Drª. Rebeca Pontes — Dentista em Salvador |
| Profissional | Drª. Rebeca Pontes — Cirurgiã-Dentista — CRO-BA 30.684 |
| Formação | Cirurgiã-dentista pela UFBA |
| Ortodontia | Ortodontia e Ortopedia Facial — UFBA. Sem a palavra "especialista" até confirmar o registro no CRO (seção 6) |
| Assinatura | "Transformando autoestima através do sorriso!" |
| Endereço | Helbor Cosmopolitan Home Stay & Offices — Qd CS1, Lote 6, Av. Luís Vianna Filho — Alphaville, Salvador – BA (sala e CEP: TODO) |
| Instagram | @dra.rebecapontes → https://www.instagram.com/dra.rebecapontes |
| WhatsApp, e-mail, horário, domínio | TODO |
| Serviços | TODO: ortodontia, ortopedia facial e clínica; lista exata a confirmar |
| Logo | TODO: sem logo oficial. Marca tipográfica provisória em `shared/logo` |
| Idioma | Português do Brasil (pt-BR) |
| Objetivo do site | Apresentar a Drª. Rebeca e os tratamentos e levar o visitante a agendar uma avaliação (WhatsApp, ou DM do Instagram enquanto não houver número) |
| Tom | Próximo, claro e seguro. Explica sem prometer |

### Conceito visual: "alinhamento: o sorriso no lugar"

A ortodontia alinha, então o site alinha os próprios elementos:

- **`appAlignReveal`**: letras dos títulos, cards e fotos começam levemente desalinhados (pequenas rotações e deslocamentos diferentes, como dentes desalinhados) e se alinham ao entrar na tela, com scrub curto e um "encaixe" suave no final;
- **linha guia (`appDrawSvg`)**: uma curva fina, como um arco ortodôntico, que se desenha ligando os elementos-chave da página;
- **sorriso em destaque**: fotos de sorrisos (autorizados) reveladas por máscaras arredondadas, com leve brilho.

O desalinhamento é discreto. O texto precisa continuar legível durante toda a animação.

**O diferencial do projeto são as animações de scroll.** Elas vêm do site de referência clonado em `src/clone`. Trate essa parte como prioridade número um, sem abrir mão de desempenho, acessibilidade e SEO. As animações devem ser suaves, precisas e fluidas.

## 2. Stack e convenções

- **Angular** (versão do `package.json`, não faça downgrade nem upgrade de versão maior sem pedir) com TypeScript em modo `strict`.
- **Standalone components** em tudo. Nada de `NgModule`.
- **Signals** (`signal`, `computed`, `input()`, `output()`) para estado e entradas. Use `inject()` em vez de injeção pelo construtor.
- **Control flow nativo** (`@if`, `@for`, `@defer`). Não use `*ngIf`/`*ngFor`.
- `ChangeDetectionStrategy.OnPush` em todos os componentes.
- **SSR e prerender** com `@angular/ssr` (se ainda não estiver instalado: `ng add @angular/ssr`) e prerender da rota `/`. Isso é obrigatório para o SEO.
- Estilos em **SCSS**, com design tokens em CSS custom properties (`src/styles/_tokens.scss`). Sem Bootstrap ou Tailwind, a não ser que o usuário peça.
- Imagens com **`NgOptimizedImage`** (`ngSrc`, `width`/`height` ou `fill`, `priority` só na imagem do hero), em WebP/AVIF e com `srcset` responsivo.
- Nomes de arquivos em kebab-case. Nomes de classes, variáveis e código em inglês. **Todo o texto visível em português.**
- Não adicione dependências sem justificar. Bibliotecas de animação são aceitas só se o clone já usar a mesma (ver seção 4).

### Estrutura de pastas esperada

```
src/
├── app/
│   ├── core/
│   │   ├── animations/        # serviço e diretivas de scroll (port do clone)
│   │   ├── seo/               # SeoService, JSON-LD
│   │   └── data/              # conteúdo do site tipado (site-content.ts, testimonials.ts, cases.ts)
│   ├── sections/              # hero, about, details, treatments, first-visit, testimonials, location, faq, contact
│   ├── pages/                 # home, privacy (política de privacidade)
│   ├── shared/                # header, footer, whatsapp-fab, icon, logo
│   ├── app.ts                 # Angular 21 nomeia sem ".component"
│   ├── app.config.ts
│   └── app.routes.ts
├── clone/                     # SOMENTE REFERÊNCIA, nunca entra no bundle
├── styles/                    # _tokens.scss, _typography.scss, _reset.scss, _mixins.scss
└── styles.scss
assets-src/rebeca/             # originais das fotos e da logo (fora do build, nunca sobrescrever)
scripts/optimize-images.mjs    # gera public/rebeca/*.webp, favicons, og-image e copia as fontes
public/                        # imagens otimizadas, fontes, favicons, og-image, robots.txt, sitemap.xml
docs/
├── clone-analysis.md          # padrões de movimento da referência
├── paletas.html               # opções de paleta
└── troca-cliente/             # curadoria das imagens
```

**Imagens novas:** coloque o original em `assets-src/rebeca/`, registre em `scripts/optimize-images.mjs` e rode `node scripts/optimize-images.mjs`. No template use `ngSrc="<nome>"` (o loader em `core/images/image-loader.ts` monta `/rebeca/<nome>-<largura>.webp`).

**SSR em produção:** adicione o domínio em `angular.json` → `build.options.security.allowedHosts`. Sem isso, o servidor Node cai para renderização no cliente (sem HTML para o Google).

## 3. A pasta `src/clone` (referência)

`src/clone` tem a cópia de um site de referência baixado com o vibecloner. Regras:

1. **Só para estudo.** Nunca importe, referencie ou empacote arquivos de `src/clone` no app. Garanta que ela fique fora do build:
   - em `tsconfig.app.json`: `"exclude": ["src/clone/**"]`;
   - não inclua `src/clone` em `assets` nem em `styles` no `angular.json`.
2. Aproveite apenas o **comportamento de movimento e de interação**: timings, easings, sequências, padrões de scroll (pin, parallax, reveal, split text, máscara de imagem, scrub, scroll horizontal, troca de cor de fundo, zoom, marquee, smooth scroll, loader, transições de menu e hovers).
3. **Não copie a identidade** do site original: nenhum texto, imagem, logo, fonte licenciada, nome ou layout idêntico de marca.
4. Antes de programar qualquer seção, gere `docs/clone-analysis.md` (ver `PROMPT.md`, Fase 0).
5. Código minificado ou empacotado do clone deve ser reescrito em TypeScript limpo e tipado, sem colar blocos minificados.

## 4. Animações de scroll (prioridade máxima)

### Arquitetura

- Centralize tudo em `src/app/core/animations/`:
  - `scroll-animation.service.ts`: inicializa a biblioteca (ex.: GSAP + ScrollTrigger, Lenis), registra plugins, faz o refresh e expõe utilitários;
  - diretivas reutilizáveis aplicadas no template, por exemplo `appReveal`, `appParallax`, `appSplitText`, `appPinSection`, `appImageMask`, `appImageZoom`, `appHorizontalScroll`, `appBgShift`, `appMarquee`, `appDrawSvg`. Cada padrão encontrado no clone vira uma diretiva configurável por `input()`.
- Se o clone usar GSAP/ScrollTrigger/Lenis/Locomotive, use a mesma lib via npm (versão atual, licença compatível). Se usar animação própria com IntersectionObserver ou CSS, reimplemente da mesma forma, sem lib extra.

### Animação de assinatura: o alinhamento

`appAlignReveal` é a assinatura do site (conceito na seção 1). Use nos títulos principais, em grupos de cards e em fotos, nunca em parágrafos. Os desvios são determinísticos (iguais a cada carregamento) e pequenos: rotação de até 8° e deslocamento de até 0,4em. Anima só `transform` e `opacity`.

A linha guia usa `appDrawSvg`. Ela é decorativa: `aria-hidden="true"` e sem capturar o ponteiro.

**Não vetorize a logo a partir de PNG/JPG.** Quando houver logo oficial, peça o SVG.

### Regras obrigatórias

- **Compatível com SSR:** nenhum acesso a `window`, `document` ou `gsap` no servidor. Inicialize com `afterNextRender()` ou proteja com `isPlatformBrowser()`.
- **Fora da zona do Angular:** rode loops e listeners de scroll dentro de `NgZone.runOutsideAngular()`.
- **Limpeza:** todo ScrollTrigger, timeline, observer e instância do Lenis é destruído no `DestroyRef.onDestroy` (use `gsap.context()` + `ctx.revert()`).
- **Conteúdo visível sem JS:** o estado inicial "escondido" só pode ser aplicado depois que o JS iniciar (ex.: classe `.js-anim` no `<html>`). O HTML do SSR precisa ser legível e indexável sem animação.
- **Loader/intro:** curto (no máximo ~1,2s), sem bloquear o LCP, uma vez por sessão.
- **`prefers-reduced-motion: reduce`:** desligue parallax, pin, scrub, zoom, marquee, desenho de traço e smooth scroll; mostre o conteúdo direto ou com um fade curto.
- **Desempenho:** anime só `transform` e `opacity` (e `clip-path`/`stroke-dashoffset` quando necessário). Nada de animar `top`, `left`, `width`, `height` ou `margin`. Use `will-change` com moderação. Meta: 60 fps num celular intermediário. **A maior parte do público vem do Instagram, pelo celular, então o mobile é prioridade.**
- **Sem CLS:** reserve o espaço dos elementos animados com `aspect-ratio`. Animação nunca empurra layout.
- **Mobile:** simplifique onde preciso (pins longos, scroll horizontal e parallax pesado viram reveals ou carrossel com swipe abaixo de 768px), via `gsap.matchMedia()` ou `matchMedia`. Cursor customizado só em `pointer: fine`.
- **Âncoras e smooth scroll:** os links do menu devem rolar até a seção certa, compensando o header fixo, e o foco deve ir para a seção.
- Recalcule os gatilhos depois que imagens e fontes carregarem (`ScrollTrigger.refresh()`).

## 5. Design

- **Direção de arte:** viva e sofisticada, luminosa, com respiro, curvas largas e fotos da Drª. Rebeca sorrindo.
- **Paleta:** em escolha. As 3 opções estão em `docs/paletas.html`; até lá, `_tokens.scss` usa cinzas neutros provisórios. Regras fixas:
  - texto com contraste ≥ 4.5:1, conferido e anotado em `_tokens.scss`;
  - nenhuma cor fixa fora de `_tokens.scss`. As únicas cópias permitidas são `theme-color` (`index.html` e `SeoService`), `site.webmanifest` e `optimize-images.mjs`;
  - alternar seções claras com uma ou duas escuras, usando `appBgShift`.
- **Tipografia:** Cormorant Garamond nos títulos e Jost no texto, hospedadas localmente, com `font-display: swap`. Títulos grandes e fluidos com `clamp()` e corpo de texto com no mínimo 16px.
- **Logo:** marca tipográfica provisória ("Rebeca Pontes" + "Odontologia") até chegar a oficial. Não use a marca de clínica ou sociedade que aparece em posts do Instagram.
- **Imagens:** somente as de `assets-src/rebeca/` aprovadas em `docs/troca-cliente/curadoria-rebeca.md`. Nunca invente caminhos. Nada de imagens de procedimentos ou sangue.
- **Hero:** ocupa 100svh em todas as larguras, com assinatura, `<h1>`, CRO e CTA visíveis sem rolar.
- **Menu mobile robusto:** abre e fecha em qualquer posição da página, trava o scroll, prende o foco e navega até a seção certa. Coberto por teste Playwright.
- **Nenhuma seção vazia:** sem dado real, a seção some ou mostra conteúdo próprio e completo. Nada de "em breve".
- **Nenhum TODO visível:** pendências ficam em comentários no código, nunca na tela, no HTML gerado ou no JSON-LD.
- **Responsividade total:** teste em 320, 375, 414, 768, 1024, 1280, 1440, 1920 e 2560px. Mobile-first. Áreas de toque com no mínimo 44×44px. Sem rolagem horizontal involuntária.

## 6. Conteúdo e ética do CFO (obrigatório)

A publicidade odontológica segue o Código de Ética Odontológica (Res. CFO-118/2012), a Res. CFO-196/2019 (imagens), a Lei 5.081/1966 e o Código de Defesa do Consumidor.

### Identificação obrigatória (rodapé, seção "Sobre" e contato, sempre visível)

- **Drª. Rebeca Pontes — Cirurgiã-Dentista — CRO-BA 30.684**
- **"Especialista em Ortodontia":** só com a especialidade registrada no CRO, junto com o número do registro (TODO). Até lá, escreva "Ortodontia e Ortopedia Facial — UFBA". Isso vale também para "ortodontista" em textos, metatags e palavras-chave.

### Proibido

- prometer resultado ("sorriso perfeito", "sem dor", "resultado garantido", "em X meses") ou usar superlativos ("a melhor dentista de Salvador");
- mostrar preços, descontos, promoções, parcelamento, "avaliação grátis", sorteios e brindes;
- citar marcas de aparelhos ou alinhadores. Escreva "alinhadores transparentes";
- mostrar "antes e depois" fora da Res. CFO-196/2019: só casos da própria Drª. Rebeca, com autorização por escrito do paciente, fotos sem edição e **Drª. Rebeca Pontes — CRO-BA 30.684** em cada imagem. **Crianças:** só com autorização por escrito dos responsáveis;
- fazer comparação com outros profissionais;
- copiar posts, legendas ou fotos do Instagram sem que o usuário as coloque em `public/` ou no prompt.

### Depoimentos

Ainda não há depoimentos. A seção só entra se o usuário fornecer avaliações reais (ex.: do Google). Nesse caso: texto fiel (só grafia corrigida), trechos que mencionem preço removidos com "(…)", nome como primeiro nome + inicial, selo da origem e flag `enabled` em `testimonials.ts`.
**Nunca invente depoimentos.** Sem `Review`/`AggregateRating` no JSON-LD.

### Serviços

A confirmar com a Drª. Rebeca: aparelho fixo, alinhadores transparentes, ortopedia facial infantil, contenção, clínica geral, clareamento. Enquanto `treatments` estiver vazio em `site-content.ts`, a seção mostra conteúdo próprio sobre como o tratamento é indicado, sem listar serviços.

### WhatsApp centralizado

Número e mensagens ficam só em `WHATSAPP` (`site-content.ts`), e todo link sai de `bookingLink()`. Sem número, os botões abrem a DM do Instagram. Nenhum componente monta URL de WhatsApp por conta própria.

### Dados que não podem ser inventados

Nunca invente telefone/WhatsApp, horário, formação, especialidades, anos de experiência, número de pacientes, tecnologias e equipamentos, convênios ou nomes da equipe. Centralize tudo em `src/app/core/data/site-content.ts` com placeholders `TODO`. **No fim de cada tarefa, liste os TODOs pendentes.**

## 7. SEO (obrigatório)

- `<html lang="pt-BR">`, **um único `<h1>`** (no hero): "Dentista e ortodontia em Salvador", com a assinatura em destaque visual. Hierarquia de headings correta e HTML semântico (`header`, `nav`, `main`, `section` com `aria-labelledby`, `footer`).
- **`SeoService`** usando `Title` e `Meta`: title com até ~60 caracteres, meta description com 140–160, canonical, robots, `theme-color`.
  - Title: `Drª. Rebeca Pontes | Dentista e Ortodontia em Salvador`.
  - Description: "Ortodontia e odontologia com a Drª. Rebeca Pontes (CRO-BA 30.684), no Helbor Cosmopolitan, Alphaville, Salvador. Transformando autoestima através do sorriso."
- **`noindex` enquanto `SITE.launched` for `false`.** No lançamento: `launched = true`, domínio em `SITE.url`, e **remover `X-Robots-Tag` de `vercel.json`**. O `robots.txt` continua liberado, porque o Google só lê o `noindex` de páginas que pode acessar.
- **Open Graph e Twitter Card** com `public/og-image.jpg` (1200×630).
- **JSON-LD injetado no SSR:**
  - `Dentist` com `name`, `slogan` (a assinatura), `logo`, `image`, `sameAs` do Instagram e o endereço do Helbor Cosmopolitan. `postalCode`, `email`, `telephone`, `geo`, `openingHoursSpecification` e `availableService` só com dados reais e confirmados;
  - `Person` (Rebeca Pontes, `jobTitle: "Cirurgiã-Dentista"`, `alumniOf` UFBA, `identifier` CRO-BA 30.684, `worksFor`, `sameAs` do Instagram);
  - `FAQPage` e `WebSite`.
  - **Campos sem dado real ficam fora do schema.**
- **SEO local (crítico):** nome, endereço e telefone (NAP) idênticos no site, no rodapé, no schema e no Google Business Profile. Inclua um mapa do Google com carregamento lazy e um link "Como chegar" (Google Maps/Waze) para o endereço.
- `public/robots.txt` e `public/sitemap.xml` com a URL de produção (TODO se ainda não houver domínio).
- Favicons completos (ico, svg, apple-touch-icon, `site.webmanifest`). Iniciais "RP" provisórias até chegar a logo.
- `alt` descritivo em todas as imagens de conteúdo e `alt=""` nas decorativas.
- **Palavras-chave naturais:** "dentista Salvador", "ortodontia Salvador" ("ortodontista Salvador" só com especialidade registrada), "aparelho ortodôntico Salvador", "alinhador transparente Salvador", "ortopedia facial infantil Salvador", "dentista Alphaville Salvador", "dentista Paralela". Sem repetição forçada e só para serviços confirmados.
- **Core Web Vitals:** LCP < 2,5s, CLS < 0,1, INP < 200ms. Pré-carregue a imagem e a fonte do hero e use `@defer` abaixo da dobra (sem quebrar o SSR do texto).
- **Meta:** Lighthouse mobile ≥ 90 em Performance e ≥ 95 em Acessibilidade, Boas Práticas e SEO. O SEO só chega lá com `launched = true`, porque o `noindex` derruba a nota.

## 8. Acessibilidade

- WCAG 2.2 AA: contraste ≥ 4.5:1 (atenção aos tons claros e às cores de destaque), foco visível, navegação completa por teclado, link "Pular para o conteúdo".
- Menu mobile acessível (`aria-expanded`, `aria-controls`, trap de foco, fechar com Esc).
- Carrosséis navegáveis por teclado, com pausa no autoplay/marquee.
- Formulário com `<label>`, erros associados (`aria-describedby`) e checkbox de consentimento LGPD com link para a política de privacidade. **Dados de saúde são sensíveis pela LGPD:** o formulário pede só nome, telefone, tratamento de interesse e melhor horário, sem histórico clínico.

## 9. Comandos

```bash
npm install
npm start                 # ng serve
npm run build             # build de produção (com prerender)
npm run serve:ssr:rebeca-pontes   # testar o SSR localmente
npx ng lint               # se configurado
```

## 10. Definição de pronto

Uma tarefa só está pronta quando:

- [ ] `npm run build` termina sem erros nem warnings novos;
- [ ] o HTML pré-renderizado (`dist/.../index.html`) contém todo o texto, as metatags e o JSON-LD;
- [ ] não há acesso a `window`/`document` no servidor;
- [ ] as animações funcionam, são destruídas corretamente e respeitam `prefers-reduced-motion`;
- [ ] o layout foi verificado em todas as larguras da seção 5;
- [ ] nada de `src/clone` foi parar no bundle;
- [ ] o texto respeita a seção 6 (CFO): CRO visível, sem preço, sem promessa, sem depoimento inventado;
- [ ] a lista de TODOs de conteúdo pendente foi informada ao usuário.
