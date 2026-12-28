# Relatório SEO: 2026-12-28 (Popo)

## Reunião de 28/12
Base: `palavras.json` (28/12), `visitas.json` (Google só até 16/12; sem Cloudflare desde 01/12) e o plano de 21/12. Volume pequeno: direção, não prova.

**Aposta 4 (links internos e indexação): entregue.** Hub `qual-iphone-usado-comprar-2026` (palavra-chave "qual iphone vale a pena comprar custo beneficio", existe em `palavras.json`) linka as 5 análises; Game Pass x PS Plus linka o guia anual com a âncora "Xbox Game Pass Ultimate 12 meses"; A07 linka celulares até R$ 2.000 e A57. Lista de 5 URLs de indexação está em 22/12 abaixo. **Pendência fechada hoje:** as 5 análises (iPhone 11 a 15) não linkavam de volta ao hub; agora linkam, e `verificar.py` passa nas 5.

**Oportunidades (sem `coberto_por`, ignorando WhatsApp):** cabo usb c (4,05; hub de energia, sem produto novo), cabo usb c apple (3,83; fundir com `cabo-usb-c-lightning-qual-comprar-iphone`), tomada inteligente ekaza (3,64), cabo usb c baseus (3,49), teclado gamer magnético (3,42), fone tws m25 (3,30), tomada inteligente novadigital (3,26), inteligência artificial para celular grátis (3,25), teclado gamer logitech (3,21), fone bluetooth samsung (3,13). A maioria depende de produto no catálogo; sem pauta nova hoje.

**Quase na 1ª página (Google até 16/12):** sem dado novo por consulta: dias 14 a 16/12 têm só 44 a 70 impressões e consultas isoladas (poco celular é bom, pos. 11; review-celular-poco, 11 impressões). Mantém o que o plano já lê: iPhone 11, Game Pass x PS Plus e Game Pass 12 meses, Galaxy A07 (126 impressões, pos. 18,5). Falta ler 17 a 28/12 no Search Console.

**Clusters:** iPhone usado completo (hub + 5 análises, ligados nos dois sentidos); falta oferta de iPhone no catálogo. Energia/cabos: falta hub "cabo usb c". Sem subnicho de roteador.

**Sazonalidade (8 semanas):** pós-Natal (configurar presente novo), Ano Novo, CES (janeiro), volta às aulas (fim de jan e fev); tirar tom de presente dos guias.

**Ações do dono:** pedir indexação das 5 URLs; entrar no Cloudflare e rodar `metricas-semanais`; decidir iPhone 11 a 14 no catálogo.

**Top 5 da semana:** 1) ler Google 17 a 28/12; 2) hub "cabo usb c"; 3) tutoriais pós-Natal; 4) tirar menção a presente dos guias; 5) oferta no hub do iPhone.

---

Base: `data/metricas.json` (última semana fechada: 23/11, com 1.570 impressões, 4 cliques, CTR 0,3%, posição 14,3), `data/visitas.json` (diário até 01/12; 02 a 07/12 ainda sem dado de Search Console no arquivo), `data/palavras.json` (atualizado 08/12), `data/pautas.json` e os posts. Volume pequeno (menos de 100 visitas por semana): é direção, não prova. Dados de 01/12 estão marcados como preliminares.

## Atualização da reunião de 21/12 (Popo)
Base: `relatorio_metricas.md` de hoje (Google 9 a 15/12: 745 impressões, 4 cliques, CTR 0,5%, posição 13,2; ML 8 a 14/12: 35 cliques, 3 pedidos) e `palavras.json` de 21/12. Sem visitas (Cloudflare fora): direção, não prova.

**Aposta de links internos/hub (checada nos arquivos)**
- Feito: as análises de iPhone 11, 12, 13, 14 e 15 se ligam entre si (11 e 14 reescritos em 16/12); a pauta `qual-iphone-usado-comprar-2026` existe.
- Não feito: o post-hub ainda não foi escrito (só pauta); `xbox-game-pass-ou-ps-plus-qual-assinar` não usa a âncora "xbox game pass ultimate 12 meses" nem linka o guia anual; `galaxy-a07-vale-a-pena-review` não linka nenhum post de celular de entrada, só 3 posts gerais. O H2 "Review celular Samsung Galaxy A07" já existe.
- Lista de URLs para o dono pedir indexação: analise-iphone-11, analise-iphone-14, xbox-game-pass-ultimate-12-meses-vale-pagar-anual-cartao, melhores-fones-tws-ate-200-reais e a lista de caixas até R$ 100.

**Atualização 22/12 (Popo, aposta 4, mural #203): feito**
- Hub `qual-iphone-usado-comprar-2026` já linka as 5 análises (11 a 15), tabela e H2.
- Game Pass x PS Plus agora tem link inline com a âncora "Xbox Game Pass Ultimate 12 meses" para o guia anual.
- Galaxy A07 linka celulares até R$ 2.000 e Galaxy A57 (faixas de preço).
- URLs para o dono pedir indexação no Search Console (Inspeção de URL, uma por vez):
  1. /posts/qual-iphone-usado-comprar-2026/
  2. /posts/analise-iphone-11-vale-a-pena-em-2026/
  3. /posts/xbox-game-pass-ou-ps-plus-qual-assinar/
  4. /posts/xbox-game-pass-ultimate-12-meses-vale-pagar-anual-cartao/
  5. /posts/galaxy-a07-vale-a-pena-review/

**Oportunidades (sem `coberto_por`, ignorando notícias de WhatsApp):** cabo usb c (3,80, hub de energia), fone bluetooth lenovo (3,75), cabo usb c apple (3,67, fundir no post do cabo para iPhone), tomada inteligente ekaza (3,64), headset gamer redragon (3,56), fone bluetooth philips (3,51), cabo usb c baseus (3,49), teclado gamer magnético (3,42), carregador usb c (3,30). Todos dependem de produto no catálogo, exceto cabo usb c e carregador usb c (hub, sem produto novo). Headset Havit e cabo iPhone já estão em `coberto_por`.

**Quase na 1ª página:** iPhone 11 (224 impressões, pos. 8,6 no acumulado), Game Pass/PS Plus (198, pos. 11,1), Galaxy A07 (126, pos. 18,5). CTR subiu para 0,5% mas as impressões caíram 53%: o gargalo agora é volume, não só snippet.

**Canibalização:** inalterada (Game Pass guia anual x posts mensais; fones TWS; power banks). Natal passa; pós-Natal o foco é "o que fazer com o presente novo" (tutoriais) e janeiro (CES, volta às aulas).

## Histórico: reunião de 15/12 (Search Console de 01/12 é o último dado)
Sem dado novo desde 01/12: tudo abaixo é direção, não prova.
1. **iPhone 11 com 0 cliques na posição 1,7** (136 impressões; "iphone 11 vale a pena em 2026" na posição 1,0). Posição 1 sem clique é problema de snippet: o título atual ("Vale a pena comprar o iPhone 11 em 2026? Só com bateria boa") não bate com a consulta exata ("vale a pena em 2026", "compensa em 2026"). Trocar para começar pela consulta real e pela decisão, ex.: "iPhone 11 vale a pena em 2026? Só com bateria boa" (e manter "compensa" na descrição e num H2). O `slug` já tem a forma buscada. Mesmo ajuste no iPhone 14 (49 impressões, posição 6,6): título pode usar "iPhone 14 vale a pena em 2026".
2. **Game Pass Ultimate 12 meses** (posição 12 a 13, 83 impressões em 30/11): post já foi reescrito em 08/12; agora o ganho é link interno. Linkar a partir de `xbox-game-pass-ou-ps-plus-qual-assinar` (6,5 de posição) e dos posts de dezembro, com âncora "xbox game pass ultimate 12 meses".
3. **Hub de iPhone usado** (pauta `qual-iphone-usado-comprar-2026` criada): resolve a canibalização entre as 4 análises, que hoje disputam "vale a pena comprar o iphone X em 2026" sem ligação entre si. Cada análise linka para as outras 3 e para o hub.
4. **Galaxy A07** (posição 13,1, 22 impressões): falta H2 com "review celular samsung galaxy a07".
Canibalização Game Pass: posts mensais (novembro, 15/11, dezembro) usam "xbox game pass" genérico; o guia de assinatura deve ser o único a mirar "xbox game pass ultimate" e "xbox game pass ou ps plus". Os posts mensais linkam para ele e não para si.

## Oportunidades de palavras (sem `coberto_por`, por força)
Ignorei notícias de WhatsApp (efêmeras). Entre os 1.219 termos sem post, os mais fortes:
| # | Termo | Força | Tipo | Situação |
|---|---|---|---|---|
| 1 | cabo usb c iphone | 4,06 | lista | pauta pendente; "cabo-usb-c-lightning-qual-comprar-iphone" já existe: atualizar com o termo em vez de post novo |
| 2 | headset gamer havit | 4,03 | review | pauta pendente (Havit H2002d ativo) |
| 3 | cabo usb c apple | 3,83 | lista | fundir com o item 1 |
| 4 | tomada inteligente intelbras | 3,78 | review | pauta pendente; não há tomada Intelbras no catálogo (só lâmpada e câmera): dono cadastra ou o post vira guia |
| 5 | teclado gamer branco | 3,78 | lista | pauta pendente; só há o Redragon Fizz K617 (cinza e branco) |
| 6 | carregador turbo motorola | 3,72 | guia | pauta pendente; sem produto Motorola no catálogo |
| 7 | tomada inteligente ekaza | 3,64 | review | sem pauta, depende de produto |
| 8 | cabo usb c | 3,63 | guia | hub genérico do cluster de energia |
| 9 | fone bluetooth lenovo / philips | 3,58 / 3,51 | lista | sem produto no catálogo; pedir ao curador |
| 10 | headset gamer redragon | 3,47 | lista | sem pauta pendente confirmada |
Já cobertos desde a semana passada: carregador turbo tipo c e fone tws jbl (os dois com post). Nenhuma pauta nova criada hoje: as melhores já estão na fila, o gargalo é publicar e cadastrar produtos. Termos de "presente de Natal" não existem em `palavras.json`; um guia de presentes só se justifica como hub dos posts por faixa de preço, sem tratá-lo como palavra de busca.

## Quase na 1ª página (posição 8 a 20)
- **iPhone 11** (`analise-iphone-11-vale-a-pena-em-2026`): em 01/12 teve 136 impressões, posição média 1,7 e 0 cliques (preliminar). A consulta "iphone 11 vale a pena em 2026" teve 48 impressões na posição 1,0. Na semana anterior estava na posição 8 a 10. Mudou o diagnóstico: o título e o H2 já foram trocados (atualizado em 01/12) e o post subiu, mas posição 1 sem clique indica snippet fraco, resposta direta na página de resultados (por exemplo, um resumo de IA) ou impressão de dia só de pico. Não dá para concluir com 1 dia; conferir 02 a 07/12 no Search Console antes de mexer de novo. Sobre o card: o post só tem o cabo Anker (linha 157, no fim do texto) e links no corpo; não há produto de iPhone 11 no catálogo. Ação: mover o primeiro `{{produto:}}` para depois do veredito (primeira tela) e reescrever a `descricao` para começar pela decisão ("Só vale com bateria acima de 80% e nota fiscal"). Não usar número de bateria que não esteja numa fonte do post.
- **iPhone 14** (`analise-iphone-14-vale-a-pena-em-2026`): 49 impressões em 01/12, posição 6,6, 0 cliques. Mesmo tratamento de snippet.
- **Game Pass x PS Plus** (`xbox-game-pass-ou-ps-plus-qual-assinar`): 41 impressões em 01/12, posição 6,5, 0 cliques; no diário, de 35 a 62 impressões por dia. As consultas que trazem impressão são em inglês e fora do assunto ("ps plus vs epic games", "game pass vs audible"): não perseguir. Melhorar o snippet para "xbox game pass ou ps plus" com a decisão na descrição, e linkar o post `xbox-game-pass-ultimate-12-meses-vale-pagar-anual-cartao` (83 impressões em 30/11 para "xbox game pass ultimate 12 meses", posição 12,4 a 13,1, 0 cliques). Este segundo post é o candidato real: título e H2 com "xbox game pass ultimate 12 meses" no começo e FAQ de duvida.
- **PS4** (`analise-ps4-vale-a-pena-em-2026`): a semana de 23/11 tinha 121 impressões na posição 6,7; já tem título com veredito ("Só Slim usado e barato") e ano. Entre as 5 páginas mais vistas do diário de 01/12 ele saiu; acompanhar, sem nova reescrita.
- **Galaxy A07** (`galaxy-a07-vale-a-pena-review`): 22 impressões em 01/12, posição 13,1; já tem o card do Samsung 25 W (linha 73). Falta H2 com a forma "review celular samsung galaxy a07" (termo de força 2,83, hoje coberto só por este post).
- Segunda leva (sem dado novo; usar o da semana de 23/11): Gemini Google AI Plus (86 impressões, posição 14,3), fone-tws-nao-conecta (único com cliques do Google: 1 em 28/11 e 1 em 29/11).

## Buscas com impressão sem post próprio
- "xbox game pass ultimate 12 meses": já tem post próprio, só falta subir de posição (acima).
- "compensa/vale a pena comprar iphone 11 em 2026": variações do mesmo post; não criar outro.
- "code review" (12 a 13 impressões): cai no post de Claude e code review do GitHub; é termo em inglês, ignorar.
- "lampada alexa", "como configurar alexa echo dot" (semana de 16/11): caem em `melhores-lampadas-inteligentes-alexa`; sem post dedicado de configuração da Echo Dot. Sugestão: tutorial "como configurar a Alexa Echo Dot" (ver se existe produto Echo ativo antes).

## Clusters
**Energia** (o que o leitor abre fora da home): existem melhores-power-banks, -20000mah, -iphone, power-bank-10000-ou-20000, como-escolher-power-bank, power-bank-solar, review UGREEN PB311, melhores-carregadores-turbo, melhores-carregadores-turbo-tipo-c, carregador-gan-ou-comum, carregador-usb-c-apple/notebook/samsung, cabo-usb-c-lightning-qual-comprar-iphone. Faltam: carregador turbo Motorola (sem produto), cabo USB-C genérico (hub) e power bank x carregador de parede. Todos devem trocar o bloco "veja também" entre as listas.
**iPhone usado** (hoje a maior fonte de impressões): existem análises do 11, 12, 13 e 14, iphone-novo-ou-recondicionado, vale-a-pena-trocar-bateria-do-iphone. Falta um hub "qual iPhone usado comprar em 2026" que ligue os 4 (cada análise compete só pelo próprio modelo) e que direcione quem está na análise do 11 para o 12 e o 13.
**Fone TWS**: existem melhores-fones-tws-bluetooth, -ate-200, -jbl, fone-bluetooth-jbl, tws-ou-ows, fone-tws-gamer, como-usar, nao-conecta, so-funciona-um-lado. Faltam: fone bluetooth iphone como lista (já existe fone-bluetooth-compativel-iphone-guia, conferir), review de um modelo ativo. Tutoriais devem levar às listas.
**Gamer / assinaturas**: existem os posts de Game Pass, comparativo com PS Plus e headsets (barato, PC, PS5, Bluetooth ou fio). Faltam: review Havit H2002d (pauta), teclado branco (pauta), PS Plus x Game Pass 12 meses diferenciado por título.
**Casa inteligente**: lâmpadas Alexa e câmeras Wi-Fi cobertas; falta tomada inteligente (Intelbras e Ekaza), depende de produto.

## Canibalização
- Game Pass: o termo principal da maioria dos termos de "xbox game pass" aponta para o post de novidades de 15/11 (`coberto_por` automático em `palavras.json`), e não para o guia de compra. Em `xbox game pass ultimate` (força 4,99), um post de notícia competindo com o guia anual; diferenciar: guia anual para compra e notícias só para o mês.
- fones-bluetooth-baratos-bons x melhores-fones-tws-ate-200-reais x melhores-fones-tws-bluetooth: diferenciar por título e H2 (preço, formato, uso).
- melhores-power-banks x melhores-power-banks-20000mah: a genérica como hub, a de 20000 para capacidade.
- melhores-carregadores-turbo x melhores-carregadores-turbo-tipo-c x carregador-usb-c-samsung: títulos e H2 distintos (potência, tipo de aparelho).
- Palavras-chave repetidas em notícias (nintendo switch 2, zelda ocarina, gta 6 vendas, gemini tasks, one ui 9): em notícia isso é normal, mas os 4 posts de "nintendo switch 2" devem apontar uns para os outros e para o guia de compra.

## Sazonalidade (próximas 8 semanas)
- Natal (25/12): não há post de presentes. Criar guias de presente por faixa (até R$ 100 e R$ 200) com fone, power bank, caixa e tomada; publicar até 12/12 para o Google indexar.
- Epic Games jogos grátis de Natal a partir de 10/12: post já existe; vira tráfego de notícia por alguns dias.
- Entre Natal e Ano Novo: caixas de som portáteis (Réveillon) e "melhores de 2026"; usar 2027 nos títulos só em conteúdo revisado.
- Janeiro: CES (06 a 09/01) para notícias; volta às aulas (notebook, fone, mochila) e, depois do Natal, queda de "iPhone usado".
- Lançamentos de Game Pass do mês (dezembro): atualizar o post já publicado em vez de criar outro.

## Ações do dono
1. Pedir indexação no Search Console de `xbox-game-pass-ultimate-12-meses-vale-pagar-anual-cartao`, iPhone 11 e iPhone 14 (títulos e descrições mudaram) e conferir 02 a 07/12.
2. Cadastrar produtos: tomada inteligente Intelbras, carregador Motorola, teclado branco, fone Lenovo/Philips (hoje sem produto ativo; só há Intelbras lâmpada e câmera).
3. Divulgar as listas de energia e os tutoriais de fone TWS no WhatsApp e no YouTube.

## Top 5 prioridades da próxima semana
1. Game Pass Ultimate 12 meses: título/H2/FAQ com o termo exato no começo e link para o comparativo (83 impressões em um dia, posição 12 a 13, 0 cliques).
2. iPhone 11 e 14: primeira oferta na primeira tela e descrição que começa pela decisão; medir CTR de 02 a 07/12 antes de reescrever.
3. Publicar os dois guias de presente de Natal até 12/12, ligados às listas de fone, power bank e caixa.
4. Publicar as pautas pendentes sem dependência de produto: headset Havit H2002d e atualização do cabo USB-C para iPhone.
5. Criar o hub "qual iPhone usado comprar" ligando as análises do 11, 12, 13 e 14.
