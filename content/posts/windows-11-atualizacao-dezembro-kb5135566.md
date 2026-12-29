---
titulo: "Windows 11 update KB5135566: 4 problemas antes de instalar"
slug: windows-11-atualizacao-dezembro-kb5135566
descricao: "Windows 11 update de dezembro (KB5135566): quem recebe, o que a Microsoft corrigiu e os 4 problemas conhecidos, incluindo o erro 0x800f081f."
palavra_chave: "windows 11 update"
palavras_secundarias: ["kb5135566", "atualização windows 11 dezembro", "windows 11 version 26h2"]
editoria: tecnologia
tipo: noticia
publicado: 2026-12-16 15:00
atualizado: 2026-12-16
fontes:
  - nome: "Microsoft Support - KB5135566 (8/12/2026)"
    url: "https://support.microsoft.com/kb/5135566"
tags: ["Windows 11", "Microsoft", "KB5135566", "Windows Update", "Secure Boot"]
capa_frase: "4 problemas antes de instalar"
compartilhar: "KB5135566 do Windows 11 tem 4 problemas conhecidos, como o erro 0x800f081f. Veja antes de instalar."
imagem:
  arquivo: windows-11-atualizacao-dezembro-kb5135566.jpg
  credito: 'Logo: Windows 11 (Wikimedia Commons)'
  licenca: Public domain
  fonte: https://commons.wikimedia.org/wiki/File:Windows_11_logo.svg
---

O Windows 11 update de dezembro (KB5135566) saiu em 8 de dezembro e a própria Microsoft lista quatro problemas conhecidos, entre eles o erro 0x800f081f, que impede a instalação em alguns PCs. O pacote vale para o Windows 11 26H2 e 25H2 (todas as edições) e para o 24H2 Enterprise e Education, e corrige o travamento por driver antigo e a tecla Copilot.

| Versão | Edições | Build |
|---|---|---|
| Windows 11 26H2 | Todas | 26300.10248 |
| Windows 11 25H2 | Todas | 26200.10248 |
| Windows 11 24H2 | Enterprise e Education | 26100.10248 |

Quem usa o 24H2 Home ou Pro não aparece na lista de versões afetadas.

## Atualização de dezembro do Windows 11: o que a Microsoft lista

O KB5135566 reúne as correções de segurança do mês e as melhorias não relacionadas à segurança da prévia de 19 de novembro (KB5132057). As builds são 26300.10248 (26H2) e 26200.10248 (25H2). Para o 24H2, é a 26100.10248.

Os itens que a Microsoft descreve na página:

- **Secure Boot:** mais dados de direcionamento de dispositivos, o que amplia a cobertura de máquinas elegíveis. Também corrige aparelhos com informações incompletas do fabricante, que podiam não ser identificados direito.
- **Tecla Copilot:** em usuários novos, ela abria as Configurações em vez do Microsoft 365 Copilot. Isso foi corrigido.
- **Driver PxHlpa64.sys:** dispositivos com a versão 3.1.16 ou anterior podiam não iniciar com VBS (segurança baseada em virtualização) ligado. A correção trata esse caso.
- **Impressão:** correção de falhas em documentos com imagens de altura ou largura zero, vistas no Word com GDI.
- **SQL Server:** conexões de servidores vinculados podiam ficar abertas depois das consultas.
- **PowerShell:** mais segurança em endpoints restritos (JEA e WDAC). Segundo a Microsoft, alguns comandos que reaproveitam a mesma sessão remota podem falhar.

Na prática, é um pacote de manutenção. O que a Microsoft descreve é correção, não funcionalidade nova para o usuário comum.

## Problemas conhecidos antes de instalar

A página tem uma lista de problemas e foi atualizada em 10, 11, 14 e 15 de dezembro. Os que mais importam:

- **Erro 0x800f081f:** alguns dispositivos não conseguem instalar a atualização, às vezes depois de chegar a 99%. A Microsoft diz que investiga.
- **Chamadas de voz por Bluetooth:** podem falhar, inclusive no Phone Link. Segundo a empresa, as atualizações de 11 de dezembro (KB5143899) e posteriores resolvem isso.
- **Autodesk Desktop Connector:** arquivos sincronizados podem ficar ilegíveis ou corrompidos. Há mitigação para dispositivos corporativos.
- **VDI sem TPM:** alto uso de CPU e login lento em máquinas virtuais sem TPM ou com certos vTPM de terceiros.

O detalhe que importa para quem usa PC em casa são os dois primeiros. Se o seu fone ou o celular pareado depende de chamada por Bluetooth, confira se já recebeu a atualização posterior. Se o fone TWS parar de conectar, veja [o que fazer quando o fone TWS não conecta](/posts/fone-tws-nao-conecta/). Se o problema for o fone já cansado e você pensa em trocar, nosso [guia de fones TWS até R$ 200](/posts/melhores-fones-tws-ate-200-reais/) compara as opções.

:::atencao Antes de instalar
Faça backup e não force a instalação se o erro 0x800f081f aparecer. A Microsoft ainda investiga.
:::

## O que muda nos PCs Copilot+

A Microsoft também atualizou os componentes de IA (Image Search, Content Extraction, Semantic Analysis e Settings Model) para a versão 1.2611.1231.0. Eles se aplicam só a PCs Copilot+.

Outro aviso da página: não haverá prévia não relacionada à segurança em dezembro. A manutenção normal volta em janeiro de 2027.

## O que ainda não se sabe

A página oficial não menciona mudanças na pesquisa, na caixa Executar ou no brilho do Windows Hello, que alguns sites têm citado. Como a Microsoft não confirma, deixei de fora. Também não há informação sobre liberação gradual: a empresa diz apenas que o pacote chega pelo Windows Update, Microsoft Update, Update Catalog e WSUS.

A página também não traz datas específicas para o Brasil.

## Vale instalar?

Na minha leitura, vale instalar. Faça backup, deixe o Windows Update oferecer sozinho e, se o erro 0x800f081f aparecer, espere a Microsoft se pronunciar em vez de forçar a instalação. Se você ainda está na dúvida entre versões, veja nosso comparativo de [Windows 11 ou 10 para jogos](/posts/windows-11-ou-10-para-jogos/).

Outra atualização do Windows 11 que pede atenção é a do Paint, que sai pela Store e não pelo Windows Update: veja a [falha do Paint e como atualizar](/posts/microsoft-paint-falha-cve-2026-83844-atualizar-windows-11/).

:::veredito
Vale instalar, mas sem pressa: é segurança e Secure Boot, com erro 0x800f081f ainda em aberto.
:::

## Perguntas rápidas

**O que é o KB5135566?**
É a atualização de segurança de dezembro do Windows 11, lançada em 8 de dezembro, segundo a página de suporte da Microsoft.

**Quem recebe o Windows 11 update de dezembro?**
Windows 11 26H2 e 25H2 (todas as edições) e 24H2 Enterprise e Education, conforme a Microsoft. O 24H2 Home e Pro não está na lista.

**O erro 0x800f081f já tem solução?**
Na última atualização da página, a Microsoft dizia que investiga. Confira a página oficial antes de forçar a instalação.

Sobre o que vem a seguir para SSDs no sistema, veja também o [driver NVMe nativo do Windows 11](/posts/windows-11-driver-nvme-nativo-ssd/), que a Microsoft ainda não datou.
