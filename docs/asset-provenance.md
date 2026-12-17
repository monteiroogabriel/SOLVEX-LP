# Origem dos materiais

| Asset | Origem | Tratamento |
|---|---|---|
| `public/brand/solvex-logo.webp` | Solvex_Logo_Principal.png, kit oficial do Drive | Redimensionamento para 560px e WebP |
| `public/brand/solvex-logo.png` | A mesma marca oficial | PNG para compatibilidade do rasterizador Open Graph |
| `public/brand/solvex-symbol.webp` | Solvex_Simbolo_Verde.png, kit oficial | Compressão WebP sem substituição do símbolo |
| `src/content/symbol.json` | Máscara alfa de Solvex_Simbolo_Verde.png | Extração de contornos e simplificação de 5px, extrudidos em Three.js |
| `src/app/icon.png` | Solvex_Simbolo_Verde.png | Redução a 64px |
| `public/projects/hub-da-fe.webp` | https://hubdafe.vercel.app/, captura de 16/12/2026 | Captura do site real a 1440 × 1000 e WebP |
| `public/projects/sendflush.webp` | https://sendflush.lovable.app/, painel autenticado, captura de 17/12/2026 | Dados da conta e indicadores ocultos, conversão a WebP |
| `public/projects/sendflush-schedule.webp` | Formulário de agendamento do SendFlush | Formulário sem dados de cliente, convertido a WebP |
| `public/projects/sendflush-reports.webp` | Relatórios internos do SendFlush | Contatos, campanha e métricas ocultos, conversão a WebP |
| `src/app/fonts/*` | Google Fonts, Space Grotesk e Inter | Arquivos locais e licenças OFL incluídos |
| Open Graph | Código em src/app/opengraph-image.tsx | Composição com logo e tipografia oficiais |

O usuário confirmou HUB da Fé como trabalho da Solvex para cliente e forneceu o link para compor o portfólio. Os mockups do Drive foram usados como referências, não como capturas de projetos entregues. Nenhuma imagem ou trabalho do portfólio Jack foi atribuído à Solvex. Os originais ficam ignorados pelo Git em `.reference/`.

## Revisão de qualidade

Os logos consumidos na interface agora são os SVGs editáveis de `public/brand/`. São reconstruções vetoriais refinadas da referência recebida, não simples ampliações do raster. Originais foram preservados e o wordmark foi reconstruído em curvas, sem fonte externa. PNGs HD derivam desses SVGs por `scripts/rebuild-brand.mjs`.

`hero-3d-{768,1280,2048}.webp` e `hero-3d-master.png` são renders determinísticos da mesma geometria/câmera/luzes em `src/lib/hero-model.ts`, gerados por `scripts/render-hero.mjs`. A iluminação foi pré-calculada e comprimida por um filtro delta reversível + gzip, sem perda. A imagem 2D ampliada deixou de ser usada no primeiro frame. O 3D continua interativo, com renderização sob demanda.

`output/brand-refined/Mockups/Cartao_e_App_Restaurado.png` foi restaurado com ImageGen nativo a partir do mockup original. É ilustração de aplicação da marca, não foto documental. O prompt está no LEIA-ME do kit. O painel de identidade HD foi reconstruído em HTML, com vetores e fontes locais, preservando paleta e identidade. As capturas ES/mobile mostram a página; a versão EN é uma prévia visual de tradução, sem alteração do idioma publicado.

As versões novas estão na pasta Google Drive `06 — Materiais HD e vetores`; os arquivos anteriores não foram apagados nem sobrescritos.
