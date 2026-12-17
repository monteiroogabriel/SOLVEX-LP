# Solvex

Landing page em espanhol, desenvolvida a partir do briefing e da identidade oficial da Solvex. Next.js, TypeScript, React, Three.js e CSS. Não foi publicada.

## Executar

```sh
npm install
npm run dev -- --port 3010
```

Abra http://localhost:3010. Para testar a versão de produção:

```sh
npm run build
npm start -- --port 3010
```

## Conteúdo

- `src/content/es.ts`: textos, serviços, metodologia e pilares.
- `src/content/projects.ts`: projetos, ordem, crédito, imagens, links e publicação. Os dois projetos ainda não definidos estão com `published: false`.
- `/proyectos`: galeria/índice com telas navegáveis e ampliação; `/proyectos/[slug]`: case individual derivado dos mesmos dados.
- `src/app/globals.css`: tokens e estilos; `DESIGN.md`: decisões e origem dos materiais.
- `src/components/HeroScene.tsx`: símbolo oficial extrudido, passagem de scroll, interação e acessibilidade de movimento.
- `ProjectExplorer`, `ProjectStage` e `ProjectCaseGallery`: índice compacto, galeria e visualizador compartilhado; estilos isolados em CSS Modules.

O HUB da Fé está identificado como projeto da Solvex para cliente, conforme confirmado pelo usuário. As três capturas mostram início, diretório e apresentação da aplicação real. Para acrescentar um projeto, preencha os dados e suas `screens` em `src/content/projects.ts`, defina `published: true` e coloque-o na ordem desejada do array. Sem preencher resultados ou métricas inexistentes. Não foram inventados resultados, métricas ou tecnologias do projeto.

## Ativar o contato

Copie `.env.example` para `.env.local` e configure:

- `RESEND_API_KEY`: chave do provedor Resend, somente no servidor.
- `CONTACT_FROM`: remetente em domínio verificado no Resend.
- `CONTACT_TO`: caixa comercial real.
- `CONTACT_PRIVACY_URL`: URL HTTPS de uma política de privacidade aprovada com os dados reais da empresa.
- `SITE_URL`: domínio público confirmado, para metadados e sitemap.

Reinicie/recompile após alterar o ambiente. O formulário só habilita envio quando todos os campos do provedor e a URL de privacidade estiverem preenchidos. `hola@solvex.example` é um endereço demonstrativo reservado, não recebe mensagens e está identificado como exemplo. Substitua-o em `src/app/page.tsx` quando houver um e-mail real. Os links legais locais são páginas explicitamente pendentes, sem termos genéricos apresentados como definitivos. Substitua-os por documentos aprovados antes do lançamento e aponte o link de privacidade para o documento real.

A API valida os campos, a origem, o tamanho da mensagem, o campo antispam e limita tentativas. O limite em memória é uma proteção básica por processo: para produção distribuída, configure limitação persistente/na borda. A API envia por HTTPS ao Resend, não registra corpos ou segredos e só confirma sucesso após uma resposta de envio aceite. Isso confirma a receção pelo provedor, não a entrega final na caixa.

Não há analytics ou publicidade adicionados. As fontes são locais. Não adicione banners ou declarações jurídicas sem avaliar as integrações que forem efetivamente publicadas.

## Verificação

```sh
npm test
npm run typecheck
npm run build
npm run test:e2e
```

Os testes de navegador usam o Chrome instalado no macOS, ou Chromium do Playwright quando `PLAYWRIGHT_CHROME_PATH` é configurado. A suíte inicia a versão compilada na porta 3010 se não houver uma instância.

## Antes de publicar

Configure contato e domínio; valide dados jurídicos e textos legais; substitua o endereço demonstrativo. Confirme se novas imagens/projetos têm autorização de publicação. Inclua redes sociais somente quando houver URLs reais. Não foram criados painel, CMS ou serviços futuros.

## Qualidade da marca e carregamento 3D

Os logos da interface agora usam SVGs editáveis de `public/brand/`. São reconstruções vetoriais refinadas da identidade fornecida, com exportações PNG transparentes de alta resolução em `output/brand-refined/`. `npm run brand:export` regenera os exports a partir dos vetores, nunca dos antigos rasters borrados.

O hero mostra desde o HTML inicial um render de alta resolução do próprio 3D. A cena interativa usa o mesmo modelo e iluminação pré-calculada, sem o salto do logo 2D para o 3D. Flutuação suave usa composição CSS; WebGL redesenha sob demanda durante a resposta ao ponteiro/resize e para quando a página fica oculta ou fora da tela. A preferência de movimento reduzido mantém o render estático. `npm run brand:render` gera o render e a iluminação novamente; `scripts/measure-hero.mjs` registra medições locais.

Descrições foram aumentadas para 14–16px, ações para 14px, rótulos/rodapé para 11–13px e campos para 16px, preservando os títulos e a composição geral.
