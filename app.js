/* App Salão — gestão de agenda, clientes, serviços, equipe e caixa.
   Dados salvos no navegador (localStorage). Sem dependências. */
'use strict';

// ---------- Armazenamento ----------
const KEY = 'salao-dados-v1';
const DEFAULT = {
  config: { nome: 'Meu Salão', abre: '08:00', fecha: '20:00' },
  clientes: [],
  servicos: [
    { id: 's1', nome: 'Corte feminino', preco: 80, duracao: 60 },
    { id: 's2', nome: 'Corte masculino', preco: 45, duracao: 30 },
    { id: 's3', nome: 'Escova', preco: 50, duracao: 45 },
    { id: 's4', nome: 'Coloração', preco: 150, duracao: 120 },
    { id: 's5', nome: 'Manicure', preco: 35, duracao: 45 },
    { id: 's6', nome: 'Pedicure', preco: 40, duracao: 45 },
  ],
  equipe: [{ id: 'p1', nome: 'Profissional 1', comissao: 40 }],
  agendamentos: [],
  despesas: [],
};

let db = load();
function load() {
  try {
    const d = JSON.parse(localStorage.getItem(KEY));
    if (d) return { ...structuredClone(DEFAULT), ...d };
  } catch (e) { /* ignora dados corrompidos */ }
  return structuredClone(DEFAULT);
}
function save() { localStorage.setItem(KEY, JSON.stringify(db)); }
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);

// ---------- Utilidades ----------
const $ = (s, el = document) => el.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const brl = v => (Number(v) || 0).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
const hoje = () => isoDate(new Date());
function isoDate(d) { return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; }
function addDays(iso, n) { const d = new Date(iso + 'T12:00'); d.setDate(d.getDate() + n); return isoDate(d); }
function fmtData(iso) { return new Date(iso + 'T12:00').toLocaleDateString('pt-BR', { weekday: 'long', day: '2-digit', month: 'long' }); }
function fmtCurta(iso) { return iso.split('-').reverse().join('/'); }
const toMin = h => { const [a, b] = h.split(':').map(Number); return a * 60 + b; };
const toHora = m => `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;
const byId = (arr, id) => db[arr].find(x => x.id === id);
const soDigitos = s => String(s || '').replace(/\D/g, '');
function waLink(tel, msg) {
  let n = soDigitos(tel);
  if (!n) return '';
  if (n.length <= 11) n = '55' + n;
  return `https://wa.me/${n}?text=${encodeURIComponent(msg)}`;
}
function toast(msg) {
  const t = $('#toast'); t.textContent = msg; t.classList.add('show');
  clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove('show'), 2200);
}
const STATUS = { agendado: 'Agendado', concluido: 'Concluído', cancelado: 'Cancelado', faltou: 'Faltou' };

// ---------- Modal ----------
const modal = $('#modal'), form = $('#modalForm');
function abrirModal(html, onSubmit, onRender) {
  form.innerHTML = html;
  form.onsubmit = e => {
    const btn = e.submitter;
    if (btn && btn.value === 'cancel') return;
    e.preventDefault();
    const r = onSubmit(new FormData(form), btn?.value);
    if (r !== false) { modal.close(); save(); render(); }
  };
  onRender?.();
  modal.showModal();
}
const opts = (arr, sel, label = x => x.nome) => arr.map(x => `<option value="${x.id}" ${x.id === sel ? 'selected' : ''}>${esc(label(x))}</option>`).join('');

// ---------- Navegação ----------
let aba = 'agenda';
let diaAgenda = hoje();
let filtroProf = '';
document.querySelectorAll('.tabs button').forEach(b => b.onclick = () => {
  aba = b.dataset.tab;
  document.querySelectorAll('.tabs button').forEach(x => x.classList.toggle('active', x === b));
  render();
});

function render() {
  $('#salonName').textContent = db.config.nome;
  document.title = db.config.nome;
  const v = $('#view');
  ({ agenda: renderAgenda, clientes: renderClientes, servicos: renderServicos, equipe: renderEquipe, caixa: renderCaixa, config: renderConfig })[aba](v);
}

// ---------- Agenda ----------
function renderAgenda(v) {
  const ags = db.agendamentos
    .filter(a => a.data === diaAgenda && (!filtroProf || a.profId === filtroProf))
    .sort((a, b) => a.hora.localeCompare(b.hora));
  const ativos = ags.filter(a => a.status !== 'cancelado');
  const previsto = ativos.reduce((s, a) => s + Number(a.valor || 0), 0);
  v.innerHTML = `
    <div class="daynav">
      <button class="btn sec sm" id="prev">◀</button>
      <input type="date" id="dia" value="${diaAgenda}">
      <button class="btn sec sm" id="next">▶</button>
      <button class="btn sec sm" id="hoje">Hoje</button>
    </div>
    <div class="row spread" style="margin-bottom:12px">
      <div><b>${fmtData(diaAgenda).replace(/^./, c => c.toUpperCase())}</b>
        <div class="sub" style="color:var(--mut);font-size:.85rem">${ativos.length} atendimento(s) · ${brl(previsto)}</div></div>
      <button class="btn" id="novo">+ Agendar</button>
    </div>
    ${db.equipe.length > 1 ? `<select id="fprof" style="margin-bottom:12px"><option value="">Toda a equipe</option>${opts(db.equipe, filtroProf)}</select>` : ''}
    ${ags.length ? ags.map(cardAg).join('') : '<div class="empty">Nenhum agendamento neste dia.</div>'}
  `;
  $('#prev').onclick = () => { diaAgenda = addDays(diaAgenda, -1); render(); };
  $('#next').onclick = () => { diaAgenda = addDays(diaAgenda, 1); render(); };
  $('#hoje').onclick = () => { diaAgenda = hoje(); render(); };
  $('#dia').onchange = e => { if (e.target.value) { diaAgenda = e.target.value; render(); } };
  $('#novo').onclick = () => formAgendamento();
  const fp = $('#fprof'); if (fp) fp.onchange = e => { filtroProf = e.target.value; render(); };
  v.querySelectorAll('[data-ag]').forEach(el => el.onclick = () => formAgendamento(byId('agendamentos', el.dataset.ag)));
}

function cardAg(a) {
  const c = byId('clientes', a.clienteId), s = byId('servicos', a.servicoId), p = byId('equipe', a.profId);
  const fim = toHora(toMin(a.hora) + Number(a.duracao || s?.duracao || 30));
  return `<div class="card" data-ag="${a.id}" style="cursor:pointer">
    <div class="row spread">
      <div class="row"><span class="time">${a.hora}</span>
        <div><div class="title">${esc(c?.nome || 'Cliente removido')}</div>
        <div class="sub">${esc(s?.nome || 'Serviço')} · ${esc(p?.nome || '—')} · até ${fim}</div></div></div>
      <div style="text-align:right"><span class="badge ${a.status}">${STATUS[a.status]}</span>
        <div class="sub">${brl(a.valor)}</div></div>
    </div></div>`;
}

function conflito(a) {
  const ini = toMin(a.hora), fim = ini + Number(a.duracao);
  return db.agendamentos.find(b => b.id !== a.id && b.data === a.data && b.profId === a.profId && b.status !== 'cancelado'
    && ini < toMin(b.hora) + Number(b.duracao) && toMin(b.hora) < fim);
}

function formAgendamento(a) {
  if (!db.servicos.length || !db.equipe.length) { toast('Cadastre ao menos um serviço e um profissional.'); return; }
  const novo = !a;
  a = a || { id: uid(), data: diaAgenda, hora: '09:00', clienteId: '', servicoId: db.servicos[0].id,
    profId: filtroProf || db.equipe[0].id, status: 'agendado', obs: '', pagamento: '' };
  const s0 = byId('servicos', a.servicoId);
  const valor = a.valor ?? s0?.preco ?? 0, dur = a.duracao ?? s0?.duracao ?? 30;
  const c = byId('clientes', a.clienteId);
  abrirModal(`
    <h2>${novo ? 'Novo agendamento' : 'Agendamento'}</h2>
    <label>Cliente</label>
    <input name="cliente" list="lcli" value="${esc(c?.nome || '')}" placeholder="Nome (novo ou existente)" required autocomplete="off">
    <datalist id="lcli">${db.clientes.map(x => `<option value="${esc(x.nome)}">`).join('')}</datalist>
    <label>Telefone (para cliente novo)</label><input name="tel" type="tel" value="${esc(c?.tel || '')}" placeholder="(62) 99999-9999">
    <label>Serviço</label><select name="servicoId" id="fsrv">${opts(db.servicos, a.servicoId, x => `${x.nome} — ${brl(x.preco)}`)}</select>
    <label>Profissional</label><select name="profId">${opts(db.equipe, a.profId)}</select>
    <div class="row"><div style="flex:1"><label>Data</label><input type="date" name="data" value="${a.data}" required></div>
      <div style="flex:1"><label>Hora</label><input type="time" name="hora" value="${a.hora}" step="300" required></div></div>
    <div class="row"><div style="flex:1"><label>Duração (min)</label><input type="number" name="duracao" id="fdur" value="${dur}" min="5" step="5"></div>
      <div style="flex:1"><label>Valor (R$)</label><input type="number" name="valor" id="fval" value="${valor}" min="0" step="0.01"></div></div>
    <label>Status</label><select name="status">${Object.entries(STATUS).map(([k, l]) => `<option value="${k}" ${k === a.status ? 'selected' : ''}>${l}</option>`).join('')}</select>
    <label>Forma de pagamento</label><select name="pagamento">${['', 'Dinheiro', 'Pix', 'Débito', 'Crédito'].map(p => `<option ${p === a.pagamento ? 'selected' : ''} value="${p}">${p || '—'}</option>`).join('')}</select>
    <label>Observações</label><textarea name="obs" rows="2">${esc(a.obs)}</textarea>
    <div id="aviso"></div>
    <div class="actions">
      ${novo ? '' : '<button class="btn bad sm" value="del" formnovalidate>Excluir</button>'}
      ${novo ? '' : '<button class="btn sec sm" value="wa" formnovalidate>WhatsApp</button>'}
      ${novo ? '' : '<button class="btn ok sm" value="done" formnovalidate>Concluir</button>'}
      <button class="btn ghost" value="cancel" formnovalidate>Fechar</button>
      <button class="btn" value="save">Salvar</button>
    </div>`, (fd, acao) => {
    if (acao === 'del') {
      if (!confirm('Excluir este agendamento?')) return false;
      db.agendamentos = db.agendamentos.filter(x => x.id !== a.id); toast('Agendamento excluído'); return;
    }
    if (acao === 'wa') {
      const cli = byId('clientes', a.clienteId), srv = byId('servicos', a.servicoId);
      const link = waLink(cli?.tel, `Olá, ${cli?.nome?.split(' ')[0] || ''}! Confirmando seu horário no ${db.config.nome}: ${srv?.nome || ''} em ${fmtCurta(a.data)} às ${a.hora}. Podemos confirmar?`);
      if (!link) { toast('Cliente sem telefone'); return false; }
      window.open(link, '_blank'); return false;
    }
    const nome = fd.get('cliente').trim();
    let cli = db.clientes.find(x => x.nome.toLowerCase() === nome.toLowerCase());
    if (!cli) { cli = { id: uid(), nome, tel: fd.get('tel'), nasc: '', obs: '' }; db.clientes.push(cli); }
    else if (fd.get('tel') && !cli.tel) cli.tel = fd.get('tel');
    const dados = { ...a, clienteId: cli.id, servicoId: fd.get('servicoId'), profId: fd.get('profId'), data: fd.get('data'),
      hora: fd.get('hora'), duracao: Number(fd.get('duracao')) || 30, valor: Number(fd.get('valor')) || 0,
      status: acao === 'done' ? 'concluido' : fd.get('status'), pagamento: fd.get('pagamento'), obs: fd.get('obs') };
    const cf = conflito(dados);
    if (cf && dados.status !== 'cancelado' && !confirm(`Conflito: ${byId('equipe', dados.profId)?.nome} já tem atendimento às ${cf.hora}. Salvar mesmo assim?`)) return false;
    const i = db.agendamentos.findIndex(x => x.id === a.id);
    if (i >= 0) db.agendamentos[i] = dados; else db.agendamentos.push(dados);
    diaAgenda = dados.data;
    toast(acao === 'done' ? 'Atendimento concluído' : 'Agendamento salvo');
  }, () => {
    $('#fsrv').onchange = e => { const s = byId('servicos', e.target.value); if (s) { $('#fval').value = s.preco; $('#fdur').value = s.duracao; } };
  });
}

// ---------- Clientes ----------
let buscaCli = '';
function renderClientes(v) {
  const q = buscaCli.toLowerCase();
  const lista = db.clientes.filter(c => !q || c.nome.toLowerCase().includes(q) || soDigitos(c.tel).includes(soDigitos(q) || '#'))
    .sort((a, b) => a.nome.localeCompare(b.nome, 'pt-BR'));
  const mes = hoje().slice(5, 7);
  const aniv = db.clientes.filter(c => c.nasc && c.nasc.slice(5, 7) === mes);
  v.innerHTML = `
    <div class="row spread" style="margin-bottom:12px"><h2 style="margin:0">Clientes (${db.clientes.length})</h2>
      <button class="btn" id="novo">+ Cliente</button></div>
    <input class="search" id="busca" placeholder="Buscar por nome ou telefone" value="${esc(buscaCli)}">
    ${aniv.length ? `<div class="card" style="background:var(--pri-l)">🎂 Aniversariantes do mês: ${aniv.map(c => `<b>${esc(c.nome)}</b> (${c.nasc.slice(8)}/${mes})`).join(', ')}</div>` : ''}
    ${lista.map(c => {
      const hist = db.agendamentos.filter(a => a.clienteId === c.id && a.status === 'concluido');
      const ult = hist.map(a => a.data).sort().pop();
      const total = hist.reduce((s, a) => s + Number(a.valor || 0), 0);
      return `<div class="card" data-c="${c.id}" style="cursor:pointer"><div class="row spread">
        <div><div class="title">${esc(c.nome)}</div><div class="sub">${esc(c.tel || 'sem telefone')}${ult ? ` · última visita ${fmtCurta(ult)}` : ''}</div></div>
        <div style="text-align:right"><div class="sub">${hist.length} visita(s)</div><div class="sub">${brl(total)}</div></div></div></div>`;
    }).join('') || '<div class="empty">Nenhum cliente encontrado.</div>'}`;
  const b = $('#busca');
  b.oninput = e => { buscaCli = e.target.value; render(); const n = $('#busca'); n.focus(); n.setSelectionRange(n.value.length, n.value.length); };
  $('#novo').onclick = () => formCliente();
  v.querySelectorAll('[data-c]').forEach(el => el.onclick = () => formCliente(byId('clientes', el.dataset.c)));
}

function formCliente(c) {
  const novo = !c;
  c = c || { id: uid(), nome: '', tel: '', nasc: '', obs: '' };
  const hist = db.agendamentos.filter(a => a.clienteId === c.id).sort((a, b) => (b.data + b.hora).localeCompare(a.data + a.hora)).slice(0, 10);
  abrirModal(`
    <h2>${novo ? 'Novo cliente' : esc(c.nome)}</h2>
    <label>Nome</label><input name="nome" value="${esc(c.nome)}" required>
    <label>Telefone / WhatsApp</label><input name="tel" type="tel" value="${esc(c.tel)}">
    ${c.tel ? `<div style="margin-top:4px"><a class="wa" target="_blank" href="${waLink(c.tel, `Olá, ${c.nome.split(' ')[0]}!`)}">Abrir no WhatsApp ↗</a></div>` : ''}
    <label>Data de nascimento</label><input name="nasc" type="date" value="${esc(c.nasc)}">
    <label>Observações (alergias, preferências, fórmula de cor...)</label><textarea name="obs" rows="3">${esc(c.obs)}</textarea>
    ${hist.length ? `<label>Histórico recente</label>${hist.map(a => `<div class="sub" style="padding:3px 0">${fmtCurta(a.data)} ${a.hora} — ${esc(byId('servicos', a.servicoId)?.nome || '')} · ${brl(a.valor)} <span class="badge ${a.status}">${STATUS[a.status]}</span></div>`).join('')}` : ''}
    <div class="actions">
      ${novo ? '' : '<button class="btn bad sm" value="del" formnovalidate>Excluir</button>'}
      <button class="btn ghost" value="cancel" formnovalidate>Fechar</button>
      <button class="btn" value="save">Salvar</button>
    </div>`, (fd, acao) => {
    if (acao === 'del') {
      if (!confirm('Excluir cliente? Os agendamentos dele continuam no histórico.')) return false;
      db.clientes = db.clientes.filter(x => x.id !== c.id); return;
    }
    Object.assign(c, { nome: fd.get('nome').trim(), tel: fd.get('tel'), nasc: fd.get('nasc'), obs: fd.get('obs') });
    if (novo) db.clientes.push(c);
    toast('Cliente salvo');
  });
}

// ---------- Serviços ----------
function renderServicos(v) {
  v.innerHTML = `
    <div class="row spread" style="margin-bottom:12px"><h2 style="margin:0">Serviços</h2><button class="btn" id="novo">+ Serviço</button></div>
    ${db.servicos.map(s => `<div class="card" data-s="${s.id}" style="cursor:pointer"><div class="row spread">
      <div><div class="title">${esc(s.nome)}</div><div class="sub">${s.duracao} min</div></div><b>${brl(s.preco)}</b></div></div>`).join('')
      || '<div class="empty">Nenhum serviço cadastrado.</div>'}`;
  $('#novo').onclick = () => formServico();
  v.querySelectorAll('[data-s]').forEach(el => el.onclick = () => formServico(byId('servicos', el.dataset.s)));
}
function formServico(s) {
  const novo = !s; s = s || { id: uid(), nome: '', preco: 0, duracao: 30 };
  abrirModal(`<h2>${novo ? 'Novo serviço' : 'Editar serviço'}</h2>
    <label>Nome</label><input name="nome" value="${esc(s.nome)}" required>
    <div class="row"><div style="flex:1"><label>Preço (R$)</label><input name="preco" type="number" step="0.01" min="0" value="${s.preco}"></div>
    <div style="flex:1"><label>Duração (min)</label><input name="duracao" type="number" step="5" min="5" value="${s.duracao}"></div></div>
    <div class="actions">${novo ? '' : '<button class="btn bad sm" value="del" formnovalidate>Excluir</button>'}
      <button class="btn ghost" value="cancel" formnovalidate>Fechar</button><button class="btn" value="save">Salvar</button></div>`, (fd, acao) => {
    if (acao === 'del') { if (!confirm('Excluir serviço?')) return false; db.servicos = db.servicos.filter(x => x.id !== s.id); return; }
    Object.assign(s, { nome: fd.get('nome').trim(), preco: Number(fd.get('preco')) || 0, duracao: Number(fd.get('duracao')) || 30 });
    if (novo) db.servicos.push(s); toast('Serviço salvo');
  });
}

// ---------- Equipe ----------
function renderEquipe(v) {
  v.innerHTML = `
    <div class="row spread" style="margin-bottom:12px"><h2 style="margin:0">Equipe</h2><button class="btn" id="novo">+ Profissional</button></div>
    ${db.equipe.map(p => `<div class="card" data-p="${p.id}" style="cursor:pointer"><div class="row spread">
      <div><div class="title">${esc(p.nome)}</div><div class="sub">${esc(p.tel || '')}</div></div><span class="badge">Comissão ${p.comissao}%</span></div></div>`).join('')
      || '<div class="empty">Nenhum profissional cadastrado.</div>'}`;
  $('#novo').onclick = () => formProf();
  v.querySelectorAll('[data-p]').forEach(el => el.onclick = () => formProf(byId('equipe', el.dataset.p)));
}
function formProf(p) {
  const novo = !p; p = p || { id: uid(), nome: '', tel: '', comissao: 40 };
  abrirModal(`<h2>${novo ? 'Novo profissional' : 'Editar profissional'}</h2>
    <label>Nome</label><input name="nome" value="${esc(p.nome)}" required>
    <label>Telefone</label><input name="tel" type="tel" value="${esc(p.tel || '')}">
    <label>Comissão (%)</label><input name="comissao" type="number" min="0" max="100" step="1" value="${p.comissao}">
    <div class="actions">${novo ? '' : '<button class="btn bad sm" value="del" formnovalidate>Excluir</button>'}
      <button class="btn ghost" value="cancel" formnovalidate>Fechar</button><button class="btn" value="save">Salvar</button></div>`, (fd, acao) => {
    if (acao === 'del') { if (!confirm('Excluir profissional?')) return false; db.equipe = db.equipe.filter(x => x.id !== p.id); return; }
    Object.assign(p, { nome: fd.get('nome').trim(), tel: fd.get('tel'), comissao: Number(fd.get('comissao')) || 0 });
    if (novo) db.equipe.push(p); toast('Profissional salvo');
  });
}

// ---------- Caixa ----------
let periodo = { de: hoje().slice(0, 8) + '01', ate: hoje() };
function renderCaixa(v) {
  const dentro = d => d >= periodo.de && d <= periodo.ate;
  const feitos = db.agendamentos.filter(a => a.status === 'concluido' && dentro(a.data));
  const desp = db.despesas.filter(d => dentro(d.data)).sort((a, b) => b.data.localeCompare(a.data));
  const receita = feitos.reduce((s, a) => s + Number(a.valor || 0), 0);
  const porProf = db.equipe.map(p => {
    const l = feitos.filter(a => a.profId === p.id);
    const tot = l.reduce((s, a) => s + Number(a.valor || 0), 0);
    return { p, qtd: l.length, tot, com: tot * (Number(p.comissao) || 0) / 100 };
  });
  const comissoes = porProf.reduce((s, x) => s + x.com, 0);
  const totDesp = desp.reduce((s, d) => s + Number(d.valor || 0), 0);
  const porPag = {};
  feitos.forEach(a => { const k = a.pagamento || 'Não informado'; porPag[k] = (porPag[k] || 0) + Number(a.valor || 0); });
  const faltas = db.agendamentos.filter(a => a.status === 'faltou' && dentro(a.data)).length;
  const porSrv = {};
  feitos.forEach(a => { const n = byId('servicos', a.servicoId)?.nome || 'Outro'; porSrv[n] = (porSrv[n] || 0) + 1; });
  const top = Object.entries(porSrv).sort((a, b) => b[1] - a[1]).slice(0, 5);

  v.innerHTML = `
    <h2>Caixa</h2>
    <div class="row" style="margin-bottom:12px">
      <div style="flex:1"><label>De</label><input type="date" id="de" value="${periodo.de}"></div>
      <div style="flex:1"><label>Até</label><input type="date" id="ate" value="${periodo.ate}"></div>
    </div>
    <div class="stats">
      <div class="stat"><div class="v">${brl(receita)}</div><div class="l">Faturamento (${feitos.length} atend.)</div></div>
      <div class="stat"><div class="v">${brl(feitos.length ? receita / feitos.length : 0)}</div><div class="l">Ticket médio</div></div>
      <div class="stat"><div class="v">${brl(comissoes)}</div><div class="l">Comissões</div></div>
      <div class="stat"><div class="v">${brl(totDesp)}</div><div class="l">Despesas</div></div>
      <div class="stat"><div class="v" style="color:${receita - comissoes - totDesp >= 0 ? 'var(--ok)' : 'var(--bad)'}">${brl(receita - comissoes - totDesp)}</div><div class="l">Lucro líquido</div></div>
      <div class="stat"><div class="v">${faltas}</div><div class="l">Faltas</div></div>
    </div>
    <h2>Por profissional</h2>
    <table><tr><th>Profissional</th><th class="num">Atend.</th><th class="num">Total</th><th class="num">Comissão</th></tr>
      ${porProf.map(x => `<tr><td>${esc(x.p.nome)}</td><td class="num">${x.qtd}</td><td class="num">${brl(x.tot)}</td><td class="num">${brl(x.com)}</td></tr>`).join('')}</table>
    <h2 style="margin-top:16px">Por forma de pagamento</h2>
    <table>${Object.entries(porPag).map(([k, val]) => `<tr><td>${esc(k)}</td><td class="num">${brl(val)}</td></tr>`).join('') || '<tr><td>Sem movimento</td></tr>'}</table>
    ${top.length ? `<h2 style="margin-top:16px">Serviços mais feitos</h2><table>${top.map(([n, q]) => `<tr><td>${esc(n)}</td><td class="num">${q}</td></tr>`).join('')}</table>` : ''}
    <div class="row spread" style="margin:16px 0 10px"><h2 style="margin:0">Despesas</h2><button class="btn sm" id="ndesp">+ Despesa</button></div>
    ${desp.map(d => `<div class="card" data-d="${d.id}" style="cursor:pointer"><div class="row spread"><div><div class="title">${esc(d.desc)}</div><div class="sub">${fmtCurta(d.data)}</div></div><b style="color:var(--bad)">${brl(d.valor)}</b></div></div>`).join('') || '<div class="empty">Nenhuma despesa no período.</div>'}`;
  $('#de').onchange = e => { periodo.de = e.target.value; render(); };
  $('#ate').onchange = e => { periodo.ate = e.target.value; render(); };
  $('#ndesp').onclick = () => formDespesa();
  v.querySelectorAll('[data-d]').forEach(el => el.onclick = () => formDespesa(byId('despesas', el.dataset.d)));
}
function formDespesa(d) {
  const novo = !d; d = d || { id: uid(), desc: '', valor: 0, data: hoje() };
  abrirModal(`<h2>${novo ? 'Nova despesa' : 'Editar despesa'}</h2>
    <label>Descrição</label><input name="desc" value="${esc(d.desc)}" placeholder="Aluguel, produtos, energia..." required>
    <div class="row"><div style="flex:1"><label>Valor (R$)</label><input name="valor" type="number" step="0.01" min="0" value="${d.valor}"></div>
    <div style="flex:1"><label>Data</label><input name="data" type="date" value="${d.data}" required></div></div>
    <div class="actions">${novo ? '' : '<button class="btn bad sm" value="del" formnovalidate>Excluir</button>'}
      <button class="btn ghost" value="cancel" formnovalidate>Fechar</button><button class="btn" value="save">Salvar</button></div>`, (fd, acao) => {
    if (acao === 'del') { db.despesas = db.despesas.filter(x => x.id !== d.id); return; }
    Object.assign(d, { desc: fd.get('desc').trim(), valor: Number(fd.get('valor')) || 0, data: fd.get('data') });
    if (novo) db.despesas.push(d); toast('Despesa salva');
  });
}

// ---------- Ajustes / Backup ----------
function renderConfig(v) {
  v.innerHTML = `
    <h2>Ajustes</h2>
    <div class="card">
      <label>Nome do salão</label><input id="cnome" value="${esc(db.config.nome)}">
      <div style="margin-top:12px"><button class="btn" id="csalvar">Salvar</button></div>
    </div>
    <div class="card">
      <div class="title">Backup dos dados</div>
      <div class="sub">Os dados ficam salvos só neste aparelho/navegador. Exporte com frequência para não perder nada e para passar para outro aparelho.</div>
      <div class="row" style="margin-top:12px">
        <button class="btn sec" id="exp">Exportar backup</button>
        <label class="btn sec" style="margin:0;color:var(--pri)">Importar backup<input type="file" id="imp" accept=".json,application/json" hidden></label>
      </div>
    </div>
    <div class="card">
      <div class="title" style="color:var(--bad)">Apagar tudo</div>
      <div class="sub">Remove clientes, agendamentos e despesas deste aparelho.</div>
      <button class="btn bad sm" id="reset" style="margin-top:10px">Apagar todos os dados</button>
    </div>`;
  $('#csalvar').onclick = () => { db.config.nome = $('#cnome').value.trim() || 'Meu Salão'; save(); render(); toast('Ajustes salvos'); };
  $('#exp').onclick = () => {
    const blob = new Blob([JSON.stringify(db, null, 2)], { type: 'application/json' });
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = `backup-salao-${hoje()}.json`; a.click();
    URL.revokeObjectURL(a.href);
  };
  $('#imp').onchange = async e => {
    const f = e.target.files[0]; if (!f) return;
    try {
      const d = JSON.parse(await f.text());
      if (!Array.isArray(d.agendamentos) || !Array.isArray(d.clientes)) throw new Error();
      if (!confirm('Substituir os dados atuais pelo backup?')) return;
      db = { ...structuredClone(DEFAULT), ...d }; save(); render(); toast('Backup importado');
    } catch { toast('Arquivo de backup inválido'); }
  };
  $('#reset').onclick = () => {
    if (confirm('Tem certeza? Isso apaga TODOS os dados.') && confirm('Última confirmação: apagar tudo?')) {
      db = structuredClone(DEFAULT); save(); render(); toast('Dados apagados');
    }
  };
}

// ---------- Início ----------
render();
if ('serviceWorker' in navigator && location.protocol.startsWith('http')) navigator.serviceWorker.register('sw.js').catch(() => {});
