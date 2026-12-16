---
titulo: "Como configurar controle de portão: passo a passo"
slug: como-configurar-controle-de-portao-eletronico
descricao: "Como configurar controle de portão eletrônico na central do motor: roteiro da Garen, o que muda em PPA, Nice e Intelbras e o que fazer se não gravar."
palavra_chave: "como configurar controle de portão"
palavras_secundarias: ["como configurar controle de portão eletrônico", "como configurar um controle de portão com outro controle", "motor portao eletronico como configurar controle"]
editoria: tutoriais
tipo: tutorial
publicado: 2026-12-16 10:00
atualizado: 2026-12-16
capa_frase: "Cadastre o controle do portão em 1 minuto"
compartilhar: "Controle novo do portão não abre? Em 1 minuto você cadastra na central do motor, sem técnico. Passo a passo."
fontes:
  - nome: "Garen: manual da Central Wave Connect"
    url: "https://garen.com.br/wp-content/uploads/2023/12/Manual_livreto-CENTRAL_WAVE_CONNECT_portugues_espanhol_rev01.pdf"
  - nome: "Garen: manual da Central Fit Connect"
    url: "https://www.garen.com.br/wp-content/uploads/2023/04/Manual_livreto-CENTRAL_FIT_CONNECT_portugues_espanhol_rev00.pdf"
  - nome: "Garen: manual da Central Industrial Pro"
    url: "https://www.garen.com.br/wp-content/uploads/2023/07/Manual_livreto-CENTRAL_INDUSTRIAL_PRO_portugues_espanhol_rev00.pdf"
  - nome: "PPA: manual da Central Agility Legero"
    url: "https://mediah.ppa.com.br/files/P31059_Central_AgilityLegero_REV6_1681731923995.pdf"
  - nome: "Intelbras: manual da central CP 1001"
    url: "https://backend.intelbras.com/sites/default/files/2022-12/Manual_CP1001_02-22_site.pdf"
  - nome: "Nice: manual da central CP4010F/CP4020F"
    url: "https://niceforyou.com/sites/default/files/upload/manuals/30004081-MANUAL-DE-CONFIGURACAO-CP4010F-4020F-Rev-06.pdf"
tags: ["portão eletrônico", "controle remoto", "Garen", "PPA", "Intelbras", "Nice"]
faq:
  - pergunta: "Qualquer controle serve em qualquer motor de portão?"
    resposta: "Não. O controle precisa falar a mesma língua da central: frequência e tipo de código. Anúncios de controles Zap, da PPA, citam 433,92 MHz e compatibilidade com marcas como RCG, Garen e Ipec, mas não com Rossi e Peccinin. Confira a compatibilidade na embalagem e no manual da sua central."
  - pergunta: "Como apagar todos os controles da memória?"
    resposta: "Nas centrais Garen, segundo os manuais, você aperta e solta o botão TX (-) e depois o mantém pressionado até o LED piscar rápido. Quando o LED fica aceso, a memória está vazia. Em outras marcas o botão e a sequência mudam."
  - pergunta: "Dá para cadastrar um controle sem abrir a central?"
    resposta: "Em alguns modelos, sim. O manual da Intelbras CP 1001 diz que a placa entra num menu de configuração ao ser acionada e aguarda o novo controle, o que permite cadastrar sem acesso físico à placa. Isso depende do modelo e de já existir um controle cadastrado."
  - pergunta: "O LED não pisca quando aperto o controle. O que é?"
    resposta: "Nos manuais da Garen, LED sem resposta pode indicar memória cheia. Outras causas comuns são pilha fraca no controle e controle de frequência ou código diferente do da central."
  - pergunta: "Como configurar um controle de portão com outro controle?"
    resposta: "Os manuais que consultei descrevem o cadastro pela central do motor (botão da placa e LED), não a cópia de um controle a partir de outro. Se o seu modelo aceita esse atalho, isso está no manual da central. Sem essa informação, use o caminho da placa."
  - pergunta: "Preciso chamar um técnico?"
    resposta: "Para cadastrar controle, geralmente não: é um botão e um LED. Chame o técnico se a central não liga, se o portão não responde nem ao botão de parede ou se mexer na placa exigir abrir algo que você não sabe o que é."
imagem:
  arquivo: como-configurar-controle-de-portao-eletronico.jpg
  credito: Felix chidanyika/Wikimedia Commons
  licenca: CC BY-SA 4.0
  fonte: https://commons.wikimedia.org/w/index.php?curid=100312317
---

Controle novo que não abre o portão quase nunca é defeito: falta cadastrá-lo na memória da central do motor. Como configurar controle de portão eletrônico? Você aperta o botão de gravação da placa, aperta o botão do controle e confirma. Leva menos de um minuto e dispensa técnico, mas a sequência muda de marca para marca.

Vou usar o roteiro das centrais Garen, que está nos manuais oficiais, e mostrar onde PPA, Intelbras e Nice fogem do padrão. Sem rodeio: o seu manual manda mais do que este texto.

## Antes de começar: o que você precisa

- O controle novo (ou o antigo, se for só regravar).
- Pilha boa no controle. Controle com pilha fraca é a causa mais boba de falha.
- Acesso à central do motor, a caixa com a placa. Em geral fica no próprio motor.
- O modelo da central. Ele está impresso na placa ou na etiqueta do motor.
- O manual do modelo no site do fabricante, para conferir o nome do botão e a sequência do LED.

Um detalhe que importa: o controle precisa ser compatível com a central. Anúncios de controles Zap, da PPA, citam 433,92 MHz e compatibilidade com RCG, Garen e Ipec, e dizem que não servem para Rossi e Peccinin. É informação de anúncio, então confirme na embalagem.

:::atencao Mexa só no que o manual manda
A central é ligada na tomada. Antes de abrir a tampa, desligue a energia do motor, e só religue para cadastrar. Se tiver dúvida, chame o instalador.
:::

## Como configurar controle de portão eletrônico: passos na Garen

Segundo os manuais das centrais Garen (Wave Connect, Fit Connect e Industrial Pro), o botão que grava e apaga controles se chama TX (-).

1. **Abra a central** e localize o botão TX (-) e o LED da placa.
2. **Pressione e solte o botão TX (-).** O LED pisca e fica aceso. Na Wave Connect, o manual fala em três piscadas antes de ficar aceso.
3. **Pressione e solte o botão do controle** que você quer cadastrar. O LED passa a piscar por alguns segundos.
4. **Confirme:** enquanto o LED pisca, pressione o botão TX (-) de novo. Se você não confirmar, o manual diz que o controle é descartado e o LED continua aceso.
5. **Saia da programação.** Espere cerca de 10 segundos ou aperte TX (-) com o LED aceso (esse detalhe está no manual da TSi Fit).
6. **Teste de longe,** com o portão à vista, para ver se o alcance está bom.

Na prática, é a mesma lógica de parear um fone: coloca a central em modo de espera, mostra o controle e confirma.

## O que muda em PPA, Intelbras e Nice

Cada fabricante tem o seu jeito. O que consegui confirmar nos manuais:

- **Nice:** o manual da CP4010F/CP4020F usa o botão LEARN. Você aperta uma vez, o LED pisca, e depois escolhe a função pressionando o botão do controle. Os manuais dizem que a memória comporta até 250 controles com Rolling Code.
- **Intelbras:** o manual da CP 1001 diz que, ao ser acionada, a placa entra num menu de configuração e espera o novo controle. Isso permite cadastrar sem acesso físico à placa. Na CP-1000, o manual cita um botão específico da central para isso.
- **PPA:** o manual da Central Agility Legero que encontrei só mostra a pré-configuração por jumpers (portão deslizante DZ ou pivotante BV), e não os passos do controle. Também há programadores vendidos para centrais PPA. Pegue o manual do seu modelo em ppa.com.br antes de tentar.

Resumindo: não aplique o roteiro Garen em placa de outra marca. Procure o botão e o LED e leia o manual.

## Como apagar controles da memória

Perdeu um controle ou comprou a casa de outra pessoa? Apague tudo e cadastre só os que você tem.

Nas centrais Garen, segundo os manuais:

1. Pressione e solte o botão TX (-).
2. Mantenha o botão TX (-) pressionado até o LED piscar rápido.
3. Quando o LED ficar aceso, a memória está vazia.

Para apagar só o último controle cadastrado, os manuais descrevem TX (-) seguido de CURSO (+), mas só com memória externa.

Depois de apagar, todos os controles somem, inclusive os que funcionavam. Regrave cada um.

## Se der errado

- **LED não pisca quando aperta o controle:** nos manuais da Garen, isso pode indicar memória cheia. Se a memória não está cheia, troque a pilha e teste o controle em outro portão da mesma marca.
- **LED continua aceso depois de gravar:** falta a confirmação. Repita e aperte TX (-) enquanto o LED pisca.
- **Controle grava, mas o alcance é curto:** cheque pilha, distância da antena e se há metal ou parede entre o controle e a central.
- **Controle não é da frequência da central:** não adianta insistir. Compre outro compatível.
- **Controle antigo sumiu:** apague a memória e cadastre de novo. Quem achou o controle não abre mais o portão.

## Dica final

Quer deixar a casa mais conectada? Veja como [escolher uma câmera wifi](/posts/camera-wifi-como-funciona-como-escolher/) para vigiar a garagem (para área externa, um exemplo é a {{link:tplink-tapo-c500|Tapo C500}}, câmera externa com giro 360°) e como [configurar uma tomada inteligente com Alexa](/posts/tomada-inteligente-alexa-como-configurar/).

Na minha leitura, cadastrar controle é serviço que você mesmo faz com o manual na mão. Só paga técnico quando a placa nem liga.

:::dica Facilite a próxima vez
Cadastre um controle de cada vez e teste na hora. E tire foto da etiqueta da central e do manual: no dia em que precisar de outro controle, você vai agradecer.
:::
