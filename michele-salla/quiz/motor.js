/* Motor dos quizzes da Michele (Desafio 7 em 7 e Pilates). Os textos de cada quiz ficam no arquivo de dados
   (quiz.js ou ../quiz-pilates/pilates.js), carregado antes deste, que define: IMG, PROMESSAS, TELAS, PERFIS,
   perfilDe(), MEDO, EXEMPLO e QUIZ (slug do painel, imagens, prova, resultado e oferta).
   Endereço: ?p=1..5 escolhe a capa (promessa). Para o painel de revisão: ?tela=<id>&p=<n>&perfil=<id> abre uma tela
   direto (sem rastreio e sem pixel). Itens entre [[ ]] são pendências e aparecem em amarelo. */

const q = new URLSearchParams(location.search)
// Sem ?p= na URL: sorteia a promessa (partes iguais) e guarda no aparelho, para a mesma pessoa ver sempre a mesma capa.
// Com ?p=1..5 a capa é fixa (um link por conjunto). No relatório (?tela=) fica a 1.
// QUIZ.sorteio (opcional): só estas capas entram no sorteio; as outras abrem apenas pelo link ?p=N (teste com conjunto próprio).
function sorteiaPromessa() {
  const ns = (QUIZ.sorteio || Object.keys(PROMESSAS)).filter(n => PROMESSAS[n]), k = 'quiz_promessa_' + QUIZ.slug
  try { const s = localStorage.getItem(k); if (PROMESSAS[s] && ns.includes(String(s))) return Number(s) } catch (e) {}
  const n = Number(ns[Math.floor(Math.random() * ns.length)])
  try { localStorage.setItem(k, n) } catch (e) {}
  return n
}
const P = PROMESSAS[q.get('p')] ? Number(q.get('p')) : (q.get('tela') ? Number(Object.keys(PROMESSAS)[0]) : sorteiaPromessa())
// 17/11 · Teste da VSL (QUIZ.vsl.teste, ex.: ['inicio', 'oferta']): onde o vídeo da Michele aparece. ?v=i (vídeo na capa, embaixo
// da promessa, como no quiz do Dr. Márcio), ?v=o (vídeo no topo da oferta) ou ?v=n (sem vídeo). Tela com `vsl: 'inicio'` só existe nessa variante. Sem ?v= sorteia em partes iguais e guarda no aparelho.
// Telas marcadas com `vsl` ficam na lista nas duas variantes (os números das telas no painel não mudam) e são puladas na outra.
// O rastreio e o sck ganham a letra da variante (ex.: corpodiva-p1i, corpodiva-p1o) para o painel comparar as duas.
const VPOS = (() => {
  const V = QUIZ.vsl; if (!V || !V.teste) return ''
  const fixa = { i: 'inicio', o: 'oferta', n: 'nao' }[q.get('v')]; if (fixa) return fixa
  if (q.get('tela')) return q.get('tela') === 'vsl' ? 'inicio' : V.teste[0]
  const k = 'quiz_vsl_' + QUIZ.slug
  try { const s = localStorage.getItem(k); if (V.teste.includes(s)) return s } catch (e) {}
  const n = V.teste[Math.floor(Math.random() * V.teste.length)]
  try { localStorage.setItem(k, n) } catch (e) {}
  return n
})()
const SLUG = QUIZ.slug + P + (VPOS ? VPOS[0] : '')
const pula = t => !!(t && t.vsl && t.vsl !== VPOS) // tela que só existe numa variante do teste
const resp = {}
let i = 0
const app = document.getElementById('app')
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]))
// Texto já escapado + pendências [[…]] em amarelo + <mark> do título.
const pend = s => String(s).replace(/\[\[(.+?)\]\]/g, '<span class="pend">$1</span>')
const txt = s => pend(esc(s))
const revisao = !!q.get('tela')

if (q.get('perfil') && EXEMPLO[q.get('perfil')]) Object.assign(resp, EXEMPLO[q.get('perfil')])
if (revisao) { const k = TELAS.findIndex(t => t.id === q.get('tela')); if (k >= 0) i = k }

// Rastreio do painel da Michele (painel.michelesalla.com.br): cada tela conta como um bloco (window.plBloco) e cada
// capa é uma página (QUIZ.slug + número da promessa). Não roda nas telas abertas pelo painel de revisão.
if (!revisao) {
  const r = document.createElement('script')
  r.async = true
  r.src = 'https://painel.michelesalla.com.br/rastreio.js'
  r.dataset.slug = SLUG
  r.dataset.checkout = 'sim'
  document.body.appendChild(r)
}

// Pixel do Meta da Michele (991344998762063), só no endereço oficial do quiz (a prévia na Vercel não conta).
// PageView ao abrir e CliqueComprar no botão de compra; InitiateCheckout e Purchase saem do checkout.
const PIXEL_ATIVO = !revisao && location.hostname === 'quiz.michelesalla.com.br'
if (PIXEL_ATIVO) {
  !function (f, b, e, v, n, t, s) { if (f.fbq) return; n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments) }; if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = '2.0'; n.queue = []; t = b.createElement(e); t.async = !0; t.src = v; s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s) }(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js')
  fbq('init', '991344998762063')
  fbq('track', 'PageView')
}
// Microsoft Clarity (gravações e mapas): o código do projeto fica na ficha da Michele no Painel PTK (agenciaptk.com.br/ptk,
// campo Clarity), igual ao site da Libia. Só liga no domínio da ficha (michelesalla.com.br e subdomínios), nunca no relatório.
// Cada tela vira um evento ("tela_05_objetivo") e cada resposta uma etiqueta (objetivo = "Melhorar a postura"), para filtrar
// as gravações por etapa e por resposta. A fila guarda as marcações até o Clarity carregar.
window.clarity = window.clarity || function () { (window.clarity.q = window.clarity.q || []).push(arguments) }
const marca = (...a) => { try { window.clarity(...a) } catch (e) {} }
if (!revisao) {
  fetch('https://agenciaptk.com.br/api/ptk/site?d=' + encodeURIComponent(location.hostname)).then(r => r.ok ? r.json() : null).then(c => {
    const id = c && c.clarity ? String(c.clarity).replace(/[^a-z0-9]/gi, '') : ''
    if (!id || document.querySelector('script[src*="clarity.ms/tag/"]')) return
    const t = document.createElement('script'); t.async = true; t.src = 'https://www.clarity.ms/tag/' + id
    document.head.appendChild(t)
  }).catch(() => {})
  marca('set', 'quiz', QUIZ.slug.replace(/-p$/, ''))
  marca('set', 'promessa', 'p' + P)
  if (VPOS) marca('set', 'vsl', VPOS)
  ;['utm_content', 'utm_campaign', 'utm_medium'].forEach(c => q.get(c) && marca('set', c, q.get(c).slice(0, 100)))
}
let cliqueContado = false
function cliqueComprar() {
  marca('event', 'clique_comprar'); marca('upgrade', 'clique_comprar')
  if (PIXEL_ATIVO && !cliqueContado && window.fbq) { cliqueContado = true; fbq('trackCustom', 'CliqueComprar', { value: QUIZ.oferta.valor, currency: 'BRL', content_name: QUIZ.oferta.produto }) }
}

const conta = t => !['capa', 'oferta'].includes(t.tipo) && !pula(t)
const contaveis = TELAS.filter(conta).length
function progresso() { const n = TELAS.slice(0, i + 1).filter(conta).length; return Math.round(100 * n / contaveis) }
function topo() { return i === 0 ? '' : `<div class="topo"><button class="voltar" aria-label="Voltar" onclick="volta()">‹</button><div class="barra" aria-hidden="true"><i style="width:${progresso()}%"></i></div>${QUIZ.mostraPct ? `<span class="pct">${progresso()}% concluído</span>` : ''}</div>` }
function vai() { i = Math.min(i + 1, TELAS.length - 1); while (pula(TELAS[i]) && i < TELAS.length - 1) i++; desenha(); scrollTo(0, 0) }
let voltando = false // quem volta para a tela de análise não é empurrada para frente de novo
function volta() { i = Math.max(i - 1, 0); while (pula(TELAS[i]) && i > 0) i--; voltando = true; desenha(); voltando = false; scrollTo(0, 0) }
const img = (x, extra = '') => `<img src="${x.src}" alt="${esc(x.alt)}" width="${x.w}" height="${x.h}" ${extra}>`
const perfilAtual = () => (q.get('perfil') && PERFIS[q.get('perfil')] ? q.get('perfil') : perfilDe(resp))
// Bloco de pendência (texto amarelo) ou fotos.
const fotos = (lista, pendencia) => lista && lista.length
  ? `<div class="grade">${lista.map(x => img(x, 'loading="lazy"')).join('')}</div>`
  : `<div class="cartao"><p><span class="pend">${esc(pendencia)}</span></p></div>`

// Capa com a idade (padrão dos quizzes de pilates 40+): o primeiro clique já é a resposta da idade e abre o quiz.
const capaIdade = c => c.texto ? `<p class="pede-idade">${esc(c.pergunta)}${c.tempo ? `<small>${esc(c.tempo)}</small>` : ''}</p>
  <div class="idades-txt">${c.op.map(o => `<button class="idade-txt" data-rotulo="${esc(o[1])}" onclick="escolhe('idade','${o[0]}')">${esc(o[1])}</button>`).join('')}
  ${c.outra ? `<button class="idade-txt larga" data-rotulo="${esc(c.outra[1])}" onclick="escolhe('idade','${c.outra[0]}')">${esc(c.outra[1])}</button>` : ''}</div>` : `<p class="pede-idade">${esc(c.pergunta)}</p>
  <div class="idades">${c.op.map(o => `<button class="idade" data-rotulo="${esc(o[1])}" onclick="escolhe('idade','${o[0]}')">${img(o[2], 'fetchpriority="high"')}<span>${esc(o[1])} <b aria-hidden="true">›</b></span></button>`).join('')}</div>
  ${c.outra ? `<button class="idade-outra" data-rotulo="${esc(c.outra[1])}" onclick="escolhe('idade','${c.outra[0]}')">${esc(c.outra[1])}</button>` : ''}`

// Rótulo da resposta (texto do botão) a partir do id da tela e do valor.
const rotulo = (id, v) => { const t = TELAS.find(x => x.id === id); const o = t && t.op && t.op.find(x => x[0] === v); return o ? o[1] : '' }
const minusc = x => x ? x.charAt(0).toLowerCase() + x.slice(1) : ''
// Nome: só o primeiro, só letras, com maiúscula. Nunca vai para o rastreio nem para o Clarity (fica só na tela).
function primeiroNome() {
  const n = String(resp.nome || '').trim().split(/\s+/)[0].replace(/[^A-Za-zÀ-ÿ'-]/g, '').slice(0, 20)
  return n ? n.charAt(0).toUpperCase() + n.slice(1).toLowerCase() : ''
}
// IMC (OMS): peso ÷ altura². Faixas: abaixo do peso < 18,5 · normal < 25 · sobrepeso < 30 · obesidade 30+.
function imcDe() {
  const a = Number(resp.altura), p = Number(resp.peso)
  if (!a || !p) return null
  const v = p / ((a / 100) ** 2)
  const f = v < 18.5 ? ['abaixo', 'Abaixo do peso'] : v < 25 ? ['normal', 'Peso normal'] : v < 30 ? ['sobrepeso', 'Sobrepeso'] : ['obesidade', 'Obesidade']
  return { v, p, a, meta: Number(resp['peso-meta']) || null, chave: f[0], faixa: f[1] }
}
const virgula = (n, d = 1) => n.toFixed(d).replace('.', ',')
function blocoImc(I, T) {
  const pos = Math.max(2, Math.min(98, (I.v - 15) / 25 * 100)) // régua de 15 a 40
  const dif = I.meta ? Math.round((I.p - I.meta) * 10) / 10 : 0
  return `<div class="cartao imc"><span class="rot2">Seu índice de massa corporal</span>
    <div class="imc-topo"><b class="imc-v">${virgula(I.v)}</b><span class="imc-f f-${I.chave}">${esc(I.faixa)}</span></div>
    <div class="imc-barra" aria-hidden="true"><i style="left:${pos}%"></i></div>
    <div class="imc-esc" aria-hidden="true"><span>Abaixo</span><span>Normal</span><span>Sobrepeso</span><span>Obesidade</span></div>
    <p>${txt(T.textos[I.chave])}</p>
    ${I.meta ? `<div class="imc-pesos"><div><b>${esc(String(I.p))} kg</b><span>Hoje</span></div><span class="seta" aria-hidden="true">→</span><div><b>${esc(String(I.meta))} kg</b><span>Seu objetivo</span></div>${dif > 0 ? `<div class="dif"><b>${virgula(dif, dif % 1 ? 1 : 0)} kg</b><span>de diferença</span></div>` : ''}</div>` : ''}
    <p class="aviso" style="text-align:left">${txt(T.aviso)}</p></div>`
}
function doisCaminhos(nome, C) {
  const obj = rotulo('objetivo', resp.objetivo)
  const inc = (resp.incomoda || []).filter(x => x !== 'nenhum').map(x => minusc(rotulo('incomoda', x)))
  const virada = obj ? `Você quer <b>${esc(minusc(obj))}</b>${inc.length ? `, e o que mais incomoda hoje é <b>${esc(inc.slice(0, 2).join(' e '))}</b>` : ''}.` : ''
  return `<section class="caminhos cartao"><span class="rot2">Com base no seu perfil</span>
    <h3 data-rotulo="Dois caminhos" data-clarity-mask="true">${nome ? esc(nome) + ', as' : 'As'} próximas semanas podem seguir dois caminhos</h3>
    <div class="ad"><p class="a"><span>Se continuar adiando</span>${txt(C.adiar)}</p><p class="d"><span>Se começar agora</span>${txt(C.comecar)}</p></div>
    <figure class="grafico" style="margin:0"><figcaption>${txt(C.eixo)}</figcaption>
      <svg viewBox="0 0 320 150" role="img" aria-label="Gráfico ilustrativo: começando agora a linha sobe; adiando, ela cai">
        <line x1="18" y1="122" x2="306" y2="122" class="g-eixo"/><line x1="18" y1="20" x2="18" y2="122" class="g-eixo"/>
        <path d="M18 64 C 110 72, 200 98, 302 112" class="g-adiar"/><path d="M18 100 C 100 92, 190 52, 302 26" class="g-comecar"/>
        <circle cx="302" cy="112" r="5" class="g-adiar-p"/><circle cx="302" cy="26" r="6" class="g-comecar-p"/>
        <text x="18" y="140" class="g-t">Hoje</text><text x="160" y="140" class="g-t" text-anchor="middle">2 semanas</text><text x="306" y="140" class="g-t" text-anchor="end">4 semanas</text>
      </svg>
      <div class="legenda"><span class="l-adiar">Adiar</span><span class="l-comecar">Começar agora</span></div></figure>
    ${virada ? `<p class="virada"><b>O seu ponto de virada:</b> ${virada}</p>` : ''}
    <p class="aviso">${txt(C.aviso)}</p></section>`
}
// Telas de número (altura, peso): − e + mudam o valor sem redesenhar (o teclado não fecha ao digitar).
const limite = (t, v) => Math.min(t.max, Math.max(t.min, v))
function numero(id, d) { const t = TELAS.find(x => x.id === id); const v = limite(t, (Number(resp[id]) || t.min) + d); resp[id] = v; const e = document.getElementById('n-' + id); if (e) e.value = v }
function numeroDigita(id, v) { resp[id] = v === '' ? '' : Number(v) }
function numeroOk(id) {
  const t = TELAS.find(x => x.id === id); let v = Number(resp[id])
  if (!v || isNaN(v)) v = typeof t.padrao === 'function' ? t.padrao(resp) : t.padrao
  resp[id] = Math.round(limite(t, v)); vai() // peso e altura não vão para o Clarity
}
function nomeOk() { const e = document.getElementById('campo-nome'); if (e) resp.nome = e.value; vai() }

// Página final no modelo do quiz da Laura (o que mais vendeu): resumo das respostas, botão cedo, antes × depois,
// fotos, cartão de preço com tudo o que vem, passo a passo, garantia e perguntas rápidas. Só com QUIZ.oferta.v2.
function ofertaV2(pf, O, m, botao) {
  const V = O.v2
  const rot = (id, v) => { const t = TELAS.find(x => x.id === id); const o = t && t.op.find(x => x[0] === v); return o ? o[1] : '' }
  const minus = x => x.charAt(0).toLowerCase() + x.slice(1)
  const resumo = V.resumo.map(([id, nome, depois]) => {
    const r = resp[id]; if (!r || (Array.isArray(r) && (!r.length || r.includes('nenhum')))) return ''
    const val = Array.isArray(r) ? r.map(v => minus(rot(id, v))).join(', ') : minus(rot(id, r))
    return val ? `<li><b>${esc(nome)}:</b> ${esc(val)}.${depois ? ' ' + txt(depois) : ''}</li>` : ''
  }).join('') + `<li><b>Seu perfil: ${esc(pf.nome)}.</b> ${txt(pf.comeca)}</li>`
  const rico = x => txt(x).replace(/&lt;(\/?)b&gt;/g, '<$1b>') // só o negrito passa
  const check = l => `<ul class="check">${l.map(x => `<li>${rico(x)}</li>`).join('')}</ul>`
  const cartao = () => `<div class="card-preco">
      <span class="selo-topo">${esc(V.card.selo)}</span>
      <h3>${esc(V.card.nome)}</h3><p class="sub2">${txt(V.card.sub)}</p>
      <p class="valor"><small>R$</small> ${esc(O.valor)} <span>${txt(V.card.vez)}</span></p>
      <p class="ancora">${V.card.ancora.map(txt).join('<br>')}</p>
      ${check(V.card.itens)}
      ${botao}
      <div class="risco"><span aria-hidden="true">🛡️</span><p><b>Risco zero:</b> ${txt(V.card.risco)}</p></div></div>`
  return `<section class="of2">
    <img class="logo" src="${QUIZ.logo.src}" alt="${esc(QUIZ.logo.alt)}" style="width:92px;border-radius:16px">
    <h2 class="of2-titulo">${esc(V.titulo)} <mark>${esc(V.marca)}</mark></h2>
    <p class="of2-sub">${txt(V.sub)}</p>
    <div class="cartao resumo"><h3>Feito a partir do que você respondeu</h3><ul class="check">${resumo}</ul></div>
    <div class="trilha">${V.caminho.map(([a, b]) => `<span><b>${esc(a)}</b>${esc(b)}</span>`).join('')}</div>
    ${botao}
    <h3 class="of2-h">${esc(V.antesDepois.titulo)}</h3>
    <div class="ad">${V.antesDepois.itens.map(([a, d]) => `<p class="a"><span>✕ Antes</span>${txt(a)}</p><p class="d"><span>✓ Depois</span>${txt(d)}</p>`).join('')}</div>
    <h3 class="of2-h">${esc(QUIZ.prova.titulo)}</h3>
    ${fotos(QUIZ.prova.fotos)}
    <p class="aviso">Os resultados variam de pessoa para pessoa.</p>
    <h3 class="of2-h">${esc(V.porque.titulo)}</h3>
    <div class="cartao">${check(V.porque.itens)}</div>
    ${m ? `<div class="medo"><b>Você disse que tem medo de “${esc(minus(rot('medo', resp.medo)))}”.</b> Por isso: ${txt(m)}</div>` : ''}
    ${cartao()}
    <h3 class="of2-h">${esc(V.passos.titulo)}</h3>
    <ol class="passos">${V.passos.itens.map(([a, b]) => `<li><b>${esc(a)}</b><span>${txt(b)}</span></li>`).join('')}</ol>
    <div class="cartao quem"><img src="${IMG}michele-recorte.webp" alt="Michele Salla" width="802" height="1292" loading="lazy"><div><h3>${esc(V.quem.nome)}</h3><p>${txt(V.quem.texto)}</p></div></div>
    ${cartao()}
    <div class="garantia"><span aria-hidden="true">🛡️</span><h3>${esc(V.garantia.titulo)}</h3><p>${txt(V.garantia.texto)}</p></div>
    <h3 class="of2-h">Perguntas rápidas</h3>
    ${V.faq.map(([pq, r]) => `<div class="cartao faq"><h4>${esc(pq)}</h4><p>${txt(r)}</p></div>`).join('')}
    <p class="miudo">Michele Salla · CNPJ 32.983.139/0001-99</p>
    ${O.rodape ? `<p class="miudo" style="font-size:11.5px">${txt(O.rodape)}</p>` : ''}</section>`
}

// 13/11 · Página final no modelo da Lays Trancoso (pilates 50+): promessa e foto no topo, preço ANTES do 1º botão,
// caixa de preço + botão depois de cada bloco (5 botões), "tudo que você recebe" com o produto no celular, "é pra você que…"
// marcando o que ela respondeu, professora em destaque, garantia e perguntas curtas. Só com QUIZ.oferta.v3.
function ofertaV3(pf, O, m, botao) {
  const V = O.v3, nome = primeiroNome()
  const inc = resp.incomoda || []
  const tem = V.tem ? V.tem(resp) : { costas: inc.includes('costas'), rigidez: inc.includes('rigidez'), postura: inc.includes('postura'),
    barriga: inc.includes('barriga') || inc.includes('flacidez'), impactoDor: resp.impacto === 'dor', escapes: resp.impacto === 'escapes',
    fase: ['menopausa', 'pos-parto'].includes(resp.fase), iniciante: ['nunca', 'video'].includes(resp['pilates-antes']) }
  const caixa = () => `<div class="v3-preco">
      ${V.selo ? `<span class="v3-selo">${esc(V.selo)}</span>` : ''}
      <div class="v3-preco-linha"><div><b>${esc(O.produto)}</b><span>${txt(V.precoSub)}</span></div>
        <div class="v3-valor"><small>R$</small>${esc(O.valor)}<span>${txt(V.precoVez)}</span></div></div>
      ${botao}
      <p class="v3-garantia">🛡️ ${txt(V.garantiaCurta)}</p></div>`
  const dores = V.praQuem.itens.map(([k, t]) => ({ k, t, on: !!tem[k] })).sort((a, b) => b.on - a.on)
  const rico = x => txt(x).replace(/&lt;(\/?)b&gt;/g, '<$1b>')
  return `<section class="v3">
    <div class="v3-topo">
      <span class="v3-ok" data-rotulo="Título da oferta" data-clarity-mask="true">✓ ${nome ? esc(nome) + ', este é o seu' : 'Este é o seu'} plano · ${esc(pf.nome)}</span>
      <h2 class="v3-titulo">${rico(V.titulo)}</h2>
      <p class="v3-sub">${txt(V.sub)}</p>
      ${VPOS === 'oferta' ? blocoVsl() : V.heroAD ? `<figure class="v3-hero-ad" style="margin:0">${img(V.heroAD, 'loading="eager"')}<figcaption>${txt(V.adLegenda)}</figcaption></figure>` : `<div class="v3-foto">${img(V.foto, 'loading="eager"')}</div>`}
    </div>
    ${caixa()}
    <div class="v3-bloco"><h3>${esc(V.feitoTitulo)}</h3><ul class="check">${[
      ...(V.feitoLista ? V.feitoLista.filter(([k]) => tem[k]).map(([, x]) => x).slice(0, 3)
        : [tem.costas || tem.impactoDor ? V.feito.dor : '', tem.fase ? V.feito.fase : '', tem.iniciante ? V.feito.iniciante : '']),
      `<b>Seu perfil: ${esc(pf.nome)}.</b> ${txt(V.feito.perfil !== undefined ? V.feito.perfil : pf.comeca)}`].filter(Boolean).map(x => `<li>${x.startsWith('<b>') ? x : rico(x)}</li>`).join('')}</ul></div>
    ${V.depoimentos && V.depoimentos.length ? `<h3 class="v3-h">${esc(V.depoTitulo)}</h3>${V.depoimentos.map(d => `<div class="v3-depo"><span class="estrelas" aria-label="5 estrelas">★★★★★</span><b>${esc(d.nome)}</b><p>${txt(d.texto)}</p></div>`).join('')}`
      : V.antesDepois && V.antesDepois.length ? `<h3 class="v3-h">${esc(V.adTitulo)}</h3><div class="grade v3-ad">${V.antesDepois.map(x => img(x, 'loading="lazy"')).join('')}</div><p class="aviso">${txt(V.adLegenda)}</p>`
      : `<h3 class="v3-h">${esc(QUIZ.prova.titulo)}</h3>${fotos(QUIZ.prova.fotos)}<p class="aviso">Os resultados variam de pessoa para pessoa.</p>`}
    ${caixa()}
    <h3 class="v3-h">${esc(V.recebeTitulo)}</h3>
    ${V.mockupImg ? `<div class="v3-mock-img">${img(V.mockupImg, 'loading="lazy"')}</div>` : `<div class="v3-mockup" aria-hidden="true"><div class="tab">${img(V.mockup[0], 'loading="lazy"')}</div><div class="cel">${img(V.mockup[1], 'loading="lazy"')}</div></div>`}
    <ul class="v3-recebe">${V.recebe.map(x => `<li>${rico(x)}</li>`).join('')}</ul>
    ${caixa()}
    <h3 class="v3-h">${esc(V.praQuem.titulo)}</h3>
    ${V.praQuem.figura ? (() => {
      const F = V.praQuem.figura
      const marcou = V.marcou ? V.marcou(resp, tem) : { ...tem, recomeco: ['varias', 'perdi-conta'].includes(resp.recomecos), todos: resp.rotina === 'todos', movimentos: resp.medo === 'movimentos' }
      return `<figure class="v3-fig" style="margin:0">${img(F.img, 'loading="lazy"')}
        ${F.baloes.map(([k, t], n) => `<span class="balao b${n} ${n % 2 ? 'dir' : 'esq'}${marcou[k] ? ' on' : ''}">${esc(t)}${marcou[k] ? '<i>você marcou</i>' : ''}</span>`).join('')}</figure>`
    })() : `<ul class="v3-praquem">${dores.map(d => `<li class="${d.on ? 'on' : ''}">${esc(d.t)}${d.on ? '<span>você marcou</span>' : ''}</li>`).join('')}</ul>`}
    <p class="v3-nota">${txt(V.praQuem.nota)}</p>
    ${m ? `<div class="medo"><b>Você disse que tem medo de “${esc(minusc(rotulo('medo', resp.medo)))}”.</b> Por isso: ${txt(m)}</div>` : ''}
    ${caixa()}
    <h3 class="v3-h">${esc(V.professora.titulo)}</h3>
    <div class="v3-prof">${img(V.professora.foto, 'loading="lazy"')}<div>${V.professora.textos.map(x => `<p>${rico(x)}</p>`).join('')}</div></div>
    <div class="garantia"><span aria-hidden="true">🛡️</span><h3>${esc(O.v2.garantia.titulo)}</h3><p>${txt(O.v2.garantia.texto)}</p></div>
    <h3 class="v3-h">Perguntas rápidas</h3>
    ${O.v2.faq.filter((_, k) => V.faq.includes(k)).map(([pq, r]) => `<div class="cartao faq"><h4>${esc(pq)}</h4><p>${txt(r)}</p></div>`).join('')}
    ${caixa()}
    <p class="miudo">Michele Salla · CNPJ 32.983.139/0001-99</p>
    ${O.rodape ? `<p class="miudo" style="font-size:11.5px">${txt(O.rodape)}</p>` : ''}</section>`
}

// 17/11 · VSL da Michele: vídeo (QUIZ.vsl.src) ou, enquanto não estiver gravado, um quadro amarelo de pendência.
// Marca no Clarity quem dá play e quem chega a 25/50/75/100% (filtrar as gravações por "vsl_50" etc.).
const vslVisto = {}
function vslTempo(v) {
  if (!v.duration) return
  ;[25, 50, 75, 100].forEach(p => { if (!vslVisto[p] && v.currentTime / v.duration >= (p === 100 ? 0.97 : p / 100)) { vslVisto[p] = 1; marca('event', 'vsl_' + p) } })
}
function blocoVsl() {
  const V = QUIZ.vsl
  // src/poster/vazio podem ser um texto só ou um por posição: { inicio: '…', oferta: '…' } (finais diferentes do mesmo vídeo)
  const por = x => (x && typeof x === 'object' ? x[VPOS] : x) || ''
  const src = por(V.src), poster = por(V.poster)
  // 19/11 · VSL hospedada no VTurb: src = 'vturb:<id do player>' monta o player oficial (mesmo código do painel do VTurb)
  if (/^vturb:/.test(src)) {
    const id = src.slice(6).replace(/[^a-z0-9]/gi, '')
    setTimeout(() => { const t = document.createElement('script'); t.async = true; t.src = `https://scripts.converteai.net/${QUIZ.vsl.vturbConta}/players/${id}/v4/player.js`; document.head.appendChild(t) }, 0)
    return `<figure class="vsl" style="margin:0"><vturb-smartplayer id="vid-${id}" style="display:block;margin:0 auto;width:100%;max-width:400px"><div class="vturb-player-placeholder" style="position:relative;width:100%;padding:177.77777777777777% 0 0;z-index:0;background-color:black"></div></vturb-smartplayer>${V.legenda ? `<figcaption>${txt(V.legenda)}</figcaption>` : ''}</figure>`
  }
  const midia = src
    ? `<video class="vsl-video" src="${esc(src)}"${poster ? ` poster="${esc(poster)}"` : ''} playsinline controls preload="metadata" onplay="vslVisto.play||(vslVisto.play=1,marca('event','vsl_play'))" ontimeupdate="vslTempo(this)"></video>`
    : `<div class="vsl-vazio" role="img" aria-label="Lugar do vídeo da Michele"><span class="vsl-play" aria-hidden="true">▶</span><b>${esc(por(V.vazio) || 'Vídeo da Michele')}</b><span class="pend">${esc(V.pendencia || 'Vídeo ainda não gravado')}</span></div>`
  return `<figure class="vsl" style="margin:0">${midia}${V.legenda ? `<figcaption>${txt(V.legenda)}</figcaption>` : ''}</figure>`
}

// 17/11 · Página final AGRESSIVA (Patrik: "na última tela não gostei, tá ruim, pode ser mais agressivo"), modelada no Acelerador de
// Metabolismo (você não precisa de…, 3 vilões, "dá tempo de chegar no verão", garantia forte) e no Dr. Márcio (meta e antes/depois no topo).
// Topo escuro com a meta dela e a contagem até o verão, preço logo depois, canetinha × Protocolo, os 3 sabotadores (os mesmos da VSL),
// "duas opções" no fim e botão fixo no rodapé. Só fatos do produto; preço e link iguais. Só com QUIZ.oferta.v4.
function diasAteVerao() {
  const h = new Date(), ini = new Date(h.getFullYear(), 11, 21), fimAnt = new Date(h.getFullYear(), 2, 20)
  if (h <= fimAnt) return 0 // ainda é verão (até 20/03)
  return Math.max(0, Math.ceil((ini - h) / 864e5))
}
function ofertaV4(pf, O, m, botao) {
  const V = O.v4, nome = primeiroNome(), I = imcDe(), dif = I && I.meta ? Math.round(I.p - I.meta) : 0
  const tem = V.tem ? V.tem(resp) : {}
  const rico = x => txt(x).replace(/&lt;(\/?)(b|s)&gt;/g, '<$1$2>') // só negrito e riscado passam
  const dias = diasAteVerao(), fim = new Date(Date.now() + 30 * 864e5)
  const dm = d => String(d.getDate()).padStart(2, '0') + '/' + String(d.getMonth() + 1).padStart(2, '0')
  const caixa = (sel = '') => `<div class="v4-preco${sel}">
      <p class="v4-de">${rico(V.ancora)}</p>
      <div class="v4-valor"><small>R$</small>${esc(O.valor)}</div>
      <p class="v4-vez">${txt(V.vez)}</p>
      ${botao}
      <p class="v4-selos">🔒 Compra segura · 🛡️ Garantia de 7 dias · ⚡ Acesso imediato</p></div>`
  const se = rotulo('se-nada-mudar', resp['se-nada-mudar'])
  const imp = (resp.impacto || []).filter(x => x !== 'nenhum').map(x => minusc(rotulo('impacto', x)))
  return `<section class="v4">
    <div class="v4-faixa">${dias > 0 ? `⏳ Faltam <b>${dias} dias</b> para o verão` : '☀️ O verão já começou. Comece hoje'}</div>
    <div class="v4-topo">
      <span class="v4-ok" data-clarity-mask="true">✓ ${nome ? esc(nome) + ', o seu' : 'O seu'} plano está pronto · ${esc(pf.nome)}</span>
      ${V.prova ? `<p class="v4-prova">${rico(V.prova)}</p>` : ''}
      <h2 class="v4-titulo">${rico(V.titulo)}</h2>
      ${V.objecao ? `<p class="v4-objecao">${rico(V.objecao)}</p>` : ''}
      ${dif > 0 ? `<div class="v4-meta"><div><b>${esc(String(I.p))} kg</b><span>hoje</span></div><i aria-hidden="true">→</i><div class="alvo"><b>${esc(String(I.meta))} kg</b><span>a sua meta</span></div><div class="dif"><b>−${dif} kg</b><span>até o verão</span></div></div>` : ''}
      <p class="v4-data">Começando hoje, os seus 30 dias terminam em <b>${dm(fim)}</b>${dias > 30 ? ', <b>antes do verão</b>' : ''}.</p>
      ${VPOS === 'oferta' ? blocoVsl() : `<figure class="v4-hero" style="margin:0">${img(V.heroAD, 'loading="eager"')}<figcaption>${txt(V.adLegenda)}</figcaption></figure>`}
    </div>
    ${caixa(' v4-primeiro')}
    <!-- 19/11 (Ladeira, M03-02, aprovado): os 3 sabotadores vêm antes do "não precisa de", da dor e da conta -->
    <div class="v4-bloco"><h3>${esc(V.sabTitulo)}</h3><ol class="v4-sab">${V.sab.map(([a, b, c]) => `<li><b>${esc(a)}</b><span>${rico(b)}</span><em>${rico(c)}</em></li>`).join('')}</ol>${V.ponte ? `<p class="v4-ponte">${rico(V.ponte)}</p>` : ''}</div>
    <div class="v4-bloco v4-nao"><h3>${esc(V.naoTitulo)}</h3><ul>${V.nao.map(x => `<li>${rico(x)}</li>`).join('')}</ul><p class="v4-so">${rico(V.so)}</p></div>
    ${se || imp.length ? `<div class="v4-bloco v4-dor"><h3>${esc(V.dorTitulo)}</h3>
      ${se ? `<p>Você disse que, se nada mudar, o seu próximo verão vai ser <b>${esc(minusc(se))}</b>.</p>` : ''}
      ${imp.length ? `<p>E que o peso já mexe com você: <b>${esc(imp.slice(0, 3).join(', '))}</b>.</p>` : ''}
      <p class="v4-forte">${rico(V.dorFecho)}</p></div>` : ''}
    <div class="v4-bloco"><h3>${esc(V.compTitulo)}</h3><div class="v4-comp">
      <div class="ruim"><span>${esc(V.comp[0].nome)}</span><b>${esc(V.comp[0].preco)}</b><ul>${V.comp[0].itens.map(x => `<li>${rico(x)}</li>`).join('')}</ul></div>
      <div class="bom"><span>${esc(V.comp[1].nome)}</span><b>${esc(V.comp[1].preco)}</b><ul>${V.comp[1].itens.map(x => `<li>${rico(x)}</li>`).join('')}</ul></div></div>
      <p class="v4-conta">${rico(V.conta)}</p></div>
    <h3 class="v4-h">${esc(V.adTitulo)}</h3>
    <div class="grade v4-ad">${V.antesDepois.map(x => img(x, 'loading="lazy"')).join('')}</div><p class="aviso">${txt(V.adLegenda)}</p>
    ${botao}
    <div class="v4-bloco"><h3>${esc(V.feitoTitulo)}</h3><ul class="check">${(V.feitoLista || []).filter(([k]) => tem[k]).slice(0, 3).map(([, x]) => `<li>${rico(x)}</li>`).join('')}
      <li><b>Seu perfil: ${esc(pf.nome)}.</b> ${txt(pf.comeca)}</li></ul>
      ${m ? `<p class="v4-medo"><b>Você disse que tem medo de “${esc(minusc(rotulo('medo', resp.medo)))}”.</b> ${txt(m)}</p>` : ''}</div>
    <h3 class="v4-h">${esc(V.recebeTitulo)}</h3>
    <div class="v3-mock-img">${img(V.mockupImg, 'loading="lazy"')}</div>
    <ul class="v4-recebe">${V.recebe.map(x => `<li>${rico(x)}</li>`).join('')}</ul>
    ${V.bonusDestaque ? `<div class="v4-bonus"><span>${esc(V.bonusDestaque[0])}</span><h3>${rico(V.bonusDestaque[1])}</h3><p>${rico(V.bonusDestaque[2])}</p></div>` : ''}
    ${V.filtro ? `<div class="v4-bloco v4-filtro"><h3>${esc(V.filtro[0])}</h3><p>${rico(V.filtro[1])}</p></div>` : ''}
    ${caixa()}
    <div class="v4-prof">${img(V.professora.foto, 'loading="lazy"')}<div><h3>${esc(V.professora.titulo)}</h3>${V.professora.textos.map(x => `<p>${rico(x)}</p>`).join('')}</div></div>
    <div class="v4-garantia"><span aria-hidden="true">🛡️</span><h3>${esc(V.garantia.titulo)}</h3><p>${rico(V.garantia.texto)}</p></div>
    <h3 class="v4-h">Perguntas rápidas</h3>
    ${V.faq.map(([pq, r]) => `<div class="cartao faq"><h4>${esc(pq)}</h4><p>${txt(r)}</p></div>`).join('')}
    <div class="v4-bloco v4-duas"><h3>${esc(V.duas.titulo)}</h3>
      <div class="a"><b>${esc(V.duas.a[0])}</b><p>${rico(V.duas.a[1])}</p></div>
      <div class="d"><b>${esc(V.duas.d[0])}</b><p>${rico(V.duas.d[1])}</p></div></div>
    ${caixa()}
    <p class="miudo">Michele Salla · CNPJ 32.983.139/0001-99</p>
    ${O.rodape ? `<p class="miudo" style="font-size:11.5px">${txt(O.rodape)}</p>` : ''}
    <div class="v4-fixo" id="v4-fixo" hidden><div><b>R$ ${esc(O.valor)}</b><span>${txt(V.vezCurta)}</span></div>${botao}</div></section>`
}
// botão fixo: aparece depois que a pessoa passa do primeiro preço
addEventListener('scroll', () => {
  const f = document.getElementById('v4-fixo'), p = document.querySelector('.v4-primeiro')
  if (f && p) f.hidden = p.getBoundingClientRect().bottom > 0
}, { passive: true })

let telaMarcada = -1 // o evento da tela sai uma vez por chegada (a tela redesenha ao marcar uma resposta)
function desenha() {
  const t = TELAS[i]
  if (window.plTique) window.plTique() // fecha o tempo da tela anterior
  window.plBloco = i + 1
  if (!revisao && i !== telaMarcada) { telaMarcada = i; marca('event', 'tela_' + String(i + 1).padStart(2, '0') + '_' + t.id) }
  if (window.plTique) window.plTique() // marca a chegada nesta tela
  let h = topo()
  if (t.tipo === 'capa' && QUIZ.capaV2) {
    const p = PROMESSAS[P], C = QUIZ.capaV2
    h += `<section class="capa capa2">
      ${VPOS === 'inicio' && C.semFotoComVsl ? (C.marca ? `<span class="capa2-marca solta">${esc(C.marca)}</span>` : '') : `<div class="capa2-foto">${img(C.foto, 'fetchpriority="high"')}${C.marca ? `<span class="capa2-marca">${esc(C.marca)}</span>` : ''}</div>`}
      <h1>${pend(p.titulo)}</h1>
      ${p.sub && QUIZ.subNaCapa ? `<p class="sub capa2-sub">${txt(p.sub)}</p>` : ''}
      ${VPOS === 'inicio' ? blocoVsl() : ''}
      ${VPOS !== 'inicio' && (p.faixa !== undefined ? p.faixa : C.faixa) ? `<p class="capa2-faixa">${esc(p.faixa !== undefined ? p.faixa : C.faixa)}</p>` : ''}
      ${C.selos && C.selos.length ? `<div class="selos-capa">${C.selos.map(x => `<span>${esc(x)}</span>`).join('')}</div>` : ''}
      <div class="cartao capa2-idade">${capaIdade(QUIZ.idadeNaCapa)}${C.final ? `<p class="capa2-final">${esc(C.final)}</p>` : ''}</div>
      <p class="miudo">${esc(QUIZ.assinatura || 'Por Michele Salla, educadora física')}</p></section>`
  } else if (t.tipo === 'capa' && QUIZ.capa && QUIZ.capa.banner) {
    // 02/12 · Capa com foto e benefícios lado a lado, faixa de estrelas e botão (pedido do Patrik: "igual a da Millena, com foto, estrelas").
    // Só liga com QUIZ.capa.banner; os outros quizzes seguem na capa de antes. Estrelas e avatares só com dado real (ver QUIZ.capa.banner.estrelas).
    const p = PROMESSAS[P], B = QUIZ.capa.banner
    h += `<section class="capa capa-banner" style="display:grid;gap:14px">
      <span class="etiqueta">${esc(p.etiqueta)}</span>
      <h1>${pend(p.titulo)}</h1>
      <p class="sub">${txt(p.sub)}</p>
      <div class="banner">${img(QUIZ.capa, 'class="banner-foto" fetchpriority="high"')}
        <ul class="banner-lista">${B.beneficios.map(x => `<li><span aria-hidden="true">${x[0]}</span><b>${txt(x[1])}</b></li>`).join('')}</ul></div>
      ${B.estrelas ? `<div class="estrelas"><span class="est" role="img" aria-label="5 estrelas">★★★★★</span><b>${txt(B.estrelas)}</b></div>` : ''}
      <button class="botao" onclick="vai()">${esc(p.botao)} →</button>
      ${B.tempo ? `<p class="miudo centro">${esc(B.tempo)}</p>` : ''}
      <p class="miudo">${esc(QUIZ.assinatura || 'Por Michele Salla, educadora física')}</p></section>`
  } else if (t.tipo === 'capa') {
    const p = PROMESSAS[P]
    h += `<section class="capa${QUIZ.idadeNaCapa ? ' com-idade' : ''}" style="display:grid;gap:16px">
      ${QUIZ.logo ? `<img class="logo" src="${QUIZ.logo.src}" alt="${esc(QUIZ.logo.alt)}"${QUIZ.logo.style ? ` style="${QUIZ.logo.style}"` : ''}>` : ''}
      <span class="etiqueta">${esc(p.etiqueta)}</span>
      <h1>${pend(p.titulo)}</h1>
      ${QUIZ.idadeNaCapa ? '' : `<p class="sub">${txt(p.sub)}</p>`}
      ${VPOS === 'inicio' ? blocoVsl() : ''}
      ${QUIZ.idadeNaCapa ? capaIdade(QUIZ.idadeNaCapa) : `<button class="botao" onclick="vai()">${esc(p.botao)} →</button>
      <div class="foto-capa">${img(QUIZ.capa)}</div>
      ${QUIZ.capa.pendencia ? `<p class="miudo"><span class="pend">${esc(QUIZ.capa.pendencia)}</span></p>` : ''}`}
      <p class="miudo">${esc(QUIZ.assinatura || "Por Michele Salla, educadora física")}</p></section>`
  } else if (t.tipo === 'uma' || t.tipo === 'varias') {
    const marc = t.tipo === 'varias' ? (resp[t.id] || []) : [resp[t.id]]
    h += `<section class="pergunta"><h2>${txt(t.titulo)}</h2><p class="sub">${txt(t.sub || '')}</p></section>
      <div class="ops ${t.cols === 2 ? 'c2' : ''}">${t.op.map(o => `<button class="op ${marc.includes(o[0]) ? 'on' : ''}" data-rotulo="${esc(o[1])}" onclick="escolhe('${t.id}','${o[0]}')">${txt(o[1])}${o[2] ? ` <small>${txt(o[2])}</small>` : ''}</button>`).join('')}</div>
      ${t.dica ? `<p class="dica">${txt(t.dica)}</p>` : ''}
      ${t.tipo === 'varias' ? `<button class="botao" onclick="vai()" ${marc.length ? '' : 'disabled style="opacity:.45"'}>Continuar →</button>` : ''}`
  } else if (t.tipo === 'numero') {
    if (resp[t.id] == null || resp[t.id] === '') resp[t.id] = limite(t, Math.round(typeof t.padrao === 'function' ? t.padrao(resp) : t.padrao))
    h += `<section class="pergunta"><h2>${txt(t.titulo)}</h2><p class="sub">${txt(t.sub || '')}</p></section>
      <div class="numero cartao"><button class="mais-menos" aria-label="Diminuir" onclick="numero('${t.id}',-${t.passo || 1})">−</button>
        <label class="num-campo"><input id="n-${t.id}" type="number" inputmode="numeric" min="${t.min}" max="${t.max}" step="${t.passo || 1}" value="${esc(String(resp[t.id]))}" oninput="numeroDigita('${t.id}',this.value)" aria-label="${esc(t.titulo)} (${esc(t.unidade)})"><span>${esc(t.unidade)}</span></label>
        <button class="mais-menos" aria-label="Aumentar" onclick="numero('${t.id}',${t.passo || 1})">+</button></div>
      ${t.dica ? `<p class="dica">${txt(t.dica)}</p>` : ''}
      <button class="botao" onclick="numeroOk('${t.id}')">Continuar →</button>`
  } else if (t.tipo === 'nome') {
    h += `<section class="pergunta"><h2>${txt(t.titulo)}</h2><p class="sub">${txt(t.sub || '')}</p></section>
      <input class="campo-nome" id="campo-nome" type="text" autocomplete="given-name" maxlength="30" placeholder="${esc(t.placeholder)}" value="${esc(resp.nome || '')}" data-clarity-mask="true" onkeydown="if(event.key==='Enter')nomeOk()">
      ${t.privacidade ? `<p class="miudo">${txt(t.privacidade)}</p>` : ''}
      <button class="botao" onclick="nomeOk()">${esc(t.botao)} →</button>`
  } else if (t.tipo === 'texto') {
    // 17/11 · tela de afirmação (modelo Dr. Márcio: "Sua meta é totalmente possível…"). {nome} vira o primeiro nome; {meta} os kg da meta.
    const I = imcDe(), dif = I && I.meta ? Math.round(I.p - I.meta) : 0, nome = primeiroNome()
    const troca = x => { const r = txt(x).replace('{nome}', nome ? esc(nome) + ', ' : '').replace('{meta}', dif > 0 ? dif + ' kg' : 'peso'); return r.charAt(0).toUpperCase() + r.slice(1) }
    h += `<section class="pergunta">${t.rot ? `<span class="rot">${esc(t.rot)}</span>` : ''}<h2 data-clarity-mask="true">${troca(t.titulo)}</h2></section>
      ${t.img ? `<div class="cartao" style="padding:8px">${img(t.img, 'loading="lazy"')}</div>` : ''}
      <div class="cartao">${t.textos.map(x => `<p>${troca(x)}</p>`).join('')}</div>
      ${t.aviso ? `<p class="aviso">${txt(t.aviso)}</p>` : ''}
      <button class="botao" onclick="vai()">${esc(t.botao || 'Continuar')} →</button>`
  } else if (t.tipo === 'vsl') {
    const V = QUIZ.vsl
    h += `<section class="pergunta"><h2>${pend(V.titulo)}</h2>${V.sub ? `<p class="sub">${txt(V.sub)}</p>` : ''}</section>
      ${blocoVsl()}
      <button class="botao" onclick="vai()">${esc(V.botao || 'Continuar')} →</button>
      ${V.nota ? `<p class="miudo">${txt(V.nota)}</p>` : ''}`
  } else if (t.tipo === 'michele') {
    h += `<section class="michele cartao"><img src="${IMG}michele-recorte.webp" alt="Michele Salla" width="802" height="1292">
      <h2 style="font-size:22px">Prazer, eu sou a Michele Salla</h2>
      ${QUIZ.bio.map(x => `<p>${txt(x)}</p>`).join('')}</section>
      <button class="botao" onclick="vai()">Continuar →</button>`
  } else if (t.tipo === 'prova') {
    h += `<section class="pergunta"><h2>${txt(QUIZ.prova.titulo)}</h2></section>
      ${fotos(QUIZ.prova.fotos, QUIZ.prova.pendencia)}
      <p class="aviso">Os resultados variam de pessoa para pessoa.</p>
      <button class="botao" onclick="vai()">Continuar →</button>`
  } else if (t.tipo === 'ramo') {
    // 02/12 · Resultado em versões (quiz Cinturão): a resposta da pergunta `t.de` escolhe o texto; todas seguem para a mesma tela. Sem a resposta, mostra a primeira versão.
    const r = t.ramos[resp[t.de]] || t.ramos[Object.keys(t.ramos)[0]]
    if (!revisao) marca('set', 'perfil_barriga', r.titulo.replace(/^Seu perfil:\s*/, ''))
    h += `<section class="perfil"><span class="rot">${esc(t.rot || 'O seu perfil')}</span><h2>${txt(r.titulo)}</h2><p>${txt(r.texto)}</p></section>
      ${r.img ? `<div class="cartao" style="padding:8px">${img(r.img, 'loading="lazy"')}</div>` : ''}
      <button class="botao" onclick="vai()">${esc(t.botao || 'Continuar')} →</button>`
  } else if (t.tipo === 'insight') {
    h += `<section class="pergunta"><h2>Talvez você se reconheça nisso</h2></section>
      <div class="ciclo">${QUIZ.insight.ciclo.map(x => `<p>${txt(x)}</p>`).join('')}</div>
      <div class="cartao"><p><b>${txt(QUIZ.insight.destaque)}</b> ${txt(QUIZ.insight.texto)}</p></div>
      <button class="botao" onclick="vai()">Faz sentido, continuar →</button>`
  } else if (t.tipo === 'carregando') {
    h += `<section class="carregando" style="display:flex;flex-direction:column;gap:10px"><div class="roda" aria-hidden="true"></div><h2 style="font-size:22px">${txt(t.titulo)}</h2>
      <div class="linhas">${t.linhas.map(l => `<p>${txt(l)}</p>`).join('')}</div>
      <button class="botao" onclick="vai()" style="margin-top:8px">Ver o próximo passo →</button></section>`
    // Segue sozinha em ~2,6 s (também quando aberta pelo relatório). Quem volta para esta tela não é empurrada.
    if (!voltando && !q.get('parado')) { const aqui = i; setTimeout(() => { if (i === aqui) vai() }, 2600) }
  } else if (t.tipo === 'resultado' && QUIZ.resultado.v2) {
    const pf = PERFIS[perfilAtual()], R = QUIZ.resultado, nome = primeiroNome(), I = imcDe()
    if (!revisao) { marca('set', 'perfil', pf.nome); if (I) marca('set', 'imc', I.faixa) }
    h += `<section class="perfil"><span class="rot">✓ Análise concluída</span>
        <h2 data-rotulo="Título do resultado" data-clarity-mask="true">${nome ? esc(nome) + ', o seu plano está pronto' : 'O seu plano está pronto'}</h2>
        <p class="perfil-nome">Seu perfil: <b>${esc(pf.nome)}</b></p><p>${txt(pf.retrato)}</p></section>
      ${I && R.imc ? blocoImc(I, R.imc) : ''}
      <div class="bloco cartao"><h3>O que está te travando</h3><p>${txt(pf.trava)}</p>${R.mente ? `<p>${txt(R.mente)}</p>` : ''}</div>
      <div class="bloco cartao"><h3>Por onde você começa</h3><p>${txt(pf.comeca)}</p>${R.diaADia ? `<p><b>${txt(R.diaADia)}</b></p>` : ''}</div>
      ${R.caminhos ? doisCaminhos(nome, R.caminhos) : ''}
      <button class="botao" onclick="vai()">${esc(R.botao)} →</button>`
  } else if (t.tipo === 'resultado') {
    const pf = PERFIS[perfilAtual()], R = QUIZ.resultado
    if (!revisao) marca('set', 'perfil', pf.nome)
    h += `<section class="perfil"><span class="rot">O seu perfil</span><h2>${esc(pf.nome)}</h2><p>${txt(pf.retrato)}</p></section>
      <div class="bloco cartao"><h3>O que está te travando</h3><p>${txt(pf.trava)}</p>${R.mente ? `<p>${txt(R.mente)}</p>` : ''}</div>
      <div class="bloco cartao"><h3>Por onde você começa</h3><p>${txt(pf.comeca)}</p>${R.extra && !pf.comeca.includes(R.extraSeTem) ? `<p>${txt(R.extra)}</p>` : ''}${R.diaADia ? `<p><b>${txt(R.diaADia)}</b></p>` : ''}</div>
      <button class="botao" onclick="vai()">${esc(R.botao)} →</button>`
  } else if (t.tipo === 'oferta') {
    const pf = PERFIS[perfilAtual()], O = QUIZ.oferta
    const m = MEDO[resp.medo]
    let botao
    if (O.checkout) {
      // Igual ao rastreio.js do painel: leva o rastreio do anúncio e marca a página (sck) com a promessa da capa.
      const u = new URL(O.checkout)
      ;['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'fbclid'].forEach(c => q.get(c) && u.searchParams.set(c, q.get(c)))
      if (q.get('utm_term')) u.searchParams.set('src', q.get('utm_term'))
      u.searchParams.set('sck', SLUG)
      botao = `<a class="botao" href="${u.toString()}" onclick="cliqueComprar()">${esc((O.v2 && O.v2.botao) || O.botao)} →</a>`
    } else {
      botao = `<span class="botao" aria-disabled="true" style="opacity:.6;cursor:default">${esc(O.botao)} →</span><p class="miudo" style="color:#fff"><span class="pend">Link de compra pendente</span></p>`
    }
    if (O.v4) { h += ofertaV4(pf, O, m, botao) } else if (O.v3) { h += ofertaV3(pf, O, m, botao) } else if (O.v2) { h += ofertaV2(pf, O, m, botao) } else h += `<section class="oferta" style="display:grid;gap:14px">
      <span class="etiqueta">Plano para ${esc(pf.nome)}</span>
      <h2>${pend(O.titulo)}</h2>
      <p>${txt(O.intro)}</p>
      <ul class="modulos">${O.modulos.map(x => `<li><b>${txt(x[0])}</b><span>${txt(x[1])}</span></li>`).join('')}
        ${O.bonus && O.bonus.length ? `<li><b>Bônus</b><span>${O.bonus.map(txt).join(' · ')}</span></li>` : ''}</ul>
      ${fotos(O.fotos, O.fotosPendencia)}
      <p class="aviso">Os resultados variam de pessoa para pessoa.</p>
      ${m ? `<div class="medo"><b>Você disse que tem medo de “${esc(TELAS.find(x => x.id === 'medo').op.find(o => o[0] === resp.medo)[1].toLowerCase())}”.</b> Por isso: ${txt(m)}</div>` : ''}
      <div class="preco"><span>Tudo isso por apenas</span><span class="v"><small>R$</small>${esc(O.valor)}</span><span>${txt(O.parcela)}</span>
        ${botao}</div>
      <div class="selos"><img src="${IMG}selo-garantia-7-dias.webp" alt="Garantia" width="400" height="400"><span>${txt(O.selos)}</span></div>
      <p class="miudo">Michele Salla · CNPJ 32.983.139/0001-99</p>
      ${O.rodape ? `<p class="miudo" style="font-size:11.5px">${txt(O.rodape)}</p>` : ''}</section>`
  }
  app.innerHTML = h
}
let trava = false // evita pular 2 telas com toque duplo
function escolhe(id, v) {
  const c = QUIZ.idadeNaCapa // a idade pode vir da capa: vira uma pergunta de uma resposta só
  const t = TELAS.find(x => x.id === id) || { tipo: 'uma', op: c ? [...c.op, ...(c.outra ? [c.outra] : [])] : [] }
  if (trava) return
  if (t.tipo === 'varias') {
    let l = resp[id] || []
    if (v === 'nenhum') l = l.includes('nenhum') ? [] : ['nenhum']
    else { l = l.filter(x => x !== 'nenhum'); l = l.includes(v) ? l.filter(x => x !== v) : [...l, v] }
    resp[id] = l; desenha()
  } else { resp[id] = v; desenha(); trava = true; setTimeout(() => { trava = false; vai() }, 220) }
  // etiqueta da resposta no Clarity (várias respostas: juntas, separadas por " + ")
  const rot = x => (t.op.find(o => o[0] === x) || [x, x])[1]
  if (!revisao) marca('set', id, t.tipo === 'varias' ? (resp[id] || []).map(rot).join(' + ') || '-' : rot(v))
}
desenha()
