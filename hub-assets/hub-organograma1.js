/* ══ RH › Organograma — fase 1 do RH_Organograma__Blueprint.md ═══════════════════════════════
   Namespace ORG · prefixo .og- · par do hub-organograma1.css

   O QUE ESTA FASE FAZ: troca o ajuste automático que matava a fonte por **lista lateral + árvore
   clássica**. A lista é a navegação, então a largura passa a depender do que está selecionado e
   não das 19 áreas — a árvore nunca precisa encolher. Mostra também o braço direito num ramo
   lateral e a vaga aberta em três lugares.

   ⚠️ O QUE ESTA FASE NÃO FAZ: arrastar, mover, desfazer. O modo editar continua com as três ações
      de cartão que já existiam (✏ ＋ 🗑), chamando as mesmas funções globais do index.html. Os
      gestos novos são a fase 2, e misturar as duas coisas numa rodada só é como se perde o
      controle do que quebrou.

   ⚠️ DEPENDE do index.html: `_orgLoad`, `_orgData`, `_orgModo`, `_orgEditId`, `_orgRotulo`,
      `_orgFilhosVisiveis`, `_orgEditar/_orgSalvar/_orgCancelar/_orgAddFilho/_orgDel`, `hubHead`,
      `escapeHTML`, `escapeAttr`. A camada de dado (migração v1→v2 da fase 0) ficou lá de propósito:
      movê-la junto seria mexer em duas coisas testadas ao mesmo tempo.
   ────────────────────────────────────────────────────────────────────────────────────────── */
(function(){
  'use strict';

  // ⚠️ SEM o prefixo `taskflow_`: é preferência de quem está olhando (área escolhida, zoom, ramos
  //    fechados), não dado da empresa. O "GUIA DE MIGRAÇÃO PARA BACKEND" do index.html separa
  //    exatamente isso — lista (A) compartilhada, lista (B) por usuário. Isto é (B).
  var LS_PREF = 'org_pref_v1';
  // Abaixo deste zoom o nome deixa de ser legível. É o piso que faltava: a tela de hoje escala até
  // 0,48 sem perguntar, e o nome de 12,5px sai com 6px. Abaixo do piso, rola em vez de encolher.
  var PISO = 0.7;
  var GERAL = '', VAGAS = '__vagas';

  var MAIN = null;
  var S = { area:GERAL, zoom:1, busca:'', fech:{} };

  // ⚠️ UMA vez só. Ler a preferência a cada render atropelaria qualquer mudança de estado feita
  //    em memória entre um desenho e outro — e deixa o repintar() dependente do que está gravado.
  var prefLida = false;
  function lerPref(){
    if(prefLida) return; prefLida = true;
    try{ var p=JSON.parse(localStorage.getItem(LS_PREF)||'{}');
      if(p && typeof p==='object'){ S.area=p.area||GERAL; S.zoom=p.zoom||1; S.fech=p.fech||{}; } }catch(e){}
  }
  function salvar(){
    try{ localStorage.setItem(LS_PREF, JSON.stringify({area:S.area, zoom:S.zoom, fech:S.fech})); }catch(e){}
  }

  // ── leitura do dado ───────────────────────────────────────────────────────────────────────
  function raiz(){ return (typeof _orgData!=='undefined') ? _orgData : null; }
  function areas(){ var r=raiz(); return r ? (r.filhos||[]) : []; }
  function rotulo(n){ return (typeof _orgRotulo==='function') ? _orgRotulo(n) : (n.nome||''); }
  function filhos(n){ return (typeof _orgFilhosVisiveis==='function') ? _orgFilhosVisiveis(n) : ((n&&n.filhos)||[]); }

  // Vaga aberta = nó-pessoa SEM alguém, mas COM uma função (ou marcado como vago).
  // ⚠️ Um nó totalmente em branco NÃO é vaga: é um nó por preencher, e continua saindo como '—'
  //    igual a antes. Sem essa distinção a tela anunciaria vagas vindas de lixo do dado antigo.
  function ehVaga(n){ return n && n.tipo==='pessoa' && !n.nome && (n.cargo || n.vagaDesde); }
  function bracoDe(n){ return filhos(n).filter(function(f){ return f.braco; })[0] || null; }
  function filhosSemBraco(n){ var b=bracoDe(n); return filhos(n).filter(function(f){ return f!==b; }); }

  function conta(n, fn){
    if(!n) return 0;
    var t = fn(n) ? 1 : 0;
    (n.filhos||[]).forEach(function(f){ t += conta(f, fn); });
    return t;
  }
  function contaPessoas(n){ return conta(n, function(x){ return x.tipo==='pessoa' && !!x.nome; }); }
  function contaVagas(n){ return conta(n, ehVaga); }

  function listaVagas(){
    var out=[];
    areas().forEach(function(a){
      (function w(n){
        if(ehVaga(n)) out.push({no:n, area:a});
        (n.filhos||[]).forEach(w);
      })(a);
    });
    return out;
  }

  function norm(s){ return (s||'').normalize('NFD').replace(/[̀-ͯ]/g,'').trim().toLowerCase(); }

  // "onde está o Gelson?" — a árvore sozinha nunca respondeu isso. Procura em toda a estrutura e
  // devolve a pessoa COM a área dela, para o clique levar direto ao lugar certo.
  function buscarPessoas(t){
    var q=norm(t); if(q.length<2) return [];
    var out=[];
    areas().forEach(function(a){
      (function w(n){
        if(n.tipo==='pessoa' && n.nome && norm(n.nome).indexOf(q)>=0) out.push({nome:n.nome, cargo:n.cargo, area:a});
        (n.filhos||[]).forEach(w);
      })(a);
    });
    return out.slice(0,12);
  }

  // ── cartões ───────────────────────────────────────────────────────────────────────────────
  function acoesHTML(n){
    if(_orgModo!=='editar') return '';
    var r = raiz(), ehRaiz = r && n.id===r.id;
    return '<div class="og-acoes">'+
      '<button onclick="_orgEditar(\''+n.id+'\')" title="Editar"><i class="ti ti-pencil"></i></button>'+
      '<button onclick="_orgAddFilho(\''+n.id+'\')" title="Adicionar abaixo"><i class="ti ti-plus"></i></button>'+
      (ehRaiz?'':'<button onclick="_orgDel(\''+n.id+'\')" title="Excluir"><i class="ti ti-trash"></i></button>')+
      '</div>';
  }

  function noHTML(n, cls){
    // o formulário em linha é o mesmo de hoje, e os ids `org-nome-*`/`org-cargo-*` precisam ficar:
    // é por eles que o `_orgSalvar` do index.html lê os campos
    if(_orgModo==='editar' && typeof _orgEditId!=='undefined' && _orgEditId===n.id){
      var kd='onkeydown="if(event.key===\'Enter\'){event.preventDefault();_orgSalvar(\''+n.id+'\')}'+
             'else if(event.key===\'Escape\'){event.preventDefault();_orgCancelar()}"';
      return '<div class="og-no" style="min-width:172px">'+
        '<input id="org-nome-'+n.id+'" class="og-inp" value="'+escapeAttr(rotulo(n))+'" placeholder="Nome(s)" '+kd+'>'+
        '<input id="org-cargo-'+n.id+'" class="og-inp" value="'+escapeAttr(n.cargo||'')+'" placeholder="Cargo / setor (opcional)" '+kd+'>'+
        '<div style="display:flex;gap:6px;justify-content:center;margin-top:2px">'+
          '<button onclick="_orgSalvar(\''+n.id+'\')" style="padding:4px 12px;border:none;border-radius:6px;background:var(--blue-mid);color:#fff;font-size:11.5px;font-weight:700;cursor:pointer;font-family:inherit">Salvar</button>'+
          '<button onclick="_orgCancelar()" style="padding:4px 10px;border:1px solid var(--border);border-radius:6px;background:var(--card);color:var(--text2);font-size:11.5px;cursor:pointer;font-family:inherit">Cancelar</button>'+
        '</div></div>';
    }
    var c=['og-no'];
    if(cls) c.push(cls);
    if(n.tipo==='grupo') c.push('grupo');
    var vaga = ehVaga(n);
    if(vaga) c.push('vaga');
    var titulo = vaga ? 'Vaga aberta' : (rotulo(n) || '—');
    var sub = n.cargo ? '<div class="og-cargo">'+escapeHTML(n.cargo)+'</div>' : '';
    var desde = (vaga && n.vagaDesde) ? '<span class="og-desde">desde '+escapeHTML(n.vagaDesde)+'</span>' : '';
    return '<div class="'+c.join(' ')+'" data-no="'+n.id+'">'+acoesHTML(n)+
      '<div class="og-nome">'+escapeHTML(titulo)+'</div>'+sub+desde+'</div>';
  }

  // líder + braço direito lado a lado: o braço sai da FILA e vira ramo lateral, que é o padrão
  // "assistant" dos organogramas clássicos (o Visio o põe abaixo e ao lado do chefe)
  function duplaHTML(n, cls){
    var b = bracoDe(n);
    if(!b) return noHTML(n, cls);
    return '<span class="og-dupla">'+noHTML(n, cls)+'<span class="og-lig"></span>'+
      '<span class="og-no braco'+(ehVaga(b)?' vaga':'')+'" data-no="'+b.id+'">'+acoesHTML(b)+
        '<span class="og-tagbr">braço direito</span>'+
        '<div class="og-nome">'+escapeHTML(ehVaga(b)?'Vaga aberta':(rotulo(b)||'—'))+'</div>'+
        (b.cargo?'<div class="og-cargo">'+escapeHTML(b.cargo)+'</div>':'')+
      '</span></span>';
  }

  function ramoHTML(n, cls){
    var fs = filhosSemBraco(n);
    var fechado = !!S.fech[n.id];
    var botao = fs.length
      ? '<br><button class="og-exp" data-exp="'+n.id+'" title="'+(fechado?'Abrir':'Fechar')+'">'+(fechado?'+':'−')+'</button>'+
        (fechado?'<span class="og-qtd">'+contaPessoas(n)+' pessoas</span>':'')
      : '';
    var dentro = (fs.length && !fechado)
      ? '<ul>'+fs.map(function(f){ return ramoHTML(f); }).join('')+'</ul>' : '';
    return '<li>'+duplaHTML(n, cls)+botao+dentro+'</li>';
  }

  // ── painéis ───────────────────────────────────────────────────────────────────────────────
  function geralHTML(){
    var r=raiz();
    var cards = areas().map(function(a){
      var v=contaVagas(a);
      return '<button class="og-ga'+(v?' temvaga':'')+'" data-area="'+a.id+'">'+
        '<span class="og-ga-c">'+escapeHTML(a.cargo||rotulo(a)||'—')+(v?' ●':'')+'</span>'+
        '<span class="og-ga-l">'+escapeHTML(rotulo(a)||'')+' · '+contaPessoas(a)+'</span></button>';
    }).join('');
    return '<div class="og-tr">'+noHTML(r,'raiz')+
      '<div style="width:1.5px;height:20px;background:var(--border);margin:0 auto"></div>'+
      '<div class="og-geral">'+cards+'</div></div>';
  }

  function vagasHTML(){
    var vs=listaVagas();
    if(!vs.length) return '<div class="og-nada" style="text-align:center;padding:30px">Nenhuma vaga aberta no organograma.</div>';
    return '<div class="og-tr"><div class="og-geral">'+vs.map(function(v){
      return '<button class="og-ga temvaga" data-area="'+v.area.id+'">'+
        '<span class="og-ga-c">'+escapeHTML(v.no.cargo||'Vaga aberta')+'</span>'+
        '<span class="og-ga-l">'+escapeHTML(v.area.cargo||rotulo(v.area))+
        (v.no.vagaDesde?' · desde '+escapeHTML(v.no.vagaDesde):'')+'</span></button>';
    }).join('')+'</div></div>';
  }

  function areaHTML(id){
    var r=raiz(), a=areas().filter(function(x){ return x.id===id; })[0];
    if(!a) return geralHTML();
    // a raiz aparece como contexto: sem ela o desenho mentiria sobre a quem a área responde
    return '<div class="og-tr">'+noHTML(r,'raiz')+
      '<div style="width:1.5px;height:20px;background:var(--border);margin:0 auto"></div>'+
      '<ul>'+ramoHTML(a,'lider')+'</ul></div>';
  }

  function palHTML(){
    if(S.area===VAGAS) return vagasHTML();
    if(S.area===GERAL) return geralHTML();
    return areaHTML(S.area);
  }

  // ── lista lateral ─────────────────────────────────────────────────────────────────────────
  function latHTML(){
    var q=norm(S.busca);
    var as=areas().map(function(a){
      return { a:a, nome:(a.cargo||rotulo(a)||'—'), lider:rotulo(a)||'', n:contaPessoas(a), v:contaVagas(a) };
    });
    as.sort(function(x,y){ return x.nome.localeCompare(y.nome,'pt-BR'); });
    var vis = q ? as.filter(function(x){ return norm(x.nome).indexOf(q)>=0 || norm(x.lider).indexOf(q)>=0; }) : as;

    var h = '<input class="og-busca" data-busca placeholder="Buscar pessoa ou área" value="'+escapeAttr(S.busca)+'">';
    h += '<select class="og-selmob" data-selmob><option value="">Visão geral — as '+as.length+' áreas</option>'+
      as.map(function(x){ return '<option value="'+x.a.id+'"'+(S.area===x.a.id?' selected':'')+'>'+
        escapeHTML(x.nome)+' · '+x.n+'</option>'; }).join('')+'</select>';

    h += '<div class="og-rol">';
    if(!q){
      h += '<button class="og-it og-todas'+(S.area===GERAL?' on':'')+'" data-area="">'+
        '<span><span class="og-it-a">Visão geral</span><span class="og-it-l">as '+as.length+' áreas</span></span>'+
        '<span class="og-it-q">'+contaPessoas(raiz())+'</span></button>';
    }
    h += '<div class="og-lb">Áreas</div>';
    h += vis.map(function(x){
      return '<button class="og-it'+(S.area===x.a.id?' on':'')+'" data-area="'+x.a.id+'">'+
        '<span><span class="og-it-a">'+escapeHTML(x.nome)+'</span>'+
        '<span class="og-it-l">'+escapeHTML(x.lider)+'</span></span>'+
        '<span class="og-it-q">'+(x.v?'<span class="og-ponto" title="'+x.v+' vaga(s) aberta(s)"></span> ':'')+x.n+'</span></button>';
    }).join('');
    if(q){
      var pes=buscarPessoas(S.busca);
      if(pes.length){
        h += '<div class="og-achados"><div class="og-lb">Pessoas</div>'+pes.map(function(p){
          return '<button class="og-it" data-area="'+p.area.id+'">'+
            '<span><span class="og-it-a">'+escapeHTML(p.nome)+'</span>'+
            '<span class="og-it-l">'+escapeHTML(p.area.cargo||rotulo(p.area))+'</span></span></button>';
        }).join('')+'</div>';
      }
      if(!vis.length && !pes.length) h += '<div class="og-nada">Nada com esse nome.</div>';
    }
    h += '</div>';
    return h;
  }

  // ── zoom ──────────────────────────────────────────────────────────────────────────────────
  function aplicarZoom(){
    var esc=MAIN.querySelector('.og-esc'), mapa=MAIN.querySelector('.og-mapa');
    if(!esc||!mapa) return;
    esc.style.transform='none'; mapa.style.height='';
    if(window.innerWidth<=820) return;          // no celular a árvore empilha; escalar só atrapalha
    var h=esc.scrollHeight;
    if(S.zoom!==1){ esc.style.transform='scale('+S.zoom+')'; mapa.style.height=Math.ceil(h*S.zoom+8)+'px'; }
    var pct=MAIN.querySelector('[data-pct]'); if(pct) pct.textContent=Math.round(S.zoom*100)+'%';
  }
  function ajustar(){
    var esc=MAIN.querySelector('.og-esc'), mapa=MAIN.querySelector('.og-mapa');
    if(!esc||!mapa) return;
    esc.style.transform='none';
    var nat=esc.scrollWidth, disp=mapa.clientWidth-2;
    // ⚠️ o piso é o ponto todo desta fase: nunca encolher abaixo do que ainda se lê. Se não couber,
    //    rola dentro do bloco — rolar é chato, 6px é impossível.
    S.zoom = (nat>disp && disp>80) ? Math.max(PISO, Math.min(1, disp/nat)) : 1;
    salvar(); aplicarZoom();
  }

  // ── render ────────────────────────────────────────────────────────────────────────────────
  function render(main){
    MAIN = main || document.getElementById('task-container');
    if(!MAIN) return;
    // só carrega se ainda não há dado: o renderRH() já chamou _orgLoad() antes de nos passar o
    // controle, e reler o localStorage a cada repintura seria reparsear a árvore inteira à toa
    if(typeof _orgLoad==='function' && !raiz()) _orgLoad();
    if(!raiz()){ MAIN.innerHTML='<div class="og" style="padding:20px">Organograma vazio.</div>'; return; }
    lerPref();
    // área que não existe mais (apagada noutro dispositivo) não pode deixar a tela em branco
    if(S.area && S.area!==VAGAS && !areas().some(function(a){ return a.id===S.area; })) S.area=GERAL;

    var nv = contaVagas(raiz());
    var sub = contaPessoas(raiz())+' pessoas em '+areas().length+' áreas'+
      (nv ? ' · <button class="og-sub-vaga" data-vagas role="button">● '+nv+(nv>1?' vagas abertas':' vaga aberta')+'</button>' : '');
    var foco = document.body.classList.contains('og-focus');
    var barra = '<div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap">'+
      '<span class="og-seg">'+
        '<button data-modo="ver"'+(_orgModo!=='editar'?' class="on"':'')+'><i class="ti ti-eye"></i>Visualizar</button>'+
        '<button data-modo="editar"'+(_orgModo==='editar'?' class="on"':'')+'><i class="ti ti-pencil"></i>Editar</button>'+
      '</span>'+
      '<button class="og-btn" data-foco><i class="ti ti-arrows-'+(foco?'minimize':'maximize')+'"></i>'+(foco?'Reduzir':'Tela cheia')+'</button>'+
      '</div>';

    var head = (typeof hubHead==='function') ? hubHead('Organograma', sub, barra)
      : '<h2>Organograma</h2>'+barra;

    var zoomBar = (S.area===GERAL||S.area===VAGAS) ? '' :
      '<div class="og-tools"><span class="og-zoom">'+
        '<button data-zoom="-" title="Diminuir">−</button>'+
        '<button class="og-pct" data-pct disabled>'+Math.round(S.zoom*100)+'%</button>'+
        '<button data-zoom="+" title="Aumentar">+</button>'+
        '<button data-zoom="fit">ajustar</button>'+
      '</span><span>o desenho nunca encolhe abaixo de '+Math.round(PISO*100)+'% — abaixo disso ele rola</span></div>';

    MAIN.innerHTML = '<div class="og" style="padding:20px 4px 40px">'+head+
      '<div class="og-corpo">'+
        '<aside class="og-lat">'+latHTML()+'</aside>'+
        '<div class="og-pal">'+zoomBar+
          '<div class="og-mapa"><div class="og-esc">'+palHTML()+'</div></div>'+
          '<div class="og-legenda">'+
            '<span><i class="og-sw" style="border-color:var(--blue-mid)"></i> líder da área</span>'+
            '<span><i class="og-sw b"></i> braço direito</span>'+
            '<span><i class="og-sw v"></i> vaga aberta</span>'+
          '</div>'+
        '</div>'+
      '</div></div>';
    ligar();
    requestAnimationFrame(aplicarZoom);
  }

  // repintar sem reconstruir a casca: é o que o _orgRender() do index.html chama depois de
  // salvar/criar/excluir, para o formulário em linha continuar funcionando como antes
  function repintar(){
    if(!MAIN || !MAIN.querySelector('.og')) return;
    render(MAIN);
  }

  function ligar(){
    var q=function(s){ return MAIN.querySelectorAll(s); };
    q('[data-area]').forEach(function(b){ b.onclick=function(){
      S.area=b.getAttribute('data-area'); S.busca=''; salvar(); render(MAIN); }; });
    var vb=MAIN.querySelector('[data-vagas]'); if(vb) vb.onclick=function(){ S.area=VAGAS; salvar(); render(MAIN); };
    var sm=MAIN.querySelector('[data-selmob]'); if(sm) sm.onchange=function(){ S.area=sm.value; salvar(); render(MAIN); };
    var bs=MAIN.querySelector('[data-busca]');
    if(bs) bs.oninput=function(){ S.busca=bs.value; var p=bs.selectionStart; render(MAIN);
      var n=MAIN.querySelector('[data-busca]'); if(n){ n.focus(); try{ n.setSelectionRange(p,p); }catch(e){} } };
    q('[data-exp]').forEach(function(b){ b.onclick=function(){
      var id=b.getAttribute('data-exp'); S.fech[id]=!S.fech[id]; salvar(); render(MAIN); }; });
    q('[data-zoom]').forEach(function(b){ b.onclick=function(){
      var a=b.getAttribute('data-zoom');
      if(a==='fit'){ ajustar(); return; }
      S.zoom = Math.max(PISO, Math.min(2, S.zoom + (a==='+'?0.15:-0.15)));
      salvar(); aplicarZoom(); }; });
    q('[data-modo]').forEach(function(b){ b.onclick=function(){
      if(typeof _orgSetModo==='function') _orgSetModo(b.getAttribute('data-modo')); }; });
    var fb=MAIN.querySelector('[data-foco]'); if(fb) fb.onclick=function(){
      document.body.classList.toggle('og-focus'); render(MAIN); };
  }

  if(!window._ogBound){
    window._ogBound=true;
    window.addEventListener('resize', function(){ if(MAIN&&MAIN.querySelector('.og')) aplicarZoom(); });
    document.addEventListener('keydown', function(e){
      if(e.key==='Escape' && document.body.classList.contains('og-focus')){
        document.body.classList.remove('og-focus'); if(MAIN&&MAIN.querySelector('.og')) render(MAIN);
      }
    });
  }

  window.ORG = { render:render, repintar:repintar, _estado:function(){ return S; } };
})();
