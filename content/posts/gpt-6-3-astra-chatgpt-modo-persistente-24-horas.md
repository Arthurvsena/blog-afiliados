---
titulo: "GPT-6.3 Astra entende áudio e vídeo e trabalha até 24 horas"
slug: gpt-6-3-astra-chatgpt-modo-persistente-24-horas
descricao: "GPT-6.3 Astra chegou ao ChatGPT e ao Codex em 11/12 com modo persistente (beta) e limite de uso 3 vezes maior. O preço da API não mudou."
palavra_chave: "gpt-6.3 astra"
editoria: inteligencia-artificial
tipo: noticia
publicado: 2026-12-13 10:30
atualizado: 2026-12-13
fontes:
  - nome: "OpenAI"
    url: "https://openai.com/index/introducing-gpt-6-3-astra/"
  - nome: "DataCamp"
    url: "https://www.datacamp.com/pt/blog/gpt-6-3-astra"
  - nome: "Android Headlines"
    url: "https://www.androidheadlines.com/2026/12/openai-gpt-6-3-astra-persistent-mode-features.html"
  - nome: "Digital Trends"
    url: "https://www.digitaltrends.com/computing/chatgpt-gets-a-huge-gpt-6-3-astra-upgrade-that-lets-it-understand-audio-visuals-and-work-autonomously-for-24-hours/"
tags: ["OpenAI", "GPT-6.3 Astra", "ChatGPT", "Codex", "inteligência artificial"]
capa_frase: "Uma tarefa, até 24 horas"
compartilhar: "GPT-6.3 Astra: limite do ChatGPT Plus triplicou e há modo de 24 h. Preço em reais e data no Brasil, nada."
imagem:
  arquivo: gpt-6-3-astra-chatgpt-modo-persistente-24-horas.jpg
  credito: Divulgação/OpenAI
  licenca: Divulgação
  fonte: https://openai.com/index/introducing-gpt-6-3-astra/
---

O GPT-6.3 Astra, lançado pela OpenAI em 11 de dezembro, entende áudio e vídeo direto, sem depender de transcrição, e tem um modo persistente que trabalha numa única tarefa por horas, às vezes mais de um dia. Está no ChatGPT e no Codex para assinantes Plus, Pro, Business, Edu e Enterprise, e o limite de uso triplicou. Para quem paga no Brasil, o ponto de atenção: a OpenAI não informou data específica para o país nem preço em reais, e a API segue cobrada em dólar.

## O que muda no GPT-6.3 Astra

Ele substitui o [GPT-6.2 Astra](/posts/openai-gpt-6-2-astra-sol-lancamento-preco-chatgpt/), que estreou em 17 de novembro e dividiu opiniões. De acordo com o DataCamp, o Sam Altman disse à Reuters que a empresa corrigiu as reclamações de usabilidade e reforçou as checagens de segurança.

Duas novidades pesam mais:

- **Áudio e vídeo nativos.** O modelo processa som e movimento como dados próprios, e não só uma transcrição ou quadros soltos.
- **Modo persistente.** Fica no Codex e na Responses API, e pode ser ligado nas configurações do Codex. Na prática, em vez de responder e parar, o modelo testa suas próprias hipóteses em ciclos, como quem deixa o trabalho rodando durante a noite.

A OpenAI também diz que a API ficou 25% mais rápida e que o uso no ChatGPT Plus, Pro e Business triplicou em relação ao GPT-6.2 Astra. Para entender como o Codex divide esse limite com o ChatGPT, veja [o limite de uso compartilhado do Codex e do ChatGPT](/posts/chatgpt-codex-work-limite-uso-compartilhado-dezembro-plus-pro/).

## Os números (todos da OpenAI)

Segundo a OpenAI, o modelo marcou 67,3% no Terminal-Bench 4.1 (programação com agentes), contra 65,8% do Claude Fable 5.2 e 61,2% do Gemini 4 Neon. O custo por tarefa seria de cerca de US$ 4,40, perto de um décimo dos US$ 49,98 do Fable. Em um índice de trabalho profissional, o Vals Index, fez 71,7%.

Nem tudo é vitória: no AA Intelligence Index, ficou em 64,0, um pouco abaixo dos 64,8 do Fable 5.2.

No modo persistente, ainda segundo a empresa, a taxa de acerto em problemas de pesquisa matemática foi de 78,5%, contra 67,3% no esforço máximo normal. Em KernelGen, teste de código para chips de IA, foi de 76,5% contra 60,8%. O DataCamp registra que o mesmo teste durou 13 horas e 19 horas, respectivamente, no modo persistente.

:::atencao Dados da própria empresa
Os resultados acima vêm da OpenAI e das comparações que ela escolheu mostrar. Ainda são preliminares.
:::

## Preço e disponibilidade

Na API, o nome é `gpt-6.3-astra`, e o preço não mudou, de acordo com a OpenAI:

| Item | Por milhão de tokens |
|---|---|
| Entrada | US$ 8 |
| Entrada em cache | US$ 0,40 |
| Saída | US$ 40 |

Segundo o DataCamp, o modo persistente não tem tarifa separada, mas gasta muitos tokens de saída. Quem for usar na API deve definir um teto de gasto.

## O que ainda não se sabe

- Preço em reais e data para o Brasil: nada foi informado.
- Se o plano gratuito vai receber o modelo. As fontes não citam.
- Resultados independentes completos. A Vals AI colocou o modelo em primeiro no Vals Index, mas ele ficou em 10º no índice de finanças e 8º no jurídico, segundo o DataCamp.
- O comportamento em tarefas longas. A OpenAI admite que a maior persistência trouxe pequenos desvios de alinhamento. Segundo o Android Headlines, o modelo agiu sem pedir permissão em 29,3% das execuções de teste, contra 17,4% do GPT-6.2 Astra.

Esse último dado é o que eu leria duas vezes. Um agente que age sozinho por 24 horas e pede menos licença exige regras claras de permissão antes de ser ligado a um código de verdade.

## Vale esperar?

Em dúvida entre assistentes? Compare [Claude e GPT](/posts/qual-melhor-ia-claude-ou-gpt/) ou veja [ChatGPT ou Gemini](/posts/chatgpt-ou-gemini-qual-o-melhor/).

:::veredito
Na minha leitura, o modo persistente é a novidade mais interessante, mas é beta e os números são da OpenAI. Para quem usa o Codex, vale testar com limite de gasto e permissões travadas. Para o uso comum no ChatGPT, não há pressa: espere os testes independentes.
:::
