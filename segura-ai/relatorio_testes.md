# Segura Aí 3D: relatório de testes

*Agente Lab (seg_testador). Leitura de 30/11/2026, 17:25 (Brasília), no TikTok Studio da conta @seguraai3d (leitura anterior: 28/11, 20:50).*

**Fase:** testando. **Próximo teste:** gancho × duração (antes: legenda × hashtags).
**Vencedores:** nenhum ainda.

## Números por vídeo

| Vídeo | Publicado | Horas | Views | Curtidas | Coment. | Compart. | Salvos | Tempo médio | Completo | Legenda | Hashtags | Horário |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Trocar lâmpada | 23/11 19:15 | 166 | 1 | 1 | 0 | – | – | – | – | (antes do teste) | (antes do teste) | 19:15 |
| Panela pegando fogo | 27/11 19:15 | 70 | 122 | 20 | 0 | 0 | 2 | 15,7 s | 1,2% | completa | original | 19:15 |
| Chuveiro elétrico | 28/11 12:15 | 53 | 115 | 2 | 0 | 0 | 0 | 13,2 s | 1,3% | curta | nicho | 12:15 |
| Benjamim | 28/11 19:15 | 46 | 135 | 16 | 0 | 0 | 0 | 11,9 s | 0% | pergunta | amplas | 19:15 |
| Escorregar no banheiro | 29/11 12:15 | 29 | 115 | 5 | 0 | 0 | 0 | 11,4 s | 1,3% | completa | casa | 12:15 |
| Botijão vazando | 29/11 19:15 | 22 | 135 | 12 | 0 | 1 | 1 | 16,4 s | 4,3% | curta | poucas | 19:15 |
| Fio no chão | 30/11 12:15 | 5 | 50 | 4 | 0 | – | – | – | – | pergunta | nicho | 12:15 |

Fio no chão ainda tem só 5 h (contagem da lista). Agendados: Cabo da panela (30/11 19:15), Extintor certo
(01/12 12:15) e os 4 desta rodada (veja `publicados.json`).

## Comparação por opção

Regra: vence a opção com pelo menos 3 vídeos, 300 views somadas e mediana 25% acima da segunda.
**Nenhuma opção venceu.**

| Variável | Opção | Vídeos | Views somadas | Mediana | Completo médio | Engajamento médio |
|---|---|---|---|---|---|---|
| legenda | completa | 2 | 237 | 118 | 1,3% | 11,2% |
| legenda | curta | 2 | 250 | 125 | 2,8% | 6,0% |
| legenda | pergunta | 1 (+1 parcial) | 135 | 135 | 0% | 11,9% |
| hashtags | original / nicho / amplas / casa / poucas | 1 cada | 115–135 | – | – | – |
| horário | 19:15 | 3 | 392 | 135 | 1,8% | 13,4% |
| horário | 12:15 | 2 (+1 parcial) | 230 | 115 | 1,3% | 3,0% |

O horário 19:15 é o único com dados suficientes, mas fica só 17% acima do 12:15 (precisa de 25%). É um
sinal leve a favor da noite, não um vencedor.

## Distribuição da conta

A conta está saudável: nenhum vídeo com menos de 10 views, 97–100% do tráfego vem do "Para você".

## O que os dados mostram

**Todos os vídeos param entre 115 e 135 visualizações**, seja qual for a legenda, as hashtags ou o horário.
É o primeiro lote que o TikTok entrega a todo vídeo novo. Como a maioria sai em **0:01** e quase ninguém
assiste até o fim (0–4%), o TikTok não manda para o lote seguinte. Legenda e hashtags não mudam isso, por
isso o teste passa para **gancho × duração**, que mexem no que acontece no primeiro segundo. Os 14 roteiros
do lote de 30/11 já vêm com gancho e duração variados (a maioria `curto`).

O melhor sinal até agora é o **botijão** (gás, perigo imediato): maior % completo (4,3%), o maior tempo
médio (16 s) e o único com compartilhamento.

## 3 ações para o roteirista

1. **Segundo zero:** a primeira cena já mostra o perigo acontecendo (chama subindo, faísca, gás vazando,
   alguém escorregando) e a primeira fala tem no máximo 8 palavras. Nada de apresentação, placar ou nome do
   canal antes do perigo.
2. **Duração:** manter `curto` (160–190 palavras) como padrão enquanto o tempo médio estiver abaixo de 20 s;
   usar `medio` só nos roteiros que testam a duração.
3. **Temas:** priorizar gás e fogo (botijão e panela: os dois maiores tempos médios, 16 s, e boas curtidas) e
   testar o gancho `erro_chocante` neles; chuveiro e banheiro tiveram poucas curtidas (2 e 5).
