/* =====================================================================
   HIRAN ABIFF — PIZZARIA E ESFIHARIA
   ---------------------------------------------------------------------
   TODO O CONTEÚDO EDITÁVEL ESTÁ NESTE OBJETO "CONFIG".
   Troque textos, horários, telefones, tempos e o cardápio aqui.
   Itens marcados com  // CONFIRMAR  precisam ser checados com o dono.
   ===================================================================== */
const CONFIG = {
  marca: {
    nome: 'Hiran Abiff',
    nomeCompleto: 'Hiran Abiff Pizzaria e Esfiharia',
    bio: 'Sabor do Litoral Sul em Cada Fatia!',
    instagram: 'hiranabiffpizzaria',
    // Quando o dono enviar a logo, salve em /img/logo.png e troque para 'img/logo.png'
    logo: '',
    cidade: 'Praia Grande',
    estado: 'SP',
    siteUrl: 'https://hiran-abiff.vercel.app', // trocar pelo domínio definitivo
    faixaPreco: 'R$ 20–40'
  },

  // Selo "Eleita a Melhor Pizzaria da Região": só ligar com comprovação (prêmio, matéria, enquete)
  selo: { ativo: false, texto: 'Eleita a Melhor Pizzaria da Região' },

  // Faixa "vantagem do pedido direto"
  pedidoDireto: {
    ativo: true,
    percentual: null, // CONFIRMAR com o dono. Ex.: 15 → mostra "até 15% mais barato que no app"
    titulo: 'Mais barato que no aplicativo',
    texto: 'Pelo WhatsApp da unidade você paga o preço do nosso cardápio, sem o acréscimo dos aplicativos de entrega. Quem preferir app ainda encontra a Flórida no iFood, e o Canto do Forte tem sistema de pedidos próprio.'
  },

  // Aviso de horário de pico
  pico: { aPartirDas: 21, texto: 'A partir das 21h é o horário com mais pedidos e a entrega demora mais. Se puder, peça antes.' },

  unidades: {
    florida: {
      id: 'florida',
      foto: 'img/forno-lenha-sm.webp', // foto do topo (trocar por foto real da unidade)
      nome: 'Flórida',
      bairro: 'Flórida',
      endereco: 'Av. Presidente Kennedy, 18.525',
      whatsapp: '5513981018666', // (13) 98101-8666
      telefone: '1334938249',    // (13) 3493-8249
      tempoEntrega: '40 a 60 min', // CONFIRMAR
      // Horários: dias 0=domingo ... 6=sábado. CONFIRMAR (Google mostra fechamento 23:30)
      horarios: [{ rotulo: 'Todos os dias', dias: [0, 1, 2, 3, 4, 5, 6], abre: '18:00', fecha: '23:30' }],
      nota: { valor: 4.1, total: 250 },
      fichaGoogle: 'https://www.google.com/maps/search/?api=1&query=Hiran+Abiff+Pizzaria+Av.+Presidente+Kennedy+18525+Praia+Grande',
      ifood: 'https://linktr.ee/Hiranabiff', // trocar pelo link direto da loja no iFood
      sistemaPedidos: '',
      nova: false,
      textoSeo: 'Pizza delivery na Flórida e nos bairros vizinhos de Praia Grande.'
    },
    forte: {
      id: 'forte',
      foto: 'img/esfihas-pilha-sm.webp', // foto do topo (trocar por foto real da unidade)
      nome: 'Canto do Forte',
      bairro: 'Canto do Forte',
      endereco: 'R. Mário Tamashiro, 300',
      whatsapp: '5513981604875', // (13) 98160-4875
      telefone: '1334481908',    // (13) 3448-1908 — CONFIRMAR
      tempoEntrega: '40 a 60 min', // CONFIRMAR
      horarios: [],                 // CONFIRMAR. Vazio = "consulte pelo WhatsApp"
      nota: null,                   // unidade nova: sem nota no Google ainda
      fichaGoogle: '',              // colar aqui o link da Ficha do Google quando for criada
      ifood: '',
      sistemaPedidos: 'https://pizzariahiranabiff.saipos.com/home',
      nova: true,
      textoSeo: 'Pizzaria e esfiharia do Canto do Forte, para entrega e retirada.'
    }
  },

  // CARDÁPIO — ITENS DE EXEMPLO (placeholder: true). Trocar pelo cardápio real enviado pelo dono.
  // Cada item: id único, nome, descricao, preco (número) OU opcoes [{nome, preco}].
  cardapio: {
    aviso: 'Cardápio de demonstração: itens e preços ilustrativos até a atualização oficial.',
    categorias: [
      {
        id: 'pizzas', nome: 'Pizzas', foto: 'img/pizza-tabua.webp',
        fotoAlt: 'Pizza fatiada sobre tábua de madeira',
        itens: [
          { id: 'p-mussarela', nome: 'Mussarela', descricao: 'Molho de tomate, mussarela, rodelas de tomate e orégano.', opcoes: [{ nome: 'Broto', preco: 29.9 }, { nome: 'Grande', preco: 44.9 }], placeholder: true },
          { id: 'p-calabresa', nome: 'Calabresa', descricao: 'Calabresa fatiada, cebola e azeitonas verdes.', opcoes: [{ nome: 'Broto', preco: 31.9 }, { nome: 'Grande', preco: 46.9 }], placeholder: true },
          { id: 'p-portuguesa', nome: 'Portuguesa', descricao: 'Presunto, ovos, cebola, ervilha, mussarela e azeitonas.', opcoes: [{ nome: 'Broto', preco: 34.9 }, { nome: 'Grande', preco: 52.9 }], placeholder: true },
          { id: 'p-frango', nome: 'Frango com catupiry', descricao: 'Frango desfiado temperado e catupiry cremoso.', opcoes: [{ nome: 'Broto', preco: 34.9 }, { nome: 'Grande', preco: 52.9 }], placeholder: true },
          { id: 'p-marguerita', nome: 'Marguerita', descricao: 'Mussarela, tomate, manjericão fresco e parmesão.', opcoes: [{ nome: 'Broto', preco: 32.9 }, { nome: 'Grande', preco: 49.9 }], placeholder: true },
          { id: 'p-quatro', nome: 'Quatro queijos', descricao: 'Mussarela, provolone, parmesão e catupiry.', opcoes: [{ nome: 'Broto', preco: 36.9 }, { nome: 'Grande', preco: 56.9 }], placeholder: true }
        ]
      },
      {
        id: 'esfihas', nome: 'Esfihas', foto: 'img/esfihas-pilha.webp',
        fotoAlt: 'Esfihas abertas de carne recém-assadas',
        itens: [
          { id: 'e-carne', nome: 'Carne', descricao: 'Aberta, carne temperada com tomate, cebola e limão.', preco: 6.5, placeholder: true },
          { id: 'e-queijo', nome: 'Queijo', descricao: 'Aberta, mussarela gratinada.', preco: 6.5, placeholder: true },
          { id: 'e-calabresa', nome: 'Calabresa com queijo', descricao: 'Aberta, calabresa moída e mussarela.', preco: 7.5, placeholder: true },
          { id: 'e-frango', nome: 'Frango com catupiry', descricao: 'Fechada, frango desfiado e catupiry.', preco: 7.5, placeholder: true },
          { id: 'e-chocolate', nome: 'Chocolate', descricao: 'Doce, aberta, chocolate ao leite.', preco: 8.5, placeholder: true }
        ]
      },
      {
        id: 'bebidas', nome: 'Bebidas', foto: '', fotoAlt: '',
        itens: [
          { id: 'b-refri2', nome: 'Refrigerante 2 L', descricao: 'Consulte os sabores disponíveis.', preco: 14, placeholder: true },
          { id: 'b-refrilata', nome: 'Refrigerante lata', descricao: '350 ml.', preco: 6, placeholder: true },
          { id: 'b-suco', nome: 'Suco 1 L', descricao: 'Uva ou laranja.', preco: 12, placeholder: true },
          { id: 'b-agua', nome: 'Água mineral', descricao: '500 ml, com ou sem gás.', preco: 4, placeholder: true }
        ]
      },
      {
        id: 'doces', nome: 'Doces e bordas', foto: '', fotoAlt: '',
        itens: [
          { id: 'd-chocolate', nome: 'Pizza de chocolate', descricao: 'Chocolate ao leite com granulado.', opcoes: [{ nome: 'Broto', preco: 32.9 }, { nome: 'Grande', preco: 49.9 }], placeholder: true },
          { id: 'd-romeu', nome: 'Romeu e Julieta', descricao: 'Goiabada cascão e mussarela.', opcoes: [{ nome: 'Broto', preco: 32.9 }, { nome: 'Grande', preco: 49.9 }], placeholder: true },
          { id: 'd-borda', nome: 'Borda recheada', descricao: 'Catupiry ou cheddar, para qualquer pizza grande.', preco: 10, placeholder: true }
        ]
      }
    ]
  },

  pagamentos: ['Pix', 'Cartão de crédito na entrega', 'Cartão de débito na entrega', 'Dinheiro']
};

/* =====================================================================
   A PARTIR DAQUI, CÓDIGO. Não é preciso editar para trocar conteúdo.
   ===================================================================== */
(() => {
  'use strict';
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const U = CONFIG.unidades;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ---------- armazenamento seguro ----------
  const store = {
    get(k, d) { try { const v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* modo privado */ } }
  };

  // ---------- utilidades ----------
  const brl = n => n.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  const fone = d => d.length === 11 ? `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}` : `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`;
  const waFone = d => fone(d.replace(/^55/, ''));
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const mapsQuery = u => `${u.endereco.replace('.', '')}, ${u.bairro}, ${CONFIG.marca.cidade} - ${CONFIG.marca.estado}`;
  const rotaUrl = u => `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(mapsQuery(u))}`;
  const embedUrl = u => `https://maps.google.com/maps?q=${encodeURIComponent('Hiran Abiff ' + mapsQuery(u))}&z=16&output=embed`;
  const igUrl = `https://www.instagram.com/${CONFIG.marca.instagram}/`;
  const min = t => { const [h, m] = t.split(':').map(Number); return h * 60 + m; };

  function statusAgora(u) {
    if (!u.horarios.length) return null;
    const d = new Date(); const dia = d.getDay(); const agora = d.getHours() * 60 + d.getMinutes();
    for (const h of u.horarios) {
      if (!h.dias.includes(dia)) continue;
      const a = min(h.abre), f = min(h.fecha);
      if (agora >= a && agora < f) return { aberto: true, texto: `Aberto agora · fecha ${h.fecha}` };
      if (agora < a) return { aberto: false, texto: `Fechado · abre ${h.abre}` };
    }
    return { aberto: false, texto: 'Fechado agora' };
  }
  const horarioTexto = u => u.horarios.length ? u.horarios.map(h => `${h.rotulo}, ${h.abre} às ${h.fecha}`).join(' · ') : 'Horário: consulte pelo WhatsApp';

  // ---------- estado ----------
  let unidade = store.get('ha_unidade', null);
  if (unidade && !U[unidade]) unidade = null;
  let cart = store.get('ha_carrinho', {});

  // índice de itens
  const itens = {};
  CONFIG.cardapio.categorias.forEach(c => c.itens.forEach(i => {
    if (i.opcoes) i.opcoes.forEach(o => { itens[`${i.id}|${o.nome}`] = { nome: `${i.nome} (${o.nome})`, preco: o.preco, cat: c.nome }; });
    else itens[i.id] = { nome: i.nome, preco: i.preco, cat: c.nome };
  }));
  Object.keys(cart).forEach(k => { if (!itens[k] || !(cart[k] > 0)) delete cart[k]; });

  // ---------- marca / logo / selo ----------
  function renderMarca() {
    $$('[data-marca]').forEach(el => {
      el.innerHTML = CONFIG.marca.logo
        ? `<img src="${esc(CONFIG.marca.logo)}" alt="${esc(CONFIG.marca.nomeCompleto)}" width="140" height="48">`
        : `<span class="marca-nome">${esc(CONFIG.marca.nome)}</span><span class="marca-sub">Pizzaria e Esfiharia</span>`;
    });
    // nota no selo do hero (só se houver nota)
    const badge = $('#hero-badge');
    if (badge && U.florida && U.florida.nota) {
      badge.hidden = false;
      badge.innerHTML = estrelas(U.florida.nota.valor) + ' <strong>' + String(U.florida.nota.valor).replace('.', ',') + '</strong> no Google, ' + U.florida.nota.total + ' avaliações (unidade Flórida)';
    }
    // categorias no rodapé
    const rc = $('#rodape-categorias');
    if (rc) rc.innerHTML = CONFIG.cardapio.categorias.map(c => `<a href="#cardapio" data-ir-tab="${esc(c.id)}">${esc(c.nome)}</a>`).join('');
    $$('[data-bio]').forEach(el => { el.textContent = CONFIG.marca.bio; });
    const selo = $('#selo');
    if (selo) { selo.hidden = !CONFIG.selo.ativo; selo.textContent = CONFIG.selo.texto; }
    $$('[data-ig]').forEach(a => { a.href = igUrl; });
    $$('[data-ig-handle]').forEach(el => { el.textContent = '@' + CONFIG.marca.instagram; });
  }

  // ---------- faixa pedido direto ----------
  function renderDireto() {
    const el = $('#direto');
    if (!el) return;
    if (!CONFIG.pedidoDireto.ativo) { el.hidden = true; return; }
    $('#direto-titulo').textContent = CONFIG.pedidoDireto.percentual
      ? `Até ${CONFIG.pedidoDireto.percentual}% mais barato que no aplicativo`
      : CONFIG.pedidoDireto.titulo;
    $('#direto-texto').textContent = CONFIG.pedidoDireto.texto;
  }

  // ---------- seletor de unidade (hero e diálogo) ----------
  function cardUnidade(u) {
    const st = statusAgora(u);
    const sel = unidade === u.id;
    return `
      ${u.foto ? `<img class="uc-foto" src="${esc(u.foto)}" srcset="${esc(u.foto)} 640w, ${esc(u.foto.replace('-sm.webp', '.webp'))} 1200w" sizes="(min-width: 768px) 50vw, 100vw" alt="" loading="eager" decoding="async" width="640" height="427">` : ''}
      <span class="uc-corpo">
        <span class="uc-nome">${esc(u.nome)}</span>
        <span class="uc-end">${esc(u.endereco)}, ${esc(u.bairro)}</span>
        <span class="uc-meta">${u.nova ? '<span class="tag-nova">Unidade nova</span>' : ''}${st ? `<span class="uc-st ${st.aberto ? 'is-open' : ''}">${esc(st.texto)}</span>` : ''}<span>Entrega em ${esc(u.tempoEntrega)}</span></span>
        <span class="uc-cta">${sel ? 'Unidade escolhida' : 'Pedir desta unidade'}</span>
      </span>`;
  }
  function renderSeletores() {
    $$('[data-seletor]').forEach(box => {
      box.innerHTML = Object.values(U).map(u => `
        <button type="button" class="unit-card" data-escolher="${u.id}" aria-pressed="${unidade === u.id}">${cardUnidade(u)}</button>`).join('');
    });
  }
  function escolher(id, origem) {
    unidade = id; store.set('ha_unidade', id);
    atualizarUnidade();
    const dlg = $('#dlg-unidade');
    if (dlg && dlg.open) dlg.close();
    if (origem === 'hero') document.getElementById('cardapio').scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
    if (pendente) { const f = pendente; pendente = null; f(); }
  }
  let pendente = null;
  function exigirUnidade(depois) {
    if (unidade) return depois();
    pendente = depois;
    abrirDialogo($('#dlg-unidade'));
  }

  function atualizarUnidade() {
    renderSeletores();
    const u = unidade ? U[unidade] : null;
    $$('[data-unidade-nome]').forEach(el => { el.textContent = u ? u.nome : 'Escolher unidade'; });
    $('#hdr-unidade').setAttribute('aria-label', u ? `Unidade selecionada: ${u.nome}. Trocar unidade` : 'Escolher unidade');
    // botões de pedido
    $$('[data-wa]').forEach(a => {
      if (u) { a.href = `https://wa.me/${u.whatsapp}?text=${encodeURIComponent(`Olá! Vim pelo site e quero fazer um pedido na unidade ${u.nome}.`)}`; a.removeAttribute('aria-disabled'); }
      else { a.href = '#inicio'; }
    });
    // opções secundárias
    const sec = $('#pedido-secundario');
    if (sec) {
      if (!u) sec.innerHTML = '';
      else if (u.ifood) sec.innerHTML = `Prefere app? <a href="${esc(u.ifood)}" target="_blank" rel="noopener">Pedir pelo iFood</a>`;
      else if (u.sistemaPedidos) sec.innerHTML = `Ou <a href="${esc(u.sistemaPedidos)}" target="_blank" rel="noopener">peça pelo nosso sistema online</a>`;
      else sec.innerHTML = '';
    }
    // tempo estimado no cardápio
    const t = $('#tempo-unidade');
    if (t) t.textContent = u ? `Unidade ${u.nome}: entrega em ${u.tempoEntrega}` : 'Escolha a unidade para ver o tempo de entrega';
    $$('[data-tempo]').forEach(el => { el.textContent = `Em ${(u || U.florida).tempoEntrega}`; });
    const tf = $('[data-topbar-fone]');
    if (tf) tf.textContent = u ? `WhatsApp ${u.nome} ${waFone(u.whatsapp)}` : Object.values(U).map(x => `${x.nome} ${waFone(x.whatsapp)}`).join(' · ');
    // diálogo do pedido
    $$('input[name="unidade"]').forEach(r => { r.checked = r.value === unidade; });
    atualizarPico();
  }

  function atualizarPico() {
    const h = new Date().getHours();
    $$('[data-pico]').forEach(el => {
      el.textContent = CONFIG.pico.texto;
      el.classList.toggle('is-agora', h >= CONFIG.pico.aPartirDas - 1);
    });
  }

  // ---------- cardápio ----------
  function renderCardapio() {
    const tabs = $('#menu-tabs'), panels = $('#menu-panels');
    const temExemplo = CONFIG.cardapio.categorias.some(c => c.itens.some(i => i.placeholder));
    const aviso = $('#menu-aviso');
    if (aviso) { aviso.hidden = !temExemplo; aviso.textContent = CONFIG.cardapio.aviso; }
    tabs.innerHTML = CONFIG.cardapio.categorias.map((c, i) => `
      <button role="tab" id="tab-${c.id}" aria-controls="painel-${c.id}" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}">${esc(c.nome)}</button>`).join('');
    panels.innerHTML = CONFIG.cardapio.categorias.map((c, i) => `
      <div role="tabpanel" id="painel-${c.id}" aria-labelledby="tab-${c.id}" class="menu-panel ${c.foto ? 'has-foto' : ''}" ${i === 0 ? '' : 'hidden'} tabindex="0">
        <ul class="menu-list">
          ${c.itens.map(it => `
            <li class="menu-item">
              <div class="mi-line">
                <h3 class="mi-nome">${esc(it.nome)}</h3>
                <span class="mi-dots" aria-hidden="true"></span>
                <span class="mi-preco">${it.opcoes ? it.opcoes.map(o => `<span>${esc(o.nome)} ${brl(o.preco)}</span>`).join('') : brl(it.preco)}</span>
              </div>
              <p class="mi-desc">${esc(it.descricao)}</p>
              <div class="mi-add">
                ${(it.opcoes || [null]).map(o => {
                  const k = o ? `${it.id}|${o.nome}` : it.id;
                  return `<button type="button" class="btn-add" data-add="${esc(k)}" aria-label="Adicionar ${esc(it.nome)}${o ? ' ' + esc(o.nome) : ''} ao pedido">
                    <svg class="ic" aria-hidden="true"><use href="#ic-mais"/></svg>${o ? esc(o.nome) : 'Adicionar'}</button>`;
                }).join('')}
              </div>
            </li>`).join('')}
        </ul>
        ${c.foto ? `<figure class="menu-foto"><img src="${esc(c.foto)}" srcset="${esc(c.foto.replace(".webp", "-sm.webp"))} 640w, ${esc(c.foto)} 1000w" sizes="(min-width: 1024px) 26vw, (min-width: 768px) 38vw, 100vw" alt="${esc(c.fotoAlt)}" loading="lazy" decoding="async" width="900" height="1100"></figure>` : ''}
      </div>`).join('');

    const btns = $$('[role="tab"]', tabs);
    const ativar = (b, foco) => {
      btns.forEach(x => { const on = x === b; x.setAttribute('aria-selected', on); x.tabIndex = on ? 0 : -1; $('#' + x.getAttribute('aria-controls')).hidden = !on; });
      if (foco) b.focus();
    };
    btns.forEach((b, i) => {
      b.addEventListener('click', () => ativar(b));
      b.addEventListener('keydown', e => {
        let n = null;
        if (e.key === 'ArrowRight') n = btns[(i + 1) % btns.length];
        if (e.key === 'ArrowLeft') n = btns[(i - 1 + btns.length) % btns.length];
        if (e.key === 'Home') n = btns[0];
        if (e.key === 'End') n = btns[btns.length - 1];
        if (n) { e.preventDefault(); ativar(n, true); }
      });
    });
  }

  // ---------- carrinho ----------
  const totalQtd = () => Object.values(cart).reduce((a, b) => a + b, 0);
  const totalValor = () => Object.entries(cart).reduce((a, [k, q]) => a + itens[k].preco * q, 0);

  function add(k, q = 1) {
    cart[k] = Math.max(0, (cart[k] || 0) + q);
    if (!cart[k]) delete cart[k];
    store.set('ha_carrinho', cart);
    renderCarrinho(true);
  }

  function linhasCarrinho() {
    const ks = Object.keys(cart);
    if (!ks.length) return '<p class="cart-vazio">Nenhum item ainda. Use os botões do cardápio para adicionar.</p>';
    return `<ul class="cart-lista">${ks.map(k => `
      <li>
        <span class="cl-nome">${esc(itens[k].nome)}<small>${brl(itens[k].preco)} cada</small></span>
        <span class="qty">
          <button type="button" data-qtd="${esc(k)}" data-d="-1" aria-label="Remover um ${esc(itens[k].nome)}"><svg class="ic" aria-hidden="true"><use href="#ic-menos"/></svg></button>
          <output aria-live="polite">${cart[k]}</output>
          <button type="button" data-qtd="${esc(k)}" data-d="1" aria-label="Adicionar mais um ${esc(itens[k].nome)}"><svg class="ic" aria-hidden="true"><use href="#ic-mais"/></svg></button>
        </span>
        <span class="cl-sub">${brl(itens[k].preco * cart[k])}</span>
      </li>`).join('')}</ul>`;
  }

  function renderCarrinho(bump) {
    const q = totalQtd(), v = totalValor();
    $$('[data-cart-qtd]').forEach(el => { el.textContent = q; });
    $$('[data-cart-total]').forEach(el => { el.textContent = brl(v); });
    $$('[data-cart-linhas]').forEach(el => { el.innerHTML = linhasCarrinho(); });
    $$('[data-cart-send]').forEach(b => { b.disabled = q === 0; });
    const bar = $('#cart-bar');
    bar.classList.toggle('is-up', q > 0);
    bar.setAttribute('aria-hidden', q > 0 ? 'false' : 'true');
    $$('a,button', bar).forEach(b => { b.tabIndex = q > 0 ? 0 : -1; });
    document.body.classList.toggle('has-cart', q > 0);
    if (bump && !reduce) {
      $$('[data-bump]').forEach(el => { el.classList.remove('bump'); void el.offsetWidth; el.classList.add('bump'); });
    }
    const st = $('#cart-status');
    if (st && bump) st.textContent = `${q} ${q === 1 ? 'item' : 'itens'} no pedido, total ${brl(v)}`;
  }

  // ---------- diálogos ----------
  let ultimoFoco = null;
  function abrirDialogo(d) {
    ultimoFoco = document.activeElement;
    if (typeof d.showModal === 'function') d.showModal(); else d.setAttribute('open', '');
    document.documentElement.classList.add('no-scroll');
  }
  document.addEventListener('close', e => {
    if (e.target.tagName === 'DIALOG') {
      document.documentElement.classList.remove('no-scroll');
      if (ultimoFoco && ultimoFoco.focus) ultimoFoco.focus();
    }
  }, true);
  $$('dialog').forEach(d => {
    d.addEventListener('click', e => { if (e.target === d) d.close(); });
  });

  // ---------- envio do pedido ----------
  function abrirPedido() {
    renderCarrinho();
    $$('input[name="unidade"]').forEach(r => { r.checked = r.value === unidade; });
    alternarEntrega();
    abrirDialogo($('#dlg-pedido'));
  }
  function alternarEntrega() {
    const f = $('#form-pedido');
    const tipo = f.tipo.value;
    $('#campos-entrega').hidden = tipo !== 'entrega';
    $('#info-retirada').hidden = tipo !== 'retirada';
    const u = unidade ? U[unidade] : null;
    $('#info-retirada').innerHTML = u ? `Retire na unidade ${esc(u.nome)}: ${esc(u.endereco)}, ${esc(u.bairro)}. <a href="${rotaUrl(u)}" target="_blank" rel="noopener">Como chegar</a>` : 'Escolha a unidade acima.';
    $('#campo-troco').hidden = f.pagamento.value !== 'Dinheiro';
  }
  function erro(campo, msg) {
    const box = $(`#erro-${campo}`);
    if (box) box.textContent = msg || '';
    const inp = $(`[name="${campo}"]`, $('#form-pedido'));
    if (inp && inp.setAttribute) { if (msg) inp.setAttribute('aria-invalid', 'true'); else inp.removeAttribute('aria-invalid'); }
    return !msg;
  }
  function enviarPedido(e) {
    e.preventDefault();
    const f = e.target;
    const val = n => (f[n] && f[n].value ? f[n].value.trim() : '');
    let ok = true;
    const uSel = val('unidade');
    ok = erro('unidade', uSel ? '' : 'Escolha a unidade que vai preparar o pedido.') && ok;
    ok = erro('nome', val('nome') ? '' : 'Digite seu nome.') && ok;
    const tipo = val('tipo');
    ok = erro('tipo', tipo ? '' : 'Escolha entrega ou retirada.') && ok;
    if (tipo === 'entrega') {
      ok = erro('endereco', val('endereco') ? '' : 'Digite rua e número para a entrega.') && ok;
      ok = erro('bairro', val('bairro') ? '' : 'Digite o bairro.') && ok;
    } else { erro('endereco'); erro('bairro'); }
    ok = erro('pagamento', val('pagamento') ? '' : 'Escolha a forma de pagamento.') && ok;
    if (!totalQtd()) ok = false;
    if (!ok) { const inv = $('[aria-invalid="true"]', f); if (inv) inv.focus(); return; }

    if (uSel !== unidade) { unidade = uSel; store.set('ha_unidade', uSel); atualizarUnidade(); }
    const u = U[uSel];
    const L = [];
    L.push(`*Pedido pelo site · ${CONFIG.marca.nome} ${u.nome}*`, '');
    Object.keys(cart).forEach(k => L.push(`${cart[k]}x ${itens[k].nome} · ${brl(itens[k].preco * cart[k])}`));
    L.push('', `*Total dos itens: ${brl(totalValor())}*`);
    if (tipo === 'entrega') L.push('(taxa de entrega a confirmar)');
    L.push('', `*Nome:* ${val('nome')}`);
    if (tipo === 'entrega') {
      L.push('*Entrega*', `Endereço: ${val('endereco')}`, `Bairro: ${val('bairro')}`);
      if (val('referencia')) L.push(`Referência: ${val('referencia')}`);
    } else L.push(`*Retirada* na unidade ${u.nome}`);
    L.push(`*Pagamento:* ${val('pagamento')}${val('pagamento') === 'Dinheiro' && val('troco') ? ` (troco para ${val('troco')})` : ''}`);
    if (val('obs')) L.push(`*Observações:* ${val('obs')}`);
    const url = `https://wa.me/${u.whatsapp}?text=${encodeURIComponent(L.join('\n'))}`;
    window.open(url, '_blank', 'noopener');
    $('#pedido-ok').hidden = false;
    $('#pedido-ok-link').href = url;
  }

  // ---------- unidades ----------
  function estrelas(v) {
    // estrelas em CSS: camada cheia recortada pela nota
    const pct = Math.max(0, Math.min(100, (v / 5) * 100));
    const cinco = '<svg class="ic" aria-hidden="true"><use href="#ic-estrela"/></svg>'.repeat(5);
    return `<span class="stars" aria-hidden="true"><span class="stars-base">${cinco}</span><span class="stars-cheia" style="width:${pct}%">${cinco}</span></span>`;
  }
  function renderUnidades() {
    const box = $('#lista-unidades');
    box.innerHTML = Object.values(U).map(u => {
      const st = statusAgora(u);
      return `
      <article class="unidade" id="unidade-${u.id}" aria-labelledby="un-${u.id}" data-reveal>
        <div class="un-mapa">
          <iframe title="Mapa da unidade ${esc(u.nome)}" data-src="${embedUrl(u)}" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
        </div>
        <div class="un-info">
          <div class="un-cab">
            <h3 id="un-${u.id}" class="un-nome">${esc(u.nome)}</h3>
            ${u.nova ? '<span class="tag-nova">Unidade nova</span>' : ''}
          </div>
          <p class="un-so">Só entrega e retirada. Sem mesas no local.</p>
          <ul class="un-dados">
            <li><svg class="ic" aria-hidden="true"><use href="#ic-pin"/></svg><span>${esc(u.endereco)}<br>${esc(u.bairro)}, ${esc(CONFIG.marca.cidade)} - ${esc(CONFIG.marca.estado)}</span></li>
            <li><svg class="ic" aria-hidden="true"><use href="#ic-relogio"/></svg><span>${esc(horarioTexto(u))}${st ? `<br><span class="uc-st ${st.aberto ? 'is-open' : ''}">${esc(st.texto)}</span>` : ''}</span></li>
            <li><svg class="ic" aria-hidden="true"><use href="#ic-moto"/></svg><span>Entrega em ${esc(u.tempoEntrega)}</span></li>
            <li><svg class="ic" aria-hidden="true"><use href="#ic-chat"/></svg><span><a href="https://wa.me/${u.whatsapp}">WhatsApp ${waFone(u.whatsapp)}</a></span></li>
            <li><svg class="ic" aria-hidden="true"><use href="#ic-fone"/></svg><span><a href="tel:+55${u.telefone}">Telefone ${fone(u.telefone)}</a></span></li>
          </ul>
          ${u.nota ? `<p class="un-nota">${estrelas(u.nota.valor)} <strong>${String(u.nota.valor).replace('.', ',')}</strong> no Google, ${u.nota.total} avaliações</p>` : ''}
          <p class="un-seo">${esc(u.textoSeo)}</p>
          <div class="un-acoes">
            <button type="button" class="btn btn-primario" data-escolher="${u.id}" data-ir-cardapio>Pedir na ${esc(u.nome)}</button>
            <a class="btn btn-linha" href="${rotaUrl(u)}" target="_blank" rel="noopener">Como chegar</a>
          </div>
          ${u.ifood ? `<p class="un-link">Também no app: <a href="${esc(u.ifood)}" target="_blank" rel="noopener">iFood</a></p>` : ''}
          ${u.sistemaPedidos ? `<p class="un-link">Ou peça pelo <a href="${esc(u.sistemaPedidos)}" target="_blank" rel="noopener">sistema de pedidos online</a></p>` : ''}
          ${u.fichaGoogle && !u.nota ? `<p class="un-link"><a href="${esc(u.fichaGoogle)}" target="_blank" rel="noopener">Ver no Google</a></p>` : ''}
        </div>
      </article>`;
    }).join('');
    // carrega mapas só quando chegam perto da tela
    const frames = $$('iframe[data-src]', box);
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.src = en.target.dataset.src; io.unobserve(en.target); } }), { rootMargin: '300px' });
      frames.forEach(f => io.observe(f));
    } else frames.forEach(f => { f.src = f.dataset.src; });
  }

  // ---------- avaliações ----------
  function renderAvaliacoes() {
    const u = U.florida;
    const el = $('#avaliacao');
    if (!u.nota) { $('#avaliacoes').hidden = true; return; }
    el.innerHTML = `
      <p class="av-nota"><span class="av-num">${String(u.nota.valor).replace('.', ',')}</span><span class="av-de">de 5</span></p>
      <div class="av-info">
        ${estrelas(u.nota.valor)}
        <p>Nota da unidade Flórida no Google, com <strong>${u.nota.total} avaliações</strong> de clientes.</p>
        <a class="link-seta" href="${esc(u.fichaGoogle)}" target="_blank" rel="noopener">Ver avaliações no Google<svg class="ic" aria-hidden="true"><use href="#ic-seta"/></svg></a>
      </div>`;
  }

  // ---------- rodapé ----------
  function renderRodape() {
    $('#rodape-unidades').innerHTML = Object.values(U).map(u => `
      <div class="rod-col">
        <h3>Unidade ${esc(u.nome)}</h3>
        <p class="rod-item"><svg class="ic" aria-hidden="true"><use href="#ic-pin"/></svg><span>${esc(u.endereco)}, ${esc(u.bairro)}<br>${esc(CONFIG.marca.cidade)} - ${esc(CONFIG.marca.estado)}</span></p>
        <p class="rod-item"><svg class="ic" aria-hidden="true"><use href="#ic-relogio"/></svg><span>${esc(horarioTexto(u))}</span></p>
        <p class="rod-item"><svg class="ic" aria-hidden="true"><use href="#ic-chat"/></svg><a href="https://wa.me/${u.whatsapp}">WhatsApp ${waFone(u.whatsapp)}</a></p>
        <p class="rod-item"><svg class="ic" aria-hidden="true"><use href="#ic-seta"/></svg><a href="${rotaUrl(u)}" target="_blank" rel="noopener">Como chegar</a></p>
      </div>`).join('');
    $('#ano').textContent = new Date().getFullYear();
  }

  // ---------- SEO: JSON-LD por unidade ----------
  function jsonLd() {
    const dias = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const graph = Object.values(U).map(u => {
      const o = {
        '@type': 'Restaurant',
        '@id': `${CONFIG.marca.siteUrl}/#unidade-${u.id}`,
        name: `${CONFIG.marca.nomeCompleto} · ${u.nome}`,
        brand: CONFIG.marca.nomeCompleto,
        servesCuisine: ['Pizza', 'Esfiha'],
        priceRange: CONFIG.marca.faixaPreco,
        telephone: `+55${u.telefone}`,
        url: `${CONFIG.marca.siteUrl}/#unidade-${u.id}`,
        image: `${CONFIG.marca.siteUrl}/img/og.jpg`,
        hasMenu: `${CONFIG.marca.siteUrl}/#cardapio`,
        acceptsReservations: false,
        address: { '@type': 'PostalAddress', streetAddress: u.endereco, addressLocality: CONFIG.marca.cidade, addressRegion: CONFIG.marca.estado, addressCountry: 'BR' },
        sameAs: [igUrl].concat(u.fichaGoogle && !u.fichaGoogle.includes('/search/') ? [u.fichaGoogle] : [])
      };
      if (u.horarios.length) o.openingHoursSpecification = u.horarios.map(h => ({ '@type': 'OpeningHoursSpecification', dayOfWeek: h.dias.map(d => dias[d]), opens: h.abre, closes: h.fecha }));
      if (u.nota) o.aggregateRating = { '@type': 'AggregateRating', ratingValue: u.nota.valor, reviewCount: u.nota.total, bestRating: 5 };
      return o;
    });
    const s = document.createElement('script');
    s.type = 'application/ld+json';
    s.textContent = JSON.stringify({ '@context': 'https://schema.org', '@graph': graph });
    document.head.appendChild(s);
  }

  // ---------- animações de entrada ----------
  function revelar() {
    const els = $$('[data-reveal]');
    if (reduce || !('IntersectionObserver' in window)) { els.forEach(e => e.classList.add('in')); return; }
    const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } }), { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    els.forEach(e => io.observe(e));
  }

  // ---------- eventos ----------
  document.addEventListener('click', e => {
    const tabLink = e.target.closest('[data-ir-tab]');
    if (tabLink) { const tb = $('#tab-' + tabLink.dataset.irTab); if (tb) tb.click(); }
    const t = e.target.closest('[data-escolher],[data-add],[data-qtd],[data-abrir-pedido],[data-trocar-unidade],[data-wa],[data-fechar]');
    if (!t) return;
    if (t.matches('[data-escolher]')) {
      const fromHero = !!t.closest('.hero') || t.hasAttribute('data-ir-cardapio');
      escolher(t.dataset.escolher, fromHero ? 'hero' : 'dlg');
    } else if (t.matches('[data-add]')) add(t.dataset.add, 1);
    else if (t.matches('[data-qtd]')) add(t.dataset.qtd, Number(t.dataset.d));
    else if (t.matches('[data-abrir-pedido]')) { e.preventDefault(); const d = $('#dlg-pedido'); if (d.open) return; abrirPedido(); }
    else if (t.matches('[data-trocar-unidade]')) { e.preventDefault(); abrirDialogo($('#dlg-unidade')); }
    else if (t.matches('[data-fechar]')) { t.closest('dialog').close(); }
    else if (t.matches('[data-wa]') && !unidade) { e.preventDefault(); exigirUnidade(() => { const a = t; window.open(a.href, '_blank', 'noopener'); }); }
  });
  const form = $('#form-pedido');
  form.addEventListener('change', e => {
    alternarEntrega();
    if (e.target.name === 'unidade') { unidade = e.target.value; store.set('ha_unidade', unidade); atualizarUnidade(); alternarEntrega(); erro('unidade'); }
    if (e.target.name) erro(e.target.name);
  });
  form.addEventListener('submit', enviarPedido);
  $('#pedido-unidades').innerHTML = Object.values(U).map(u => `
    <label class="chip"><input type="radio" name="unidade" value="${u.id}"><span>${esc(u.nome)}</span></label>`).join('');
  $('#f-pag').insertAdjacentHTML('beforeend', CONFIG.pagamentos.map(p => `<option value="${esc(p)}">${esc(p)}</option>`).join(''));

  // cabeçalho com sombra ao rolar
  const hdr = $('.hdr');
  const onScroll = () => hdr.classList.toggle('is-scrolled', window.scrollY > 8);
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();

  // menu destaca a seção visível
  const navLinks = $$('.hdr-nav a');
  if ('IntersectionObserver' in window) {
    const spy = new IntersectionObserver(es => es.forEach(en => {
      if (!en.isIntersecting) return;
      navLinks.forEach(a => { if (a.getAttribute('href') === '#' + (en.target.classList.contains('hero') ? 'inicio' : en.target.id)) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); });
    }), { rootMargin: '-45% 0px -50% 0px' });
    const hero = $('.hero'); if (hero) { hero.id = hero.id || 'topo'; }
    ['cardapio', 'como-pedir', 'galeria', 'unidades', 'avaliacoes'].forEach(id => { const el = document.getElementById(id); if (el) spy.observe(el); });
    if (hero) spy.observe(hero);
  }

  // ---------- início ----------
  renderMarca(); renderDireto(); renderCardapio(); renderUnidades(); renderAvaliacoes(); renderRodape();
  atualizarUnidade(); renderCarrinho(); jsonLd(); revelar();
  setInterval(() => { atualizarPico(); }, 60000);
})();
