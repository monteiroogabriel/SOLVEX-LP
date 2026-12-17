# Solvex — explorar o trabalho

Pedido: reduzir a capa gigante na segunda dobra, criar uma apresentação com movimento e fácil inclusão de projetos, dar protagonismo ao acesso a todos os projetos e permitir explorar/expandir cada case. Adicionar passagem autoral do símbolo 3D ao rolar o hero, preservando performance e leitura.

## Direção escolhida
Índice vivo na home, galeria expansível em /proyectos. A imagem fornecida informa linhas, contraste de seleção e prévia flutuante. O documento Lanterns informa galeria/índice, navegação e aproximação; não autoriza copiar marca, loja, obras, preços ou carrinho. A identidade Solvex permanece.

Alternativas consideradas: corredor WebGL completo exigiria carregar uma segunda cena para apresentar um único projeto; grades de capas grandes manteriam o problema apontado. Índice + mesa de exploração resolve a escala atual e aceita novos projetos via dados.

## Arquitetura
Dados Project centralizados, incluindo screens, texto de contexto e funcionalidades reais. ProjectExplorer reutilizado na home (compact) e no arquivo (gallery/index). Seleção de projeto, seleção de tela, detalhes expansíveis, dialog de ampliação com Escape/foco restaurado, links para case e projeto real. Página individual deixa de ter conteúdo fixo do HUB fora dos dados.

## Movimento
Focal: símbolo cruza o hero, cresce e se desfoca conforme scroll; desaparece para revelar trabalho. Continuidade: uma linha do índice se desdobra e sua prévia ganha profundidade, a galeria amplia o projeto num painel próprio. Feedback: seleção e troca de tela são imediatas, transições 250–600ms, sem espera artificial. Limite: não há novo render loop WebGL; transforms/opacity e blur limitado em uma única camada. Listener/RAF apenas durante interação/scroll, desativado com movimento reduzido. Não capturar roda/drag para bloquear scroll da página.

## Conteúdo
Só HUB da Fé está publicado, como projeto para cliente. Novas capturas públicas são vistas do mesmo projeto, não projetos/clientes extras. Não inventar resultados, prêmios ou clientes. Os dois projetos reservados continuam ocultos.

## Verificação
Expansão/fechamento, galeria/índice, três vistas reais, lightbox por mouse/teclado, Escape/restauração de foco, rotas de case, mobile320/390 e desktop, contraste/Axe, reduced motion, hero inicial idêntico, travessia ao scroll e zero loop ao repouso. Capturar sequência de movimento normal/reduzida e comparar.
