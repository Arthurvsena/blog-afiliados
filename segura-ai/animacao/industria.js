// Ambientes "POR DENTRO" do Segura Aí 3D: maquetes de grandes instalações (usina, mina, siderúrgica,
// barragem) no palco do motor (x -3..3, z -2.4..2, altura até ~4). Cada ambiente devolve
// { g, fundo, cam, ancoras, anim(t, c, fx) }. Peças com userData.parede ficam transparentes com o
// efeito raio_x (corte para ver por dentro). Documentado em segura-ai/CATALOGO.md.
import * as THREE from 'three';

export function criarIndustria(H) {
  const { box, cyl, plane, own, mat, V } = H;
  const casca = (m) => { m.userData.parede = true; m.material = m.material.clone(); m.material.transparent = true; return m; };

  // mini operário de capacete (escala das maquetes)
  function operario(x, z, parent, cor = '#ff7a1a', s = 0.32) {
    const g = new THREE.Group(); g.position.set(x, 0, z); g.scale.setScalar(s); parent.add(g);
    box(0.24, 0.8, 0.26, '#2f4fa8', -0.15, 0.4, 0, g); box(0.24, 0.8, 0.26, '#2f4fa8', 0.15, 0.4, 0, g);
    box(0.64, 0.7, 0.36, cor, 0, 1.15, 0, g); box(0.66, 0.08, 0.38, '#f5f5f5', 0, 1.05, 0, g);
    box(0.52, 0.5, 0.48, '#f2b98a', 0, 1.8, 0, g);
    const cap = new THREE.Mesh(new THREE.SphereGeometry(0.36, 10, 6, 0, Math.PI * 2, 0, Math.PI / 2), own('#ffb300', { roughness: 0.45 }));
    cap.position.y = 2.05; g.add(cap);
    return g;
  }
  // partículas que andam numa curva (água no tubo, energia na linha, minério na esteira)
  function fluxo(curva, n, cor, r, parent, brilho = 0.6) {
    const ps = [];
    for (let i = 0; i < n; i++) {
      const p = new THREE.Mesh(new THREE.SphereGeometry(r, 8, 6), own(cor, { emissive: cor, emissiveIntensity: brilho }));
      parent.add(p); ps.push(p);
    }
    return (t, vel = 0.35, ligado = true) => ps.forEach((p, k) => {
      p.visible = ligado; if (ligado) p.position.copy(curva.getPointAt(((t * vel + k / n) % 1 + 1) % 1));
    });
  }
  const linha = (pts) => new THREE.CatmullRomCurve3(pts, false, 'catmullrom', 0.1);
  const tubo = (curva, r, m, parent) => { const t = new THREE.Mesh(new THREE.TubeGeometry(curva, 48, r, 10, false), m); t.castShadow = true; parent.add(t); return t; };

  // ---------------- usina hidrelétrica ----------------
  function hidreletrica() {
    const g = new THREE.Group();
    const chao = plane(14, 14, '#7cb860', g); chao.rotation.x = -Math.PI / 2;
    // vale do rio na frente (água que sai da usina)
    const rio = box(1.6, 0.03, 3.2, own('#4fa3d9', { roughness: 0.1, metalness: 0.2 }), 0.9, 0.015, 1.5, g); rio.castShadow = false;
    // reservatório atrás da barragem
    const lago = box(8, 2.62, 4, own('#3f8fd0', { roughness: 0.1, metalness: 0.2, transparent: true, opacity: 0.92 }), 0, 1.31, -3.6, g); lago.castShadow = false;
    // barragem de concreto (parede inclinada)
    const muro = new THREE.Group(); g.add(muro);
    for (let k = 0; k < 6; k++) box(7, 0.45, 1.3 - k * 0.15, '#c9c5bb', 0, 0.225 + k * 0.45, -1.35 - k * 0.07, muro);
    box(7, 0.12, 0.6, '#9e9a91', 0, 2.76, -1.7, muro);                     // crista (estrada)
    for (let x = -3; x <= 3; x += 1) box(0.06, 2.7, 0.06, '#b5b1a8', x, 1.35, -0.72, muro);
    // vertedouro em degraus (esquerda)
    const vert = new THREE.Group(); g.add(vert); vert.position.set(-2.2, 0, -0.75);
    for (let k = 0; k < 6; k++) box(1.0, 0.1, 0.25, '#b0aca3', 0, 2.5 - k * 0.45, k * 0.18, vert);
    const espuma = [];
    for (let k = 0; k < 6; k++) { const e = box(0.9, 0.06, 0.22, own('#e9f6ff', { emissive: '#bfe6ff', emissiveIntensity: 0.4, transparent: true, opacity: 0.9 }), 0, 2.56 - k * 0.45, k * 0.18, vert); e.visible = false; espuma.push(e); }
    // tomada d'água + conduto forçado até a casa de força
    const curva = linha([V(0.9, 2.2, -1.9), V(0.9, 2.0, -1.2), V(0.9, 1.2, -0.4), V(0.9, 0.5, 0.35), V(0.9, 0.35, 0.65)]);
    tubo(curva, 0.16, own('#6d7680', { metalness: 0.5, roughness: 0.4 }), g);
    const agua = fluxo(curva, 10, '#7fd3ff', 0.1, g, 0.8);
    // casa de força (paredes de vidro com raio_x) com turbina e gerador
    const casa = new THREE.Group(); g.add(casa); casa.position.set(0.9, 0, 0.9);
    casca(box(1.6, 1.25, 1.1, '#e7e1d6', 0, 0.625, 0, casa)); casca(box(1.7, 0.1, 1.2, '#9e9a91', 0, 1.3, 0, casa));
    casca(box(1.4, 0.06, 0.04, '#5a6f86', 0, 1.0, 0.56, casa));
    // turbina (roda de pás) e gerador em cima, no mesmo eixo
    const turbina = new THREE.Group(); casa.add(turbina); turbina.position.set(0, 0.28, -0.1);
    cyl(0.12, 0.12, 0.18, '#8f98a3', 0, 0, 0, turbina, 12);
    for (let k = 0; k < 8; k++) { const pa = box(0.34, 0.14, 0.05, own('#d9a441', { metalness: 0.4, roughness: 0.35 }), 0, 0, 0, turbina); pa.position.set(Math.cos(k * Math.PI / 4) * 0.2, 0, Math.sin(k * Math.PI / 4) * 0.2); pa.rotation.y = -k * Math.PI / 4; pa.rotation.x = 0.5; }
    cyl(0.04, 0.04, 0.5, '#555', 0, 0.5, -0.1, casa, 8);
    const gerMat = own('#c0392b', { emissive: '#ffcc33', emissiveIntensity: 0 });
    const gerador = cyl(0.32, 0.32, 0.34, gerMat, 0, 0.82, -0.1, casa, 16);
    cyl(0.34, 0.34, 0.05, '#7f8c8d', 0, 1.0, -0.1, casa, 16);
    // torre de transmissão e a linha que leva a energia
    const torre = new THREE.Group(); g.add(torre); torre.position.set(2.5, 0, 0.2);
    const aco = own('#9aa3ad', { metalness: 0.5 });
    for (const [x, z] of [[-0.25, -0.25], [0.25, -0.25], [-0.25, 0.25], [0.25, 0.25]]) { const p = box(0.05, 2.9, 0.05, aco, x * 0.6, 1.45, z * 0.6, torre); p.rotation.z = -x * 0.12; p.rotation.x = z * 0.12; }
    box(1.3, 0.06, 0.06, aco, 0, 2.6, 0, torre); box(0.9, 0.06, 0.06, aco, 0, 2.2, 0, torre);
    const cabo = linha([V(1.6, 1.15, 0.9), V(2.0, 1.9, 0.6), V(2.5, 2.55, 0.2), V(3.2, 2.45, -0.4), V(4.5, 2.3, -1.2)]);
    tubo(cabo, 0.018, own('#222'), g);
    const energia = fluxo(cabo, 6, '#fff27a', 0.06, g, 2);
    operario(-0.6, 0.6, g); operario(1.95, 1.4, g, '#2e86de');
    return {
      g, fundo: '#bfe3ff', cam: { alvo: V(0.2, 0.9, -0.8), off: V(0.6, 7.6, 7.4) },
      ancoras: { reservatorio: V(0, 2.4, -2.8), barragem: V(0, 2.2, -1.1), crista: V(0, 2.85, -1.7), vertedouro: V(-2.2, 1.6, -0.3),
        conduto: V(0.9, 1.2, -0.4), casa_de_forca: V(0.9, 1.0, 0.9), turbina: V(0.9, 0.3, 0.8), gerador: V(0.9, 0.85, 0.8),
        linha: V(2.5, 2.6, 0.2), torre: V(2.5, 1.5, 0.2), rio: V(0.9, 0.05, 1.8) },
      anim(t, c, fx) {
        const parada = fx.has('turbina_parada');
        turbina.rotation.y = parada ? 0 : t * 5.5;
        gerMat.emissiveIntensity = parada ? 0 : 0.25 + 0.15 * Math.sin(t * 6);
        agua(t, 0.45, !parada); energia(t, 0.5, !parada);
        espuma.forEach((e, k) => { e.visible = fx.has('vertedouro'); e.material.opacity = 0.6 + 0.3 * Math.sin(t * 9 + k); });
      },
    };
  }

  // ---------------- mina de ferro a céu aberto ----------------
  function mina() {
    const g = new THREE.Group();
    const chao = plane(14, 14, '#9c5a3c', g); chao.rotation.x = -Math.PI / 2;
    // bancadas em degraus subindo para o fundo (a cava)
    for (let k = 0; k < 6; k++) {
      const z0 = -0.2 - k * 0.42, prof = 2.9 + z0;
      box(7.2, 0.42 * (k + 1), Math.max(0.3, prof), k % 2 ? '#7a3f25' : '#8b4a2b', 0, 0.21 * (k + 1), z0 - Math.max(0.3, prof) / 2, g);
      box(7.2, 0.04, 0.42, k % 2 ? '#5b2a18' : '#4a2316', 0, 0.42 * (k + 1) + 0.01, z0 - 0.21, g);   // veio de minério
    }
    // rampa
    const ramp = box(0.7, 0.05, 2.6, '#a56a48', -2.6, 0.9, -1.2, g); ramp.rotation.x = -0.62;
    // britador + esteira + pilha
    const brit = new THREE.Group(); g.add(brit); brit.position.set(1.3, 0, 0.9);
    box(0.8, 0.7, 0.7, '#e0b12f', 0, 0.35, 0, brit); const funil = cyl(0.45, 0.2, 0.35, '#c9971f', 0, 0.88, 0, brit, 4); funil.rotation.y = Math.PI / 4;
    const esteiraCurva = linha([V(1.65, 0.55, 1.0), V(2.2, 0.95, 1.25), V(2.75, 1.35, 1.45)]);
    const est = box(1.35, 0.05, 0.3, '#333', 2.2, 0.95, 1.23, g); est.rotation.z = 0.6; est.rotation.y = -0.35;
    const minerio = fluxo(esteiraCurva, 7, '#5b2a18', 0.07, g, 0.05);
    const pilha = new THREE.Mesh(new THREE.ConeGeometry(0.6, 0.8, 8), mat('#4a2316')); pilha.position.set(2.85, 0.4, 1.55); pilha.castShadow = true; g.add(pilha);
    // escavadeira
    const esc = new THREE.Group(); g.add(esc); esc.position.set(-1.6, 0, -0.05);
    box(0.9, 0.18, 0.7, '#333', 0, 0.09, 0, esc);
    const giro = new THREE.Group(); esc.add(giro); giro.position.y = 0.18;
    box(0.75, 0.35, 0.6, '#f2b705', 0, 0.2, 0, giro); box(0.3, 0.3, 0.3, mat('#9fdcff', { emissive: '#7cc8ff', emissiveIntensity: 0.2 }), 0.2, 0.5, 0.15, giro);
    const lanca = new THREE.Group(); giro.add(lanca); lanca.position.set(-0.3, 0.35, 0);
    const l1 = box(0.12, 0.12, 0.9, '#f2b705', 0, 0, -0.45, lanca); l1.rotation.x = 0.5;
    const braco = new THREE.Group(); lanca.add(braco); braco.position.set(0, 0.42, -0.8);
    box(0.1, 0.6, 0.1, '#f2b705', 0, -0.3, 0, braco); const cacamba = box(0.3, 0.2, 0.25, '#555', 0, -0.62, 0.05, braco);
    // caminhão fora de estrada
    const cam = new THREE.Group(); g.add(cam);
    box(1.3, 0.25, 0.7, '#f2b705', 0, 0.45, 0, cam);
    const cacambaCam = new THREE.Group(); cam.add(cacambaCam); cacambaCam.position.set(-0.65, 0.58, 0);
    box(1.0, 0.4, 0.75, '#e0a800', 0.45, 0.2, 0, cacambaCam);
    const carga = box(0.8, 0.12, 0.6, '#5b2a18', 0.45, 0.42, 0, cacambaCam);
    box(0.3, 0.35, 0.6, '#f2b705', 0.55, 0.75, 0, cam); box(0.2, 0.2, 0.5, mat('#9fdcff', { emissive: '#7cc8ff', emissiveIntensity: 0.2 }), 0.62, 0.82, 0, cam);
    for (const [x, z] of [[-0.45, 0.38], [-0.45, -0.38], [0.45, 0.38], [0.45, -0.38]]) { const r = cyl(0.26, 0.26, 0.2, '#1b1b1b', x, 0.26, z, cam, 12); r.rotation.x = Math.PI / 2; }
    operario(-0.4, 1.2, g); operario(0.5, 1.6, g, '#2e86de');
    let camPos = V(0, 0, 0.75);
    return {
      g, fundo: '#cfe7f5', cam: { alvo: V(0.2, 0.8, -0.6), off: V(0.8, 6.6, 8.0) },
      ancoras: { bancada: V(0, 1.3, -1.0), cava: V(0, 1.8, -1.6), minerio: V(0.5, 0.9, -0.45), escavadeira: V(-1.6, 0.5, -0.05), cacamba: V(-2.1, 0.4, -0.8),
        caminhao: () => camPos.clone().add(V(0, 0.7, 0)), britador: V(1.3, 0.9, 0.9), esteira: V(2.2, 1.0, 1.25), pilha: V(2.85, 0.8, 1.55) },
      anim(t, c, fx) {
        // caminhão vai e volta na frente da cava; despeja no britador com o efeito "descarregar"
        const ciclo = (t * 0.12) % 1, ida = ciclo < 0.5;
        const x = ida ? -2.4 + ciclo * 2 * 3.0 : 0.6 - (ciclo - 0.5) * 2 * 3.0;
        camPos = V(fx.has('caminhao_parado') ? -0.6 : x, 0, 0.75);
        cam.position.copy(camPos); cam.rotation.y = fx.has('caminhao_parado') || ida ? 0 : Math.PI;
        cacambaCam.rotation.z = fx.has('descarregar') ? -0.55 * (0.5 + 0.5 * Math.sin(t * 1.5)) : 0;
        carga.visible = !fx.has('descarregar');
        giro.rotation.y = Math.sin(t * 0.9) * 0.9;
        braco.rotation.x = 0.4 + Math.sin(t * 1.8) * 0.35;
        minerio(t, 0.4, true);
      },
    };
  }

  // ---------------- siderúrgica (alto-forno e aciaria) ----------------
  function siderurgica() {
    const g = new THREE.Group();
    const chao = plane(14, 14, '#55565c', g); chao.rotation.x = -Math.PI / 2;
    for (let i = -6; i <= 6; i += 1) box(0.03, 0.004, 12, '#45464b', i, 0.003, 0, g);
    const fundoMuro = plane(14, 7, '#34353d', g); fundoMuro.position.set(0, 3.5, -2.8);
    // alto-forno com corte (raio_x mostra as camadas e o cadinho incandescente)
    const af = new THREE.Group(); g.add(af); af.position.set(-1.1, 0, -1.1);
    const casco = casca(cyl(0.62, 0.85, 3.4, own('#8a8f98', { metalness: 0.5, roughness: 0.45 }), 0, 1.7, 0, af, 18));
    for (let y = 0.6; y < 3.3; y += 0.7) casca(cyl(0.8 - y * 0.05, 0.8 - y * 0.05, 0.08, '#b23a2a', 0, y, 0, af, 18));
    cyl(0.45, 0.62, 0.5, '#6c717a', 0, 3.65, 0, af, 14); cyl(0.12, 0.12, 0.9, '#6c717a', 0.25, 4.2, 0, af, 8);
    const camadas = [];
    const cores = ['#7a3f25', '#1d1d1f', '#8b6b4a', '#1d1d1f', '#7a3f25', '#1d1d1f'];
    for (let k = 0; k < 6; k++) { const d = cyl(0.55, 0.6, 0.32, cores[k], 0, 0.9 + k * 0.42, 0, af, 16); camadas.push(d); }
    const nucleoMat = own('#ff7a1a', { emissive: '#ff5500', emissiveIntensity: 1.6 });
    const cadinho = cyl(0.6, 0.62, 0.55, nucleoMat, 0, 0.35, 0, af, 16);
    // regeneradores (aquecem o ar soprado no forno)
    for (const x of [-2.6, -2.0]) { cyl(0.32, 0.32, 2.8, '#9aa0a8', x, 1.4, -1.6, g, 14); const dome = new THREE.Mesh(new THREE.SphereGeometry(0.32, 14, 8, 0, Math.PI * 2, 0, Math.PI / 2), mat('#9aa0a8')); dome.position.set(x, 2.8, -1.6); g.add(dome); }
    const ar = linha([V(-2.0, 2.2, -1.6), V(-1.6, 2.2, -1.4), V(-1.1, 1.0, -1.1)]); tubo(ar, 0.07, own('#8a6d5a'), g);
    // carregamento pelo topo (skip)
    const trilho = linha([V(0.6, 0.2, 0.3), V(-0.2, 2.2, -0.4), V(-0.8, 3.9, -1.0)]); tubo(trilho, 0.04, own('#444'), g);
    const skip = box(0.28, 0.22, 0.28, '#7a3f25', 0, 0, 0, g);
    // corrida de gusa: canal incandescente até a panela no carro-torpedo
    const gusaMat = own('#ffb347', { emissive: '#ff6a00', emissiveIntensity: 2.2 });
    const canal = box(1.6, 0.06, 0.18, gusaMat, -0.1, 0.12, -0.4, g); canal.rotation.y = -0.45;
    const panela = new THREE.Group(); g.add(panela); panela.position.set(0.85, 0, 0.05);
    box(1.3, 0.12, 0.6, '#333', 0, 0.12, 0, panela);
    for (const x of [-0.45, 0.45]) { const r = cyl(0.12, 0.12, 0.62, '#222', x, 0.12, 0, panela, 10); r.rotation.x = Math.PI / 2; }
    cyl(0.35, 0.3, 0.55, '#5b5f66', 0, 0.5, 0, panela, 14); const topoPanela = cyl(0.33, 0.33, 0.03, gusaMat, 0, 0.78, 0, panela, 14);
    // aciaria: conversor que tomba e despeja o aço
    const conv = new THREE.Group(); g.add(conv); conv.position.set(2.2, 1.15, -0.9);
    const ovo = new THREE.Mesh(new THREE.SphereGeometry(0.55, 14, 10), mat('#7d838c')); ovo.scale.set(1, 1.3, 1); ovo.castShadow = true; conv.add(ovo);
    const boca = cyl(0.24, 0.3, 0.25, '#5b5f66', 0, 0.75, 0, conv, 12);
    const brilhoBoca = cyl(0.2, 0.2, 0.02, gusaMat, 0, 0.88, 0, conv, 12);
    for (const x of [-0.62, 0.62]) cyl(0.08, 0.08, 1.2, '#555', x, -0.55, 0, conv, 8);
    const jato = box(0.12, 0.9, 0.12, gusaMat, 2.75, 0.55, -0.6, g); jato.visible = false;
    const panelaAco = cyl(0.3, 0.26, 0.45, '#5b5f66', 2.8, 0.22, -0.55, g, 12);
    operario(0.1, 1.0, g, '#c0c0c0'); operario(1.7, 0.8, g, '#c0c0c0');
    const fagulhas = [];
    for (let k = 0; k < 14; k++) { const f = new THREE.Mesh(new THREE.SphereGeometry(0.025, 5, 4), own('#ffd27a', { emissive: '#ffb000', emissiveIntensity: 3 })); g.add(f); fagulhas.push(f); }
    return {
      g, fundo: '#2a2b31', luz: 0.85, cam: { alvo: V(0.3, 1.6, -0.6), off: V(1.2, 3.6, 9.6) },
      ancoras: { alto_forno: V(-1.1, 2.2, -1.1), topo: V(-1.1, 3.9, -1.1), camadas: V(-1.1, 1.8, -0.5), cadinho: V(-1.1, 0.4, -0.5), regenerador: V(-2.3, 2.0, -1.6),
        gusa: V(-0.1, 0.15, -0.4), panela: V(0.85, 0.8, 0.05), conversor: V(2.2, 1.6, -0.9), aco: V(2.8, 0.5, -0.55), skip: () => skip.position.clone() },
      anim(t, c, fx) {
        nucleoMat.emissiveIntensity = 1.4 + 0.5 * Math.sin(t * 7);
        camadas.forEach((d, k) => { d.position.y = 0.9 + ((k * 0.42 - t * 0.12) % 2.52 + 2.52) % 2.52; });
        skip.position.copy(trilho.getPointAt((t * 0.18) % 1));
        canal.visible = !fx.has('sem_corrida'); topoPanela.material.emissiveIntensity = 1.6 + 0.6 * Math.sin(t * 9);
        const tomba = fx.has('conversor') ? 0.5 + 0.5 * Math.sin(Math.min(t * 0.8, Math.PI / 2 * 3)) : 0;
        conv.rotation.z = -1.1 * Math.max(0, Math.sin(t * 0.6)) * (fx.has('conversor') ? 1 : 0);
        jato.visible = fx.has('conversor') && conv.rotation.z < -0.8;
        brilhoBoca.material.emissiveIntensity = 1.8 + Math.sin(t * 11) * 0.6;
        fagulhas.forEach((f, k) => { const u = (t * 1.3 + k / fagulhas.length) % 1; const a = k * 2.4; f.position.set(-0.6 + Math.cos(a) * u * 0.8, 0.2 + Math.sin(u * Math.PI) * 0.9, -0.5 + Math.sin(a) * u * 0.6); f.visible = !fx.has('sem_corrida'); });
        void tomba;
      },
    };
  }

  // ---------------- barragem (em corte, com monitoramento) ----------------
  function barragem() {
    const g = new THREE.Group();
    const chao = plane(14, 14, '#8fbf6a', g); chao.rotation.x = -Math.PI / 2;
    // reservatório (rejeito em baixo, água por cima) à esquerda
    box(3.2, 1.7, 4.6, '#8d7b68', -2.0, 0.85, -0.3, g);
    const lagoa = box(2.6, 0.08, 4.2, own('#5fa3cf', { roughness: 0.1, metalness: 0.2 }), -2.2, 1.74, -0.3, g); lagoa.castShadow = false;
    // corpo da barragem em camadas (alteamentos) em degraus para a direita (jusante)
    const corpo = new THREE.Group(); g.add(corpo);
    const cores = ['#b38b5d', '#a67d50', '#9a7146', '#8d673e'];
    for (let k = 0; k < 4; k++) casca(box(2.6 - k * 0.55, 0.5, 4.6, cores[k], -0.1 + k * 0.05 - 0.0, 0.25 + k * 0.5, -0.3, corpo));
    for (let k = 0; k < 4; k++) box(0.12, 0.02, 4.6, '#6e9e45', 1.1 - k * 0.27, 0.5 + k * 0.5, -0.3, corpo);   // grama nas bermas
    // dreno de fundo (filtro) com gotas
    const dreno = linha([V(-0.6, 0.12, 0.6), V(0.6, 0.12, 0.6), V(1.6, 0.06, 0.6)]); tubo(dreno, 0.06, own('#2f7bff', { emissive: '#2f7bff', emissiveIntensity: 0.3 }), g);
    const gotas = fluxo(dreno, 5, '#bfe6ff', 0.04, g, 0.8);
    // piezômetros: tubos com o nível de água por dentro
    const niveis = [];
    for (const [x, y] of [[-0.6, 2.0], [0.0, 1.5], [0.6, 1.0]]) {
      casca(cyl(0.05, 0.05, y, own('#e6e6e6', { transparent: true, opacity: 0.6 }), x, y / 2, 1.9, g, 8));
      const n = cyl(0.035, 0.035, 1, own('#2f9bff', { emissive: '#2f9bff', emissiveIntensity: 0.6 }), x, 0, 1.9, g, 8); n.userData.max = y; niveis.push(n);
    }
    // sirene e rota de fuga
    const poste = cyl(0.04, 0.04, 2.2, '#888', 2.0, 1.1, -1.4, g, 8);
    const luzMat = own('#ff3b3b', { emissive: '#ff0000', emissiveIntensity: 0 });
    const sirene = cyl(0.14, 0.18, 0.22, luzMat, 2.0, 2.3, -1.4, g, 10);
    const placa = box(0.6, 0.3, 0.03, '#2e7d32', 2.6, 0.9, 1.3, g); box(0.04, 0.9, 0.04, '#888', 2.6, 0.45, 1.28, g);
    // cidade a jusante
    for (const [x, z, c] of [[2.3, 0.4, '#f6c945'], [2.8, -0.2, '#e2725b'], [2.6, 0.9, '#5fa8d3']]) { box(0.35, 0.3, 0.35, c, x, 0.15, z, g); const tel = new THREE.Mesh(new THREE.ConeGeometry(0.3, 0.22, 4), mat('#8a3b2a')); tel.position.set(x, 0.41, z); tel.rotation.y = Math.PI / 4; g.add(tel); }
    // radar de monitoramento
    const radar = new THREE.Group(); g.add(radar); radar.position.set(0.9, 2.05, -2.2);
    cyl(0.03, 0.03, 0.4, '#777', 0, 0.2, 0, radar, 6); const prato = new THREE.Mesh(new THREE.SphereGeometry(0.2, 10, 6, 0, Math.PI * 2, 0, Math.PI / 3), mat('#eeeeee')); prato.position.y = 0.45; prato.rotation.x = Math.PI; radar.add(prato);
    operario(1.0, 1.4, g, '#2e86de'); operario(-0.3, 1.2, g);
    return {
      g, fundo: '#cfe7f5', cam: { alvo: V(0, 1.0, -0.2), off: V(0.6, 6.2, 8.0) },
      ancoras: { reservatorio: V(-2.2, 1.8, -0.3), rejeito: V(-2.0, 1.0, 1.9), lagoa: V(-2.2, 1.8, 0.5), crista: V(-0.9, 2.05, 0.6), talude: V(0.6, 1.0, 1.0),
        piezometro: V(0.0, 1.5, 1.9), dreno: V(1.5, 0.1, 0.6), sirene: V(2.0, 2.35, -1.4), cidade: V(2.6, 0.4, 0.4), placa: V(2.6, 0.9, 1.3), radar: V(0.9, 2.5, -2.2) },
      anim(t, c, fx) {
        const alto = fx.has('nivel_alto');
        niveis.forEach((n, k) => { const h = n.userData.max * (alto ? 0.9 : 0.35 + 0.05 * Math.sin(t * 2 + k)); n.scale.y = h; n.position.y = h / 2; n.material.emissive.set(alto ? '#ff3b3b' : '#2f9bff'); n.material.color.set(alto ? '#ff3b3b' : '#2f9bff'); });
        luzMat.emissiveIntensity = fx.has('alarme') ? (Math.floor(t * 4) % 2 ? 2.5 : 0.2) : 0;
        radar.rotation.y = t * 0.8;
        gotas(t, 0.3, true);
        void placa; void poste;
      },
    };
  }

  return { hidreletrica, mina, siderurgica, barragem };
}
