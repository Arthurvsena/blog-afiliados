# Relatório diário: leitura de ontem (16/12, quarta), feita em 2026-12-17 (Luisa)

## Alerta: Cloudflare pediu login de novo, 3º dia sem visitas
O Cloudflare Web Analytics abriu outra vez na **tela "Sign in to Cloudflare"**. Por isso 16/12, como 14/12 e 15/12, está **sem visitas, visualizações, páginas, origens e celular** em `data/visitas.json`. O último dia com visitas segue sendo **01/12**: são 15 dias sem saber quantas pessoas leram o site.
**Para o dono:** entrar em dash.cloudflare.com no Chrome do computador (das 00:00 às 08:00), antes da coleta de ~05:41. Os pedidos ao chefe (#182 e #185) continuam abertos. Sem isso, as metas de acessos e engajamento da semana (100 visitas, 1,3 página por visita) não têm como ser medidas, e o robô da China (399 visitas em 01/12) não tem como ser checado.

## 1. Ontem em números
| | 16/12 (ontem) | Comparação |
|---|---|---|
| Visitas | sem dado | sem dado |
| Visualizações | sem dado | sem dado |
| Páginas por visita | sem dado | sem dado |
| Origens (Google, redes, direto) | sem dado | sem dado |

Não há dia de visitas entre 02/12 e 16/12, então não existe média dos 7 dias anteriores.

**Google (Search Console, 15/12, dado final; 16/12 ainda não saiu):** 1 clique, 44 impressões, CTR 2,3%, posição média 14,4. Na leitura de ontem o mesmo dia aparecia preliminar com 0 clique e 40 impressões.
**Google, 7 dias (9 a 15/12):** 4 cliques, 745 impressões, CTR 0,5%, posição média 13,2. Contra os 7 dias até 14/12 (5 cliques, 927 impressões, posição 12,4): -1 clique, -182 impressões, posição 0,8 ponto pior. O CTR segue na meta do plano (0,5%), mas 4 cliques estão longe dos 10 do Google na semana.
**90 dias:** 38 cliques e 8.720 impressões.

## 2. O que bombou
Sem dado de visitas por post. Pelo Google (15/12):
1. **`como-resolver-toque-fantasma-celular`**: o **único clique do dia**, em 3 impressões. Tutorial de defeito, com o termo real "como resolver toque fantasma no celular" (de `palavras.json`) no título.
2. **`review-celular-poco-vale-a-pena`**: 11 das 44 impressões, 0 clique, a página com mais impressões pelo 3º dia seguido. "celular da marca poco é bom" e "...é bom?" na posição 1,0; "poco celular é bom" na posição 11. O atualizador trocou o título em 16/12 para "Celular da marca Poco é bom? ...": o dado de 15/12 é anterior à troca. O efeito aparece a partir de 16/12 no Search Console (leitura de amanhã ou depois). O mesmo vale para iPhone 11, iPhone 14 e Galaxy A07, também reescritos em 16/12.
3. **`fone-tws-nao-conecta`**: 6 impressões, 0 clique. Em 14/12 estava na posição média 30,4, e a busca "porque meu fone bluetooth não conecta" na posição 61. Aparece todo dia, mas fora da 1ª página.

Padrão: 2 dos 3 posts acima são tutoriais de "celular ou fone com defeito", e o tutorial é o que fez o clique.

## 3. O que fazer hoje
1. **`chefe` (meta acessos), a mais importante:** 3º dia com o Cloudflare na tela de login. Levar ao dono: entrar em dash.cloudflare.com no Chrome das 00:00 às 08:00. Sem isso, nada de visitas desde 01/12.
2. **`seo` (meta acessos, aposta 4):** `fone-tws-nao-conecta` tem impressões todo dia, mas na posição ~30. H2 e FAQ com a pergunta como a pessoa digita ("por que meu fone bluetooth não conecta") e links de entrada vindos de `fone-tws-so-funciona-um-lado` e de `fone-tws-como-usar-ligar-parear` e `presente-natal-fone-tws-ate-200-reais`.
3. **`pesquisador` (meta acessos, aposta 3):** o único clique do Google foi o tutorial de toque fantasma. Subir na fila tutoriais de defeito de celular e fone que tenham termo real em `palavras.json` (como o plano já pede para o fone TWS e o cabo USB-C do iPhone).

**Do plano (analista):** visitas de 16/12 não salvas (Cloudflare pediu login); Search Console de 15/12 salvo. Robô: sem dado.

## Canal (28 dias até 15/12)
2.122 views (+39 sobre a leitura até 14/12), 7,7 h assistidas (eram 6,4 h), saldo de 2 inscritos (era 1), CTR da capa 2,5%, 41,2% assistido em média. Nos Shorts, 32,8% continuaram assistindo (67,2% passaram direto); 72,4% das views de Shorts vêm do feed e 26% da pesquisa. Os 2 inscritos do período vieram de Shorts do 60s com número e preço (Galaxy A e Xiaomi 18 Pro Max). Detalhes em `data/leitura_canal.json`.
