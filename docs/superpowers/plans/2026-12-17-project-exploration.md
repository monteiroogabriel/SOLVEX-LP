# Project exploration implementation plan

**Goal:** Índice compacto animado + galeria de projetos expansível + passagem 3D no scroll.
**Architecture:** Componentes cliente focados e CSS Modules sobre SSR e dados centrais existentes; WebGL atual preservado.
**Spec:** ../specs/2026-12-17-project-exploration.md

- [x] Capturar telas públicas reais do HUB e ampliar Project com screens e conteúdo de case.
- [x] Criar provas de regressão para índice compacto, expansão, navegação e lightbox.
- [x] Implementar ProjectExplorer/ProjectStage com modalidades compacta e galeria/índice, navegação e foco.
- [x] Substituir segunda dobra e melhorar /proyectos e case genérico.
- [x] Implementar travessia do hero em camada isolada, com movimento reduzido e pausa.
- [x] Verificar build, testes relevantes, responsividade, acessibilidade e evidência de movimento; corrigir achados materiais.
- [x] Atualizar documentação do sistema e deixar prévia rodando.

## Verificação da implementação

- Build de produção concluído, incluindo TypeScript e todas as rotas.
- 11 testes unitários aprovados; 29 testes de navegador aprovados, 3 casos específicos de dispositivo ignorados na plataforma oposta. Após o ajuste de foco do controle durante a passagem, os dois casos de scroll foram repetidos e aprovados.
- Axe sem violações WCAG A/AA na home, galeria e painel aberto; desktop e mobile. Sem overflow em 320px nas três rotas.
- Segunda dobra: 767px no desktop de 1440px, 1026px no celular de 390px. Índice fechado, abertura inline, galeria/índice, troca de tela, ampliação repetida, Escape e foco restaurado verificados.
- Capturas normais/reduzidas de entrada, saída e troca de tela em `.impeccable/review/motion/project-exploration/`. O CLI não alcança repouso no hero com flutuação CSS contínua; o script `.reference/capture-hero-scroll.mjs` registra sete posições reais de scroll nos dois modos, desktop e celular. Essas amostras comprovam composição, não taxa de quadros.
- Prévia de produção na porta 3010. Nenhuma publicação externa realizada.

## Revisão independente de movimento

**ship**, restrito à composição do hero desktop/mobile, entrada/retorno do dialog e continuidade com movimento reduzido. Nenhuma correção material nesses fluxos. Não foi certificada fluidez em FPS. A captura automática de troca de tela perdeu o report normal na tentativa de reenquadramento; o par com scroll inicial diferente não permite certificar timing dessa transição. O funcionamento das três telas, navegação, seleção e retorno de foco foi verificado no navegador. Não usar essa evidência parcial para alegar suavidade medida.
