# Idiomas da Solvex

## Objetivo

Receber visitantes em português, espanhol ou inglês com textos naturais e coerentes com a linguagem da Solvex. Todos os textos da experiência devem acompanhar o idioma escolhido, incluindo títulos, navegação, projetos, formulário, mensagens e conteúdo acessível.

## Abordagens consideradas

- URLs por idioma: permitem compartilhar e indexar cada versão; exigem adaptar as rotas e os metadados. Escolhida por apoiar o atendimento e a descoberta em três idiomas.
- Uma URL com preferência no navegador: simplifica os endereços, mas dificulta compartilhar e indexar uma versão específica.

## Comportamento

- Na primeira visita à raiz, escolher entre português, espanhol e inglês conforme as preferências de idioma do navegador. Usar espanhol quando nenhuma delas corresponder.
- Disponibilizar um seletor de idioma no cabeçalho, também acessível em dispositivos móveis. A escolha manual será lembrada nas próximas visitas.
- Usar URLs próprias, como `/pt`, `/es` e `/en`. Uma URL que já contém idioma abre nesse idioma; a preferência salva orienta visitas futuras à raiz.
- Preservar a página atual ao mudar de idioma quando houver uma versão equivalente; caso contrário, abrir a página inicial do idioma escolhido.
- Adaptar textos integralmente, sem tradução literal, preservando a identidade e o sentido da marca. Português será escrito em português do Brasil como proposta inicial; espanhol seguirá a variante da Espanha.
- Preparar título, descrição, idioma do documento e referências entre versões para cada idioma. Atualizar mapa do site e links internos para manter a navegação no idioma selecionado.
- Manter o funcionamento existente do formulário e as condições de publicação das páginas legais. Os textos legais publicados exigirão revisão apropriada em cada idioma.

## Limites e decisões de implementação

Não usar localização geográfica como substituto do idioma do navegador. O projeto continuará usando Next.js; a organização das traduções e o mecanismo de redirecionamento serão definidos no plano técnico. As URLs atuais deverão continuar acessíveis com redirecionamento adequado para evitar links quebrados.
