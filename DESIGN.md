---
name: Solvex
description: "Sistema visual oficial — Technology. Creativity. Evolution."
colors:
  lime: "#DAFF36"
  black: "#0A0A0A"
  white: "#FFFFFF"
  graphite: "#1E1E1E"
  olive: "#5B6B42"
  muted: "#A3A59B"
  line: "#FFFFFF24"
  lime-hover: "#E5FF75"
  lime-disabled: "#485324"
  disabled-text: "#D4DFB0"
  process-bg: "#141511"
  ecosystem-bg: "#1B2012"
  project-bg: "#D6D8CB"
  project-ink: "#172117"
  error: "#FFB4A1"
typography:
  display:
    fontFamily: "Space Grotesk, sans-serif"
    fontSize: "clamp(64px, 7.25vw, 112px)"
    fontWeight: 500
    lineHeight: 0.98
    letterSpacing: "-0.055em"
  headline:
    fontFamily: "Space Grotesk, sans-serif"
    fontSize: "clamp(44px, 5.25vw, 78px)"
    fontWeight: 500
    lineHeight: 1.06
    letterSpacing: "-0.045em"
  title:
    fontFamily: "Space Grotesk, sans-serif"
    fontSize: "24px"
    fontWeight: 500
    lineHeight: 1.06
    letterSpacing: "-0.025em"
  body:
    fontFamily: "Inter, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Inter, sans-serif"
    fontSize: "12px"
    fontWeight: 500
    lineHeight: 1.5
    letterSpacing: "0.14em"
  button:
    fontFamily: "Inter, sans-serif"
    fontSize: "14px"
    fontWeight: 600
    lineHeight: 1.4
  input:
    fontFamily: "Inter, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.7
rounded:
  cover: "4px"
  case: "8px"
  screen: "10px"
  services: "28px 28px 0 0"
  pill: "100px"
  circle: "50%"
spacing:
  gutter: "clamp(24px, 4.4vw, 72px)"
  section: "112px"
  section-tablet: "90px"
  section-mobile: "72px"
  heading-gap: "80px"
  field-gap: "28px"
components:
  button-primary:
    backgroundColor: "{colors.lime}"
    textColor: "{colors.black}"
    typography: "{typography.button}"
    rounded: "{rounded.pill}"
    padding: "14px 24px"
  button-primary-hover:
    backgroundColor: "{colors.lime-hover}"
    textColor: "{colors.black}"
  button-primary-disabled:
    backgroundColor: "{colors.lime-disabled}"
    textColor: "{colors.disabled-text}"
  button-small:
    backgroundColor: "{colors.lime}"
    textColor: "{colors.black}"
    rounded: "{rounded.pill}"
    padding: "10px 20px"
  text-link:
    textColor: "{colors.white}"
  navigation:
    textColor: "#C7C9C0"
  project-chip:
    textColor: "#C5C7BE"
    rounded: "{rounded.pill}"
    padding: "6px 11px"
  contact-input:
    typography: "{typography.input}"
    backgroundColor: "transparent"
    textColor: "{colors.white}"
    rounded: "0"
    padding: "13px 0"
    width: "100%"
  service-row:
    backgroundColor: "{colors.lime}"
    textColor: "{colors.black}"
  project-entry:
    textColor: "{colors.white}"
    padding: "45px 0"
  motion-toggle:
    backgroundColor: "transparent"
    textColor: "#929B7F"
    rounded: "{rounded.pill}"
    padding: "8px 11px"
---
# Design System: Solvex

## Overview

**Creative North Star: "A marca em construção"**

A identidade vem do kit oficial Solvex Brand Kit V1.0 fornecido pelo usuário no Google Drive: Tipografia_e_cores.txt, Design_tokens.css e Solvex_Identidade_Aprovada.webp. O sistema combina preto profundo, verde ácido, tipos geométricos e superfícies amplas. A direção existente é técnica, direta e precisa: a capacidade aparece na marca e no trabalho real. “A marca em construção” é uma descrição editorial dessa direção aprovada, não uma identidade alternativa.

O símbolo oficial é a assinatura: logo e símbolo usam SVGs com paths reconstruídos com fidelidade ao kit; os originais permanecem preservados em `.reference/`. Os contornos reais da marca geram as duas formas extrudidas em Three.js. O HTML inicial já entrega um render real desse mesmo modelo em até 2048px, preservando a aparência antes do WebGL e com movimento reduzido. O HTML 3d-jack informa escala, interação e apresentação; suas imagens, identidade e projetos não são reutilizados. A profundidade fica concentrada no símbolo e na captura do case, enquanto o restante usa linhas finas e diferenças de tom. Modo da superfície principal: Persuade.

Fontes de evidência: src/app/globals.css, src/app/layout.tsx, src/lib/hero-model.ts, src/lib/hero-scene.ts, componentes e conteúdo atuais; PRODUCT.md e docs/superpowers/specs/2026-12-16-solvex-design.md registram o briefing. A procedência detalhada dos materiais está em [docs/asset-provenance.md](docs/asset-provenance.md).

**Key Characteristics:**

- Paleta oficial: preto, verde ácido, branco, grafite e oliva.
- Space Grotesk em títulos; Inter em texto e controles.
- Grandes planos, títulos compactos e divisórias de 1px.
- Profundidade seletiva com símbolo oficial e captura real.
- Interações acessíveis com alternativa estática e controle de movimento.

## Colors

Preto profundo sustenta o verde ácido oficial; branco e neutros oliva organizam o contraste sem introduzir uma segunda identidade.

### Primary

- **Verde ácido Solvex** (`lime`): ações, ênfase em títulos, indicadores, seleção e plano integral de serviços. Hover usa `lime-hover`; controles indisponíveis usam `lime-disabled` com `disabled-text`.

### Secondary

- **Oliva Solvex** (`olive`): face metálica do símbolo Three.js; pertence à paleta oficial. O plano do ecossistema usa o tom distinto `ecosystem-bg`, não o valor da face 3D.

### Neutral

- **Preto Solvex** (`black`): fundo dominante e texto sobre verde.
- **Branco Solvex** (`white`): texto principal.
- **Grafite Solvex** (`graphite`): primitiva oficial preservada no CSS; não é uma superfície de cartão recorrente na implementação atual.
- **Cinza oliva** (`muted`): texto secundário e notas.
- **Linha translúcida** (`line`): divisórias sobre superfícies escuras.
- **Preto orgânico** (`process-bg`) e **oliva profundo** (`ecosystem-bg`): alternância de seções.
- **Papel do projeto** (`project-bg`) e **tinta do projeto** (`project-ink`): apresentação do HUB da Fé, sem redefinir a identidade Solvex.
- **Aviso de erro** (`error`): mensagem textual de falha do formulário; sucesso usa `lime`.

**The Official Mark Rule.** Usar os SVGs reconstruídos com fidelidade ao kit ou a extrusão dos contornos reais; preservar os originais e não reinterpretar a geometria da marca.

Os valores de frontmatter são normativos. Os oito passos de cada rampa no sidecar são interpolações OKLCH exclusivas da visualização do painel; não são novos tokens de aplicação nem alteram as cores canônicas. Para `line`, a rampa visualiza sua base branca, mantendo o alfa no valor canônico.

## Typography

**Display Font:** Space Grotesk, sans-serif. Formas geométricas, peso 500 e tracking negativo compõem títulos firmes e compactos. **Body / Label Fonts:** Inter, sans-serif; corpo 400, rótulos 500 e ações 600. Não há fonte monoespaçada no sistema.

As fontes são auto-hospedadas: `SpaceGrotesk-latin.woff2` (variável 300–700) e `Inter-latin.woff2` (100–900), com `next/font/local` e `display: swap`. `SpaceGrotesk-Medium.ttf` estática, peso 500, serve somente a geração Open Graph. Licenças OFL acompanham os arquivos em `src/app/fonts/`.

### Hierarchy

- **Display:** token `display`, assinatura hero em três linhas; em até 1100px passa a 8vw, em até 760px a `clamp(51px, 10.5vw, 80px)` com linha 0.99 e em até 360px a 10.7vw. A terceira linha recebe verde.
- **Headline:** token `headline` para títulos de seção; variantes reais incluem sobre `clamp(42px, 4.7vw, 68px)`, ecossistema `clamp(32px, 3.8vw, 58px)` com linha 1.15 e contato em escala própria. Não existe razão modular única; a escala é fluida e contextual.
- **Title:** token `title` na metadata dos projetos; processo usa 30px e serviços `clamp(28px, 3vw, 44px)` com tracking -0.035em.
- **Body:** token `body`, 15px no desktop e 14px no celular; descrições correntes ficam em 14–15px e os campos de entrada em 16px. Descrições longas usam linha 1.8–1.9 e medidas observadas de 325–490px conforme seção.
- **Label:** token `label`, 12px e caixa alta por CSS; notas usam tracking 0.1em. Metadata, notas e footer usam 11–13px conforme função, sem reduzir para microtexto no celular. Rótulos de formulário são 12px e não usam caixa alta; coordenadas decorativas e chrome da captura usam 10px.
- **Button:** token `button`, 14px; variante compacta, links de ação e navegação desktop também usam 14px. O token `input` aplica 16px a input, textarea, select e placeholders no desktop e no celular. Títulos, fontes e cores da identidade são preservados.

## Layout

O container central tem largura máxima de 1600px e gutter fluido do frontmatter; em até 360px o gutter passa a 20px. A seção padrão usa os espaçamentos `section`, `section-tablet` e `section-mobile`; áreas com ritmo próprio mantêm seus valores locais (sobre 120px no topo e tecnologia 125px no desktop).

O hero usa grid `1.15fr 1fr`, altura mínima `calc(100svh - 103px)` e máxima 900px no desktop; a arte é posicionada à direita. Cabeçalho de 103px no desktop e 81px no celular. Cabeçalhos de seção usam `1.25fr 1fr`, gap 80px e descrição alinhada ao fim. Sobre usa `1fr 1.15fr` com gap 100px; tecnologia usa duas colunas com gap 140px. Processo e pilares usam quatro colunas; formulário usa duas com gap 28px e campos completos atravessando ambas, passando a uma coluna no celular.

Breakpoints reais: mínimo 1600px ajusta a arte; máximo 1100px reduz gaps e densidade; máximo 760px revela navegação móvel e empilha as seções principais, mantendo processo e pilares em duas colunas; máximo 360px comprime cabeçalho, título e arte. No celular, o hero tem mínimo 790px (780px em até 360px), e o símbolo ocupa a região inferior, preservando texto e CTA. Não há grid global de doze colunas.

## Elevation & Depth

A superfície é predominantemente plana: planos escuros, verde integral, contornos finos e separadores. Profundidade material é seletiva, com extrusão, perspectiva e iluminação no símbolo; a captura verdadeira do projeto recebe perspectiva e sombra. Não há sombra genérica de cartão.

### Shadow Vocabulary

- **Janela de projeto:** as prévias em vídeo ficam em superfícies planas com contorno fino e cantos arredondados. O dialog dá destaque às telas do projeto.
- **Menu móvel:** `box-shadow: 0 20px 35px #0005`, somente a navegação aberta sobre o conteúdo.

**The Selective Depth Rule.** Reservar a profundidade expressiva para a marca e a apresentação de trabalhos; manter as demais superfícies legíveis por tom e divisórias.

O Three.js usa contornos de `src/content/symbol.json`, extrusão 0.48 e bevel 0.05; face oliva e arestas verde ácido. Render estático e canvas compartilham o mesmo modelo, câmera, materiais e luzes em `src/lib/hero-model.ts`. O HTML inicial entrega `hero-3d-2048.webp`, com variantes responsivas de 768 e 1280px; sem WebGL e com movimento reduzido permanece esse render 3D estático, sem ampliar o antigo símbolo 2D nem simular volume com filtros CSS.

O ambiente PMREM é pré-calculado e distribuído em `studio-environment.bin.gz`; GZIP e filtro delta por canal preservam sem perdas os dados half-float do ambiente. A cena reconstrói a textura e compila os materiais antes de revelar o canvas. WebGL desenha na inicialização, em resize e em resposta ao ponteiro/retorno à visibilidade; usa amortecimento 0.14 e encerra o RAF quando a rotação converge. Não há RAF contínuo em idle, fora da tela, com documento oculto ou durante pausa; ponteiros touch não controlam a rotação.

A passagem de scroll fica isolada em `HeroScrollMotion.module.css` e `hero-scroll.ts`: símbolo cresce até 1,85× no desktop (1,32× no celular), cruza acima da tipografia, rotaciona e desfoca até 15px (12px no celular), dissolvendo antes de a segunda seção ocupar o centro da tela. O scroll permanece nativo. RAF apenas responde a scroll/resize enquanto o hero está visível, sem loop permanente; pausa congela a passagem e movimento reduzido mantém o enquadramento inicial.

A flutuação é CSS (`hero-float`, 5s ease-in-out, alternate, de -4px a 4px), pausada pelo controle e fora do viewport. Hero entra em 0.8s com `cubic-bezier(0.16, 1, 0.3, 1)`; a captura transiciona em 0.6s na mesma curva, botões em 0.2–0.25s. Preferência reduzida desativa scroll suave, entrada, flutuação e transições visuais, mantendo a qualidade do render estático.

## Shapes

Ações usam pílulas; botões de menu, expansão e setas usam círculos. O índice e o CTA de arquivo usam retângulos precisos; a janela de projeto usa raio discreto de 5px e o dialog tem contorno reto. Serviços têm apenas os cantos superiores arredondados (`services`), reduzidos a 18px no celular. Campos permanecem retos, transparentes e com linha inferior de 1px. O símbolo preserva os contornos do arquivo oficial; círculos concêntricos finos acompanham a marca na seção sobre. Bordas comuns usam `line`; serviços usam preto translúcido e a janela do projeto contorno de 1px.

## Components

### Buttons

**Ação precisa em pílula.** `button-primary` combina fundo verde, texto preto, gap 28px, padding do frontmatter, contorno 1px e altura mínima 51px. Hover clareia o fundo e desloca a seta (2px, -2px); active reduz a escala a 0.97. `button-small` usa altura mínima 41px, gap 23px e texto 14px. Disabled usa os tokens específicos, cursor bloqueado e não recebe interação. No celular, o CTA hero usa altura mínima 44px; o CTA de cabeçalho usa 40px. Foco global: outline 2px verde com offset 6px, preto na área de serviços.

### Text links

**Ação secundária leve.** `text-link` tem corpo 14px/500, linha 1.5 e gap 14px com seta. Hover sublinha a 5px e desloca a seta (3px, -3px). Conserva foco global; não possui tratamento visual active ou disabled próprio.

### Navigation

**Cabeçalho curto e estável.** Logo oficial em SVG com paths reconstruídos com fidelidade, links desktop de 14px com gap 33px e CTA compacto. Hover torna o link verde e revela filete inferior. Em até 760px, menu circular revela painel preto com links Space Grotesk 26px, padding vertical 12px e divisórias; `aria-expanded`, `hidden`, Escape e retorno do foco ao botão governam o estado. Links fecham o painel. Footer usa o mesmo logo SVG, links e texto de 12px, tagline e informações legais de 11px, com hover verde. Não há seleção persistente de seção nem estado disabled próprio.

### Chips

**Metadata discreta.** `project-chip` usa contorno `line`, texto cinza claro de 11px, pílula e padding do frontmatter; são spans informativos, sem hover, foco, active ou disabled. No celular mantêm 11px e padding 5px 8px. Tags do case têm variante 12px e padding 6px 13px. Crédito sobre a capa usa tinta escura e contorno adaptado ao fundo claro.

### Inputs and feedback

**Linhas abertas sobre o fundo escuro.** `contact-input` representa input, select e textarea: transparência, linha inferior `#FFFFFF35`, padding do frontmatter, texto branco de 16px e rótulos de 12px. Hover usa borda `#DAFF3670`; foco de 2px tem offset 4px. Placeholder usa `#949B88`. Textarea cresce verticalmente entre 92px e 300px; select mantém affordance nativa, opções pretas e mínimo 48px. Checkbox usa accent verde. Não há estado visual customizado de erro por campo: a validação nativa e a mensagem de status explicam o problema.

O formulário tem `idle`, `loading`, `success` e `error`; loading mostra “Enviando…” com spinner, success mostra confirmação verde e error texto `error`, com foco programático e `aria-live="polite"`. Submit e consentimento ficam desabilitados quando o contato não está configurado; submit também durante loading e após success. A indisponibilidade tem mensagem explícita. Os campos de texto permanecem editáveis na prévia, sem envio. Não criar sucesso fictício. O endereço `.example` é identificado como exemplo.

### Services accordion

**Lista editorial no plano verde.** `service-row` é `details/summary` nativo com `name="services"`, uma seção aberta por vez e a primeira aberta inicialmente. Linhas de 1px, summary mínimo 115px (89px no celular), número, ícone de traço fino, título e expansor circular. Hover tonaliza o círculo; aberto inverte círculo para preto/verde e gira o plus 45°. O conteúdo usa grid de descrição, especialidades e link, padding 0 0 34px 123px no desktop; empilha no celular. Foco é preto, herdando o contorno global; não há estado de erro ou disabled.

### Projects

Na home, quatro projetos selecionados aparecem em cartões com prévia, categoria, crédito, descrição e resultado. O botão verde “Ver todos los proyectos” leva ao portfólio no idioma atual. A navegação principal de projetos leva à seção da home.

O artboard “LP - Projects” no Paper define o portfólio em `/{es,pt,en}/proyectos`. No desktop, HUB da Fé abre a lista em destaque, seguido por SendFlush e Margem em duas colunas. Com quatro projetos publicados, BarberPRO fecha a lista em uma faixa ampla. Com mais publicações, os cartões depois do destaque seguem em pares. No celular, todas as prévias precedem o título e os cartões empilham. O bloco verde direciona ao formulário da home e ao WhatsApp.

O cartão inteiro do portfólio abre o mesmo dialog nativo usado pela home. O visitante pode percorrer as telas por abas, setas e teclado. Escape e o botão de fechar devolvem o foco ao cartão. No portfólio, `?proyecto=slug` permite compartilhar o projeto aberto. URLs antigas de projetos publicados redirecionam temporariamente para esse endereço. Com movimento reduzido, os vídeos de prévia mantêm a imagem de capa e as telas continuam acessíveis.

Os projetos e a seleção da home ficam em `src/content/projects.ts`. O portfólio mantém os quatro selecionados no início da lista e inclui todos os demais projetos publicados.

### Signature and motion control

**A marca ganha volume sem perder identidade.** O hero combina o render real do modelo 3D no HTML inicial e as duas formas oficiais extrudidas sob demanda no canvas. O render estático de até 2048px é também a alternativa para movimento reduzido e ausência de WebGL. Header, footer e seção sobre usam SVGs reconstruídos com fidelidade ao kit, mantendo os originais. `motion-toggle` é um controle discreto de 11px, com ícone de 15px e contorno `#FFFFFF20`; hover torna texto verde e contorno `#DAFF3660`. Alterna pausa/play com rótulo acessível em espanhol. No celular o texto visual desaparece, preservando o rótulo. O controle só aparece quando a cena está pronta e o movimento é permitido; não tem estado visual disabled ou error.

Os nove snippets do sidecar reproduzem os componentes sem dependências de pacotes de ícones. O espécime de projeto usa a entrada textual real da listagem; os SVGs, render 3D e cena completos continuam nos arquivos da aplicação, sem reconstrução genérica da marca.

## Do's and Don'ts

### Do:

- **Do** usar #DAFF36 sobre #0A0A0A para ações e ênfase, e texto #0A0A0A nos planos verdes.
- **Do** preservar Space Grotesk 500 nos títulos e Inter no corpo; servir os WOFF2 latinos locais com font-display: swap.
- **Do** usar os SVGs do logo e símbolo reconstruídos com fidelidade ao kit, preservando os originais e mantendo a procedência em docs/asset-provenance.md.
- **Do** manter divisórias de 1px, ações em pílula de 100px e capas de 4px onde já aplicados.
- **Do** fornecer foco visível de 2px e respeitar prefers-reduced-motion, pausa e render 3D estático.
- **Do** apresentar capturas reais e estados de formulário em espanhol da Espanha, com disponibilidade explícita.

### Don't:

- **Don't** criar uma identidade, paleta ou fonte alternativa ao kit oficial.
- **Don't** redesenhar o símbolo com letras, ícones genéricos ou geometria aproximada.
- **Don't** aplicar sombras e cartões repetidos em todas as seções; a profundidade é seletiva.
- **Don't** trocar o raster de projeto por mockups de terceiros ou apresentar reservas como entregas.
- **Don't** depender de animação para acessar conteúdo ou remover o contorno de foco.
- **Don't** simular envio bem-sucedido, inventar depoimentos ou publicar textos jurídicos fictícios.

## Proveniência

- `public/brand/solvex-logo.svg`, `solvex-symbol.svg` e variantes: paths reconstruídos com fidelidade às marcas oficiais; usados no header/footer/sobre e preservando os originais em `.reference/`.
- `public/brand/solvex-logo.webp` e `solvex-symbol.webp`: derivados raster dos PNGs oficiais preservados; o hero usa agora um render do próprio modelo 3D, não o símbolo 2D ampliado.
- `public/brand/hero-3d-master.png`, `hero-3d-768.webp`, `hero-3d-1280.webp` e `hero-3d-2048.webp`: render real do mesmo modelo, câmera e iluminação do canvas, com variantes responsivas.
- `public/brand/studio-environment.bin.gz` e `src/content/studio-environment.json`: ambiente PMREM pré-calculado e metadados; GZIP e delta reversível sem perdas.
- `src/content/symbol.json`: contornos extraídos do limite alfa do PNG oficial; `scripts/prepare-brand.mjs` reproduz a derivação e simplificação de 5px.
- `public/projects/hub-da-fe.webp`: captura real de https://hubdafe.vercel.app/, autorizada pelo usuário para apresentação de seu trabalho; capturada em 16/12/2026 a 1440 × 1000.
- `src/app/icon.svg`: símbolo vetorial da marca, reconstruído com fidelidade ao kit.
- `public/brand/solvex-logo.png`: conversão do WebP oficial para PNG, sem alteração da marca, apenas para compatibilidade do rasterizador Open Graph; a interface usa os SVGs reconstruídos com fidelidade.
- Open Graph: composição por código em `src/app/opengraph-image.tsx`, com logo oficial PNG e Space Grotesk Medium TTF estática somente nesse renderizador.
- Fontes: Google Fonts, WOFF2 latinos auto-hospedados e licenças OFL em `src/app/fonts/`.
- Referência detalhada e rastreável: [docs/asset-provenance.md](docs/asset-provenance.md). Originais do kit preservados em `.reference/`, ignorada pelo Git.
