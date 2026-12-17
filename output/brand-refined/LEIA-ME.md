# Solvex — reconstrução vetorial refinada

Este conjunto contém **reconstruções vetoriais fiéis às referências raster recebidas**. Não são arquivos mestres originais da marca nem uma nova identidade. Os arquivos originais em `.reference/Solvex_Brand_Kit/` foram preservados.

O símbolo mantém a composição, os recortes diagonais e as proporções da referência, com segmentos retos limpos em lugar de vértices produzidos pelo desfoque. O wordmark mantém “Solvex”, proporções, peso, espaçamento e formas da referência, com curvas de Bézier reconstruídas. Pequenas irregularidades e entalhes do raster não foram reproduzidos. A tipografia da interface continua sendo Space Grotesk/Inter; o wordmark deste conjunto é um desenho em paths, sem dependência de fonte.

## Fontes editáveis

Os nove SVG em `public/brand/` são os mestres editáveis desta reconstrução. Cada letra e cada peça do símbolo é um path separado. Os arquivos não incorporam imagens raster, fontes ou recursos externos. Abra os SVG em Figma, Illustrator, Inkscape ou editor de texto para editar curvas e pontos.

Cores: Acid Lime `#DAFF36`, branco `#FFFFFF` e preto profundo `#0A0A0A`, conforme o kit recebido. As três cores nas variantes monocromáticas não devem ser interpretadas como revisões da paleta.

## Entregas

- Logo principal: símbolo verde e wordmark branco; monocromáticos branco/preto. PNG de 3200 px de largura.
- Símbolo verde/branco/preto. PNG de 1600 px de largura.
- Wordmark verde/branco/preto. PNG de 2400 px de largura.
- Todos os nove itens também estão em SVG e todos os PNG preservam transparência real.
- `Comparacao_Fundo_preto.png` e `Comparacao_Fundo_branco.png`: pranchas de revisão com a referência recebida e a reconstrução.
- `manifest.json`: dimensões e correspondência entre arquivos.

## Regenerar

Na raiz do projeto, execute:

```sh
node scripts/rebuild-brand.mjs
```

Ou use a entrada compatível `node scripts/prepare-brand.mjs`. Ambos leem apenas os SVG de `public/brand/` e exportam PNG/WebP a partir dos vetores. Não rastreiam o PNG antigo, não dependem de arquivos temporários e não alteram `src/content/symbol.json`. Sharp, já presente no projeto, rasteriza as curvas nas dimensões finais.

O script verifica nove pares, largura de saída, canal alfa com pixels transparentes/opacos e ausência de texto, imagens e fontes referenciadas nos SVG. As pranchas foram inspecionadas visualmente em fundos claro e escuro.

## Mockups e render 3D

- `Mockups/Cartao_e_App_Restaurado.png`: restauração assistida por ImageGen, preservando a composição da referência. É um mockup ilustrativo; o arquivo vetorial é a referência de desenho e cor do logo.
- `Mockups/Solvex_Identidade_HD.png`: painel redesenhado em código, com fontes locais e SVGs nativos, exportado a 3840 × 1360. HTML editável acompanha o PNG.
- `Mockups/Landing_ES_HD.png`: captura real do hero da landing, 3200 × 2000.
- `Mockups/Landing_EN_Concept_HD.png`: prévia visual em inglês, 3200 × 2000. Não representa uma tradução publicada do site.
- `Mockups/Landing_Mobile_HD.png`: captura da página mobile, 1170 × 2532.
- O render 3D transparente, 2048 × 2048, é produzido pelo mesmo modelo/câmera/luzes da landing em `scripts/render-hero.mjs`. O primeiro frame usa esse render nítido; o WebGL interativo entra sem usar o antigo logo 2D ampliado.

Prompt da restauração (ImageGen nativo): “Faithful high-resolution restoration of the provided Solvex branding mockup, not a redesign. Preserve exactly the two-panel composition, left black and acid-lime business cards on dark charcoal stone, right macro close-up of a black smartphone with lime square app icon. Preserve the same linked angular geometric S symbol, the word Solvex, black/white/lime palette (#DAFF36), camera viewpoints, lighting direction, materials and positions. Reconstruct crisp fine photographic detail and smooth clean contours from the blurry small source. All text must be sharp and spelled exactly: Solvex, and phone clock 9:41. No extra words, no new symbols, no watermark. Native maximum high resolution, wide 2.76:1 aspect, suitable for a high-quality brand kit. Keep all typography and geometric logo edges precise. The black card bears lime S and white Solvex, lime card black Solvex, phone lime icon bears black S. Treat this as restoration and supersampling guided by the source, preserving brand identity.”
