import * as THREE from 'three';
import { RoundedBoxGeometry } from './assets/js/RoundedBoxGeometry.js';
import { RoomEnvironment } from './assets/js/RoomEnvironment.js';

{
/* ---------- Contato: preencha o número do WhatsApp com DDD (só números) ---------- */
const CONFIG = {
  whatsapp: '+55 62 9502-0285',
  instagram: 'https://www.instagram.com/gaiadesenvolvimentoweb/'
};
const MSG = 'Olá, Caio! Vi o portfólio do Studio Gaia e quero uma demonstração do sistema para a minha empresa.';

const CASOS = [
  { id: 'jij', nome: 'JIJ Filhos', ramo: 'Drywall e forro', seg: 'Divisórias, drywall, forro e PVC',
    frase: 'Desenhou a sala, saiu o orçamento.', chip: '15 módulos',
    itens: ['Orçamento desenhado na planta: a sala vira metragem, material, preço e prazo.', 'Plano de corte das chapas: compra e perda na medida certa.', 'Margem real de cada obra, portal do cliente e diário de obra que funciona sem internet.'],
    cor: '#13261B', acento: '#8CC63F',
    telas: [['jij-04-orcamento-planta', 'Orçamento na planta'], ['jij-02-propostas-funil', 'Funil de propostas'], ['jij-10-margens', 'Margem por serviço']],
    fones: ['jij-1', 'rdo-online', 'rdo-enviado'] },
  { id: 'concretize', nome: 'Concretize Construções', ramo: 'Construtora', seg: 'Construtora, obras residenciais e comerciais',
    frase: 'Obra sem improviso, do orçamento SINAPI ao portal do cliente.', chip: 'Site + sistema',
    itens: ['Orçamento com quantitativos e preços SINAPI.', 'Cronograma e financeiro de cada obra.', 'Site com área restrita e portal para o cliente acompanhar a obra de casa.'],
    cor: '#241313', acento: '#EF4B47',
    telas: [['concretize-00-site-institucional', 'Site da construtora'], ['concretize-08-panorama-cronogramas', 'Cronogramas'], ['concretize-09-lancamentos', 'Lançamentos']],
    fones: ['concretize-1', 'concretize-2', 'concretize-3'] },
  { id: 'engcap', nome: 'Engcap', ramo: 'Indústria', seg: 'Fábrica de telhas e coberturas, Rio Verde-GO',
    frase: 'O cliente aprova e a ordem de produção já chega na fábrica.', chip: '9 módulos em 30 dias',
    itens: ['Orçamento que vira proposta, pedido e ordem de produção sem redigitar nada.', 'Calendário de produção da fábrica com alerta de atraso.', 'Financeiro por centro de custo, com aprovação do diretor e 11 relatórios em PDF.'],
    cor: '#0B2350', acento: '#6AA8FF',
    telas: [['engcap-01-painel', 'Painel da fábrica'], ['engcap-06-calendario-producao', 'Calendário de produção'], ['engcap-18-aprovacoes', 'Aprovações do diretor']],
    fones: ['engcap-1', 'engcap-2', 'engcap-3'] },
  { id: 'adriana', nome: 'Adriana Da Silva Cleaning', ramo: 'Limpeza', seg: 'Limpeza residencial, Estados Unidos',
    frase: 'Equipe na rua, tudo no mapa. Em português, inglês e espanhol.', chip: '8 módulos em 6 semanas',
    itens: ['Ponto pelo celular com GPS e fotos de antes e depois em cada casa.', 'Agenda com faxinas recorrentes e rotas da equipe no mapa.', 'Sistema em 3 idiomas, com invoices em inglês.'],
    cor: '#3A1530', acento: '#F07AB3',
    telas: [['adriana-02-agenda-semana', 'Agenda da semana'], ['adriana-03-rotas-mapa', 'Rotas no mapa'], ['adriana-14-financeiro', 'Financeiro']],
    fones: ['adriana-1', 'adriana-2', 'adriana-3'] }
];

const GALERIA = [
  ['jij-01-painel', 'Painel do dia', 'jij'], ['engcap-06-calendario-producao', 'Calendário de produção', 'engcap'],
  ['adriana-02-agenda-semana', 'Agenda da semana', 'adriana'], ['jij-02-propostas-funil', 'Funil de propostas', 'jij'],
  ['concretize-08-panorama-cronogramas', 'Panorama de cronogramas', 'concretize'], ['engcap-01-painel', 'Painel da fábrica', 'engcap'],
  ['jij-30-relatorios-graficos', 'Relatórios e gráficos', 'jij'], ['adriana-15-pagamentos-equipe', 'Pagamentos da equipe', 'adriana'],
  ['engcap-05-ordem-de-producao', 'Ordem de produção', 'engcap'], ['jij-03-proposta', 'Proposta fechada', 'jij'],
  ['adriana-03-rotas-mapa', 'Rotas no mapa', 'adriana'], ['engcap-25-compras', 'Compras', 'engcap'],
  ['jij-27-seguranca-nrs', 'Documentos e NRs da equipe', 'jij'], ['engcap-15-financeiro-visao', 'Visão do financeiro', 'engcap'],
  ['adriana-01-painel', 'Painel da limpeza', 'adriana'], ['jij-04-orcamento-planta', 'Orçamento na planta', 'jij'],
  ['engcap-18-aprovacoes', 'Aprovações do diretor', 'engcap'], ['concretize-09-lancamentos', 'Lançamentos financeiros', 'concretize'],
  ['adriana-14-financeiro', 'Financeiro', 'adriana'], ['engcap-23-estoque', 'Estoque', 'engcap'],
  ['engcap-03-orcamento-detalhe', 'Orçamento detalhado', 'engcap'], ['jij-10-margens', 'Margem por serviço', 'jij'],
  ['concretize-00-site-institucional', 'Site da construtora', 'concretize'], ['engcap-22-relatorios', 'Relatórios em PDF', 'engcap'],
  ['engcap-14-importar-bling', 'Importação do Bling', 'engcap']
];
const NOMES = Object.fromEntries(CASOS.map(c => [c.id, c.nome]));
const TELA = n => `assets/telas/${n}.webp`;
const FONE = n => `assets/fones/${n}.webp`;
const esc = s => String(s).replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const smooth = t => t * t * (3 - 2 * t);

/* ---------- Contato ---------- */
const linkContato = CONFIG.whatsapp
  ? `https://wa.me/${CONFIG.whatsapp.replace(/\D/g, '')}?text=${encodeURIComponent(MSG)}`
  : CONFIG.instagram;
document.querySelectorAll('[data-contato]').forEach(a => { a.href = linkContato; a.target = '_blank'; a.rel = 'noopener'; });

/* ---------- Capítulos ---------- */
document.getElementById('capitulos').innerHTML = CASOS.map((c, i) => `
<section class="caso${i % 2 ? ' dir' : ''}" id="${c.id}" data-cena="caso" data-i="${i}" style="--acento:${c.acento}">
  <div class="fixo"><div class="in">
    <div class="painel">
      <p class="rotulo"><i></i>${esc(c.ramo)}</p>
      <h2>${esc(c.nome)}</h2>
      <p class="seg">${esc(c.seg)}</p>
      <p class="frase">${esc(c.frase)}</p>
      <ul class="itens">${c.itens.map(t => `<li>${esc(t)}</li>`).join('')}</ul>
      <p class="tela-atual" aria-live="polite"><span class="n">1/3</span><span class="nome">${esc(c.telas[0][1])}</span></p>
      <ol class="telas-lista" style="padding:0;list-style:none" aria-label="Telas mostradas">${c.telas.map(t => `<li><b><s></s></b><em>${esc(t[1])}</em></li>`).join('')}</ol>
      <div class="rodape-caso">
        <button type="button" class="btn btn-sol btn-p" data-ampliar="${c.id}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/></svg>Ampliar tela</button>
        <button type="button" class="btn btn-linha btn-p" data-video="${c.id}"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.5v13l11-6.5z"/></svg>Ver em vídeo</button>
        <span class="chip">${esc(c.chip)}</span>
      </div>
    </div>
    <img class="mock" src="assets/${c.id}-mockup.webp" alt="Sistema da ${esc(c.nome)} no notebook e no celular" loading="lazy" width="1600" height="1000">
  </div></div>
</section>`).join('');

/* ---------- Parede de telas ---------- */
const trilho = document.getElementById('trilho');
trilho.innerHTML = GALERIA.map(([f, t, c]) => `<button type="button" class="t" data-c="${c}" data-src="${TELA(f)}" data-t="${esc(t)} · ${esc(NOMES[c])}" aria-label="Ampliar: ${esc(t)}, ${esc(NOMES[c])}"><span><img src="${TELA(f)}" alt="${esc(t)} do sistema ${esc(NOMES[c])}" loading="lazy" width="1920" height="1200"></span></button>`).join('');
document.querySelectorAll('.filtros button').forEach(b => b.addEventListener('click', () => {
  document.querySelectorAll('.filtros button').forEach(x => x.setAttribute('aria-pressed', x === b));
  const f = b.dataset.f;
  trilho.querySelectorAll('.t').forEach(t => { t.hidden = f !== 'todos' && t.dataset.c !== f; });
  trilho.scrollTo({ left: 0, behavior: 'smooth' });
}));
const passo = d => trilho.scrollBy({ left: d * trilho.clientWidth * 0.8, behavior: 'smooth' });
document.getElementById('ant').addEventListener('click', () => passo(-1));
document.getElementById('prox').addEventListener('click', () => passo(1));
trilho.addEventListener('keydown', e => { if (e.key === 'ArrowRight') { e.preventDefault(); passo(1); } if (e.key === 'ArrowLeft') { e.preventDefault(); passo(-1); } });

/* ---------- Janela (tela ampliada e vídeo) ---------- */
const janela = document.getElementById('janela'), midia = document.getElementById('midia'), jTit = document.getElementById('janela-titulo');
let voltarFoco = null, lenis = null;
function abrir(html, titulo) {
  voltarFoco = document.activeElement;
  midia.innerHTML = html; jTit.innerHTML = titulo;
  janela.classList.add('aberta'); lenis && lenis.stop();
  document.getElementById('fechar').focus();
}
function fechar() {
  janela.classList.remove('aberta'); midia.innerHTML = ''; lenis && lenis.start();
  voltarFoco && voltarFoco.focus();
}
document.getElementById('fechar').addEventListener('click', fechar);
janela.addEventListener('click', e => { if (e.target === janela) fechar(); });
addEventListener('keydown', e => { if (e.key === 'Escape' && janela.classList.contains('aberta')) fechar(); });
trilho.addEventListener('click', e => {
  const b = e.target.closest('.t'); if (!b) return;
  abrir(`<img src="${b.dataset.src}" alt="">`, `<b>${b.dataset.t.split(' · ')[0]}</b> · ${b.dataset.t.split(' · ')[1]}`);
});
document.addEventListener('click', e => {
  const b = e.target.closest('[data-video]'); if (!b) return;
  const c = CASOS.find(x => x.id === b.dataset.video);
  abrir(`<video src="assets/${c.id}-video.mp4" poster="assets/${c.id}-poster.webp" autoplay muted loop playsinline controls></video>`, `<b>${esc(c.nome)}</b> · o sistema em uso, com dados fictícios`);
});

const telaAtual = Object.fromEntries(CASOS.map(c => [c.id, 0]));
document.addEventListener('click', e => {
  const b = e.target.closest('[data-ampliar]'); if (!b) return;
  const c = CASOS.find(x => x.id === b.dataset.ampliar); const t = c.telas[telaAtual[c.id]];
  abrir(`<img src="${TELA(t[0])}" alt="">`, `<b>${esc(t[1])}</b> · ${esc(c.nome)}`);
});

/* ---------- Topo ---------- */
const topo = document.getElementById('topo');
const topoSolido = () => topo.classList.toggle('solido', scrollY > 40);
addEventListener('scroll', topoSolido, { passive: true }); topoSolido();

/* ---------- 3D ou versão estática ---------- */
const reduz = matchMedia('(prefers-reduced-motion: reduce)').matches;
let renderer = null;
if (!reduz) {
  try {
    renderer = new THREE.WebGLRenderer({ canvas: document.getElementById('cena'), antialias: true, alpha: true, powerPreference: 'high-performance' });
  } catch (err) { renderer = null; }
}

if (!renderer) {
  document.documentElement.classList.add('sem3d');
} else {
  if (window.Lenis) {
    lenis = new window.Lenis({ lerp: 0.1, anchors: { offset: 0 } });
  }
  if (window.gsap) window.gsap.from('h1 .ln > span', { yPercent: 112, duration: 1.1, stagger: 0.09, ease: 'power4.out', delay: 0.15 });
  iniciar3D(renderer);
}

function iniciar3D(renderer) {
  const palco = document.getElementById('palco');
  const celular = () => innerWidth <= 820;
  renderer.setPixelRatio(Math.min(devicePixelRatio, celular() ? 1.5 : 1.75));
  renderer.setClearColor(0x000000, 0);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.0;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 100);
  camera.position.set(0, 0, 11);
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environmentIntensity = 0.9;

  const key = new THREE.DirectionalLight(0xffffff, 1.6); key.position.set(4, 6, 6); scene.add(key);
  const aro = new THREE.DirectionalLight(0x8CC63F, 3.2); aro.position.set(-4, 3, -5); scene.add(aro);
  scene.add(new THREE.AmbientLight(0xffffff, 0.15));

  /* texturas */
  const loader = new THREE.TextureLoader();
  const cache = {};
  const maxAniso = renderer.capabilities.getMaxAnisotropy();
  function textura(src) {
    if (!cache[src]) {
      const reg = { pronta: false, tex: null };
      reg.tex = loader.load(src, () => { reg.pronta = true; });
      reg.tex.colorSpace = THREE.SRGBColorSpace;
      reg.tex.anisotropy = Math.min(8, maxAniso);
      cache[src] = reg;
    }
    return cache[src];
  }
  const preta = new THREE.DataTexture(new Uint8Array([6, 10, 18, 255]), 1, 1); preta.needsUpdate = true;

  /* tela com troca em cortina e cantos arredondados */
  function materialTela(asp, rad) {
    return new THREE.ShaderMaterial({
      uniforms: { a: { value: preta }, b: { value: preta }, m: { value: 0 }, on: { value: 0 }, asp: { value: asp }, rad: { value: rad }, acc: { value: new THREE.Color('#8CC63F') } },
      vertexShader: 'varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader: `uniform sampler2D a;uniform sampler2D b;uniform float m;uniform float on;uniform float asp;uniform float rad;uniform vec3 acc;varying vec2 vUv;
        void main(){
          vec2 p=(vUv-.5)*vec2(asp,1.);
          vec2 q=abs(p)-(vec2(asp,1.)*.5-rad);
          float d=length(max(q,0.))+min(max(q.x,q.y),0.)-rad;
          float al=1.-smoothstep(-.003,.003,d);
          if(al<.01) discard;
          float s=vUv.x*.72+(1.-vUv.y)*.28;
          float e=m*1.3-.12;
          float k=1.-smoothstep(e-.1,e,s);
          vec3 col=mix(texture2D(a,vUv).rgb,texture2D(b,vUv).rgb,k);
          float ln=exp(-pow((s-(e-.05))*34.,2.))*step(.001,m)*step(m,.999);
          col=col*on+acc*ln*.85;
          col+=vec3(.05)*smoothstep(.35,1.,vUv.y)*(1.-vUv.x)*on;
          gl_FragColor=vec4(col,al);
          #include <colorspace_fragment>
        }`,
      transparent: true, toneMapped: false
    });
  }
  class Tela {
    constructor(mat) { this.mat = mat; this.atual = null; this.quer = null; this.ocupada = false; }
    pedir(src) { this.quer = src; textura(src); }
    tick() {
      if (this.ocupada || !this.quer || this.quer === this.atual) return;
      const r = cache[this.quer]; if (!r.pronta) return;
      const u = this.mat.uniforms;
      if (!this.atual) { u.a.value = r.tex; this.atual = this.quer; return; }
      const alvo = this.quer; this.ocupada = true; u.b.value = r.tex;
      window.gsap.fromTo(u.m, { value: 0 }, { value: 1, duration: 0.6, ease: 'power3.inOut', onComplete: () => { u.a.value = r.tex; u.m.value = 0; this.atual = alvo; this.ocupada = false; } });
    }
  }

  /* materiais */
  const alu = new THREE.MeshPhysicalMaterial({ color: 0xc7ccd4, metalness: 1, roughness: 0.32, clearcoat: 0.4, clearcoatRoughness: 0.3 });
  const aluEsc = new THREE.MeshPhysicalMaterial({ color: 0x9aa1ab, metalness: 1, roughness: 0.45 });
  const tecla = new THREE.MeshStandardMaterial({ color: 0x15181f, roughness: 0.7, metalness: 0.1 });
  const vidro = new THREE.MeshStandardMaterial({ color: 0x050608, roughness: 0.2, metalness: 0.3 });
  const titanio = new THREE.MeshPhysicalMaterial({ color: 0x2a2e36, metalness: 0.85, roughness: 0.28, clearcoat: 0.6 });

  /* sombra suave */
  const cv = document.createElement('canvas'); cv.width = cv.height = 128;
  const g = cv.getContext('2d'); const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  gr.addColorStop(0, 'rgba(0,0,0,.55)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(0, 0, 128, 128);
  const sombraTex = new THREE.CanvasTexture(cv);
  const sombra = (w, d, o) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), new THREE.MeshBasicMaterial({ map: sombraTex, transparent: true, opacity: o, depthWrite: false, toneMapped: false })); m.rotation.x = -Math.PI / 2; return m; };

  const mundo = new THREE.Group(); scene.add(mundo);

  /* notebook */
  const note = new THREE.Group(); mundo.add(note);
  const base = new THREE.Mesh(new RoundedBoxGeometry(3.3, 0.1, 2.25, 4, 0.045), alu); base.position.y = 0.05; note.add(base);
  const sNote = sombra(5.2, 3.6, 0.9); sNote.position.y = -0.04; note.add(sNote);
  const keyGeo = new RoundedBoxGeometry(0.165, 0.03, 0.16, 2, 0.02);
  const teclas = new THREE.InstancedMesh(keyGeo, tecla, 14 * 5 + 1);
  const dm = new THREE.Object3D(); let n = 0;
  for (let r = 0; r < 5; r++) for (let c = 0; c < 14; c++) { dm.position.set(-1.3 + c * 0.2, 0.104, -0.82 + r * 0.2); dm.updateMatrix(); teclas.setMatrixAt(n++, dm.matrix); }
  dm.position.set(0, 0.104, 0.2); dm.scale.set(6, 1, 1); dm.updateMatrix(); teclas.setMatrixAt(n++, dm.matrix);
  note.add(teclas);
  const pad = new THREE.Mesh(new RoundedBoxGeometry(1.15, 0.006, 0.66, 2, 0.003), aluEsc); pad.position.set(0, 0.1, 0.68); note.add(pad);
  const dobra = new THREE.Group(); dobra.position.set(0, 0.1, -1.1); note.add(dobra);
  const tampa = new THREE.Mesh(new RoundedBoxGeometry(3.3, 2.16, 0.055, 4, 0.025), alu); tampa.position.set(0, 1.08, -0.0275); dobra.add(tampa);
  const moldura = new THREE.Mesh(new RoundedBoxGeometry(3.22, 2.08, 0.004, 2, 0.002), vidro); moldura.position.set(0, 1.08, 0.002); dobra.add(moldura);
  const matNote = materialTela(1.6, 0.012);
  const telaNote = new THREE.Mesh(new THREE.PlaneGeometry(3.04, 1.9), matNote); telaNote.position.set(0, 1.11, 0.0055); dobra.add(telaNote);
  const logoTex = textura('assets/marca/icone-400.webp').tex;
  const logo = new THREE.Mesh(new THREE.PlaneGeometry(0.42, 0.42), new THREE.MeshBasicMaterial({ map: logoTex, transparent: true, toneMapped: false }));
  logo.position.set(0, 1.08, -0.057); logo.rotation.y = Math.PI; dobra.add(logo);

  /* celular */
  const fone = new THREE.Group(); mundo.add(fone);
  const corpo = new THREE.Mesh(new RoundedBoxGeometry(1.0, 2.1, 0.1, 6, 0.14), titanio); fone.add(corpo);
  const frente = new THREE.Mesh(new RoundedBoxGeometry(0.97, 2.07, 0.004, 4, 0.002), vidro); frente.position.z = 0.051; fone.add(frente);
  const matFone = materialTela(0.4615, 0.06);
  const telaFone = new THREE.Mesh(new THREE.PlaneGeometry(0.93, 2.015), matFone); telaFone.position.z = 0.0545; fone.add(telaFone);
  const sFone = sombra(1.6, 0.7, 0.55); sFone.position.y = -1.25; sFone.rotation.x = -Math.PI / 2.3; fone.add(sFone);

  const tNote = new Tela(matNote), tFone = new Tela(matFone);

  /* pré-carrega na ordem em que aparecem */
  CASOS.forEach(c => { c.telas.forEach(t => textura(TELA(t[0]))); c.fones.forEach(f => textura(FONE(f))); });
  ['rdo-online', 'rdo-offline', 'rdo-enviado'].forEach(f => textura(FONE(f)));

  /* ---------- poses ---------- */
  const CHAVES = ['lx', 'ly', 'lz', 'lry', 'lrx', 'ls', 'lid', 'px', 'py', 'pz', 'pry', 'prz', 'ps'];
  const ABERTA = -0.26;
  function pose(tipo, p, lado) {
    const cel = celular();
    if (tipo === 'hero') return cel
      ? { lx: -0.12, ly: 1.0, lz: 0, lry: -0.5, lrx: 0.3, ls: 0.56, lid: ABERTA, px: 0.88, py: 0.85, pz: 1.4, pry: -0.4, prz: 0.05, ps: 0.52 }
      : { lx: 2.45, ly: -1.15, lz: 0, lry: -0.5, lrx: 0.24, ls: 1.25, lid: ABERTA, px: 3.65, py: -0.75, pz: 2, pry: -0.42, prz: 0.05, ps: 1.1 };
    if (tipo === 'caso') {
      const A = cel
        ? { lx: 0, ly: -0.05, lz: 0, lry: -0.08 * lado, lrx: 0.14, ls: 0.8, lid: ABERTA, px: 2.8 * lado, py: 0.7, pz: 0.5, pry: -1.0 * lado, prz: 0, ps: 0.9 }
        : { lx: 1.62 * lado, ly: -2.05, lz: 0, lry: -0.22 * lado, lrx: 0.2, ls: 1.78, lid: ABERTA, px: 7 * lado, py: -0.4, pz: 1, pry: -1.1 * lado, prz: 0, ps: 1.3 };
      const B = cel
        ? Object.assign({}, A, { lry: 0.04 * lado, lrx: 0.08, ly: -0.1, ls: 0.82 })
        : Object.assign({}, A, { lx: 1.72 * lado, lry: -0.04 * lado, lrx: 0.1, ly: -2.25, ls: 1.9 });
      const C = cel
        ? { lx: -0.35 * lado, ly: 0.55, lz: -1.4, lry: -0.35 * lado, lrx: 0.2, ls: 0.62, lid: ABERTA, px: 0.42 * lado, py: 0.6, pz: 1.7, pry: -0.28 * lado, prz: 0.04 * lado, ps: 0.98 }
        : { lx: 1.35 * lado, ly: -1.3, lz: -1.4, lry: -0.42 * lado, lrx: 0.24, ls: 1.4, lid: ABERTA, px: 3.05 * lado, py: -0.25, pz: 2.3, pry: -0.36 * lado, prz: 0.05 * lado, ps: 1.4 };
      const ab = smooth(clamp((p - 0.26) / 0.12, 0, 1)), bc = smooth(clamp((p - 0.59) / 0.12, 0, 1));
      const P = mistura(mistura(A, B, ab), C, bc);
      P.lry += 0.05 * lado * Math.sin(p * Math.PI * 3);
      P.ly += 0.06 * Math.sin(p * Math.PI * 3);
      return P;
    }
    if (tipo === 'rdo') return cel
      ? { lx: 0, ly: -6, lz: -1, lry: -0.4, lrx: 0.3, ls: 0.6, lid: 0.6, px: 0, py: 0.95, pz: 1.2, pry: -0.55 + 0.95 * p, prz: 0.03, ps: 1.02 }
      : { lx: 2.2, ly: -6, lz: -1, lry: -0.4, lrx: 0.3, ls: 1, lid: 0.6, px: 2.3, py: -0.1, pz: 1.8, pry: -0.7 + 1.0 * p, prz: 0.03, ps: 1.75 };
    return { lx: 0, ly: 6, lz: -1, lry: 0.4, lrx: 0.3, ls: 1, lid: ABERTA, px: 1.5, py: 7, pz: 1, pry: 0.5, prz: 0, ps: 1 };
  }
  const mistura = (a, b, t) => { const o = {}; CHAVES.forEach(k => { o[k] = a[k] + (b[k] - a[k]) * t; }); return o; };

  const secs = [...document.querySelectorAll('[data-cena]')];
  const parede = document.getElementById('telas');
  const corHero = new THREE.Color('#061E45'), corRdo = new THREE.Color('#071A3A'), corFim = new THREE.Color('#04122C');
  const corDe = el => el.dataset.cena === 'caso' ? new THREE.Color(CASOS[+el.dataset.i].cor) : el.dataset.cena === 'rdo' ? corRdo : el.dataset.cena === 'fim' ? corFim : corHero;
  const acDe = el => new THREE.Color(el.dataset.cena === 'caso' ? CASOS[+el.dataset.i].acento : el.dataset.cena === 'rdo' ? '#5CC6F2' : '#8CC63F');
  const cores = secs.map(corDe), acentos = secs.map(acDe);
  const listas = secs.map(el => [...el.querySelectorAll('.telas-lista li')]);
  const passos = [...document.querySelectorAll('.passo')];

  const atual = Object.assign({}, pose('hero', 0, 1));
  const cor = corHero.clone(), acc = new THREE.Color('#8CC63F');
  let ultimaCor = '', ultimaTroca = '', kick = 0;
  function alvo() {
    const vh = innerHeight;
    let P = null, C = new THREE.Color(), A = new THREE.Color(), dom = 0, domP = 0;
    secs.forEach((el, i) => {
      const r = el.getBoundingClientRect();
      const p = clamp(-r.top / Math.max(1, r.height - vh), 0, 1);
      const lado = el.classList.contains('dir') ? -1 : 1;
      const Pi = pose(el.dataset.cena, p, lado);
      if (i === 0) { P = Pi; C.copy(cores[0]); A.copy(acentos[0]); domP = p; return; }
      const t = smooth(clamp((vh - r.top) / (vh * 0.85), 0, 1));
      P = mistura(P, Pi, t); C.lerp(cores[i], t); A.lerp(acentos[i], t);
      if (t > 0.5) { dom = i; domP = p; }
      const li = listas[i];
      if (li.length) li.forEach((x, j) => { x.style.setProperty('--p', clamp((p - [0, 0.32, 0.65][j]) / [0.32, 0.33, 0.35][j], 0, 1).toFixed(3)); x.classList.toggle('on', j === (p < 0.32 ? 0 : p < 0.65 ? 1 : 2)); });
    });
    const el = secs[dom], idx = domP < 0.32 ? 0 : domP < 0.65 ? 1 : 2;
    if (el.dataset.cena === 'caso') {
      const c = CASOS[+el.dataset.i]; tNote.pedir(TELA(c.telas[idx][0])); tFone.pedir(FONE(c.fones[idx]));
      const chave = c.id + idx;
      if (chave !== ultimaTroca) {
        if (ultimaTroca && ultimaTroca.slice(0, -1) === c.id) kick = 1;
        ultimaTroca = chave; telaAtual[c.id] = idx;
        const ta = el.querySelector('.tela-atual');
        ta.querySelector('.n').textContent = (idx + 1) + '/3';
        ta.querySelector('.nome').textContent = c.telas[idx][1];
        ta.classList.remove('troca'); void ta.offsetWidth; ta.classList.add('troca');
      }
    }
    else if (el.dataset.cena === 'rdo') { tFone.pedir(FONE(['rdo-online', 'rdo-offline', 'rdo-enviado'][idx])); passos.forEach((x, j) => x.classList.toggle('on', j === idx)); }
    else if (el.dataset.cena === 'hero') { tNote.pedir(TELA(CASOS[0].telas[0][0])); tFone.pedir(FONE(CASOS[0].fones[0])); }
    return { P, C, A };
  }

  /* ---------- entrada ---------- */
  const intro = { v: 0 };
  window.gsap.to(intro, { v: 1, duration: 2.4, ease: 'power3.out', delay: 0.2 });

  /* ---------- ponteiro ---------- */
  let mx = 0, my = 0, rx = 0, ry = 0;
  addEventListener('pointermove', e => { mx = e.clientX / innerWidth * 2 - 1; my = e.clientY / innerHeight * 2 - 1; }, { passive: true });

  /* ---------- tamanho ---------- */
  function tamanho() {
    const w = palco.clientWidth, h = palco.clientHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  }
  new ResizeObserver(tamanho).observe(palco); tamanho();

  let ant = performance.now();
  function quadro(agora) {
    requestAnimationFrame(quadro);
    lenis && lenis.raf(agora);
    const dt = Math.min(0.05, (agora - ant) / 1000); ant = agora;
    if (document.hidden) return;
    if (parede.getBoundingClientRect().top < -40) return;
    const { P, C, A } = alvo();
    const f = 1 - Math.exp(-dt * 7);
    CHAVES.forEach(k => { atual[k] += (P[k] - atual[k]) * f; });
    cor.lerp(C, f * 1.2 > 1 ? 1 : f * 1.2); acc.lerp(A, f);
    const hex = '#' + cor.getHexString();
    if (hex !== ultimaCor) { palco.style.backgroundColor = hex; document.documentElement.style.setProperty('--bgs', hex); ultimaCor = hex; }

    const k = celular() ? 1 : clamp(camera.aspect / 1.65, 0.6, 1);
    const iv = intro.v, ie = smooth(clamp(iv * 1.15, 0, 1));
    const flut = Math.sin(agora / 1400) * 0.04;
    kick *= Math.exp(-dt * 3.2);
    const pulso = Math.sin((1 - kick) * Math.PI) * kick;
    note.position.set(atual.lx * k, atual.ly + flut - (1 - ie) * 0.4, atual.lz);
    note.rotation.set(atual.lrx + 0.06 * pulso, atual.lry + (1 - ie) * 0.9, 0);
    note.scale.setScalar(atual.ls * k * (1 - 0.05 * pulso));
    dobra.rotation.x = Math.PI / 2 + (atual.lid - Math.PI / 2) * smooth(clamp((iv - 0.12) / 0.6, 0, 1));
    const ip = smooth(clamp((iv - 0.35) / 0.55, 0, 1));
    fone.position.set(atual.px * k + (1 - ip) * 3, atual.py + Math.sin(agora / 1700 + 1) * 0.05, atual.pz);
    fone.rotation.set(0.04, atual.pry - (1 - ip) * 0.8, atual.prz);
    fone.scale.setScalar(atual.ps * k);
    const on = smooth(clamp((iv - 0.5) / 0.4, 0, 1));
    matNote.uniforms.on.value = on; matFone.uniforms.on.value = smooth(clamp((iv - 0.6) / 0.4, 0, 1));
    matNote.uniforms.acc.value.copy(acc); matFone.uniforms.acc.value.copy(acc);
    aro.color.copy(acc);

    rx += (my * 0.05 - rx) * f; ry += (mx * 0.08 - ry) * f;
    mundo.rotation.set(rx, ry, 0);
    tNote.tick(); tFone.tick();
    renderer.render(scene, camera);
  }
  requestAnimationFrame(quadro);
}
}
