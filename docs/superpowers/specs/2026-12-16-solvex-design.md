# Solvex — direção e arquitetura

Implementar o briefing fornecido para PMEs espanholas, com a identidade oficial do Drive. Referência estrutural: 3d-jack-portfolio-hero.html. Referência visual: Solvex_Identidade_Aprovada.webp e Landing_ES.png. O briefing atual prevalece sobre serviços futuros presentes nos mockups.

## Abordagem
Adaptação em componentes Next.js com renderização no servidor, preservando a escala tipográfica e a interação 3D da referência. HTML monolítico dificultaria dados, páginas futuras e formulário; CMS ou painel extrapolariam a primeira versão. A arquitetura é uma decisão de implementação delegada pelo pedido, sem pressupor escolha técnica explícita do usuário.

## Experiência
Hero amplo com assinatura em três linhas, S geométrico tridimensional derivado da marca, interação com ponteiro e controle de movimento. Preto/verde oficiais, títulos Space Grotesk e texto Inter auto-hospedados. Header enxuto. Portfólio imediatamente após hero, um case verdadeiro e duas reservas desativadas nos dados. Serviços em acordeões. Sobre, processo, princípios tecnológicos e ecossistema com ritmos de composição distintos. Contato amplo e footer.

## Componentes e dados
src/content/es.ts centraliza copy, navegação, serviços, processo e pilares. src/content/projects.ts centraliza projetos, crédito, publicação, imagens e URLs opcionais. Rota /proyectos/[slug] preparada para cases. Header e formulário são ilhas interativas. HeroScene carrega Three.js de forma adiada e pausa fora da tela. Fallback de marca sem WebGL e com movimento reduzido.

## Contato e integridade
Validação compartilhada cliente/servidor, limite de corpo, honeypot, rate limit e envio por API Resend com chave apenas no servidor. Sem configuração, responder indisponível e nunca simular sucesso. Formulário informa indisponibilidade sem coletar ou armazenar dados enquanto política de privacidade real não estiver habilitada. Links legais abrem estados explícitos de indisponibilidade; não criar contratos/políticas fictícios. Redes sociais ausentes não são exibidas.

## Direction contract
THESIS: A capacidade técnica se vê no próprio símbolo e no trabalho, sem métricas ou demonstrações atribuídas falsamente.
OWN-WORLD: #0A0A0A, #DAFF36, #FFFFFF, #1E1E1E, #5B6B42; tipografia oficial; linhas finas, grandes planos, controles precisos.
STORY: Entender a Solvex, explorar HUB da Fé, conhecer serviços e abrir conversa.
FIRST VIEWPORT: Cabeçalho horizontal, assinatura grande à esquerda, S 3D à direita, descrição e CTA abaixo, linha de localização e scroll na base.
FORM: seed: none (pinned), “pegue e adapte” o HTML fornecido e “Não desenvolver uma identidade visual alternativa à identidade fornecida.”
FINISH: "unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance"

## Verificação
Build TypeScript, testes de validação e rota de e-mail, desktop e celular, teclado, acordeões, case, formulário indisponível, links, overflow e preferência de movimento reduzido. Documentar pendências reais para lançamento.
