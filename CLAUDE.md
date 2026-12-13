# Portal "Nexus Tech": regras do projeto

Este repositório é um portal de tecnologia (notícias de celulares, games, IA e
tecnologia, análises e tutoriais) com um **guia de compras** de eletrônicos
custo-benefício. Ganha com anúncios do Google AdSense e com o programa de
afiliados do Mercado Livre. Os agentes em `.claude/agents/` mantêm o site
todos os dias.

**Todo texto é escrito na voz de Rafa Lins** (`editorial/voz.md`), seguindo o
manual de redação (`editorial/manual.md`).

## Estrutura
- `config.yaml`: nome do site, editorias (notícias), subnichos (guia de
  compras), quantos posts por dia, autor, anúncios e domínio.
- `editorial/voz.md` e `editorial/manual.md`: a voz do autor e o método de
  cada formato (notícia, análise, tutorial, guias de compra).
- `data/produtos.csv`: catálogo de produtos com link de afiliado. Links só
  entram pela skill `cadastrar-produtos` (que gera no Gerador de Links do
  Mercado Livre pelo Chrome do dono) ou pelo próprio dono. Nenhum agente
  inventa ou altera um `link_afiliado`.
- `data/palavras.json`: termos reais de busca (autocompletar do Google e do
  Mercado Livre, Search Console), atualizado toda segunda por
  `scripts/palavras.py`. Toda palavra-chave de post sai daqui.
- `data/pautas.json`: fila de pautas (ideias de posts) criada pelo pesquisador.
- `data/sugestoes_produtos.md`: produtos que o curador recomenda o dono cadastrar.
- `data/estrategia.md`: **plano da semana** com as 4 metas (vendas, cliques,
  acessos, engajamento), decidido na reunião de segunda. Todos leem antes de trabalhar.
- `data/mural.json`: mural da equipe. Agentes trocam pedidos com
  `python3 scripts/mural.py listar|postar|responder`.
- `data/relatorio_seo.md`: relatório semanal do estrategista de SEO.
- `data/metricas.json` e `data/relatorio_metricas.md`: números da semana e
  análise do `analista` (visitas, cliques no ML, pedidos, Google).
- `data/relatorio_vendas.md`: apostas de venda da semana (agente `vendas`).
- `data/visitas.json` e `data/relatorio_diario.md`: visitas de cada dia e a
  leitura diária do `analista` (o que bombou ontem e o que fazer hoje).
- **Marketing** (agente `marketing`, apelido Promo): campanhas sazonais e cupons em
  `data/campanhas.json`, cupons colados pelo dono em `data/cupons.md`, banners com fotos reais
  gerados por `scripts/banner.py` em `content/imagens/banners/`. O site mostra a campanha ativa
  na faixa do topo, no meio dos posts, na lateral, na home e em `/ofertas/`.
- `data/redes.md`: textos prontos para WhatsApp, X, Instagram e TikTok de cada
  post, escritos pelo agente `viral` para o dono postar.
- **Departamento de vídeo** (canal Nexus Tech no YouTube): agentes `tendencias`,
  `produtor` e `roteirista`, skill `canal-diario`, linha editorial em
  `editorial/canal.md` (canal dark de tecnologia sério; venda é consequência),
  tendências do dia em `data/tendencias.json`. Roteiros em `data/videos/roteiros/`,
  registro dos vídeos publicados em `data/videos.json`, análise semanal em
  `data/relatorio_canal.md`. Vídeos com motion montados por
  `scripts/video_motion.py` + projeto Remotion em `video/` (reserva sem motion:
  `scripts/video.py`), com voz Gemini (Fenrir/Orus em teste A/B; reserva grátis Kokoro), prints de matérias com `scripts/midia.py`. Licença
  do Remotion: grátis para pessoa física e empresas de até 3 pessoas.
- `content/posts/*.md`: os posts (Markdown com frontmatter YAML).
- `design/marca.yaml`: identidade visual (cores, fontes, logo, regras), mantida
  pelo agente `designer`. O site lê as cores e fontes daqui.
- `content/imagens/`: fotos reais dos posts (produto, divulgação oficial ou
  licença livre), baixadas por `scripts/imagem.py` com crédito.
- `scripts/verificar.py`: checagem de qualidade. Rode antes de terminar.
- `site/build.py`: gera o site em `_site/` (o GitHub Actions faz isso sozinho).

## Formato de um post
Notícia, análise ou tutorial (com `editoria`):
```markdown
---
titulo: "Samsung confirma o Galaxy X no Brasil: preço e data"
slug: samsung-galaxy-x-brasil-preco
descricao: "Linha fina com o dado mais útil que não está no título."
palavra_chave: "galaxy x preço brasil"
editoria: celulares        # celulares | games | inteligencia-artificial | tecnologia | analises | tutoriais
tipo: noticia              # noticia | analise | tutorial
publicado: 2026-10-29 14:30
atualizado: 2026-10-29
fontes:
  - nome: "Samsung Newsroom Brasil"
    url: "https://..."
tags: ["Samsung", "Galaxy X", "lançamento"]
capa_frase: "Chegou ao Brasil"
imagem:                    # o designer preenche com scripts/imagem.py
  arquivo: samsung-galaxy-x-brasil-preco.jpg   # em content/imagens/
  credito: "Divulgação/Samsung"
  licenca: "Divulgação"
  fonte: "https://..."
---
```
Guia de compras (com `subnicho`):
```markdown
---
titulo: "Os 5 melhores fones Bluetooth até R$ 200 em 2026"
slug: melhores-fones-bluetooth-ate-200
descricao: "Até 155 caracteres, com a palavra-chave e um motivo para clicar."
palavra_chave: "melhor fone bluetooth até 200 reais"   # termo real do palavras.json
palavras_secundarias: ["fone bluetooth barato bom", "fone sem fio custo beneficio"]
subnicho: fones-caixas-bluetooth
tipo: lista          # lista | review | comparativo | guia
produtos: [id-1, id-2]
publicado: 2026-10-28
atualizado: 2026-10-28
capa_frase: "10.000 mAh que cabem no bolso"   # o designer escreve
faq:
  - pergunta: "..."
    resposta: "..."
---
Texto em Markdown. Para mostrar o card de um produto com botão de compra,
escreva numa linha sozinha: {{produto:ID}}
Link de oferta no meio do texto: {{link:ID}} ou {{link:ID|texto}}.
Botão pequeno (cabe em tabela): {{botao:ID}} ou {{botao:ID|Ver preço}}.

Componentes visuais (o designer aplica; cada bloco fecha com ::: sozinho):
:::pros            :::contras          :::veredito
- ponto            - ponto             Uma frase forte.
:::                :::                 :::
:::dica            :::atencao   (título opcional na mesma linha: ":::dica Antes de comprar")
```

## Regras inegociáveis (valem para todos os agentes)
0. **Notícia só com fonte.** Fato confirmado na fonte oficial ou em duas fontes
   confiáveis, listadas em `fontes`. Rumor é tratado como rumor. Nunca copie
   nem parafraseie de perto o texto de outro site.
1. **Nunca invente fatos.** Especificações, preços, notas e números de
   avaliações vêm de `data/produtos.csv` ou de páginas que você abriu com
   WebFetch/WebSearch nesta execução. Se não tiver certeza, não escreva.
   Não afirme ter testado um produto pessoalmente.
2. **Preço não vai no texto dos guias de compra.** Preços mudam. Diga "veja o
   preço atual" e deixe o card mostrar a faixa de preço do CSV. Em notícias de
   lançamento, o preço oficial entra com a data ("preço de lançamento").
3. **Links de compra só via `{{produto:ID}}`**, com IDs de produtos com
   `ativo=sim` no CSV. Nada de colar links do Mercado Livre no texto.
4. Português do Brasil, tom de amigo que entende de tecnologia: direto, sem
   exageros ("o melhor do universo"), sem enrolação.
5. Escreva para pessoas primeiro: responda a dúvida real de quem pesquisou,
   com prós e contras honestos e para quem cada produto **não** serve.
6. Não copie textos de outros sites; pesquise e escreva com suas palavras.
7. Nunca edite `.github/`, `site/`, `scripts/` ou `config.yaml` durante a rotina.
   Só o `designer` edita `design/`.
8. Todo post novo ou atualizado passa por `seo` → `viral` → `vendas` →
   `designer` antes de ser publicado.
10. Ninguém trabalha isolado: leia o plano e o mural antes, responda o que
    resolveu e peça ajuda pelo mural quando outro agente puder destravar uma meta.
9. O repositório é público: nunca escreva valores em R$ de ganhos ou
   comissões em arquivo nenhum.

## Canal Bíblia Animada (projeto separado)
`canal-biblia/` é outro canal (YouTube, TikTok e Drive para o Instagram), de histórias bíblicas em
animação 2D. **Não** usa a voz de Rafa Lins nem as regras de posts acima: segue `canal-biblia/CATALOGO.md`
e as skills `biblia-roteiros` (roteiros, GitHub Actions) e `biblia-publicar` (Chrome do dono).
Produção diária: workflow `biblia-diario.yml` (vídeos num Release `biblia-AAAA-MM-DD`); roteiros novos:
`biblia-roteiros.yml`. Configuração em `canal-biblia/config.yaml`; fila em `canal-biblia/fila.json`.
Os agentes da Nexus não mexem nessa pasta.

## Conferente e horários do computador
- **Conferente** (agente `conferente`, apelido Lupa): nenhum vídeo da Nexus (YouTube e Segura Aí 3D) vai
  ao ar sem o ok dele. `scripts/conferir.py` tira um quadro de cada cena com a fala embaixo, compara a
  capa com as anteriores e aponta fala que cita algo que a cena não mostra; o agente olha e grava
  aprovado/reprovado em `data/conferencia.json`. Reprovado sai do Release (Segura Aí: o roteiro volta com
  status `revisar`). Shorts do YouTube têm capa própria (`SLUG-capa.jpg`, vertical).
- **O computador do dono só fica ligado das 00:00 às 08:00.** Tudo que usa o Chrome dele roda nessa janela
  (YouTube ~01:13, Segura Aí ~02:17, visitas ~05:41, métricas e produtos ~06:13 seg/qui, vagas ~07:17).
  O que roda no GitHub Actions não depende dele.

## Canal Segura Aí 3D (TikTok, projeto separado)
`segura-ai/` é o canal de TikTok de segurança do dia a dia **e de "como funciona por dentro"** (usinas,
minas, siderúrgicas, barragens) em animação 3D (three.js), conta `@seguraai3d`
(antes `@nexus_tech_ia`). **Não** usa a voz de Rafa Lins nem as regras de posts acima: segue
`segura-ai/CATALOGO.md` e as skills `segura-roteiros` (roteiros, GitHub Actions) e `segura-publicar`
(Chrome do dono: agenda 2 vídeos por dia no próprio TikTok) e `segura-testes` (agente Lab: mede cada vídeo no TikTok Studio e firma em `segura-ai/estrategia.json` o gancho, a legenda, as hashtags e o horário que dão mais visualizações). Produção diária: workflow `segura-diario.yml` (vídeo num Release
`segura-AAAA-MM-DD`); roteiros novos: `segura-roteiros.yml`. Os agentes da Nexus não mexem nessa pasta.

## Escritório
`site/templates/escritorio.html` mostra os departamentos (Redação, Métricas, Copa, Estúdio YouTube,
Estúdio Bíblia, Estúdio TikTok). Um agente só anda e trabalha na tela quando a rotina dele está rodando
de verdade: o escritório consulta as rotinas em andamento no GitHub Actions e o arquivo `data/ao_vivo.json`
(tarefas no Chrome marcam com `python3 scripts/escritorio.py trabalhando AGENTE "tarefa"` + push e
desmarcam com `feito`/`erro`). Agente novo = acrescentar em `AG` e `ROTINAS` no template e o apelido em `config.yaml > equipe`.
