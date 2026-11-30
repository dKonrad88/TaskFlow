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
  // ══ QUEM PODE EDITAR ═══════════════════════════════════════════════════════════════════════
  // Decisão 10 (Diego, 30/11): **o acesso vem do servidor, com o Guilherme** — não da tela.
  // Aqui fica só o gancho. Defina `window.hubOrgPodeEditar` como booleano ou função:
  //      window.hubOrgPodeEditar = () => usuarioAtual.papel === 'rh';
  // Sem o gancho definido, todo mundo edita — que é como a tela sempre funcionou.
  //
  // 🚨 ISTO NÃO É SEGURANÇA. É conveniência de interface: esconde um botão que não adianta
  //    oferecer. Qualquer pessoa com o console aberto liga de volta em dois segundos. O portão
  //    de verdade é o SERVIDOR RECUSAR A ESCRITA em `taskflow_org`. Enquanto a gravação for
  //    localStorage, não existe portão nenhum — existe só uma porta pintada.
  function podeEditar(){
    var g = window.hubOrgPodeEditar;
    if(g === undefined || g === null) return true;
    try{ return (typeof g === 'function') ? !!g() : !!g; }catch(e){ return true; }
  }

  function raiz(){ return (typeof _orgData!=='undefined') ? _orgData : null; }
  function areas(){ var r=raiz(); return r ? (r.filhos||[]) : []; }

  // ── categorias: Administrativo, Produção, … ───────────────────────────────────────────────
  // ⚠️ NÃO invento a lista: uso a do próprio app (`macroSetores`, semeado com Diretoria,
  //    Administrativo, Produção, Comercial, Pessoal). É a MESMA gaveta que o cadastro de pessoas
  //    usa no campo `macroSetor` — inventar uma segunda lista aqui seria criar mais uma fonte de
  //    verdade para divergir, que é justamente o problema que este blueprint existe para evitar.
  var SEM_CAT = '__sem';
  // ⚠️ `macroSetores` é `let` no index.html, e `let` de topo NÃO vira propriedade de `window`.
  //    Tem de ser lido pelo identificador nu, com guarda de `typeof` — mesmo caso do `_orgData`.
  //    `window.macroSetores` devolve undefined e a lista de categorias sai vazia, sem erro nenhum.
  function categoriasApp(){
    try{ return (typeof macroSetores!=='undefined' && macroSetores) ? Object.keys(macroSetores) : []; }
    catch(e){ return []; }
  }
  function catDe(a){ return (a && a.categoria) ? a.categoria : ''; }
  // as do app primeiro, na ordem delas; depois qualquer outra em uso; "sem categoria" por último
  function categoriasEmOrdem(){
    var usadas={}, out=[];
    areas().forEach(function(a){ var c=catDe(a); if(c) usadas[c]=true; });
    categoriasApp().forEach(function(c){ if(usadas[c]){ out.push(c); delete usadas[c]; } });
    Object.keys(usadas).sort(function(x,y){ return x.localeCompare(y,'pt-BR'); })
      .forEach(function(c){ out.push(c); });
    if(areas().some(function(a){ return !catDe(a); })) out.push(SEM_CAT);
    return out;
  }
  function rotuloCat(c){ return c===SEM_CAT ? 'Sem categoria' : c; }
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
      '<button onclick="_orgAddFilho(\''+n.id+'\')" title="Adicionar função abaixo"><i class="ti ti-plus"></i></button>'+
      // a lixeira saiu daqui e foi para dentro do menu: lá ela diz, ANTES do clique, para onde vai
      // a equipe. Excluir em cascata sem aviso era o que tornava esta tela perigosa.
      (ehRaiz?'':'<button data-menu="'+n.id+'" title="Mais ações"><i class="ti ti-dots"></i></button>')+
      '</div>';
  }

  function noHTML(n, cls){
    // o formulário em linha é o mesmo de hoje, e os ids `org-nome-*`/`org-cargo-*` precisam ficar:
    // é por eles que o `_orgSalvar` do index.html lê os campos
    if(_orgModo==='editar' && typeof _orgEditId!=='undefined' && _orgEditId===n.id){
      var kd='onkeydown="if(event.key===\'Enter\'){event.preventDefault();_orgSalvar(\''+n.id+'\')}'+
             'else if(event.key===\'Escape\'){event.preventDefault();_orgCancelar()}"';
      // ⚠️ Rótulos diferentes para ÁREA e para pessoa. Numa área, o `cargo` é o NOME DO SETOR
      //    ("Linha Doces / Pipoca") — chamar aquilo de "cargo / setor (opcional)" foi o que fez o
      //    Diego perguntar onde se edita o nome do setor (30/11). O campo sempre esteve ali.
      var area = ehArea(n);
      var ph1 = area ? 'Responsável pela área' : 'Nome da pessoa';
      var ph2 = area ? 'Nome do setor' : 'Cargo / função (opcional)';
      // a ordem acompanha o cartão (nome em cima, cargo embaixo) e o foco do `_orgEditar`, que
      // vai para o campo do nome
      return '<div class="og-no" style="min-width:186px">'+
        '<label class="og-lbl">'+(area?'responsável':'pessoa')+'</label>'+
        '<input id="org-nome-'+n.id+'" class="og-inp" value="'+escapeAttr(rotulo(n))+'" placeholder="'+ph1+'" '+kd+'>'+
        '<label class="og-lbl">'+(area?'nome do setor':'cargo')+'</label>'+
        '<input id="org-cargo-'+n.id+'" class="og-inp" value="'+escapeAttr(n.cargo||'')+'" placeholder="'+ph2+'" '+kd+'>'+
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
    var arr = (_orgModo==='editar' && !ehRaiz(n)) ? ' draggable="true"' : '';
    return '<div class="'+c.join(' ')+'" data-no="'+n.id+'"'+arr+'>'+acoesHTML(n)+
      '<div class="og-nome">'+escapeHTML(titulo)+'</div>'+sub+desde+'</div>';
  }

  // líder + braço direito lado a lado: o braço sai da FILA e vira ramo lateral, que é o padrão
  // "assistant" dos organogramas clássicos (o Visio o põe abaixo e ao lado do chefe)
  function duplaHTML(n, cls){
    var b = bracoDe(n);
    if(!b) return noHTML(n, cls);
    return '<span class="og-dupla">'+noHTML(n, cls)+'<span class="og-lig"></span>'+
      '<span class="og-no braco'+(ehVaga(b)?' vaga':'')+'" data-no="'+b.id+'"'+(_orgModo==='editar'?' draggable="true"':'')+'>'+acoesHTML(b)+
        '<span class="og-tagbr">braço direito</span>'+
        '<div class="og-nome">'+escapeHTML(ehVaga(b)?'Vaga aberta':(rotulo(b)||'—'))+'</div>'+
        (b.cargo?'<div class="og-cargo">'+escapeHTML(b.cargo)+'</div>':'')+
      '</span></span>';
  }

  function ramoHTML(n, cls, topo){
    var fs = filhosSemBraco(n);
    var fechado = !!S.fech[n.id];
    // fechado, o botão vira a contagem ("+6"): a informação cabe no próprio botão e não precisa
    // de um rótulo solto embaixo, que empurrava o cartão e entortava a fila
    var botao = fs.length
      ? '<button class="og-exp" data-exp="'+n.id+'" title="'+(fechado?'Abrir':'Fechar')+'">'+
        (fechado ? '+'+contaPessoas(n) : '−')+'</button>'
      : '';
    // ⚠️ O "＋ pessoa" só aparece no cartão do TOPO da vista (o líder do setor aberto): é onde se
    //    adiciona quase sempre, e repeti-lo em cada cartão viraria ruído. Nos outros, a ação
    //    continua no `⋯` › Adicionar função abaixo.
    var mais = (topo && _orgModo==='editar' && !fechado)
      ? '<li><button class="og-mais" data-add="'+n.id+'">＋ pessoa</button></li>' : '';
    var filhosHTML = (fs.length && !fechado) ? fs.map(function(f){ return ramoHTML(f); }).join('') : '';
    var dentro = (filhosHTML || mais) ? '<ul>'+filhosHTML+mais+'</ul>' : '';
    return '<li><span class="og-cel">'+duplaHTML(n, cls)+botao+'</span>'+dentro+'</li>';
  }

  // ══ OPERAÇÕES — fase 2 ═════════════════════════════════════════════════════════════════
  // ⚠️ UM GESTO, UM SIGNIFICADO. Arrastar move SEMPRE a função, com tudo abaixo. Trocar quem a
  //    ocupa é ação com nome escrito no menu, e o menu é dividido em "função" e "pessoa" com a
  //    divisão visível. É a confusão que esta tela existe para evitar — não ceda à tentação de
  //    deixar arrastar "a pessoa" também: é aí que se perde a noção do que foi movido.
  function acha(id){ return (typeof _orgFind==='function') ? _orgFind(id) : null; }
  function pai(id){ return (typeof _orgFindParent==='function') ? _orgFindParent(id) : null; }
  function ehRaiz(n){ var r=raiz(); return !!(r && n && n.id===r.id); }
  // ÁREA = filho direto da raiz. Nela o `cargo` não é um cargo: é o NOME DO SETOR.
  function ehArea(n){ var p=n&&pai(n.id); return !!(p && ehRaiz(p)); }
  function hojeBR(){ var d=new Date(); return ('0'+d.getDate()).slice(-2)+'/'+('0'+(d.getMonth()+1)).slice(-2); }

  // ── desfazer por instantâneo ──────────────────────────────────────────────────────────────
  // ⚠️ Guardo a árvore inteira em JSON antes de cada operação, em vez de escrever o inverso de
  //    cada uma. Com ~100 nós o custo é irrelevante e não existe operação cujo inverso eu possa
  //    errar. Desfazer aqui não é enfeite: o dado é compartilhado e a tela fica no HUB — um
  //    arrastar sem querer reorganiza a empresa para todo mundo.
  var ultimo = null;   // {json, rotulo}
  function instantaneo(rot){ var r=raiz(); if(r) ultimo={json:JSON.stringify(r), rotulo:rot||'a última mudança'}; }
  function desfazer(){
    if(!ultimo) return;
    var novo=JSON.parse(ultimo.json), r=raiz(); if(!r) return;
    // substituo o CONTEÚDO da raiz em vez de reatribuir `_orgData`: ela é um `let` do index.html,
    // e mexer no objeto evita depender de como o binding é compartilhado entre scripts
    Object.keys(r).forEach(function(k){ delete r[k]; });
    Object.keys(novo).forEach(function(k){ r[k]=novo[k]; });
    ultimo=null; _orgSave(); render(MAIN);
  }

  // ── mover ─────────────────────────────────────────────────────────────────────────────────
  function dentroDe(idRamo, idAlvo){
    var n=acha(idRamo); if(!n) return false;
    var achou=false;
    (function w(x){ if(x.id===idAlvo) achou=true; (x.filhos||[]).forEach(w); })(n);
    return achou;
  }
  // destino: novo pai. antesDe: id de um irmão, para inserir ANTES dele (reordenar). Sem ele, vai
  // para o fim. Devolve false quando o movimento é impossível, para a tela não fingir que deu.
  function mover(id, destinoId, antesDeId){
    if(!id || !destinoId || id===destinoId) return false;
    // ⚠️ soltar um nó dentro do próprio ramo faria a árvore se morder
    if(dentroDe(id, destinoId)) return false;
    var n=acha(id), p=pai(id), d=acha(destinoId);
    if(!n || !p || !d || ehRaiz(n)) return false;
    instantaneo('moveu '+(rotulo(n)||n.cargo||'a função'));
    p.filhos = p.filhos.filter(function(f){ return f.id!==id; });
    if(!d.filhos) d.filhos=[];
    // ⚠️ ao mudar de pai, a marca de braço não vai junto: ela diz o papel sob AQUELE líder
    if(p!==d) n.braco=false;
    var i = antesDeId ? d.filhos.map(function(f){return f.id;}).indexOf(antesDeId) : -1;
    if(i>=0) d.filhos.splice(i,0,n); else d.filhos.push(n);
    _orgSave(); return true;
  }

  // ── braço direito ─────────────────────────────────────────────────────────────────────────
  function marcarBraco(id){
    var n=acha(id), p=pai(id); if(!n||!p) return;
    var vai = !n.braco;
    instantaneo(vai ? ('marcou '+(rotulo(n)||'a função')+' como braço direito')
                    : ('tirou a marca de braço de '+(rotulo(n)||'a função')));
    // ⚠️ um por líder (decisão 12): marcar um segundo PASSA a marca do primeiro, sem erro nem
    //    aviso. Assim não existe estado inválido para a tela ter de tratar.
    (p.filhos||[]).forEach(function(f){ f.braco=false; });
    n.braco = vai;
    _orgSave();
  }

  // ── pessoa ────────────────────────────────────────────────────────────────────────────────
  function deixarVaga(id){
    var n=acha(id); if(!n||!n.nome) return;
    instantaneo(n.nome+' saiu de '+(n.cargo||'uma função'));
    n.nome=''; n.pessoaId=null; n.vagaDesde=hojeBR();
    _orgSave();
  }
  // A pessoa muda de área e a FUNÇÃO fica onde está, aberta. A equipe dela continua pendurada na
  // função — quem assumir herda o time. ⚠️ Se a função não tem nome (nó só com pessoa), não há o
  // que deixar para trás: o nó vai embora junto.
  function moverPessoa(id, areaId){
    var n=acha(id), a=acha(areaId); if(!n||!a||!n.nome||n.id===a.id) return false;
    instantaneo('mudou '+n.nome+' de área');
    if(!a.filhos) a.filhos=[];
    a.filhos.push({ id:_orgNewId(), nome:n.nome, cargo:n.cargo||'', tipo:'pessoa',
                    braco:false, pessoaId:n.pessoaId||null, vagaDesde:null, filhos:[] });
    if(n.cargo){ n.nome=''; n.pessoaId=null; n.vagaDesde=hojeBR(); }
    else { var p=pai(id); if(p) p.filhos=p.filhos.filter(function(f){ return f.id!==id; }); }
    _orgSave(); return true;
  }

  function novaArea(){
    var r=raiz(); if(!r) return null;
    instantaneo('criou uma área');
    if(!r.filhos) r.filhos=[];
    var n={ id:_orgNewId(), nome:'', cargo:'', tipo:'pessoa', braco:false,
            pessoaId:null, vagaDesde:null, filhos:[] };
    r.filhos.push(n); _orgSave(); return n.id;
  }

  // ── menu do cartão ────────────────────────────────────────────────────────────────────────
  // ⚠️ Os títulos "função" e "pessoa" ficam ESCRITOS no menu de propósito. É a distinção que o
  //    resto da tela depende e que ninguém adivinha sozinho.
  var menuAberto = null;   // {id, modo:'acoes'|'areaFuncao'|'areaPessoa'}

  function menuHTML(){
    if(!menuAberto) return '';
    var n=acha(menuAberto.id); if(!n) return '';
    var p=pai(n.id);
    if(menuAberto.modo==='categoria'){
      var atual=catDe(n);
      return '<div class="og-mt">categoria da área</div>'+
        categoriasApp().map(function(c){
          return '<button data-mcat="'+escapeAttr(c)+'"'+(c===atual?' class="hi"':'')+'>'+
            escapeHTML(c)+(c===atual?' ✓':'')+'</button>'; }).join('')+
        '<hr><button data-mcat="">Sem categoria</button>'+
        '<button data-mi="voltar">← voltar</button>';
    }
    if(menuAberto.modo!=='acoes'){
      var quem = menuAberto.modo==='areaPessoa' ? (n.nome||'a pessoa') : (rotulo(n)||n.cargo||'a função');
      return '<div class="og-mt">mover '+escapeHTML(quem)+' para</div>'+
        areas().filter(function(a){ return a.id!==n.id && !dentroDe(n.id,a.id); })
          .sort(function(x,y){ return (x.cargo||'').localeCompare(y.cargo||'','pt-BR'); })
          .map(function(a){ return '<button data-mdest="'+a.id+'">'+escapeHTML(a.cargo||rotulo(a)||'—')+'</button>'; }).join('')+
        '<hr><button data-mi="voltar">← voltar</button>';
    }
    // numa área o `cargo` é o nome do SETOR — chamar de "função" ali é o que esconde o campo
    var area=ehArea(n);
    var h='<div class="og-mt">'+(area?'setor':'função')+'</div>'+
      '<button data-mi="editar">'+(area?'Renomear o setor e o responsável…':'Editar nome e cargo…')+'</button>'+
      '<button data-mi="add">Adicionar função abaixo</button>';
    // vale em qualquer nível, inclusive para os filhos diretos da raiz: o Diego também é líder e
    // também pode ter um braço direito. Limitar isso seria regra inventada por mim.
    if(p) h+='<button data-mi="braco" class="hi">'+(n.braco?'Desmarcar braço direito':'◆ Marcar como braço direito')+'</button>';
    if(p && !ehRaiz(n)) h+='<button data-mi="moverfuncao">'+
      (area?'Mover o setor para debaixo de outra área…':'Mover a função para outra área…')+'</button>';
    // categoria só faz sentido em ÁREA (filho direto da raiz): é o agrupamento das 19, não um
    // atributo de cada pessoa — a pessoa herda a categoria da área em que está
    if(p && ehRaiz(p)){
      h+='<div class="og-mt">categoria</div>'+
         '<button data-mi="categoria">'+escapeHTML(catDe(n)||'Sem categoria')+' — mudar…</button>';
    }
    if(n.tipo==='pessoa'){
      h+='<div class="og-mt">pessoa</div>'+
         '<button data-mi="editar" class="gr">'+(n.nome?'Trocar quem ocupa…':'Preencher a vaga…')+'</button>';
      if(n.nome){
        h+='<button data-mi="moverpessoa" class="gr">Mover a pessoa, deixar a função aberta…</button>'+
           '<button data-mi="vaga">Deixar a função vaga</button>';
      }
    }
    var sobem = filhos(n).length;
    h+='<hr><button data-mi="excluir" class="dg">'+(area?'Excluir o setor':'Excluir a função')+
       (sobem ? ' · a equipe sobe para '+escapeHTML(rotulo(p)||p&&p.cargo||'o nível acima') : '')+'</button>';
    return h;
  }

  function fecharMenu(){ menuAberto=null; var e=MAIN&&MAIN.querySelector('.og-menu'); if(e) e.remove(); }

  function abrirMenu(id, btn){
    menuAberto={id:id, modo:'acoes'};
    pintarMenu(btn);
  }
  function pintarMenu(btn){
    var e=MAIN.querySelector('.og-menu');
    if(!e){ e=document.createElement('div'); e.className='og-menu'; MAIN.appendChild(e); }
    e.innerHTML=menuHTML();
    if(btn){
      var r=btn.getBoundingClientRect();
      e.style.top=(r.bottom+6)+'px';
      e.style.left=Math.max(8, Math.min(r.left-40, window.innerWidth-e.offsetWidth-12))+'px';
    }
    e._btn=btn;
    e.querySelectorAll('[data-mi],[data-mdest],[data-mcat]').forEach(function(b){
      b.onclick=function(ev){ ev.stopPropagation(); acaoMenu(b); };
    });
  }

  function acaoMenu(b){
    var id = menuAberto && menuAberto.id; if(!id) return;
    var n = acha(id); if(!n) return;
    var cat = b.getAttribute('data-mcat');
    if(cat!==null){
      instantaneo('mudou a categoria de '+(n.cargo||rotulo(n)||'uma área'));
      if(cat) n.categoria=cat; else delete n.categoria;
      _orgSave(); fecharMenu(); render(MAIN); return;
    }
    var dest = b.getAttribute('data-mdest');
    if(dest){
      if(menuAberto.modo==='areaPessoa') moverPessoa(id, dest); else mover(id, dest);
      fecharMenu(); render(MAIN); return;
    }
    var a = b.getAttribute('data-mi');
    if(a==='voltar'){ menuAberto.modo='acoes'; pintarMenu(MAIN.querySelector('.og-menu')._btn); return; }
    if(a==='categoria'){ menuAberto.modo='categoria'; pintarMenu(MAIN.querySelector('.og-menu')._btn); return; }
    if(a==='moverfuncao'){ menuAberto.modo='areaFuncao'; pintarMenu(MAIN.querySelector('.og-menu')._btn); return; }
    if(a==='moverpessoa'){ menuAberto.modo='areaPessoa'; pintarMenu(MAIN.querySelector('.og-menu')._btn); return; }
    fecharMenu();
    if(a==='editar'){ _orgEditar(id); return; }
    if(a==='add'){ _orgAddFilho(id); return; }
    if(a==='braco'){ marcarBraco(id); render(MAIN); return; }
    if(a==='vaga'){ deixarVaga(id); render(MAIN); return; }
    if(a==='excluir'){ _orgDel(id); return; }
  }

  // ══ ADICIONAR PESSOA ═══════════════════════════════════════════════════════════════════════
  // ⚠️ Esta é a ação MAIS COMUM da tela e estava escondida atrás do `＋` do balão de hover, com o
  //    nome "Adicionar função abaixo". O Diego criou o setor Limpeza e não achou onde pôr gente —
  //    com razão (30/11). Agora há um cartão tracejado "＋ pessoa" à vista, e ele resolve as três
  //    formas de uma vez: criar alguém novo, trazer do cadastro do app, ou puxar de outro setor.
  var addAberto = null;   // {id, busca}

  function naArvore(){
    var ids={}, nomes={};
    (function w(n){ if(n.pessoaId) ids[n.pessoaId]=true; if(n.nome) nomes[norm(n.nome)]=true;
      (n.filhos||[]).forEach(w); })(raiz());
    return {ids:ids, nomes:nomes};
  }
  // gente que está no cadastro do app e NÃO está no organograma — a lista que some sozinha à
  // medida que a estrutura fica completa
  function pessoasDeFora(){
    if(typeof people==='undefined' || !Array.isArray(people)) return [];
    var dentro=naArvore();
    return people.filter(function(p){
      // ⚠️ `p1779098378105` é a pseudo-pessoa "Minhas Tarefas" do app — o `getEquipeGerenciada`
      //    do index.html também a exclui à mão. Não é gente, não entra no organograma.
      return p && !p.archived && p.name && p.id!=='p1779098378105' &&
             !dentro.ids[p.id] && !dentro.nomes[norm(p.name)];
    }).sort(function(a,b){ return a.name.localeCompare(b.name,'pt-BR'); });
  }
  function pessoasDeOutrosSetores(destinoId){
    var out=[];
    areas().forEach(function(a){
      if(a.id===destinoId) return;
      (function w(n){
        if(n.tipo==='pessoa' && n.nome && n.id!==destinoId) out.push({no:n, area:a});
        (n.filhos||[]).forEach(w);
      })(a);
    });
    return out.sort(function(x,y){ return x.no.nome.localeCompare(y.no.nome,'pt-BR'); });
  }

  function adicionarPessoa(paiId, nome, pessoaId){
    var p=acha(paiId); if(!p) return false;
    instantaneo('adicionou '+(nome||'uma pessoa'));
    if(!p.filhos) p.filhos=[];
    p.filhos.push({ id:_orgNewId(), nome:nome||'', cargo:'', tipo:'pessoa',
                    braco:false, pessoaId:pessoaId||null, vagaDesde:null, filhos:[] });
    _orgSave(); return true;
  }

  function addHTML(){
    if(!addAberto) return '';
    var alvo=acha(addAberto.id); if(!alvo) return '';
    var q=norm(addAberto.busca||'');
    var onde=alvo.cargo||rotulo(alvo)||'esta função';
    var h='<div class="og-mt">adicionar em '+escapeHTML(onde)+'</div>'+
      '<input class="og-addinp" data-addbusca placeholder="Nome da pessoa" value="'+escapeAttr(addAberto.busca||'')+'">';
    if(addAberto.busca && addAberto.busca.trim()){
      h+='<button data-addnovo class="gr">＋ criar <b>'+escapeHTML(addAberto.busca.trim())+'</b></button>';
    }
    var fora=pessoasDeFora().filter(function(p){ return !q || norm(p.name).indexOf(q)>=0; });
    if(fora.length){
      h+='<div class="og-mt">do cadastro do app</div>'+fora.slice(0,8).map(function(p){
        return '<button data-addpes="'+escapeAttr(p.id)+'">'+escapeHTML(p.name)+
          (p.setor?'<span class="og-sub2">'+escapeHTML(p.setor)+'</span>':'')+'</button>';
      }).join('');
    }
    var outros=pessoasDeOutrosSetores(addAberto.id).filter(function(x){ return q && norm(x.no.nome).indexOf(q)>=0; });
    if(outros.length){
      h+='<div class="og-mt">trazer de outro setor</div>'+outros.slice(0,8).map(function(x){
        return '<button data-addmover="'+x.no.id+'">'+escapeHTML(x.no.nome)+
          '<span class="og-sub2">está em '+escapeHTML(x.area.cargo||rotulo(x.area))+'</span></button>';
      }).join('');
    }
    if(!addAberto.busca && !fora.length){
      h+='<div class="og-nada" style="padding:6px 8px">Digite um nome para criar, ou para achar alguém de outro setor.</div>';
    }
    if(!q) h+='<div class="og-nada" style="padding:6px 8px;border-top:1px solid var(--border);margin-top:4px">'+
      'Para trazer alguém de outro setor, digite o nome dele aqui — ou arraste o cartão.</div>';
    return h;
  }

  function fecharAdd(){ addAberto=null; var e=MAIN&&MAIN.querySelector('.og-add'); if(e) e.remove(); }

  function pintarAdd(btn){
    var e=MAIN.querySelector('.og-add');
    if(!e){ e=document.createElement('div'); e.className='og-menu og-add'; MAIN.appendChild(e);
      e.onclick=function(ev){ ev.stopPropagation(); };   // clicar no vazio do painel não o fecha
    }
    e.innerHTML=addHTML();
    if(btn){ var r=btn.getBoundingClientRect();
      e.style.top=(r.bottom+6)+'px';
      e.style.left=Math.max(8, Math.min(r.left-60, window.innerWidth-300))+'px'; }
    e._btn=btn;
    var inp=e.querySelector('[data-addbusca]');
    if(inp){
      inp.onclick=function(ev){ ev.stopPropagation(); };
      inp.oninput=function(){ addAberto.busca=inp.value; var pos=inp.selectionStart; pintarAdd(e._btn);
        var n2=MAIN.querySelector('[data-addbusca]'); if(n2){ n2.focus(); try{ n2.setSelectionRange(pos,pos); }catch(x){} } };
      inp.onkeydown=function(ev){
        if(ev.key==='Enter'){ ev.preventDefault();
          var nome=(inp.value||'').trim(); if(!nome) return;
          var id=addAberto.id; fecharAdd(); adicionarPessoa(id, nome, null); render(MAIN); }
        else if(ev.key==='Escape'){ ev.preventDefault(); fecharAdd(); }
      };
      inp.focus();
    }
    e.querySelectorAll('[data-addnovo],[data-addpes],[data-addmover]').forEach(function(b){
      b.onclick=function(ev){ ev.stopPropagation();
        var id=addAberto.id, ok=false;
        if(b.hasAttribute('data-addnovo')) ok=adicionarPessoa(id, (addAberto.busca||'').trim(), null);
        else if(b.hasAttribute('data-addpes')){
          var pid=b.getAttribute('data-addpes');
          var p=people.filter(function(x){ return x.id===pid; })[0];
          ok=adicionarPessoa(id, p?p.name:'', pid);
        } else {
          // já está na árvore: é MOVER, não criar — senão a pessoa ficaria em dois lugares
          ok=mover(b.getAttribute('data-addmover'), id);
        }
        fecharAdd(); if(ok) render(MAIN);
      };
    });
  }

  function abrirAdd(id, btn){ fecharMenu(); addAberto={id:id, busca:''}; pintarAdd(btn); }

  // ── arrastar e soltar ─────────────────────────────────────────────────────────────────────
  // Três destinos, e o desenho avisa qual antes de largar:
  //   · área da lista lateral → muda de setor (o alvo está SEMPRE na tela, mesmo sendo a 17ª)
  //   · em cima de um cartão  → passa a responder a ele
  //   · na borda de um cartão → só reordena entre irmãos
  var arrastando = null;
  function limparAlvos(){
    MAIN.querySelectorAll('.og-alvo,.og-antes,.og-depois,.og-it-alvo').forEach(function(e){
      e.classList.remove('og-alvo','og-antes','og-depois','og-it-alvo');
    });
  }
  function ondeSolta(card, ev){
    var r=card.getBoundingClientRect(), x=ev.clientX-r.left, borda=Math.min(22, r.width*0.28);
    if(x<borda) return 'antes';
    if(x>r.width-borda) return 'depois';
    return 'dentro';
  }
  function ligarArrastar(){
    if(_orgModo!=='editar') return;
    // ⚠️ DUPLO clique, não clique simples: um clique só brigaria com o começo do arrasto.
    //    É o atalho que faltava — sem ele, editar o nome de um setor exigia achar o `⋯`.
    MAIN.querySelectorAll('.og-no[data-no]').forEach(function(card){
      card.addEventListener('dblclick', function(ev){
        if(ev.target.closest('.og-acoes')) return;
        ev.preventDefault();
        if(typeof _orgEditar==='function') _orgEditar(card.getAttribute('data-no'));
      });
    });
    MAIN.querySelectorAll('.og-no[draggable="true"]').forEach(function(card){
      card.addEventListener('dragstart', function(ev){
        arrastando=card.getAttribute('data-no');
        try{ ev.dataTransfer.setData('text/plain', arrastando); ev.dataTransfer.effectAllowed='move'; }catch(e){}
        card.classList.add('og-arrastando');
      });
      card.addEventListener('dragend', function(){ card.classList.remove('og-arrastando'); arrastando=null; limparAlvos(); });
      card.addEventListener('dragover', function(ev){
        if(!arrastando) return;
        var alvo=card.getAttribute('data-no');
        if(alvo===arrastando || dentroDe(arrastando, alvo)) return;   // ciclo: nem mostra alvo
        ev.preventDefault(); limparAlvos();
        var onde=ondeSolta(card, ev);
        card.classList.add(onde==='dentro'?'og-alvo':(onde==='antes'?'og-antes':'og-depois'));
      });
      card.addEventListener('dragleave', function(){ card.classList.remove('og-alvo','og-antes','og-depois'); });
      card.addEventListener('drop', function(ev){
        if(!arrastando) return;
        ev.preventDefault(); ev.stopPropagation();
        var alvo=card.getAttribute('data-no'), onde=ondeSolta(card, ev), ok=false;
        if(onde==='dentro'){ ok=mover(arrastando, alvo); }
        else{
          var p=pai(alvo);
          if(p){
            var irmaos=p.filhos.map(function(f){return f.id;});
            var i=irmaos.indexOf(alvo);
            var antes = onde==='antes' ? alvo : (irmaos[i+1]||null);
            ok=mover(arrastando, p.id, antes);
          }
        }
        arrastando=null; limparAlvos();
        if(ok) render(MAIN);
      });
    });
    // a lista lateral como destino: é o que faz o arrastar funcionar de verdade nesta tela
    MAIN.querySelectorAll('.og-it[data-area]').forEach(function(it){
      var aid=it.getAttribute('data-area'); if(!aid) return;
      it.addEventListener('dragover', function(ev){
        if(!arrastando || aid===arrastando || dentroDe(arrastando, aid)) return;
        ev.preventDefault(); limparAlvos(); it.classList.add('og-it-alvo');
      });
      it.addEventListener('dragleave', function(){ it.classList.remove('og-it-alvo'); });
      it.addEventListener('drop', function(ev){
        if(!arrastando) return;
        ev.preventDefault();
        var ok=mover(arrastando, aid);
        arrastando=null; limparAlvos();
        if(ok) render(MAIN);
      });
    });
  }

  // ── painéis ───────────────────────────────────────────────────────────────────────────────
  function geralHTML(){
    var r=raiz();
    function cardA(a){
      var v=contaVagas(a);
      return '<button class="og-ga'+(v?' temvaga':'')+'" data-area="'+a.id+'">'+
        '<span class="og-ga-c">'+escapeHTML(a.cargo||rotulo(a)||'—')+(v?' ●':'')+'</span>'+
        '<span class="og-ga-l">'+escapeHTML(rotulo(a)||'')+' · '+contaPessoas(a)+'</span></button>';
    }
    var porCat={}; areas().forEach(function(a){ var c=catDe(a)||SEM_CAT; (porCat[c]=porCat[c]||[]).push(a); });
    var cats=categoriasEmOrdem().filter(function(c){ return porCat[c]; });
    var corpo;
    if(cats.length===1 && cats[0]===SEM_CAT){
      corpo='<div class="og-geral">'+porCat[SEM_CAT].map(cardA).join('')+'</div>';
    }else{
      // uma faixa por categoria, com a contagem de gente ao lado: é a leitura que o Diego pediu —
      // quanta gente tem no Administrativo, quanta na Produção
      corpo=cats.map(function(c){
        var qtd=porCat[c].reduce(function(s,a){ return s+contaPessoas(a); },0);
        return '<div class="og-cat"><div class="og-cat-t">'+escapeHTML(rotuloCat(c))+
          '<span>'+porCat[c].length+(porCat[c].length>1?' áreas':' área')+' · '+qtd+' pessoas</span></div>'+
          '<div class="og-geral">'+porCat[c].map(cardA).join('')+'</div></div>';
      }).join('');
    }
    return '<div class="og-tr">'+noHTML(r,'raiz')+
      '<div style="width:1.5px;height:20px;background:var(--border);margin:0 auto"></div>'+
      corpo+'</div>';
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
      '<ul>'+ramoHTML(a,'lider',true)+'</ul></div>';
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
    function itemHTML(x){
      return '<button class="og-it'+(S.area===x.a.id?' on':'')+'" data-area="'+x.a.id+'">'+
        '<span><span class="og-it-a">'+escapeHTML(x.nome)+'</span>'+
        '<span class="og-it-l">'+escapeHTML(x.lider)+'</span></span>'+
        '<span class="og-it-q">'+(x.v?'<span class="og-ponto" title="'+x.v+' vaga(s) aberta(s)"></span> ':'')+x.n+'</span></button>';
    }
    var porCat={}; vis.forEach(function(x){ var c=catDe(x.a)||SEM_CAT; (porCat[c]=porCat[c]||[]).push(x); });
    var cats=categoriasEmOrdem().filter(function(c){ return porCat[c]; });
    // enquanto ninguém categorizou nada, o cabeçalho é o de sempre: "Sem categoria" sozinho só
    // chamaria atenção para uma arrumação que ainda não foi feita
    if(cats.length===1 && cats[0]===SEM_CAT){
      h += '<div class="og-lb">Áreas</div>'+porCat[SEM_CAT].map(itemHTML).join('');
    }else{
      cats.forEach(function(c){
        h += '<div class="og-lb">'+escapeHTML(rotuloCat(c))+'</div>'+porCat[c].map(itemHTML).join('');
      });
    }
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
    // fora da área que rola, para continuar à vista por mais longa que fique a lista
    if(_orgModo==='editar') h += '<button class="og-nova" data-novaarea>＋ Nova área</button>';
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

    // sem permissão, a tela nunca fica em modo editar — nem por estado herdado de antes
    if(!podeEditar() && typeof _orgModo!=='undefined' && _orgModo==='editar') _orgModo='ver';

    var nv = contaVagas(raiz());
    var sub = contaPessoas(raiz())+' pessoas em '+areas().length+' áreas'+
      (nv ? ' · <button class="og-sub-vaga" data-vagas role="button">● '+nv+(nv>1?' vagas abertas':' vaga aberta')+'</button>' : '');
    var foco = document.body.classList.contains('og-focus');
    var barra = '<div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap">'+
      (podeEditar() ? '<span class="og-seg">'+
        '<button data-modo="ver"'+(_orgModo!=='editar'?' class="on"':'')+'><i class="ti ti-eye"></i>Visualizar</button>'+
        '<button data-modo="editar"'+(_orgModo==='editar'?' class="on"':'')+'><i class="ti ti-pencil"></i>Editar</button>'+
      '</span>' : '')+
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

    // ⚠️ A barra de desfazer só existe quando há o que desfazer, e some assim que se desfaz.
    //    Ela é o que torna o arrastar utilizável: sem rede, ninguém arrasta uma empresa inteira.
    var desf = (_orgModo==='editar' && ultimo)
      ? '<div class="og-desfazer"><button data-desfazer>↶ Desfazer</button>'+
        '<span>'+escapeHTML(ultimo.rotulo)+'</span></div>' : '';
    var ajuda = (_orgModo==='editar')
      ? '<div class="og-dica"><b>Duplo clique</b> num cartão para renomear · arraste para mover a '+
        '<b>função</b> com tudo abaixo · solte numa <b>área da lista</b> para mudar de setor · '+
        'na <b>borda</b> de um cartão, só reordena · <b>⋯</b> para o resto</div>' : '';

    MAIN.innerHTML = '<div class="og" style="padding:20px 4px 40px">'+head+ajuda+
      '<div class="og-corpo">'+
        '<aside class="og-lat">'+latHTML()+'</aside>'+
        '<div class="og-pal">'+desf+zoomBar+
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

    // ── fase 2 ──
    var na=MAIN.querySelector('[data-novaarea]'); if(na) na.onclick=function(){
      var id=novaArea(); S.area=id; salvar(); render(MAIN);
      if(id && typeof _orgEditar==='function') _orgEditar(id);   // já abre pronta para digitar
    };
    var db=MAIN.querySelector('[data-desfazer]'); if(db) db.onclick=function(){ desfazer(); };
    q('[data-menu]').forEach(function(b){ b.onclick=function(ev){
      ev.stopPropagation();
      if(menuAberto && menuAberto.id===b.getAttribute('data-menu')){ fecharMenu(); return; }
      abrirMenu(b.getAttribute('data-menu'), b);
    }; });
    q('[data-add]').forEach(function(b){ b.onclick=function(ev){
      ev.stopPropagation();
      if(addAberto && addAberto.id===b.getAttribute('data-add')){ fecharAdd(); return; }
      abrirAdd(b.getAttribute('data-add'), b);
    }; });
    ligarArrastar();
  }

  if(!window._ogBound){
    window._ogBound=true;
    window.addEventListener('resize', function(){ if(MAIN&&MAIN.querySelector('.og')) aplicarZoom(); });
    document.addEventListener('keydown', function(e){
      if(e.key!=='Escape') return;
      if(addAberto){ fecharAdd(); return; }
      if(menuAberto){ fecharMenu(); return; }
      if(document.body.classList.contains('og-focus')){
        document.body.classList.remove('og-focus'); if(MAIN&&MAIN.querySelector('.og')) render(MAIN);
      }
    });
    document.addEventListener('click', function(){ if(menuAberto) fecharMenu(); if(addAberto) fecharAdd(); });
  }

  // `instantaneo` sai para fora porque o `_orgDel` vive no index.html e precisa gravar o ponto de
  // retorno antes de excluir — senão o desfazer não cobriria justamente a operação mais perigosa.
  window.ORG = { render:render, repintar:repintar, instantaneo:instantaneo,
                 podeEditar:podeEditar, _estado:function(){ return S; } };
})();
