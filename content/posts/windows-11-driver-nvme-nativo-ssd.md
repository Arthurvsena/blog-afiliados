---
titulo: "Windows 11 driver NVMe nativo: 34% é de servidor, não de PC"
slug: windows-11-driver-nvme-nativo-ssd
descricao: "Windows 11 driver NVMe nativo SSD: o ganho de 34% é de teste em servidor, não em PC, e não há data para o Windows 11 comum."
palavra_chave: "windows 11 driver nvme nativo ssd"
editoria: tecnologia
tipo: noticia
publicado: 2026-12-29 14:00
atualizado: 2026-12-29
fontes:
  - nome: "Microsoft Tech Community - Native NVMe no Windows Server 2025 (15/12/2025)"
    url: "https://techcommunity.microsoft.com/t5/windows-server-news-and-best/announcing-native-nvme-in-windows-server-2025-ushering-in-a-new/ba-p/4477353"
  - nome: "Wccftech (24/12/2026)"
    url: "https://wccftech.com/microsoft-is-bringing-native-nvme-support-to-windows-11-promising-faster-ssd-performance-lower-cpu-overhead-and-better-slc-caching/amp/"
  - nome: "HWBusters (24/12/2026)"
    url: "https://hwbusters.com/news/windows-11-native-nvme-driver-is-officially-coming-but-microsofts-2026-preview-builds-are-already-done/"
  - nome: "Canaltech (28/12/2026)"
    url: "https://canaltech.com.br/hardware/microsoft-prepara-driver-nativo-para-deixar-ssds-ate-34-mais-rapidos-no-windows-11/"
  - nome: "Tom's Hardware"
    url: "https://tomshardware.com/pc-components/ssds/microsoft-to-bring-native-nvme-driver-to-windows-11-dramatically-improving-ssd-performance-and-reducing-cpu-usage-new-driver-ships-alongside-improvements-for-slc-drives-to-windows-insiders"
tags: ["Windows 11", "Microsoft", "NVMe", "SSD", "Windows Insider"]
capa_frase: "34% é de servidor, não de PC"
compartilhar: "Driver NVMe nativo vai ao Windows 11, mas os 34% a mais são de servidor e não há data para o PC."
imagem:
  arquivo: windows-11-driver-nvme-nativo-ssd.jpg
  credito: Daniel Aleksandersen/Wikimedia Commons
  licenca: CC BY-SA 2.0
  fonte: https://commons.wikimedia.org/w/index.php?curid=143962160
---

A Microsoft pretende levar ao Windows 11 o driver NVMe nativo que já existe no Windows Server 2025, mas **não há data para o PC comum**, e o ganho de até 34% citado na imprensa vem de testes em servidor, não de computador doméstico. Em resumo: a ideia é real, o número não vale para o seu notebook ainda.

A informação veio de uma palestra do engenheiro Greg Garbern, da Microsoft, no evento FMS 2026, segundo Wccftech e HWBusters. Até agora, não encontrei comunicado no blog oficial do Windows confirmando data ou build para o Windows 11.

## Windows 11 e o driver NVMe nativo: o que muda

Hoje o Windows trata o SSD NVMe como se fosse um disco SCSI, um padrão antigo. Os comandos do SSD passam por uma tradução antes de chegar ao drive. É como pedir um prato a um garçom que só fala outra língua e depende de intérprete.

O driver nativo corta esse intérprete. Segundo a Microsoft, no post sobre o Windows Server 2025, os comandos NVMe deixam de ser convertidos para SCSI, o que reduz sobrecarga e latência. Cada núcleo do processador também passa a ter sua própria fila de pedidos ao SSD.

Na prática, o SSD recebe ordens mais direto e o processador gasta menos esforço para isso.

## Os números: de onde vêm os 34%

Aqui está o detalhe que importa. O número de 34% aparece no Canaltech, que o atribui a testes internos da Microsoft em servidores com quatro SSDs: leitura de arquivos pequenos 34% mais rápida e tempo de resposta 25% menor. O próprio Canaltech diz que ainda não há números oficiais para PCs. Não encontrei esse dado de 34% no material da Microsoft que consegui abrir.

O post oficial da Microsoft fala de outros números, também de servidor:

- Até cerca de 80% mais operações por segundo (IOPS) em leituras aleatórias de 4 KB, comparando Windows Server 2025 com o 2022.
- Cerca de 45% menos ciclos de CPU por operação de leitura e escrita.
- O teste usou um servidor com CPU Intel de dois sockets e 208 processadores lógicos, com um SSD Solidigm de 3,5 TB.

Vale lembrar: é uma máquina muito acima de qualquer PC de casa, e a comparação é entre duas versões do Windows Server, não só entre dois drivers. Para o Wccftech, esses resultados não garantem ganho em PCs de consumo nem em jogos.

## Quando chega ao Windows 11

Segundo o slide apresentado no FMS, o driver iria primeiro para builds Insider no canal Canary, numeradas acima de 29500, "ainda este ano", de acordo com o HWBusters. Isso não aconteceu: a build 29728, de 14 de dezembro, não menciona NVMe, e o canal Canary foi renomeado para Experimental.

O Canaltech fala em testes no Insider no começo de 2027. A Windows Latest estima janeiro ou fevereiro para a primeira prévia, conforme o HWBusters. Isso é estimativa de imprensa. A Microsoft não confirmou data, nem para o Insider nem para o Windows 11 comum.

Resumindo: o prazo é um palpite.

## SSD, cache SLC e energia

A Microsoft também fala de outras mudanças para SSDs, segundo o Wccftech:

- **Dicas para o cache SLC.** O Windows já envia ao SSD pistas sobre como os dados serão usados. Isso pode ajudar o drive a decidir o que fica na parte rápida da memória, mas depende do firmware de cada fabricante. A Microsoft não quantificou o ganho. SSDs QLC, os mais baratos, tendem a ser os mais beneficiados.
- **Energia.** Um ajuste da velocidade do link PCIe conforme a demanda e um modo de baixo consumo para SSDs ligados por Thunderbolt, que mostrou economia de 1 a 2 W, dependendo da plataforma.

## O que ainda não se sabe

- Data para o Windows 11 comum e para o Insider.
- Qual ganho real em PC, que ninguém mediu com números oficiais.
- Se SSDs com driver próprio do fabricante vão se beneficiar. No Windows Server, a Microsoft diz que só quem usa o driver nativo (StorNVMe.sys) ganha algo.
- Preço e disponibilidade: não há, é atualização de software e a Microsoft não falou em custo.

Para acompanhar o que o Windows 11 recebeu por último, veja a [atualização de dezembro do Windows 11 (KB5135566)](/posts/windows-11-atualizacao-dezembro-kb5135566/). Se a dúvida é qual versão do sistema rende mais nos jogos, leia o comparativo [Windows 11 ou 10 para jogos](/posts/windows-11-ou-10-para-jogos/). Quem joga e se preocupa com espaço e velocidade de SSD também pode ver os [requisitos de PC e SSD de Final Fantasy VII Revelation](/posts/final-fantasy-vii-revelation-requisitos-pc-ssd-abril-2027/).

## O que fica

Um PC doméstico raramente aperta o SSD no limite que um servidor aperta.

:::veredito
A notícia é boa, mas o título de SSD "34% mais rápido" exagera: no PC, espere ganho menor, mais de CPU e latência do que de cópia de arquivos.
:::

:::dica Vale esperar?
Não há nada para fazer agora: não compre SSD nem formate o PC por causa disso. Espere a Microsoft dar data e os primeiros testes em PC de verdade.
:::

