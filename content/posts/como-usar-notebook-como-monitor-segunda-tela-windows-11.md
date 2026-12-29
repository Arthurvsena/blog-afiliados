---
titulo: "Notebook como monitor do PC no Windows 11, sem cabo"
slug: como-usar-notebook-como-monitor-segunda-tela-windows-11
descricao: "Use o notebook como monitor do PC no Windows 11, sem cabo, com o Vídeo Sem Fio (Miracast). Veja por que o HDMI comum não funciona."
palavra_chave: "notebook como monitor"
palavras_secundarias: ["usar notebook como segunda tela", "notebook como monitor pc"]
editoria: tutoriais
tipo: tutorial
publicado: 2026-12-29 11:00
atualizado: 2026-12-29
fontes:
  - nome: "Microsoft Suporte: espelhamento e projeção para o PC ou tela sem fio"
    url: "https://support.microsoft.com/pt-BR/Windows/Hardware/Display-Graphics/screen-mirroring-and-projecting-to-your-pc-or-wireless-display"
  - nome: "HP Support Community: porta HDMI do notebook"
    url: "https://h30434.www3.hp.com/t5/Gaming-Notebooks/HDMI-INPUT/m-p/9446200"
tags: ["Windows 11", "segunda tela", "Miracast", "notebook", "monitor"]
capa_frase: "Sem cabo. HDMI não serve"
compartilhar: "Notebook vira monitor do PC no Windows 11 sem cabo. Com cabo HDMI comum, não: a porta só envia imagem."
faq:
  - pergunta: "Posso ligar o notebook no PC com um cabo HDMI e usar como monitor?"
    resposta: "Em geral, não. Segundo a comunidade de suporte da HP, a porta HDMI do notebook é só de saída, então ela manda imagem para outra tela e não recebe. Para usar cabo, o caminho é uma placa de captura de vídeo ligada a uma porta USB."
  - pergunta: "O que é Miracast?"
    resposta: "É o padrão de transmissão de vídeo sem fio que o Windows usa para projetar a tela de um dispositivo em outro. A Microsoft exige que os dois lados deem suporte a ele."
  - pergunta: "Qual versão do Windows 11 tem o Vídeo Sem Fio?"
    resposta: "Segundo a Microsoft, o aplicativo Wireless Display (Vídeo Sem Fio) está disponível a partir do Windows 11 versão 22H2."
  - pergunta: "Qual é a diferença entre Estender e Duplicar?"
    resposta: "Estender transforma o notebook em área de trabalho extra, onde você arrasta janelas. Duplicar mostra a mesma imagem nas duas telas."
  - pergunta: "Dá para usar o notebook como segunda tela para jogar?"
    resposta: "Para ver chat, guia ou monitoramento, dá. Para o jogo em si, evite: a conexão sem fio pode ter atraso, o que pesa em jogo rápido."
imagem:
  arquivo: como-usar-notebook-como-monitor-segunda-tela-windows-11.jpg
  credito: Bobulous/Wikimedia Commons
  licenca: CC BY-SA 4.0
  fonte: https://commons.wikimedia.org/wiki/File:Acer_Swift_3_rear-left_edge.jpg
---
Dá para usar o notebook como monitor do PC no Windows 11, e o caminho sem cabo é o mais simples: o notebook recebe a imagem pelo recurso Vídeo Sem Fio, que usa o padrão Miracast. Já ligar os dois com um cabo HDMI comum não funciona na maioria dos casos, e muita gente perde a tarde tentando. O método sem fio leva uns cinco minutos.

Vou explicar o método sem fio passo a passo e depois o que fazer se você insiste no cabo. Os menus e nomes seguem a página de suporte da Microsoft.

## O que você precisa

- Dois computadores com Windows: o **notebook** (que vira a tela) e o **PC** (que manda a imagem).
- Suporte a Miracast nos dois. A Microsoft pede que o computador e a tela receptora deem suporte ao padrão, ou que você use um adaptador de vídeo sem fio compatível.
- Wi-Fi ligado nos dois.
- Windows 11 versão 22H2 ou mais novo no notebook, que é onde o aplicativo Vídeo Sem Fio está disponível, segundo a Microsoft.

Miracast é como um "Chromecast embutido" no Windows: o PC transmite a tela e o notebook faz o papel de TV.

## Notebook como monitor do PC, sem cabo

### No notebook (o que vira a tela)

1. Abra **Iniciar > Configurações > Sistema > Projetando para este PC**.
2. Na parte que fala em adicionar o recurso opcional "Vídeo Sem Fio", clique em **Recursos opcionais**.
3. Ao lado de **Adicionar um recurso opcional**, clique em **Exibir recursos**.
4. Pesquise **Wireless Display** e siga a instalação.
5. Depois de instalado, pesquise **Vídeo Sem Fio** na barra de tarefas e abra o aplicativo. Deixe-o aberto.

No Windows 10, o caminho muda um pouco: em vez de "Exibir recursos" aparece **Adicionar um recurso**, e o aplicativo se chama **Conectar**.

### No PC (o que envia a imagem)

6. Pressione a **tecla do Windows + K**.
7. Escolha o notebook na lista de dispositivos e siga as instruções na tela.
8. Aperte **Windows + P** e escolha **Estender**.

O modo Estender dá ao notebook uma área de trabalho própria, onde você arrasta janelas. **Duplicar** mostra a mesma imagem nas duas telas. Há ainda "Somente a tela do computador" e "Somente monitor secundário".

Na prática, **Estender** é o que você quer para uma segunda tela de verdade.

## E com cabo? O problema do HDMI

Aqui está a pegadinha. A porta HDMI do notebook é, quase sempre, só de saída. Segundo a comunidade de suporte da HP, ela serve para mandar imagem do notebook para outra tela, e não para receber. Ligar um cabo HDMI entre o PC e o notebook não faz o notebook virar monitor.

O caminho por cabo é uma **placa de captura de vídeo** USB. Você liga o HDMI do PC na placa, a placa na USB do notebook e abre um programa que exiba o vídeo capturado. Marcas de notebook, como a Acer, publicam guias próprios sobre o assunto, e vale ler o do seu modelo.

Na minha leitura, só compensa comprar placa de captura se o Miracast não funcionar nos seus aparelhos. Cabo não é mais simples, é só mais estável.

:::atencao Cabo HDMI comum não resolve
Existem notebooks com entrada de vídeo, mas são raros. Confira se a porta tem o rótulo "HDMI In" antes de comprar cabo.
:::

## Se der errado

- **O notebook não aparece na lista (Windows + K):** a Microsoft manda conferir se o Wi-Fi está ligado e se o aplicativo Vídeo Sem Fio está instalado e **aberto** no notebook.
- **Não achou "Wireless Display":** veja a versão do Windows. Ele está disponível a partir do 11 22H2.
- **Um dos aparelhos não tem Miracast:** a Microsoft cita o adaptador de vídeo sem fio compatível como alternativa.
- **Imagem com atraso:** é o preço da conexão sem fio. Para vídeo, chat e documentos, tudo bem. Para jogo, não.

:::dica Fica a dica
Use o notebook para o que não precisa de resposta imediata: chat, guias, planilha, música. Deixe o jogo ou o editor de vídeo no monitor principal.
:::

## Vale a pena?

Sim, se você quer uma segunda tela de graça e tem dois aparelhos com Windows recentes. Leva uns cinco minutos. Se o Miracast falhar, não perca a tarde: um monitor barato resolve com cabo e sem dor de cabeça. Se o seu caso for espelhar o celular, veja [como espelhar o celular no PC](/posts/como-espelhar-celular-no-pc-android-iphone-windows/). E se a ideia da segunda tela é jogar, leia [Windows 11 ou 10 para jogos](/posts/windows-11-ou-10-para-jogos/) antes de mexer no sistema.
