# Relatório do canal Nexus Tech IA: semana de 23 a 29/11/2026 (Produtor)

Fontes: `data/metricas.json` (semana 2026-11-23, `youtube` e `origens`), `data/youtube.json` (28 dias, lido em 28/11), `data/visitas.json`, `data/videos.json`, `data/videos/vozes.json`, `data/relatorio_metricas.md` (Luisa, 30/11) e a pasta `data/videos/roteiros/`. As views por vídeo são o total desde a publicação, não só da semana. Retenção da semana só existe para o Dreamcast (46% nos 2 primeiros dias); o % assistido dos outros vídeos vem de `youtube.json` (28/11). CTR da capa não foi coletado nesta semana. Amostra pequena: os números mostram direção, não prova.

## 1. Resumo
| Número | 23 a 29/11 | 16 a 22/11 | Variação |
|---|---|---|---|
| Views | 1,1 mil (arredondado pelo Studio) | 168 | cerca de 6,5 vezes |
| Horas assistidas | 3,1 | 1,1 | quase o triplo |
| Inscritos novos | +1 | 0 | +1 |
| Visitas ao blog vindas do YouTube | 1 | 0 | a primeira |

Na janela de 28 dias (`youtube.json`, 28/11): 5.273 views, 19,0 horas, +3 inscritos, 7.068 impressões, 2,0% de CTR e 49,3% assistido. A janela passou de 4.395 views em 23/11 para 5.273 em 28/11.

**Por que a semana subiu: voltamos a publicar.** A grade pede 9 vídeos (`config.yaml > video.grade`); 7 entraram em `videos.json` (contra 2 na semana anterior). Ficaram fora 2 roteiros prontos: o 60s "GTA 6 no PC: site diz 72% e 4 fps" (25/11) e o Histórias Tech #5 "ChatGPT, 4 anos" (29/11). O tutorial do OBS (24/11) está registrado com `voz` e `post` vazios.

## 2. Vídeos da semana e os que trouxeram gente ao blog
**Ao blog: 1 visita** com origem YouTube na semana (`metricas.json > origens`), a primeira desde que o canal existe. O painel não diz de qual vídeo veio, então não há como listar "os 3 vídeos que mais trouxeram gente". O que dá para dizer: dos Shorts da semana, só 2 tinham post ligado em `videos.json`, os dois apontando para o guia da Black Friday (`black-friday-2026-eletronicos-como-nao-cair-em-preco-falso`): Galaxy A e Procon. Além deles, só o Lá Fora do Xiaomi 18 Pro tinha post. A visita veio na semana em que o canal começou a apontar para o blog, e isso confirma a ação 2 da semana passada.

Views por vídeo (total desde a publicação, `metricas.json` de 30/11; % assistido de `youtube.json` de 28/11):
| Vídeo | Quadro | Voz | Views | % assistido | Post ligado |
|---|---|---|---|---|---|
| Black Friday 2026: 17 armadilhas que o Procon listou (24/11) | 60s | Fenrir | 414 | 47,2% | guia da BF |
| História do Dreamcast (28/11) | historias | Orus | 259 | 46% (2 dias) | não |
| Galaxy A: preço pode subir até 19% em 2027, rumor (23/11) | 60s | Fenrir | 126 | 44,5% | guia da BF |
| História do Tamagotchi (22/11, fechou a semana passada) | historias | Orus | 120 | 26,2% | não |
| WhatsApp agendar mensagem: até 14 dias (26/11) | 60s | Fenrir | 115 | 39,3% | não |
| Metas de celulares 2027: Xiaomi corta 30 milhões (27/11) | 60s | Fenrir | 83 | 35,3% | não |
| Xiaomi 18 Pro preço Brasil (26/11) | lafora | Orus | 3 (28/11) | 4,5% | sim |
| Celular como webcam no OBS (24/11) | tutorial | sem registro | 2 (28/11) | 2,3% | não |

- **Procon** foi o mais visto: 992 impressões na janela de 28 dias, mas só 0,3 hora assistida. Pauta de serviço na semana certa traz gente; o começo não segura (47,2%).
- **Dreamcast** fez 259 views em 2 dias, mais que o Tamagotchi em uma semana (120). Histórias Tech com console clássico e número no título ("durou 3 anos") puxou mais.
- **Os 4 60s da semana ficaram abaixo da média do quadro** (57,6%, últimos 10, conta da Luisa): Galaxy A 44,5%, Procon 47,2%, WhatsApp 39,3%, Metas 35,3%.

## 3. Short x longo (28 dias, `youtube.json`)
| Formato | Vídeos | Views | Horas | Inscritos | % assistido médio | Impressões |
|---|---|---|---|---|---|---|
| Short | 19 | 4.997 | 16,0 | 3 | 53,9% | 3.377 |
| Longo | 7 | 279 | 2,9 | 1 | 17,9% | 3.685 |

- **O Short é o que funciona**: 95% das views e 85% das horas.
- **O longo recebe mais impressões que o Short e perde a pessoa no começo**: 17,9% assistido em média.
- **Lá Fora, Aqui é o pior quadro pela 2ª semana**: o Xiaomi 18 Pro saiu na quinta mesmo com o quadro pausado no relatório passado, e fez 3 views e 4,5% assistido. Média do quadro: Chromagraph 10 views, Xiaomi 18 Pro Max 7, Xiaomi 18 Pro 3.
- **Tutorial segue dividido**: "Vários WhatsApp no iOS" tem 4,7% de CTR em 870 impressões, 120 views e 1 inscrito; o do OBS fez 2 views e 2,3% assistido. O formato funciona quando a dúvida tem busca forte.

## 4. Vozes Fenrir x Orus (decisão da Luisa em `data/videos/vozes.json`, 30/11)
Vídeos por voz: Fenrir 12 (10 Shorts, 2 longos), Orus 8 (5 Shorts, 3 longos). Shorts: Orus 51,9% assistido (5 vídeos, Dreamcast incluído) contra Fenrir 48,9% (10), 6% a mais para o Orus. Longos: Orus 20,4% (3) contra Fenrir 19,6% (2), 4% a mais. **Diferença menor que 10% e Orus com menos de 10 vídeos: fica 50/50.** É a 2ª semana seguida com Orus na frente nos Shorts, mas a vantagem caiu de 17% para 6%. Atenção: nesta semana todos os 60s saíram com Fenrir e os Histórias Tech com Orus, então a comparação mistura voz e quadro. O tutorial do OBS segue sem `voz` em `videos.json` e não entra na conta.

## 5. Aprendizados
1. **Publicar todo dia traz o canal de volta**: 7 vídeos fizeram 1,1 mil views; 2 vídeos fizeram 168 na semana anterior.
2. **Número na 1ª frase não bastou**: os 4 60s abriram com número e retiveram em média 41,6%, 16 pontos abaixo da média. O que separa os melhores dos piores é o tema (conta da Luisa): fato confirmado que o espectador sente (Vivo Satélite 106,6%, PS5 100 milhões 85,7%, Anatel 62,2%) contra rumor (Galaxy A) e número de indústria (metas de fábrica, 35,3%).
3. **Short com post ligado leva gente ao blog**: a primeira visita vinda do YouTube chegou na semana em que 2 Shorts apontaram para o guia da BF.
4. **Histórias Tech de console clássico puxa views**: Dreamcast 259 em 2 dias, Orkut 350, Tamagotchi 120.

## 6. Três ações para a semana de 30/11 a 6/12
1. **Grade inteira no ar e tudo registrado** (meta: acessos). Publicar os 9 vídeos da grade. O Histórias Tech #5 (ChatGPT, 4 anos) já tem roteiro e sai no próximo sábado se não tiver ido ao ar; o GTA 6 no PC (25/11) só entra se a notícia ainda valer. Quem publica completa `voz` e `post` do tutorial do OBS em `videos.json`.
2. **60s só com fato confirmado que mexe no dia a dia** (meta: engajamento). Variável única da Luisa: preço que já vale, regra, serviço, sem rumor nem número de indústria; 30 a 40 s; comparar com a média de 57,6%. Todo Short leva um post do blog na descrição e no comentário fixado. Com a Black Friday encerrada, o link passa a ser um post perene (tutorial ou lista de energia, que são o que o leitor do blog mais abre segundo a Luisa), não mais o guia da BF. Objetivo: 2 visitas com origem YouTube.
3. **Lá Fora pausado de verdade, quinta vira tutorial** (meta: acessos). Na quinta (3/12), no lugar do Lá Fora, Aqui, sai um tutorial "como fazer" com termo do `data/vidiq.json` de volume alto e concorrência baixa, com a resposta nos primeiros 15 segundos (o modelo é o "Vários WhatsApp no iOS"). No Histórias Tech, priorizar console ou marca clássica com número no título, como o Dreamcast.
