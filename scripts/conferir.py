"""Conferência dos vídeos antes de publicar (agente `conferente`).

Faz a parte mecânica e deixa a parte visual pronta para o agente olhar:
  - uma FOLHA (imagem) com um quadro do meio de cada cena e a fala daquela cena embaixo,
    para conferir se o que a narração diz aparece na tela;
  - checagens automáticas: palavras da fala que pedem um objeto que a cena não tem (Segura Aí),
    capa repetida (comparação por hash com as capas já publicadas), cenas iguais em sequência,
    quadro preto, duração;
  - grava o resultado em data/conferencia.json com status "pendente" (o agente aprova ou reprova).

Uso:
  python3 scripts/conferir.py youtube _videos/SLUG.mp4        # lê _videos/SLUG.json (cenas, capa)
  python3 scripts/conferir.py segura _segura/SLUG-fenrir.mp4  # lê o .json ao lado e o roteiro
  python3 scripts/conferir.py veredito SLUG aprovado|reprovado "motivo; motivo"
  python3 scripts/conferir.py capas-antigas                   # capas verticais para Shorts já publicados sem capa
"""
import argparse
import datetime as dt
import json
import re
import subprocess
import sys
import tempfile
import unicodedata
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont, ImageOps

RAIZ = Path(__file__).resolve().parent.parent
REG = RAIZ / "data" / "conferencia.json"
SAIDA = RAIZ / "_conferencia"
FONTE = RAIZ / "video" / "public" / "InterTight.ttf"
MOTOR = RAIZ / "segura-ai" / "animacao" / "motor3d.html"

# palavra da fala (sem acento, começo da palavra) -> tipo de objeto do motor 3D que precisa estar na cena
LEXICO = {
    "tapete": "tapete", "cadeira": "cadeira_plastico", "escada": "escada", "lampada": "lampada",
    "interruptor": "interruptor", "disjuntor": "quadro_disjuntores", "quadro de luz": "quadro_disjuntores",
    "tomada": "tomada", "benjamim": "benjamim", "chuveiro": "chuveiro", "poca": "poca", "fogao": "fogao",
    "panela": "panela", "botijao": "botijao", "extintor": "extintor", "caixa": "caixa", "bilhete": "bilhete",
    "secador": "secador", "celular": "celular", "carregador": "celular", "telefone": "celular", "toalha": "toalha",
    "chinelo": "chinelo", "de meia": "meia", "so de meia": "meia",
    "turbina": "turbina", "gerador": "gerador", "comporta": "comporta", "caminhao": "caminhao_mina",
    "escavadeira": "escavadeira", "alto-forno": "alto_forno", "alto forno": "alto_forno", "panela de gusa": "panela_gusa",
    "gusa": "panela_gusa", "esteira": "esteira", "barragem": "barragem", "piezometro": "piezometro",
    "sirene": "sirene", "britador": "britador", "minerio": "minerio",
}
# o que cada maquete "POR DENTRO" já desenha (não precisa de objeto na cena)
AMB_TIPOS = {
    "hidreletrica": {"turbina", "gerador", "comporta", "barragem", "esteira_nao"},
    "mina": {"caminhao_mina", "escavadeira", "britador", "esteira", "minerio"},
    "siderurgica": {"alto_forno", "panela_gusa", "esteira", "minerio"},
    "barragem": {"barragem", "piezometro", "sirene"},
}
# palavras que costumam ser só figura de linguagem: viram aviso, não erro
FIGURAS = ("magico", "igual", "parece", "tipo um", "como um", "feito")


def sem_acento(s):
    s = unicodedata.normalize("NFD", (s or "").lower())
    return "".join(c for c in s if unicodedata.category(c) != "Mn")


def rodar(cmd):
    return subprocess.run(cmd, check=True, capture_output=True, text=True).stdout


def duracao(arq):
    return float(rodar(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(arq)]).strip())


def quadro(video, t, destino):
    subprocess.run(["ffmpeg", "-y", "-v", "error", "-ss", f"{max(0, t):.2f}", "-i", str(video), "-frames:v", "1",
                    "-q:v", "3", str(destino)], check=True)
    return Image.open(destino).convert("RGB")


def dhash(im, n=12):
    g = ImageOps.grayscale(im).resize((n + 1, n), Image.LANCZOS)
    px = list(g.tobytes())
    bits = 0
    for y in range(n):
        for x in range(n):
            bits = (bits << 1) | (px[y * (n + 1) + x] > px[y * (n + 1) + x + 1])
    return f"{bits:036x}"


def distancia(a, b):
    return bin(int(a, 16) ^ int(b, 16)).count("1")


def fonte(t, peso=600):
    f = ImageFont.truetype(str(FONTE), t)
    try:
        f.set_variation_by_axes([peso])
    except Exception:
        pass
    return f


def quebrar(d, txt, f, larg):
    ls, at = [], ""
    for p in txt.split():
        t = (at + " " + p).strip()
        if d.textlength(t, font=f) <= larg or not at:
            at = t
        else:
            ls.append(at); at = p
    return ls + ([at] if at else [])


def folha(itens, destino, titulo):
    """itens: [(imagem, rótulo, fala, alertas)] -> grade com 4 colunas, fala embaixo de cada quadro."""
    col, lw = 4, 300
    alt_img = int(lw * itens[0][0].height / itens[0][0].width)
    alt_txt = 230
    linhas = (len(itens) + col - 1) // col
    W, H = col * (lw + 16) + 16, 70 + linhas * (alt_img + alt_txt + 16)
    out = Image.new("RGB", (W, H), "#101014")
    d = ImageDraw.Draw(out)
    d.text((16, 18), titulo, font=fonte(28, 800), fill="white")
    f, fa = fonte(17, 500), fonte(16, 700)
    for i, (im, rot, fala, alertas) in enumerate(itens):
        x = 16 + (i % col) * (lw + 16)
        y = 70 + (i // col) * (alt_img + alt_txt + 16)
        out.paste(im.resize((lw, alt_img)), (x, y))
        d.rectangle((x, y, x + 56, y + 28), fill="#7C5CFF")
        d.text((x + 8, y + 3), rot, font=fonte(18, 800), fill="white")
        yy = y + alt_img + 6
        for l in quebrar(d, fala, f, lw)[:7]:
            d.text((x, yy), l, font=f, fill="#E8E8EE"); yy += 21
        for a in alertas[:2]:
            for l in quebrar(d, "⚠ " + a, fa, lw)[:2]:
                d.text((x, yy), l, font=fa, fill="#FFD60A"); yy += 20
    out.save(destino, quality=85)
    return destino


def registro():
    if REG.exists():
        return json.loads(REG.read_text(encoding="utf-8"))
    return {"nota": "Conferência dos vídeos (agente conferente). Só vai ao ar vídeo com status aprovado.", "videos": {}}


def salvar(r):
    REG.write_text(json.dumps(r, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")


def capas_parecidas(r, slug, h, canal):
    """Capas já registradas (mesmo canal) parecidas demais com esta."""
    iguais = []
    for s, v in r["videos"].items():
        if s == slug or v.get("canal") != canal or not v.get("hash_capa"):
            continue
        dd = distancia(h, v["hash_capa"])
        if dd <= (6 if canal == "segura" else 10):
            iguais.append(f"{s} (diferença {dd})")
    return iguais


def objetos_do_motor():
    try:
        return set(re.findall(r"^  ([a-z_]+)\(o\) \{", MOTOR.read_text(encoding="utf-8"), re.M))
    except Exception:
        return set()


def checar_falas_segura(cenas):
    """Fala cita algo que a cena não desenha (ex.: 'tapete' sem objeto tapete)."""
    motor = objetos_do_motor()
    por_cena = []
    for c in cenas:
        fala = sem_acento(c.get("fala", ""))
        tipos = {o.get("tipo") for o in c.get("objetos", [])}
        tipos |= AMB_TIPOS.get(c.get("ambiente", "sala"), set())
        pes = (c.get("personagem") or {}).get("pes")
        if pes:
            tipos.add(pes)                      # chinelo / meia / bota ficam no pé do personagem
        alertas = []
        for palavra, tipo in LEXICO.items():
            if not re.search(r"\b" + re.escape(palavra), fala):
                continue
            if tipo in tipos or (tipo == "poca" and "molhad" in fala and "poca" in tipos):
                continue
            figura = any(fg in fala for fg in FIGURAS)
            if tipo in ("chinelo", "meia"):
                alertas.append(f"fala cita '{palavra}': use personagem.pes = \"{tipo}\" nessa cena" + (" (figura de linguagem?)" if figura else ""))
            elif tipo not in motor:
                alertas.append(f"fala cita '{palavra}', mas o motor 3D não tem esse objeto" + (" (figura de linguagem?)" if figura else ""))
            else:
                alertas.append(f"fala cita '{palavra}', mas a cena não tem o objeto '{tipo}'" + (" (figura de linguagem?)" if figura else ""))
        por_cena.append(alertas)
    return por_cena


def conferir(canal, video):
    video = Path(video)
    SAIDA.mkdir(exist_ok=True)
    meta = json.loads(video.with_suffix(".json").read_text(encoding="utf-8"))
    tmp = Path(tempfile.mkdtemp())
    total = duracao(video)
    r = registro()
    problemas, avisos = [], []
    if canal == "segura":
        slug = re.sub(r"-(fenrir|orus|kore|puck|charon)$", "", video.stem)
        rot_arq = RAIZ / "segura-ai" / "roteiros" / f"{slug}.json"
        rot = json.loads(rot_arq.read_text(encoding="utf-8")) if rot_arq.exists() else {"cenas": []}
        cenas_tl = (meta.get("linha_do_tempo") or {}).get("cenas", [])
        cenas = [{"ini": c["start"], "dur": c["dur"], "fala": c.get("fala", ""), "objetos": c.get("objetos", [])} for c in cenas_tl]
        alertas = checar_falas_segura(cenas)
        capa_img = quadro(video, 0.05, tmp / "capa.jpg")     # o TikTok usa o 1º quadro como capa padrão
        rotulo_capa = "1º quadro (capa do TikTok)"
    else:
        slug = meta.get("slug") or video.stem
        cenas = meta.get("cenas") or []
        alertas = [[] for _ in cenas]
        capa_arq = video.parent / (meta.get("capa") or f"{slug}-capa.jpg")
        if capa_arq.exists():
            capa_img = Image.open(capa_arq).convert("RGB")
            rotulo_capa = capa_arq.name
        else:
            capa_img = quadro(video, 0.05, tmp / "capa.jpg")
            rotulo_capa = "SEM CAPA (o YouTube vai escolher um quadro)"
            problemas.append("vídeo sem capa própria: o YouTube escolhe um quadro e as capas saem iguais")
    if not cenas:
        avisos.append("sem tempos das cenas no .json: folha com quadros a cada 4 s")
        cenas = [{"ini": t, "dur": 4, "fala": ""} for t in range(0, int(total), 4)]
        alertas = [[] for _ in cenas]
    itens, hashes = [], []
    for i, c in enumerate(cenas):
        t = min(total - 0.1, c["ini"] + c["dur"] * 0.6)
        im = quadro(video, t, tmp / f"q{i:03d}.jpg")
        h = dhash(im)
        if hashes and distancia(h, hashes[-1]) <= 3:
            alertas[i] = alertas[i] + ["quadro igual ao da cena anterior"]
        if sum(ImageOps.grayscale(im).resize((32, 32)).tobytes()) / 1024 < 10:
            alertas[i] = alertas[i] + ["quadro preto"]
        hashes.append(h)
        itens.append((im, f"{i + 1}", c.get("fala", ""), alertas[i]))
    h_capa = dhash(capa_img)
    iguais = capas_parecidas(r, slug, h_capa, canal)
    if iguais:
        problemas.append("capa parecida demais com: " + ", ".join(iguais[:3]))
    for i, a in enumerate(alertas):
        for x in a:
            (avisos if "figura de linguagem" in x else problemas).append(f"cena {i + 1}: {x}")
    if canal == "youtube" and meta.get("tipo") == "short" and total > 180:
        problemas.append(f"Short com {total:.0f} s (máximo 180)")
    if canal == "segura" and total < 61:
        avisos.append(f"{total:.0f} s: abaixo de 1 minuto o TikTok não paga o Programa de Recompensas")
    arq_folha = folha([(capa_img, "CAPA", rotulo_capa, [])] + itens, SAIDA / f"{slug}-folha.jpg",
                      f"{slug} · {total:.0f}s · {len(cenas)} cenas")
    r["videos"][slug] = {"canal": canal, "data": dt.date.today().isoformat(), "video": video.name,
                         "caminho": str(video.resolve().relative_to(RAIZ)) if video.resolve().is_relative_to(RAIZ) else str(video),
                         "hash_capa": h_capa, "status": "pendente",
                         "automatico": {"problemas": problemas, "avisos": avisos}, "folha": str(arq_folha.relative_to(RAIZ))}
    salvar(r)
    print(json.dumps({"slug": slug, "folha": str(arq_folha), "problemas": problemas, "avisos": avisos}, ensure_ascii=False, indent=1))


def veredito(slug, status, motivos):
    """Grava a decisão. Reprovado: o vídeo sai da pasta de publicação (vai para _reprovados/) e, no
    Segura Aí, o roteiro volta para o roteirista com o motivo (status "revisar" na fila)."""
    if status not in ("aprovado", "reprovado"):
        sys.exit("status: aprovado ou reprovado")
    r = registro()
    v = r["videos"].setdefault(slug, {})
    lista = [m.strip() for m in motivos.split(";") if m.strip()]
    v.update({"status": status, "motivos": lista, "conferido_em": dt.datetime.now().strftime("%Y-%m-%d %H:%M")})
    if status == "reprovado" and v.get("caminho"):
        arq = RAIZ / v["caminho"]
        destino = RAIZ / "_reprovados"; destino.mkdir(exist_ok=True)
        for irmao in arq.parent.glob(arq.stem + "*") if arq.exists() else []:
            irmao.rename(destino / irmao.name)
        if v.get("canal") == "segura":
            fila_arq = RAIZ / "segura-ai" / "fila.json"
            fila = json.loads(fila_arq.read_text(encoding="utf-8"))
            for x in fila.get("roteiros", []):
                if x.get("slug") == slug:
                    x.update({"status": "revisar", "motivo": lista or ["reprovado pelo conferente"]})
                    for k in ("produzido", "release"):
                        x.pop(k, None)
            fila_arq.write_text(json.dumps(fila, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
    salvar(r)
    print(f"{slug}: {status}")


def capas_antigas():
    """Capa vertical para cada Short já publicado no YouTube sem capa própria (foto do post do blog)."""
    sys.path.insert(0, str(RAIZ / "scripts"))
    import capa as gerador
    import yaml
    vids = json.loads((RAIZ / "data" / "videos.json").read_text(encoding="utf-8"))["videos"]
    r = registro()
    pasta = RAIZ / "_capas_antigas"; pasta.mkdir(exist_ok=True)
    feitos = []
    for v in vids:
        if v.get("tipo") != "short" or v.get("capa_propria") or not v.get("url") or v.get("status") not in ("publicado", "programado"):
            continue
        img = None
        post = RAIZ / "content" / "posts" / f"{v.get('post')}.md"
        if post.exists():
            fm = yaml.safe_load(post.read_text(encoding="utf-8").split("---")[1])
            arq = ((fm or {}).get("imagem") or {}).get("arquivo")
            if arq and (RAIZ / "content" / "imagens" / arq).exists():
                img = RAIZ / "content" / "imagens" / arq
        if not img:
            continue
        nome = {"60s": "Nexus em 60s", "historias": "Histórias Tech", "lafora": "Lá Fora, Aqui"}.get(v.get("quadro"), "")
        texto = re.split(r"[:?!]", (v.get("titulo") or "").replace("#shorts", ""))[0]
        arq = gerador.gerar_vertical(img, pasta / v["slug"], " ".join(texto.split()[:5]), nome)
        r["videos"].setdefault(v["slug"], {"canal": "youtube"})["hash_capa"] = dhash(Image.open(arq))
        feitos.append({"slug": v["slug"], "url": v["url"], "capa": str(arq.relative_to(RAIZ))})
    salvar(r)
    print(json.dumps(feitos, ensure_ascii=False, indent=1))


if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("modo", choices=["youtube", "segura", "veredito", "capas-antigas"])
    ap.add_argument("args", nargs="*")
    a = ap.parse_args()
    if a.modo in ("youtube", "segura"):
        conferir(a.modo, a.args[0])
    elif a.modo == "veredito":
        veredito(a.args[0], a.args[1], a.args[2] if len(a.args) > 2 else "")
    else:
        capas_antigas()
