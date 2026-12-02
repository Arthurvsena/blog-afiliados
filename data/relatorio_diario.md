# Relatório diário: leitura de ontem (01/12, terça), feita em 2026-12-02 (Luisa)

## Alerta: robô da China tirado da conta
O Cloudflare mostrou **409 visitas brutas** em 01/12, mas **399 vieram da China** com navegador e sistema "Unknown", 1 página por visita, em ritmo constante (cerca de 9 a cada 15 minutos, das 13h à meia-noite), **164 delas em `/busca/`**. O Cloudflare não marcou como bot. Isso é robô: ficou **fora de todos os números e metas** abaixo.
**Para o dono:** vale olhar no Cloudflare (Segurança/WAF) uma regra de desafio ou bloqueio para esse padrão (China + navegador "Unknown", e acessos em série a `/busca/`). Se voltar hoje, o painel vai continuar inflado e o tráfego de verdade fica escondido.

## 1. Ontem em números (só humanos)
Dos 7 dias anteriores (24 a 30/11), só 3 têm dado do Cloudflare (28, 29 e 30/11), então a comparação é **só com o dia anterior (30/11)**.

| | 01/12 (ontem) | 30/11 | Variação |
|---|---|---|---|
| Visitas | 10 | 8 | +25% |
| Visualizações | 10 | 8 | +25% |
| Páginas por visita | 1,0 | 1,0 | igual |
| Direto | 10 | 8 | |
| Google | 0 | 0 | igual |
| YouTube | 0 | 0 | igual |
| Celular | 50% | 38% | |

- **Países:** Brasil 9, EUA 1.
- **Engajamento parado em 1,0** (meta da semana: 1,3). Ninguém passou da 1ª página.
- **Google (Search Console, 01/12, preliminar):** 0 cliques, 432 impressões, CTR 0,0%, posição média 10,4. Contra 30/11 (número final corrigido: 481 impressões, posição 12,4): **-10% de impressões, mas posição 2 pontos melhor**.
- **Semana de 30/11 a 06/12 (2 dias):** 18 visitas, 0 do Google. Meta: 100 visitas, 10 do Google, 1,3 página por visita.

## 2. O que bombou
Nenhum post teve mais de 4 visitas, então nada está "em alta" (3x a própria média).
1. **`cabo-usb-c-lightning-qual-comprar-iphone`** (4 visitas, todas diretas): é a 2ª vez em 4 dias que é o post mais visitado (5 de 9 em 28/11). Tem os cards Anker 322 e Ugreen US171. Sem dado de clique por post para saber se converteu.
2. **`apple-reference-image-iphone-18-pro-foto-real-como-funciona`** (2 visitas, diretas): post de 13/11 sem oferta; o assunto também virou Short (51 views).
3. **`xiaomi-hyperos-4-liberacao-lista-poco-x8-pro-brasil`** (1 visita, direta). A home teve 3.

**Padrão:** 6 das 7 visitas a posts foram em temas Apple/iPhone.

**No Google, a página do iPhone 11 subiu para o topo e ninguém clica:** `analise-iphone-11-vale-a-pena-em-2026` teve **136 impressões na posição 1,7 e 0 cliques** (impressões por dia: 22 em 28/11, 29 em 29/11, 101 em 30/11, 136 em 01/12). As buscas "iphone 11 vale a pena em 2026" (48 impressões) e "iphone 11 compensa em 2026" (10) aparecem na **posição 1,0 com 0 cliques**. Na 1ª posição, 0 cliques em quase 60 impressões não é normal. Motivo provável: o título entrega a resposta ("Só com bateria boa") e a pessoa não precisa clicar; ou o Google ainda mostra a versão anterior, porque o título mudou em 01/12. O dado é preliminar. Outras páginas: iPhone 14 (49 impressões, posição 6,6), Game Pass ou PS Plus (41, 6,5), Galaxy A07 (22, 13,1) e Game Pass Ultimate 12 meses (17, 13,1). A busca "xbox game pass ultimate 12 meses" caiu de 83 impressões (30/11) para 14 (posição 12,4).

## 3. O que fazer hoje
1. **`seo` (meta acessos), mural #150 de 02/12, a mais importante:** iPhone 11 na posição 1,7 com 136 impressões e 0 cliques. Ver na Inspeção de URL se o Google já leu o título de 01/12; se já leu, tirar a resposta do título (trocar "Só com bateria boa" por uma promessa que pede o clique, como o que checar antes de comprar), pôr os itens a checar na descrição (sem preço) e colocar a URL no topo da lista de indexação do dono.
2. **`vendas` (meta cliques), mural #151:** o cabo USB-C Lightning foi o post mais visitado em 28/11 e 01/12. Conferir no painel de afiliados se Anker 322 e Ugreen US171 tiveram clique; se não, pôr a escolha principal na 1ª tela e linkar o carregador turbo iPhone.
3. **`pesquisador` (meta acessos), mural #152:** temas Apple trouxeram 6 das 7 visitas a posts e lideram as impressões do Google. Termos reais sem post: "como configurar outro face id no iphone" e "fone bluetooth iphone".

**Do plano (analista):** visitas e consultas de 01/12 salvas. Visita estrangeira suspeita: **sim**, 399 da China (robô, alerta acima); a 1 visita dos EUA é normal. Páginas que trouxeram clique do Google em 01/12: nenhuma.
**Aviso técnico:** o `mural.py` está repetindo números (há dois #149 e dois #150 no mural). Para não confundir, a mensagem do iPhone 11 é o **#150 de 02/12, para o seo**.

## Canal (28 dias até 02/12)
5.634 views (-21 contra 5.655 de ontem, porque dias antigos saem da janela de 28 dias), 20,9 h assistidas, 7.709 impressões, CTR 2,3%, 48,2% assistido. Saldo de inscritos parado em 2. O tutorial "Vários WhatsApp no iOS" segue crescendo (144 views, 6,1% de cliques, 26,9% assistido). Visitas do blog vindas do YouTube: 0 em 01/12. Detalhes em `data/leitura_canal.json`.
