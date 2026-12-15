# Painel Nexus (dashboard privado do Arthur)

O painel fica num artefato privado do Claude, não no repositório:
`https://claude.ai/artifact/XVAML16LZttwNEUTntmqXu` (slug `f6e0bf6f-836a-4dab-b1ea-9a8dbec970f0`).
Ele lê documentos salvos no banco do artefato. As rotinas do Chrome atualizam esses documentos
com a ferramenta `db_write` do servidor `claude-artifacts` (carregue com ToolSearch
`select:mcp__claude-artifacts__db_write`), op `merge`, sem `ifVersion` só quando o documento é novo.

**Valores em R$ (ganho, vendas brutas, valor de cada venda) vão SÓ para o painel, nunca para um
arquivo do repositório**, que é público.

Se a ferramenta não existir na sessão, pule este passo e diga no fim da tarefa: "painel não atualizado".

## Documentos (todos com `atualizado` em ISO com -03:00 quando forem KPIs)
| Documento | Campos | Quem atualiza |
|---|---|---|
| `data/painel/kpis/youtube` | inscritos, views (total desde o início), horas, videos (no ar, de data/videos.json), pct_assistido, continuaram, ctr, views_28d | visitas-diarias (2b) |
| `data/painel/yt_dias/AAAA-MM-DD` | dia, views | visitas-diarias (2b), o dia de ontem |
| `data/painel/kpis/blog` | posts, produtos (ativos no CSV), google_cliques_90d, google_impressoes_90d, google_ctr, google_posicao, aviso (texto ou "" ) | visitas-diarias |
| `data/painel/blog_dias/AAAA-MM-DD` | dia, visitas, google_cliques | visitas-diarias (ontem; `null` se faltou) |
| `data/painel/kpis/tiktok` | seguidores, curtidas, publicados, agendados, views_7d, views_7d_var, para_voce, pesquisa, perfil | segura-testes |
| `data/painel/tk_videos/AAAA-MM-DD[a/b]` | dia, titulo, views, curtidas | segura-testes (cada vídeo; `a` = 12:15, `b` = 19:15) |
| `data/painel/kpis/mercadolivre` | cliques, compradores, pedidos, produtos, vendas_brutas, ganho, ganho_ml, ganho_marca, ganho_vendedor (total desde `desde`), cliques_semana, cliques_semana_ant, pedidos_semana, desde ("2026-10-01") | metricas-semanais (seg/qui) |
| `data/painel/ml_semanas/AAAA-MM-DD` (segunda da semana) | semana, cliques, vendas | metricas-semanais |
| `data/painel/ml_vendas/<número do pedido>` | dia, produto, categoria, valor, unidades, ganho, tipo ("venda direta"/"venda indireta"), comissao_pct, status | metricas-semanais (cada venda nova ou com status mudado) |

Números lidos na tela nesta execução; nunca invente. Use `null` para o que faltou.
