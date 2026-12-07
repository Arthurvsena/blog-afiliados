---
titulo: "Como configurar roteador novo em 15 minutos: passo a passo"
slug: como-configurar-roteador-wifi-passo-a-passo
descricao: "Como configurar roteador novo: acessar o painel, trocar a senha de admin, nomear o Wi-Fi, separar 2,4 e 5 GHz e atualizar o firmware."
palavra_chave: "como configurar roteador"
editoria: tutoriais
tipo: tutorial
publicado: 2026-12-07 10:00
atualizado: 2026-12-07
fontes:
  - nome: "TP-Link Brasil, guias de instalação rápida (Archer C80, TL-WR940N)"
    url: "https://static.tp-link.com/2020/202012/20201208/7106509048_Archer C80(BR)_QIG_V1.pdf"
  - nome: "TP-Link Brasil, FAQ de atualização de firmware"
    url: "https://www.tp-link.com/pt/support/faq/2796/"
  - nome: "Canaltech, TP-Link: aprenda a configurar seu roteador"
    url: "https://canaltech.com.br/internet/tp-link-aprenda-a-configurar-seu-roteador/"
tags: ["Wi-Fi", "roteador", "tutorial", "TP-Link", "internet"]
capa_frase: "Roteador pronto em 15 minutos"
compartilhar: "Roteador novo? Em 15 minutos: troque a senha de admin e atualize o firmware. Quase todo mundo esquece."
faq:
  - pergunta: "Qual o endereço para acessar o painel do roteador?"
    resposta: "Depende da marca e do modelo. Os manuais da TP-Link indicam tplinkwifi.net ou 192.168.0.1, e outros aparelhos usam 192.168.1.1. O endereço certo costuma estar na etiqueta embaixo do roteador."
  - pergunta: "Qual a senha padrão do roteador?"
    resposta: "Em vários modelos da TP-Link, usuário e senha de fábrica são admin, mas isso muda por modelo. Veja a etiqueta ou o manual. Modelos mais novos já pedem para criar a senha no primeiro acesso."
  - pergunta: "Devo usar o mesmo nome para o Wi-Fi 2,4 GHz e 5 GHz?"
    resposta: "Pode, e o celular escolhe sozinho. Mas nomes diferentes ajudam quando um aparelho de casa inteligente só aceita 2,4 GHz e precisa ser pareado nessa rede."
  - pergunta: "Atualizar o firmware apaga minhas configurações?"
    resposta: "Normalmente não, mas faça backup antes. A TP-Link orienta conferir a versão de hardware do aparelho, baixar o arquivo só do site oficial da sua região e não desligar o roteador durante a atualização."
  - pergunta: "O que fazer se errei alguma configuração e perdi o acesso?"
    resposta: "Use o botão Reset do roteador para voltar ao padrão de fábrica e refaça os passos. Isso apaga tudo, inclusive o nome e a senha do Wi-Fi."
imagem:
  arquivo: como-configurar-roteador-wifi-passo-a-passo.jpg
  credito: TaurusEmerald/Wikimedia Commons
  licenca: CC BY-SA 4.0
  fonte: https://commons.wikimedia.org/wiki/File:TP-Link_Archer_BE9700_Tri-band_Wi-Fi_7_Router.jpg
---
Como configurar roteador novo em uns 15 minutos: ligue ao modem, entre no painel pelo navegador, troque a senha de administrador, defina nome e senha do Wi-Fi e atualize o firmware. Quem para na etapa da internet funcionando deixa a porta aberta.

O erro mais comum é parar quando a internet "pegou". O roteador funciona, mas continua com a senha de fábrica e o software da fábrica. Os menus mudam de marca para marca, então use este guia como roteiro. Os exemplos seguem os manuais da TP-Link, a marca mais comum por aqui, e eu não testei cada modelo.

## O que você precisa

- O roteador, a fonte e um cabo de rede.
- O modem (ou ONT) da operadora, ligado.
- Um celular ou computador.
- Os dados da internet, se a operadora exigir usuário e senha (PPPoE).

## Como configurar roteador: ligando e entrando no painel

1. **Conecte** o cabo do modem à porta WAN (Internet) do roteador. Em geral ela tem cor diferente das outras.
2. **Ligue** o roteador na tomada e espere as luzes se firmarem.
3. **Olhe** a etiqueta embaixo do aparelho. Ali ficam o nome da rede, a senha inicial e o endereço do painel.
4. **Conecte** o celular ou o computador ao Wi-Fi de fábrica (ou por cabo, numa das portas LAN).
5. **Abra** o navegador e digite o endereço da etiqueta. Nos manuais da TP-Link, é tplinkwifi.net ou 192.168.0.1. Se não abrir, tente 192.168.1.1.
6. **Entre** com o usuário e a senha da etiqueta. Em vários modelos TP-Link antigos, ambos são "admin". Nos mais novos, o painel pede para criar a senha agora.

Pense no painel como a portaria do prédio: se a chave é a que veio de fábrica, qualquer um que souber o padrão entra.

## Configurar a conexão com a internet

Muitos roteadores têm detecção automática e já escolhem o tipo de conexão. Se aparecer a tela de escolha:

1. **Selecione** seu fuso horário.
2. **Aceite** a detecção automática ou **escolha** o tipo de conexão que a operadora informou.
3. **Informe** usuário e senha só se a sua conexão for PPPoE. Com IP dinâmico, não precisa de nada.
4. **Salve** e espere o roteador testar o acesso.

:::dica Modem com roteador embutido
Se o aparelho da operadora já é roteador, ligar um segundo na frente pode gerar conflito de endereços. Na dúvida, pergunte à operadora se dá para colocar o dela em modo bridge.
:::

## Trocar a senha de administrador

Esta é a senha do painel, que não é a senha do Wi-Fi.

1. **Abra** as configurações avançadas e **procure** a opção de conta ou senha de administrador (o nome muda por modelo).
2. **Crie** uma senha forte, diferente da senha do Wi-Fi.
3. **Anote** num lugar seguro. Se perder, só o Reset resolve.

Na prática, quem está na sua rede não deveria conseguir mudar suas configurações só por saber a senha de fábrica.

## Nome e senha do Wi-Fi: 2,4 GHz e 5 GHz

Roteadores dual band têm duas redes. A 2,4 GHz alcança mais longe e atravessa melhor paredes. A 5 GHz é mais rápida de perto e alcança menos.

1. **Abra** "Wireless" ou "Configurações sem fio".
2. **Dê** um nome para cada banda. Sugestão: "Casa" e "Casa_5G".
3. **Escolha** a criptografia mais forte disponível (WPA2 ou WPA3, se houver).
4. **Defina** uma senha longa para o Wi-Fi.
5. **Salve** e **reconecte** seus aparelhos com a nova senha.

Por que separar os nomes? Lâmpadas, tomadas e câmeras de casa inteligente costumam aceitar só 2,4 GHz no pareamento. Se o celular estiver na 5 GHz, o processo falha. Isso aparece no nosso guia de [lâmpada inteligente com Alexa](/posts/como-configurar-lampada-inteligente-wifi-alexa/). Se está montando uma casa conectada, veja também nosso [guia de casa inteligente](/categoria/casa-inteligente/).

## Atualizar o firmware

Firmware é o sistema do roteador. Atualizar corrige falhas e fecha brechas de segurança.

1. **Confira** o modelo e a versão de hardware, impressos na etiqueta.
2. **Procure** o ícone de atualização no painel. Em roteadores TP-Link com recurso de nuvem, ele fica no canto superior direito, e o app Tether também atualiza.
3. **Baixe** o arquivo só do site oficial da sua região, se a atualização for manual, e envie pelo menu de atualização de firmware.
4. **Não desligue** o roteador nem tire o cabo durante o processo.

Se preferir o celular, o app Tether faz a configuração inicial, mas nem todo roteador da marca é compatível. Confira antes de baixar.

:::atencao Firmware errado estraga o aparelho
A TP-Link avisa que instalar um arquivo de outra versão de hardware ou de outra região pode danificar o roteador e anular a garantia.
:::

## Onde colocar o roteador

Alto, no meio da casa e longe de micro-ondas, espelhos e paredes grossas. Dentro do armário, o sinal sofre. Se o fundo da casa continua sem Wi-Fi, veja [como configurar um repetidor](/posts/como-configurar-repetidor-wifi-passo-a-passo/).

## Se der errado

- **O painel não abre:** confirme que está conectado ao roteador, tente 192.168.1.1, outro navegador ou o cabo.
- **Sem internet depois de configurar:** reinicie modem e roteador, nessa ordem, e revise o tipo de conexão.
- **Esqueceu a senha de admin:** segure o botão Reset por alguns segundos. Tudo volta ao padrão.
- **Wi-Fi lento:** teste a 5 GHz perto do roteador e mude o canal se a vizinhança estiver lotada.

## Dica final

Anote em um papel o endereço do painel, a senha de admin e o nome das redes. Na minha leitura, os 15 minutos mais bem gastos são os de trocar a senha de admin e atualizar o firmware. O resto é conforto.
