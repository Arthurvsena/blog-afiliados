---
name: canal-diario
description: Rotina diária do departamento de vídeo. PARTE A (GitHub Actions, workflow videos.yml) escolhe os posts, escreve os roteiros, narra com a voz Gemini (Fenrir/Orus) e monta 2 Shorts e 1 vídeo longo com motion no Remotion, publicando os arquivos num Release do GitHub. PARTE B (tarefa agendada no computador do dono) baixa os vídeos do Release e publica no canal Nexus Tech do YouTube pelo Chrome.
---
> **Execução sem supervisão:** chame subagentes com `run_in_background: false`
> e espere cada resposta. Nunca use ScheduleWakeup/Monitor e só termine depois
> do último passo da parte que você está executando.

# Canal Nexus Tech: vídeos do dia

Antes de tudo: leia `editorial/manual_youtube.md` (os 3 quadros e a grade), `CLAUDE.md`, `data/estrategia.md`, `data/relatorio_diario.md`
(se existir) e `python3 scripts/mural.py listar`.

# PARTE A: produção (GitHub Actions)

As ferramentas já vêm instaladas pelo workflow (ffmpeg, Remotion em `video/`,
vozes). A voz é a Gemini (Fenrir ou Orus, revezando pelo teste A/B de
`data/videos/vozes.json`, chave no segredo `GEMINI_API_KEY`); sem a chave, o
script usa sozinho a voz grátis Kokoro.

## A1. Tendências e pauta
1. Chame o `tendencias`: ele pesquisa o que está em alta hoje e atualiza
   `data/tendencias.json`.
2. Chame o `produtor` em **modo pauta do dia**. Ele devolve um vídeo para cada
   quadro de hoje em `config.yaml > video.grade` (seg a sex: 1 "Nexus em 60s";
   terça: + 1 "Nexus Ensina" (tutorial longo); quinta: + 1 "Lá Fora, Aqui";
   sáb e dom: 1 "Histórias Tech").

## A2. Roteiros
Para cada vídeo: `roteirista` (com o tipo e a pauta: a tendência inteira em JSON ou o post) e depois `produtor` em
**modo revisão** com o caminho do roteiro.

## A3. Montagem (um vídeo por vez)
0. `python3 scripts/video_motion.py data/videos/roteiros/SLUG.json --checar`
   tem que dar OK (senão devolva ao roteirista com o que faltou).
   **Vídeo longo ("Lá Fora, Aqui" ou "Nexus Ensina"): não monte você.** A ferramenta de comandos
   corta qualquer comando com mais de 10 minutos e o longo em 1080p demora mais
   que isso (foi o que quebrou o vídeo de 05/11). Depois do `--checar` dar OK,
   escreva o caminho do roteiro numa linha de `_videos/fila.txt` e siga: o
   workflow monta o longo num passo próprio, sem limite de tempo. Os passos 1 a
   5 abaixo valem para os Shorts (o resumo `_videos/SLUG.json` agora é gravado
   pelo próprio script).
1. `python3 scripts/video_motion.py data/videos/roteiros/SLUG.json --saida _videos --manter`
   Leva de 3 a 6 min por Short e de 10 a 25 min por vídeo longo. O resultado
   diz o arquivo, o tamanho (alta qualidade, sem limite de 10 MB), a duração, a voz usada, a capa (longos)
   e o `.txt` com a descrição pronta.
2. **Confira as fotos**: abra (Read) as imagens baixadas em
   `video/public/run/SLUG/c*.jpg`. Só valem fotos oficiais do próprio produto
   ou da notícia. Se alguma não mostrar exatamente o que a fala diz (foto de
   app, de exemplo de câmera, pessoas, logo de outra marca), troque a cena por
   uma cena gráfica (`numero`, `info`, `data`, `comparativo`, `barras`, `lista`, `linha`) e monte de novo.
   Confira também os prints de matéria em `video/public/run/SLUG/m*.png`: o
   título e o trecho grifado têm que estar legíveis, sem anúncio na frente.
3. Olhe 3 quadros do vídeo final (`ffmpeg -ss T -i ARQ -frames:v 1 /tmp/q.png`
   e Read) para conferir legenda e imagem.
4. Se o Remotion falhar duas vezes, use a reserva sem motion:
   `python3 scripts/video.py data/videos/roteiros/SLUG.json --saida _videos`.
5. Grave em `_videos/SLUG.json` um resumo para a publicação:
   `{"slug", "tipo", "quadro", "numero", "post", "titulo", "hashtags", "voz", "segundos"}` (copie do
   roteiro e do resultado do script).

## A4. Escritório e mural
Em `data/escritorio.json`, atualize `produtor` e `roteirista` (status `ok`,
`ocioso` ou `erro` e uma frase em 1ª pessoa) e acrescente no `historico`.
Responda no mural o que foi resolvido. O workflow publica `_videos/` num
Release `videos-AAAA-MM-DD` e faz o commit dos roteiros.

## A4. Conferência (agente conferente, "Lupa")
Depois de montar cada Short, chame o `conferente` com o caminho do `.mp4`. Ele confere cena por cena
se a narração bate com a imagem e se a capa (`SLUG-capa.jpg`, gerada sozinha) é própria e diferente das
anteriores, e grava o veredito em `data/conferencia.json`. **Reprovado:** o produtor corrige o roteiro
(imagem certa na cena, fala que não cita o que não aparece, `capa_texto` ou `capa_cena` diferentes),
monte de novo e chame o conferente outra vez. No máximo 2 voltas; se continuar reprovado, o vídeo fica
de fora hoje (ele já saiu de `_videos/`). O vídeo longo é conferido pelo workflow depois de montado.

# PARTE B: publicação (tarefa agendada no computador do dono)

## B1. Baixe os vídeos do dia
**Horário:** esta parte roda de madrugada (por volta de 01:00), porque o computador do dono só fica
ligado entre 00:00 e 08:00. Os vídeos produzidos durante o dia anterior ainda não foram publicados:
"o Release de hoje" desta tarefa é o Release `videos-*` **mais recente que tem vídeo sem publicar**
(normalmente o de ontem). Se houver mais de um Release com vídeos pendentes, publique todos, do mais
antigo ao mais novo, cada um num horário livre. Liste assim:
`gh api "repos/Arthurvsena/blog-afiliados/releases?per_page=5" --jq '.[]|.tag_name' | grep '^videos-'`
e troque `AAAA-MM-DD` abaixo pela data do Release escolhido.
pela API REST do GitHub (o `gh release download` usa GraphQL, que é bloqueado aqui),
**dentro da pasta do repositório** (o envio pelo Chrome só aceita arquivos da
pasta de trabalho desta sessão):
```bash
cd ~/blog-afiliados 2>/dev/null || cd "$(git rev-parse --show-toplevel)"
mkdir -p _partes/AAAA-MM-DD && cd _partes/AAAA-MM-DD
gh api repos/Arthurvsena/blog-afiliados/releases/tags/videos-AAAA-MM-DD --jq '.assets[]|"\(.id) \(.name)"' |
  while read id nome; do gh api -H "Accept: application/octet-stream" repos/Arthurvsena/blog-afiliados/releases/assets/$id > "$nome"; done
for v in *.mp4; do split -b 9M -d -a 2 "$v" "$v.parte-"; ls -l "$v"*; done
```
(`_partes/` está no .gitignore). Se nenhum Release recente tiver vídeo pendente, avise o dono que a
produção não rodou e termine. Só publique vídeos com `"conferencia": "aprovado"` no registro do
conferente (`data/conferencia.json`, chave = slug); vídeo `reprovado` fica de fora e entra no resumo ao
Arthur com o motivo. Vídeo sem conferência (Releases de antes de 13/12/2026): rode
`python3 scripts/conferir.py youtube _partes/AAAA-MM-DD/SLUG.mp4` e chame o subagente `conferente`; só
publique se aprovar. Short sem `SLUG-capa.jpg` (montado antes da capa vertical): gere com
`python3 -c "import sys;sys.path.insert(0,'scripts');import capa;capa.gerar_vertical('content/imagens/IMAGEM_DO_POST.jpg','_partes/AAAA-MM-DD/SLUG','TEXTO CURTO','Nexus em 60s')"`.
Os vídeos vêm em **alta qualidade** (Shorts 1080×1920, longos 1920×1080, de 30
a 300 MB). **Nunca comprima** para caber em 10 MB: isso destrói a imagem e a
voz. O limite de 10 MB é por envio do Chrome, então o vídeo vai em partes de
9 MB e é remontado dentro da página (passo B2.2). Pule vídeos cujo `slug` já
esteja em `data/videos.json` com status `publicado` ou `programado`.

## B1b. Capas dos Shorts antigos (até 3 por noite)
Os Shorts publicados antes de 13/12/2026 saíram sem capa própria (todos com a mesma imagem). Rode
`python3 scripts/conferir.py capas-antigas`: ele gera em `_capas_antigas/` a capa vertical de cada Short
publicado sem `capa_propria` e lista `slug`, `url` e `capa`. Depois de publicar os vídeos do dia, para
até 3 deles: abra o vídeo no Studio (Conteúdo > Shorts > o título), em **Miniatura > Enviar arquivo**
envie a capa (o campo é `#file-loader`: dê a ele `aria-label` 'miniatura' com JS e use `file_upload`),
clique em **Salvar** e marque `"capa_propria": true` no registro dele em `data/videos.json`.

## B2. Publique no YouTube (Chrome do dono)
Carregue a skill `chrome-browser`. Trabalhe em aba nova e feche no fim.
Regras: não faça login, não digite senha, não resolva CAPTCHA, não aceite
termos, não mude configurações do canal. Se o YouTube Studio pedir login,
verificação de telefone ou não mostrar o canal **Nexus Tech IA**, pare a
publicação, registre os vídeos como não publicados e avise o dono no fim.

Para cada vídeo:
1. Abra `https://studio.youtube.com/channel/UCFFNejQflJHQNj6AAX026LQ` (canal
   **Nexus Tech IA**, @TechNexusIA, da conta nexus.latech2026@gmail.com). Se
   abrir outro canal (ex.: Art Play), troque pelo avatar > **Mudar de conta** >
   **Nexus Tech IA**. Confira o nome no menu à esquerda antes de enviar.
   Clique em **Criar** > **Enviar vídeos**.
2. **Envio em partes** (não clique no botão de escolher arquivo: abre uma
   janela do Windows que você não controla). Com a janela "Enviar vídeos"
   aberta:
   a. Crie um campo de arquivo para cada parte (N = número de `VIDEO.mp4.parte-*`):
      `javascript_tool`: `for (let i=0;i<N;i++){const e=document.createElement('input');e.type='file';e.dataset.parte=i;e.setAttribute('aria-label','parte '+i);e.style.cssText='position:fixed;left:0;top:'+(i*28)+'px;z-index:999999';document.body.appendChild(e);} 'ok'`
   b. `find` "file inputs labeled parte 0 to parte N" para pegar as refs e use
      `mcp__claude-in-chrome__file_upload` com o caminho absoluto de cada parte
      (parte-00 em "parte 0", parte-01 em "parte 1"...), **uma chamada por parte e
      nunca dentro de `browser_batch`** (o lote soma tudo e passa de 10 MB). Confira
      com `javascript_tool` que todas têm tamanho:
      `[...document.querySelectorAll('input[data-parte]')].map(e=>e.dataset.parte+':'+(e.files[0]?.size||0)).join(' ')`;
      reenvie a que der 0.
   c. Remonte e entregue ao YouTube (troque NOME e TAMANHO pelo nome do `.mp4` e
      o tamanho em bytes do `ls -l`):
      ```js
      const ps=[...document.querySelectorAll('input[data-parte]')].sort((a,b)=>a.dataset.parte-b.dataset.parte).map(e=>e.files[0]);
      const arq=new File(ps,'NOME.mp4',{type:'video/mp4'});
      if (arq.size!==TAMANHO) throw new Error('tamanho errado: '+arq.size);
      const alvo=[...document.querySelectorAll('input[type=file]')].find(e=>!e.dataset.parte);
      const dt=new DataTransfer(); dt.items.add(arq); alvo.files=dt.files;
      alvo.dispatchEvent(new Event('change',{bubbles:true}));
      document.querySelectorAll('input[data-parte]').forEach(e=>e.remove()); arq.size
      ```
      Confira com screenshot que a tela de Detalhes abriu com o nome do vídeo.
      Se não abrir, tente uma vez `alvo.dispatchEvent(new Event('input',{bubbles:true}))`;
      se ainda falhar, registre "pronto (não publicado: envio falhou)" e siga.
3. **Detalhes**: título = `titulo`; descrição = conteúdo do `.txt` (digite com
   `computer type`; se der timeout, confira com JS se o texto entrou antes de
   repetir); miniatura = **sempre** a capa do vídeo (Shorts também: sem ela o YouTube escolhe um quadro e as
   capas saem todas iguais). Short: envie `SLUG-capa.jpg` (vertical) em Miniatura > "Enviar arquivo". Longo: as capas
   `-capa.jpg` e `-capa-b.jpg`: se a seção Miniatura mostrar **"Teste A/B"** e ele abrir sem pedir "verificação única" (se pedir, clique em Cancelar: isso é com o Arthur),
   use essa opção e envie as duas; se não, envie só a `-capa.jpg` (o campo é
   `#file-loader`: dê a ele `aria-label` 'miniatura' com JS, ache com `find` e use `file_upload`) (se o botão de miniatura não estiver liberado, siga e avise o Arthur); categoria, idioma e tags padrão já vêm configurados no canal; público: **"Não, não é conteúdo para crianças"**. Em "Mostrar
   mais": **Conteúdo alterado: Não** (narração sintética não é conteúdo
   realista alterado); tags = `hashtags`.
4. Avance até **Visibilidade** e escolha **Programar** (não "Público"): cada
   vídeo sai num horário diferente (veja "Horários" abaixo). Preencha data e
   hora (fuso de Brasília) e clique em **Programar**. Copie o link do vídeo.
5. Nos vídeos longos, abra o vídeo e fixe um comentário com o link do post
   (o mesmo da descrição). Se não puder ser fixado, siga.

### Horários (um vídeo por horário, nunca todos juntos)
De `config.yaml > video.horarios`: **12:00** o Short do dia ("Nexus em 60s" ou
"Histórias Tech") e **19:00** o vídeo longo ("Nexus Ensina" às terças, "Lá Fora, Aqui" às quintas).
- Como a tarefa roda de madrugada, os horários são os de **hoje** (12:00 e 19:00 do dia em que a
  tarefa roda). Se já houver vídeo programado num horário, use o próximo livre (12:00, 19:00, depois
  os de amanhã), com pelo menos **2 horas** entre dois vídeos.
- Playlists: "Nexus em 60s" e "Lá Fora, Aqui" vão em "Notícias de tecnologia do
  dia"; guia de compras vai em "Guias de compra". Se existir uma playlist com o
  nome do quadro, use ela.
- Grave a data e hora programadas em `publica_em` no registro.

## B3. Registro
Acrescente cada vídeo em `data/videos.json` (crie se não existir):
```json
{"videos": [{"data": "AAAA-MM-DD", "tipo": "short", "quadro": "60s|historias|lafora", "numero": null, "slug": "...", "post": "slug-do-post",
             "titulo": "...", "url": "https://youtu.be/...", "voz": "google:Charon",
             "segundos": 0, "publica_em": "AAAA-MM-DD HH:MM", "status": "programado|publicado|pronto (não publicado: motivo)"}]}
```
Faça commit em main ("Canal AAAA-MM-DD"), `git pull --rebase origin main` e
push (sem os arquivos de vídeo). Responda ao dono com os vídeos publicados
(título e link) e qualquer problema.
