---
titulo: "iOS 27.3.1: Apple corrige 3 falhas, uma com relato de ataque"
slug: ios-27-3-1-atualizacao-falha-explorada-backup-private-relay-iphone-11
descricao: "A Apple lançou o iOS 27.3.1 em 21/12 para o iPhone 11 em diante. São 3 correções de segurança, uma com relato de ataque direcionado. Veja como atualizar."
palavra_chave: "ios 27.3.1"
palavras_secundarias: []
editoria: celulares
tipo: noticia
publicado: 2026-12-24 10:00
atualizado: 2026-12-24
fontes:
  - nome: "Apple Support: notas de segurança do iOS 27.3.1 e iPadOS 27.3.1"
    url: "https://support.apple.com/en-ae/150281"
  - nome: "Mix Vale"
    url: "https://www.mixvale.com.br/2026/12/22/apple-libera-ios-27-3-1-ipados-27-3-1-e-macos-27-3-1-para-corrigir-falha-explorada-em-ataques/"
  - nome: "Oficina da Net"
    url: "https://www.oficinadanet.com.br/apple/75085-apple-libera-atualizacao-emergencia-corrigir-falha-iphone"
tags: ["Apple", "iOS 27.3.1", "iPhone", "segurança", "Private Relay"]
capa_frase: "Atualize o iPhone agora"
compartilhar: "iOS 27.3.1 corrige 3 falhas, uma com relato de ataque a alvos específicos. Atualize em Ajustes > Geral."
imagem:
  arquivo: ios-27-3-1-atualizacao-falha-explorada-backup-private-relay-iphone-11.jpg
  credito: Divulgação/Apple
  licenca: Divulgação
  fonte: https://www.apple.com/newsroom/2026/09/major-updates-for-apples-software-platforms-are-now-available/
---

O iOS 27.3.1 chegou em 21 de dezembro com três correções de segurança para o iPhone 11 e modelos mais novos. Segundo a Apple, uma delas, no sistema de backup, "pode ter sido explorada" em um ataque sofisticado contra pessoas específicas. A atualização é gratuita e vale para todo mundo que tem aparelho compatível.

Para o brasileiro comum, a recomendação é simples: atualize. O risco de ser alvo desse tipo de ataque é baixo, mas o conserto custa alguns minutos.

## O que a Apple corrigiu no iOS 27.3.1

A Apple publicou três falhas nas notas de segurança do iOS 27.3.1 e do iPadOS 27.3.1.

| Componente | CVE | Risco | Exploração relatada |
|---|---|---|---|
| Backup (MobileBackup) | CVE-2026-145459 | Execução de código | Sim, alvos específicos |
| Private Relay (WebKit) | CVE-2026-145443 | IP exposto | Não citada |
| Certificados (boringssl) | CVE-2026-114015 | Tráfego interceptado | Não citada |

### Backup (MobileBackup)

CVE-2026-145459. Um arquivo de banco de dados SQLite malicioso poderia levar à execução de código arbitrário, ou seja, alguém faria o aparelho rodar comandos que não deveria. A Apple diz que a correção restringe as pastas onde esses bancos são processados durante o backup.

É aqui que entra o relato de ataque. De acordo com a empresa, ela tem conhecimento de um relato de que a falha pode ter sido explorada contra alvos específicos, em versões anteriores ao iOS 27.3. A Apple não detalha quem atacou, quem foi atacado nem como. Também não diz que isso afetou o público em geral.

### Private Relay (WebKit)

CVE-2026-145443. Um site poderia descobrir o endereço IP do usuário mesmo com o Private Relay ligado. O Private Relay é o recurso do iCloud+ que esconde seu IP real, como um porteiro que entrega a correspondência sem dizer onde você mora. A correção melhora o controle de estado interno do navegador.

Segundo o Mix Vale, esse problema já tinha sido corrigido no iOS 26.6.1 e voltou por engano no iOS 27.3. A Apple não comenta isso nas notas.

### Certificados (boringssl)

CVE-2026-114015. Uma falha na validação de certificados poderia permitir que alguém em posição privilegiada na rede interceptasse o tráfego. Na prática, pense em Wi-Fi comprometido. A Apple diz que reforçou a validação. Para essa falha, as notas não mencionam exploração.

## Quais aparelhos recebem

A Apple lista estes modelos como compatíveis com o iOS 27.3.1 e o iPadOS 27.3.1:

- iPhone 11 e posteriores
- iPad Pro 12,9" (4ª geração em diante) e iPad Pro 11" (2ª geração em diante)
- iPad Air (4ª geração em diante)
- iPad (9ª geração em diante)
- iPad mini (6ª geração em diante)

Segundo o Mix Vale, a Apple também liberou versões 27.3.1 para Mac, Apple Watch, Apple TV, Vision Pro e HomePod, além de pacotes de segurança para aparelhos antigos que não rodam a geração 27. Se você ainda está decidindo se migra de versão, o nosso texto sobre [vale a pena baixar o iOS 27](/posts/vale-a-pena-baixar-ios-27-quais-iphones-recebem-o-que-considerar/) ajuda.

## Como atualizar o iPhone

Abra Ajustes > Geral > Atualização de Software e toque para baixar e instalar. No Mac, o caminho é Ajustes do Sistema > Geral > Atualização de Software. Deixe o aparelho carregando e no Wi-Fi. Se o seu iPhone 11 ainda usa Lightning e o cabo está falhando, um cabo com certificação MFi, como o {{link:anker-322-usbc-lightning-1m|Anker 322 USB-C para Lightning}}, evita a instalação interrompida por mau contato. Para ver outras opções, veja nosso [guia de power banks para iPhone](/posts/melhores-power-banks-iphone/).


Quem ainda usa o iPhone 11, o modelo mais antigo na lista, pode conferir se o aparelho segue valendo a pena na [análise do iPhone 11 em 2026](/posts/analise-iphone-11-vale-a-pena-em-2026/). Outra mudança recente de segurança no iOS 27.3 está em [links públicos do iCloud e verificação](/posts/apple-icloud-links-publicos-verificacao-ios-27-3/).

:::dica
Não precisa estar no programa beta. Ative as atualizações automáticas em Ajustes > Geral > Atualização de Software.
:::

## O que ainda não se sabe

A Apple não explica quem foi alvo do ataque nem se há ligação com algum grupo. Os créditos das notas incluem pesquisadores de segurança, entre eles Maddie Stone, da OpenAI, e Bill Marczak, do Citizen Lab, mas isso mostra quem relatou a falha, não quem a explorou. Qualquer afirmação além disso é especulação.

Também não há, até agora, informação de que os brasileiros tenham sido alvo.

## O que fica

Na minha leitura, não é caso de pânico. Ataque contra alvos específicos costuma mirar jornalistas, ativistas e figuras públicas, não o usuário médio. Mas atualização de segurança é a coisa mais barata que você faz pelo seu celular, e esta tem o selo de "possível exploração" na própria Apple.

:::veredito
Se você tem iPhone 11 ou mais novo, atualize hoje. Se usa Private Relay, mais ainda.
:::
