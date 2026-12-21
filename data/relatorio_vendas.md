# Relatório de vendas: reunião de 2026-12-21

## O que mudou
- Melhor semana até agora (8 a 14/12, painel de afiliados): 35 cliques no ML e 3 pedidos (antes: 17 e 2). Conversão 8,6%; com 3 pedidos é ruído, o que mudou foi o volume de cliques. Sem sub-ID, não sabemos qual post ou produto vendeu.
- Os 4 guias de presente já têm oferta completa (escolha na 1ª tela, tabela com botão, link no texto, ficha): fone TWS até R$ 200, caixa até R$ 100, gamer até R$ 200 e tecnologia por perfil. Nada a reforçar neles. O pós-Natal pede outro tipo de post (veja as apostas).
- Visitas seguem sem dado (Cloudflare sem login desde 01/12). A taxa de clique segue incalculável.

## Onde ainda perdemos cliques e vendas
1. **Posts com impressões e oferta fraca (só produtos `ativo=sim`)**:
   - `analise-iphone-11-vale-a-pena-em-2026` (224 impressões, posição 8,6): só cabo Anker e Ugreen. Falta capa/película/carregador de parede do catálogo perto do veredito e uma linha "se vai usar o iPhone 11 o dia todo, um power bank" com `{{link:anker-nano-a1259-10000}}` ou `{{link:baseus-bipow2-pro-20000}}`.
   - `galaxy-a07-vale-a-pena-review` (126 impressões, posição 18,5): só o carregador Samsung 25 W. Falta um fone de entrada no veredito, como `{{link:redmi-buds-6-play}}` ou `{{link:havit-tw969-lite}}`, para quem compra o A07 e gasta pouco.
   - `xbox-game-pass-ultimate-12-meses-vale-pagar-anual-cartao` (83 impressões) e `xbox-game-pass-ou-ps-plus-qual-assinar` (198): já citam headset (Havit H2002d, JBL Quantum 100M2), mas sem ficha nem botão. Subir um `{{produto:havit-h2002d}}` depois do veredito e ligar ao guia `presente-natal-gamer-ate-200-reais`.
2. **Notícias de Game Pass, PlayStation e Natal** (Epic, ofertas PlayStation, Switch 2 presente digital): trazem leitor com intenção de jogar, sem oferta. Um `:::dica` no fim com `{{link:havit-h2002d}}` ou `{{link:logitech-g203-lightsync}}`, no máximo 2 chamadas, sem forçar.
3. **Depois de 25/12 a demanda por presente cai**: os guias de presente perdem o gancho e o título de Natal vira peso morto.
4. **Sem sub-ID** continua o maior buraco: não dá para anotar produto com clique e zero pedido por 2 semanas. Nada a repassar ao curador por produto.
5. **Sem produto no catálogo**: teclado branco, tomada Intelbras, Motorola, controle universal, 8BitDo.

## O que testar na semana
- Nos 3 posts do item 1 acima, mover a 1ª chamada para logo depois do veredito e medir cliques gerais na próxima leitura do painel.
- Link interno dos guias de presente a partir das notícias de PlayStation, Epic e Switch 2 até 23/12 (entrega do Natal).
- Pós-Natal: chamada "ganhou fone, caixa ou smartband? veja o acessório que falta" nos tutoriais de fone TWS e de cabo USB-C.

## 3 apostas de venda da semana (só `ativo=sim`)
1. **Ofertas nos posts com impressões**: iPhone 11, Galaxy A07, Game Pass (itens do 1º ponto acima). Meta: mais cliques sem nova pauta.
2. **Reaproveitar os produtos dos guias que venderam**: QCY T13, Redmi Buds 6 Play, Havit H2002d, Logitech G203 e JBL Go 4 em links de texto dos posts vizinhos. Confirmar no painel quais foram os 7 produtos vendidos desde outubro e priorizar esses.
3. **Pós-Natal (26/12 em diante)**: pautas "o que comprar para o presente novo" com os mesmos IDs: power bank e cabo para o celular novo (`anker-nano-a1259-10000`, `ugreen-nexode-30w-cd226`), cartão e acessório gamer para o console novo (`havit-h2002d`, `redragon-fizz-k617`).

## Nota ao curador
Nenhum produto com cliques e zero pedidos por 2 semanas pode ser apontado sem sub-ID. Manter as sugestões pendentes (teclado branco, Intelbras, Motorola, controle, 8BitDo).

## Pedido ao dono
Ativar sub-ID por post no Gerador de Links do ML, entrar no Cloudflare (00:00 a 08:00) e rodar `metricas-semanais` para ler 14 a 20/12.
