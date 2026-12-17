# Verificação — 16 de dezembro de 2026

- `npm test`: 7 testes unitários/API passaram. Validação, configuração ausente, origem, tipo de conteúdo, envio aceite/rejeitado/erro de rede, honeypot e tamanho excessivo. Provedor substituído apenas nos testes; nenhum e-mail real enviado.
- `npm run test:e2e`: 16 passaram, 2 skips condicionais de plataforma (menu móvel não é desktop; teste WebGL é desktop). Chrome instalado, desktop 1440 × 1000 e mobile equivalente a iPhone 13.
- Axe WCAG A/AA e 2.1 AA: nenhuma violação automática nos dois tamanhos. A auditoria automática não substitui avaliação humana completa.
- Regressões de navegação confirmadas falhando antes e passando após correção: footer em páginas internas e Escape sem menu aberto no celular.
- `impeccable first-viewport`: 1440 × 900 e 390 × 844 passaram; headline e ação principal visíveis, sem longos vazios detectados, ações respondem.
- Verificados case real, link externo, páginas pendentes, exclusão de reservas, menu móvel, acordeões, pré-seleção de serviço, ausência de overflow, foco, preferência de movimento reduzido e pausa WebGL.
- Build de produção compilou TypeScript e gerou as rotas. PNG social responde 200; inspecionado visualmente.
- Detector visual executado uma vez: `[]`.

## Limites para lançamento

A versão está pronta para avaliação local. O formulário está deliberadamente indisponível: ainda não há email comercial, chave do provedor nem política de privacidade aprovada. O endereço .example é demonstrativo e não recebe mensagens. Links legais apresentam seu estado pendente. Defina SITE_URL e textos jurídicos reais antes de publicação.

## Revisão independente

Revisão de código: dois problemas de navegação corrigidos com regressão RED → GREEN. Revisão visual final: **ship**, no escopo de versão local para revisão do usuário. Identificações e eyebrow mantidos conforme prescrição expressa do briefing, que prevalece sobre convenções da skill. Tracking recebeu nota menor, sem quebra visual material; mantido no desenho atual. Sistema visual e proveniência documentados em DESIGN.md e .impeccable/design.json.

## Correções de qualidade e desempenho

- Primeiro frame agora é um render 3D de alta resolução, disponível no HTML antes de JavaScript; deixou de usar PNG 2D ampliado. Variantes responsivas 768/1280/2048.
- Logos Header/Footer/About e favicon usam SVGs editáveis; exports PNG HD e mockups na pasta 06 doDrive, preservando originais.
- Textos de corpo 14–16px, rótulos/rodapé 11–13px, ações 14px e campos 16px; leitura e layout verificados nos breakpoints da suíte.
- Captura de medição local em `.reference/performance/before.json`: 302 callbacks e 1812 chamadas de desenho em 5s de repouso. Em `after.json`: zero callbacks/chamadas em repouso e fora da tela. JavaScript transferido nesse cenário passou de 343893 para 294435 bytes. Estes são dados locais de diagnóstico, não métricas de campo.
- Iluminação PMREM foi pré-calculada, sem reduzir precisão: filtro delta reversível e gzip. Flutuação por CSS; renderiza sob demanda para ponteiro/resize. Não há loop WebGL contínuo.
- Revisão independente encontrou três casos de interação/lifecycle: overlay capturando ponteiro, limpeza de canvas em resize pausado e pausa não reaplicada ao recriar cena. Foram corrigidos. Regressão específica verifica entrada do ponteiro e preservação do desenho após pausa+resize.

Validação final das correções: build e TypeScript passaram; 7 testes unitários/API e 23 cenários E2E aprovados, com 3 skips condicionais de plataforma. Dois cenários excederam o prazo durante execução concorrente e passaram na repetição isolada com um worker. Auditorias Axe desktop/mobile passaram. Revisão independente final: ship no escopo de prévia local.
