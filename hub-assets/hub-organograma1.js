/* ══ RH › Organograma — fase 1 do RH_Organograma__Blueprint.md ═══════════════════════════════
   Namespace ORG · prefixo .og- · par do hub-organograma1.css

   O QUE É HOJE (01/12): a árvore é UMA só, e serve para ver e para editar.
   · VER — a árvore clássica da empresa inteira: Klain → direção → (categorias) → setores
     pendurados em coluna. Clicar num setor ABRE o cartão dele ali mesmo, com a equipe dentro.
     Mostra o braço direito em roxo e a vaga aberta em âmbar. É só leitura.
   · EDITAR — a MESMA árvore, com um painel ao lado: clicar num nó seleciona, e os campos dele
     aparecem no painel. "＋ pessoa" e "＋ setor" ficam à vista onde o item nasce.
   · EDITAR EM LISTA — o índice recolhível de antes, com os campos de uma linha por vez. Fica
     até o editar na árvore provar que o substitui (⚙ → "Editar em lista").

   ⚠️ O QUE JÁ EXISTIU E SAIU, para ninguém "consertar" de volta: a lista lateral de setores e a
      árvore de UM setor (com zoom manual e ramos que fechavam). Saíram em 01/12, a pedido do
      Diego — "não precisa mais ter aquele menu de setor do lado e nem abrir somente o setor".

   ⚠️ DEPENDE do index.html: `_orgLoad`, `_orgData`, `_orgModo`, `_orgEditId`, `_orgRotulo`,
      `_orgFilhosVisiveis`, `_orgEditar/_orgSalvar/_orgCancelar/_orgAddFilho/_orgDel`, `hubHead`,
      `escapeHTML`, `escapeAttr`. A camada de dado (migração v1→v2 da fase 0) ficou lá de propósito:
      movê-la junto seria mexer em duas coisas testadas ao mesmo tempo.
   ────────────────────────────────────────────────────────────────────────────────────────── */
(function(){
  'use strict';

  // ⚠️ SEM o prefixo `taskflow_`: é preferência de quem está olhando (o filtro e a arrumação do
  //    editar), não dado da empresa. O "GUIA DE MIGRAÇÃO PARA BACKEND" do index.html separa
  //    exatamente isso — lista (A) compartilhada, lista (B) por usuário. Isto é (B).
  var LS_PREF = 'org_pref_v1';
  // Abaixo desta escala o nome deixa de ser legível. A tela antiga escalava até 0,48 sem
  // perguntar, e o nome de 12,5px saía com 6px. Abaixo do piso, rola em vez de encolher.
  var PISO = 0.7;
  var GERAL = '', VAGAS = '__vagas';

  var MAIN = null;
  // `eAgrupa` é só do editar: 'setor' (lista corrida) ou 'categoria' (blocos sob Administrativo,
  // Produção…). Com 20 setores a lista corrida fica longa — pedido do Diego, 30/11.
  // `eAberto` = quais linhas do índice do editar estão abertas; `eEdit` = a linha cujos campos
  // estão à mostra (uma por vez, e de propósito: duas abertas já é a página gorda de novo).
  // `ab` = os cartões de setor ABERTOS na árvore, mostrando a equipe. ⚠️ Fica só na memória, de
  // propósito: a tela sempre abre com tudo fechado, que é "o normal dela" (Diego, 01/12).
  // `eLista` = editar pelo índice antigo, em vez de na árvore (guardado: é escolha da pessoa).
  // `novo` = o item sendo criado no editar da árvore — rascunho, só na memória.
  var S = { area:GERAL, busca:'', ab:{}, eAgrupa:'categoria', eAjuda:false,
            eAberto:{}, eEdit:null, eLista:false, novo:null };

  // ⚠️ UMA vez só. Ler a preferência a cada render atropelaria qualquer mudança de estado feita
  //    em memória entre um desenho e outro — e deixa o repintar() dependente do que está gravado.
  var prefLida = false;
  function lerPref(){
    if(prefLida) return; prefLida = true;
    try{ var p=JSON.parse(localStorage.getItem(LS_PREF)||'{}');
      if(p && typeof p==='object'){ S.area=p.area||GERAL;
        S.eAgrupa=p.eAgrupa||'categoria'; S.eAjuda=!!p.eAjuda; S.eAberto=p.eAberto||{};
        S.eLista=!!p.eLista; } }catch(e){}
  }
  function salvar(){
    try{ localStorage.setItem(LS_PREF, JSON.stringify({area:S.area,
      eAgrupa:S.eAgrupa, eAjuda:S.eAjuda, eAberto:S.eAberto, eLista:S.eLista})); }catch(e){}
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
  // ⚠️ A raiz é a EMPRESA. Abaixo dela vêm as DIREÇÕES (o Diego e o Mauro), e só então os SETORES.
  //    📌 Quem mexer: NÃO volte a ler `raiz().filhos` como se fossem os setores — são as direções.
  function direcoes(){ var r=raiz(); return r ? (r.filhos||[]) : []; }
  // ⚠️ SETOR é `tipo:'setor'`, em QUALQUER profundidade — não "o que está logo abaixo de uma
  //    direção". Foi o que destravou o nível intermediário (um "Gerente de Produção" entre o
  //    Diego e parte dos setores). A ordem é a da árvore, com o pai antes dos filhos.
  function areas(){
    var out=[];
    direcoes().forEach(function(d){
      (function w(n){ (n.filhos||[]).forEach(function(f){
        if(f.tipo==='setor'){ out.push(f); w(f); } }); })(d);
    });
    return out;
  }
  function setorPai(a){ var p=a&&pai(a.id); return (p && p.tipo==='setor') ? p : null; }
  function fundura(a){ var n=0, p=setorPai(a); while(p){ n++; p=setorPai(p); } return n; }
  function direcaoDe(a){
    var p=a&&pai(a.id);
    while(p && p.tipo==='setor') p=pai(p.id);
    return (p && p.tipo==='direcao') ? p : null;
  }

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
  // ⚠️ Vale para SETOR também, não só para `pessoa`: um setor sem responsável é exatamente uma
  //    vaga aberta — é assim que o "Gerente de Produção" sem nome aparece.
  function ehVaga(n){
    return n && (n.tipo==='pessoa' || n.tipo==='setor') && !n.nome && (n.cargo || n.vagaDesde);
  }
  function bracoDe(n){ return filhos(n).filter(function(f){ return f.braco; })[0] || null; }

  function conta(n, fn){
    if(!n) return 0;
    var t = fn(n) ? 1 : 0;
    (n.filhos||[]).forEach(function(f){ t += conta(f, fn); });
    return t;
  }
  // ⚠️ A MESMA pessoa pode ocupar DUAS funções — o Rogério liderando Doces e Pipoca, por exemplo.
  //    Contar os cartões diria "63 pessoas" sem ninguém ter entrado na empresa. Então quem tem
  //    `pessoaId` conta UMA vez por PESSOA, não por cartão.
  // 📌 Quem não tem vínculo conta por cartão, de propósito: sem `pessoaId` não dá para saber se
  //    dois "Matheus" são a mesma pessoa em dois setores ou duas pessoas diferentes — e existem
  //    dois Matheus de verdade na estrutura. Juntar pelo nome erraria para o lado de ESCONDER
  //    gente, que é o erro pior dos dois.
  // Aceita um nó OU uma lista de nós (a equipe de uma direção, sem contar a própria direção).
  function contaPessoas(n){
    var vistos={}, total=0;
    (function w(x){
      if(!x) return;
      if(Array.isArray(x)){ x.forEach(function(y){ w(y); }); return; }
      if(x.nome){
        if(x.pessoaId){ if(!vistos[x.pessoaId]){ vistos[x.pessoaId]=true; total++; } }
        else total++;
      }
      (x.filhos||[]).forEach(function(y){ w(y); });
    })(n);
    return total;
  }
  function contaVagas(n){ return conta(n, ehVaga); }

  // ── o que é DO SETOR, sem o que é dos setores dentro dele ─────────────────────────────────
  // 🐞 Desde que setor passou a caber dentro de setor (v5), tudo que somava "por setor" passou a
  //    contar a mesma gente mais de uma vez: uma vez no setor dela e outra em cada setor acima.
  //    Foi o "Produção · 93 pessoas" numa empresa de 64 que o Diego mandou no print de 30/11, e o
  //    mesmo defeito fazia a vaga e a pessoa buscada aparecerem repetidas.
  // 📌 Regra: para SOMAR ou LISTAR por setor, use `proprios()` — cada pessoa está em exatamente um
  //    setor. Para dizer quanta gente um responsável tem ABAIXO dele, aí sim `contaPessoas()`.
  function proprios(a){
    var out=[];
    (function w(n){ (n.filhos||[]).forEach(function(f){
      if(f.tipo==='setor') return;
      out.push(f); w(f); }); })(a);
    return out;
  }
  function subsetores(a){ return ((a&&a.filhos)||[]).filter(function(f){ return f.tipo==='setor'; }); }
  // o setor tem alguém além do responsável? É o que decide se o cartão dele abre — a mesma conta
  // que o `genteHTML()` faz para montar a lista (gente com nome ou vaga, sem os setores de dentro)
  function temEquipe(a){ return proprios(a).some(function(p){ return p.nome || ehVaga(p); }); }
  // gente de uma FAIXA (uma categoria): o responsável e os próprios de cada setor dela
  function contaFaixa(lista){
    var vistos={}, total=0;
    function um(x){
      if(!x.nome) return;
      if(x.pessoaId){ if(!vistos[x.pessoaId]){ vistos[x.pessoaId]=true; total++; } }
      else total++;
    }
    lista.forEach(function(a){ um(a); proprios(a).forEach(um); });
    return total;
  }

  function listaVagas(){
    var out=[];
    areas().forEach(function(a){
      if(ehVaga(a)) out.push({no:a, area:a});
      proprios(a).forEach(function(n){ if(ehVaga(n)) out.push({no:n, area:a}); });
    });
    return out;
  }

  // ⚠️ A faixa dos acentos vai com ESCAPE (\u0300-\u036f), não com o caractere combinante colado
  //    no arquivo: colado, ele é invisível no editor e some na primeira ferramenta que reescreve
  //    a linha — e aí a busca para de achar "Rogério" digitando "rogerio", sem erro nenhum.
  function norm(s){ return (s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim().toLowerCase(); }

  // ⚠️ A árvore é um DESENHO, não um formulário. Não tem arrastar, menu nem botão de editar:
  //    TODA a edição vive na tela Editar. Decisão do Diego em 30/11, depois de duas rodadas
  //    minhas empilhando gesto escondido sobre gesto escondido em cima da árvore: ele criou um
  //    setor e não achou como pôr gente, nem como dizer quem responde por ele. A conclusão é
  //    simples e vale guardar: **árvore é bom desenho e péssimo formulário.**
  //    📌 Se bater a tentação de pôr um "+" ou um "⋯" no cartão, não ponha. Abrir o cartão para
  //    VER a equipe não é editar — e é o único clique que a árvore tem.

  // ══ OPERAÇÕES — fase 2 ═════════════════════════════════════════════════════════════════
  // ⚠️ UM GESTO, UM SIGNIFICADO. Arrastar move SEMPRE a função, com tudo abaixo. Trocar quem a
  //    ocupa é ação com nome escrito no menu, e o menu é dividido em "função" e "pessoa" com a
  //    divisão visível. É a confusão que esta tela existe para evitar — não ceda à tentação de
  //    deixar arrastar "a pessoa" também: é aí que se perde a noção do que foi movido.
  function acha(id){ return (typeof _orgFind==='function') ? _orgFind(id) : null; }
  function pai(id){ return (typeof _orgFindParent==='function') ? _orgFindParent(id) : null; }
  function ehRaiz(n){ var r=raiz(); return !!(r && n && n.id===r.id); }
  // ÁREA = filho de uma DIREÇÃO. Nela o `cargo` não é um cargo: é o NOME DO SETOR.
  function ehArea(n){ return !!(n && n.tipo==='setor'); }
  function ehDirecao(n){ return !!(n && n.tipo==='direcao'); }
  function hojeBR(){ var d=new Date(); return ('0'+d.getDate()).slice(-2)+'/'+('0'+(d.getMonth()+1)).slice(-2); }

  // ── desfazer por instantâneo ──────────────────────────────────────────────────────────────
  // ⚠️ Guardo a árvore inteira em JSON antes de cada operação, em vez de escrever o inverso de
  //    cada uma. Com ~100 nós o custo é irrelevante e não existe operação cujo inverso eu possa
  //    errar. Desfazer aqui não é enfeite: o dado é compartilhado e a tela fica no HUB — um
  //    arrastar sem querer reorganiza a empresa para todo mundo.
  // ⚠️ O instantâneo é tirado em TODA operação, mas a barra só aparece depois de uma EXCLUSÃO.
  //    Por quê: o argumento original do desfazer era do tempo do arrastar, quando um gesto sem
  //    querer reorganizava a empresa. No formulário o que você digitou você vê e digita de volta,
  //    e a barra piscando a cada campo virou ruído (Diego, 30/11). Excluir é a única ação que
  //    NÃO se desfaz digitando: ela leva a função e remaneja a equipe.
  //    📌 O instantâneo continua sendo o da ÚLTIMA operação, qualquer que seja. Por isso a barra
  //    some assim que você faz outra coisa: desfazer um excluir de dez edições atrás restauraria
  //    a árvore inteira e apagaria as dez — pior do que não oferecer.
  var ultimo = null;   // {json, rotulo, perigoso}
  function instantaneo(rot, perigoso){
    var r=raiz();
    if(r) ultimo={json:JSON.stringify(r), rotulo:rot||'a última mudança', perigoso:!!perigoso};
  }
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

  // ⚠️ Nasce sob a PRIMEIRA direção, não sob a raiz: filho da raiz seria uma direção nova, não um
  //    setor. Depois é só trocar o "responde a" dele para onde quiser, inclusive outro setor.
  function novaArea(){
    var d=direcoes()[0]; if(!d) return null;
    instantaneo('criou um setor');
    if(!d.filhos) d.filhos=[];
    var n={ id:_orgNewId(), nome:'', cargo:'', tipo:'setor', braco:false,
            pessoaId:null, vagaDesde:null, filhos:[] };
    d.filhos.push(n); _orgSave(); return n.id;
  }

  // ══ QUEM RESPONDE PELA FUNÇÃO ══════════════════════════════════════════════════════════════
  function cartaoPessoa(nome, pessoaId){
    return { id:_orgNewId(), nome:nome||'', cargo:'', tipo:'pessoa',
             braco:false, pessoaId:pessoaId||null, vagaDesde:null, filhos:[] };
  }
  // Põe alguém de fora na função. ⚠️ Quem estava nela NÃO some: vira um cartão da equipe.
  function definirResponsavel(id, nome, pessoaId){
    var n=acha(id); if(!n) return false;
    var v=(nome||'').trim();
    if(!v){
      if(!n.nome) return false;
      instantaneo(n.nome+' saiu de '+(n.cargo||'uma função'));
      n.nome=''; n.pessoaId=null; n.vagaDesde=hojeBR(); _orgSave(); return true;
    }
    instantaneo(v+' assumiu '+(n.cargo||rotulo(n)||'a função'));
    var antes=n.nome, antesId=n.pessoaId;
    n.nome=v; n.pessoaId=pessoaId||null; n.vagaDesde=null;
    if(!n.filhos) n.filhos=[];
    if(antes) n.filhos.unshift(cartaoPessoa(antes, antesId));
    _orgSave(); return true;
  }
  // Sobe alguém DA EQUIPE para a função do próprio chefe: o cartão dele deixa de existir e a
  // equipe que pendurava nele passa a pendurar na função. É o caso "o Naércio é o encarregado".
  function tornarResponsavel(id){
    var n=acha(id), p=pai(id); if(!n||!p||!n.nome) return false;
    instantaneo(n.nome+' assumiu '+(p.cargo||rotulo(p)||'a função acima'));
    var antes=p.nome, antesId=p.pessoaId;
    p.nome=n.nome; p.pessoaId=n.pessoaId||null; p.vagaDesde=null;
    if(!p.cargo && n.cargo) p.cargo=n.cargo;
    var i=p.filhos.indexOf(n);
    p.filhos = (i>=0) ? p.filhos.slice(0,i).concat(n.filhos||[], p.filhos.slice(i+1))
                      : p.filhos.filter(function(f){ return f.id!==id; });
    if(antes) p.filhos.unshift(cartaoPessoa(antes, antesId));
    _orgSave(); return true;
  }
  function pessoaDoCadastroPorNome(nome){
    if(typeof people==='undefined'||!Array.isArray(people)) return null;
    var k=norm(nome);
    var c=people.filter(function(p){ return p && !p.archived && p.id!=='p1779098378105' && norm(p.name)===k; });
    return c.length===1 ? c[0] : null;   // dois homônimos: não chuta, deixa sem vínculo
  }
  // alguém com este nome já está NA EQUIPE deste setor? então é promoção, não um homônimo novo
  function daEquipe(areaId, nome){
    var a=acha(areaId), k=norm(nome), achou=null;
    if(!a) return null;
    (function w(n){ (n.filhos||[]).forEach(function(f){
      if(!achou && f.tipo==='pessoa' && f.nome && norm(f.nome)===k) achou=f; w(f); }); })(a);
    return achou;
  }

  // ══ TELA DE EDITAR ═════════════════════════════════════════════════════════════════════════
  // ⚠️ Um BLOCO POR SETOR, com os campos à vista. Nada de arrastar, nada de menu escondido:
  //    tudo o que dá para fazer está escrito num rótulo ou num campo. Foi o pedido do Diego em
  //    30/11, depois de a edição em cima da árvore falhar duas vezes seguidas.
  function todasAsPessoas(){
    var out=[];
    areas().forEach(function(a){
      (function w(n,prof){ (n.filhos||[]).forEach(function(f){
        out.push({no:f, area:a, prof:prof}); w(f,prof+1); }); })(a,0);
    });
    return out;
  }

  // ══ EDITAR: ÍNDICE RECOLHÍVEL ══════════════════════════════════════════════════════════════
  // ⚠️ Antes era um bloco gordo por setor, com todos os campos sempre à mostra: 21 setores viravam
  //    uma página interminável. Agora é um ÍNDICE — uma linha por item, só o nome — que abre em
  //    árvore, e os campos aparecem sob demanda no "editar" de cada linha. Pedido do Diego em
  //    30/11: "só os nomes, pra enxugar o tamanho, e do lado um editar".
  // 📌 As operações são as MESMAS de antes. O que mudou é quanto se mostra de uma vez.

  function novoSetorEm(paiId){
    var p=acha(paiId); if(!p) return null;
    instantaneo('criou um setor');
    if(!p.filhos) p.filhos=[];
    var n={ id:_orgNewId(), nome:'', cargo:'', tipo:'setor', braco:false,
            pessoaId:null, vagaDesde:null, filhos:[] };
    p.filhos.push(n); _orgSave(); return n.id;
  }

  function aberto(n){
    // empresa e direções abrem por padrão; setor fecha. É o que deixa a tela curta ao entrar.
    if(S.eAberto && Object.prototype.hasOwnProperty.call(S.eAberto, n.id)) return !!S.eAberto[n.id];
    return n.tipo==='empresa' || n.tipo==='direcao';
  }

  function rotuloLinha(n){
    if(n.tipo==='empresa') return { nome:(n.cargo||'Empresa'), sub:'' };
    if(n.tipo==='setor')   return { nome:(n.cargo||'Setor sem nome'),
                                    sub:(n.nome||'vaga aberta') };
    return { nome:(n.nome||'vaga aberta'), sub:(n.cargo||'') };
  }

  // `pn` = o formulário vai no PAINEL do editar na árvore. Os campos e os manipuladores são os
  // mesmos da lista; o painel só acrescenta o que lá não existe: o braço direito escolhido em
  // quem ele ajuda, e o "tornar vaga".
  function formHTML(n, pn){
    // `del` = o botão Excluir deste nó. Na lista ele fica junto das outras ações; no painel desce
    // para o rodapé, ao lado do OK.
    var t=n.tipo, h='<div class="ogl-form">', del='';
    if(t==='empresa'){
      h+= campo('Nome da empresa','<input class="oge-i" data-eempresa value="'+escapeAttr(n.cargo||'')+'" placeholder="Nome da empresa">')+
          '<div class="ogl-acoes"><button class="oge-add" data-eadddir>＋ pessoa na direção</button></div>';
    } else if(t==='direcao'){
      var sec=(n.filhos||[]).filter(function(f){ return f.tipo==='setor'; }).length;
      // ⚠️ excluir bloqueado com setores embaixo: promover transformaria os setores dele em
      //    direções, o oposto do que se quer
      del='<button class="ogl-del" data-edel="'+n.id+'"'+(sec?' disabled title="Mova os setores antes de excluir"':'')+'>Excluir</button>';
      h+= campo('Nome','<input class="oge-i" data-enome="'+n.id+'" value="'+escapeAttr(n.nome||'')+'" placeholder="Nome">')+
          campo('Cargo','<input class="oge-i" data-ecargo="'+n.id+'" value="'+escapeAttr(n.cargo||'')+'" placeholder="cargo">')+
          (pn ? campo('Braço direito', bracoSelHTML(n)) : '')+
          '<div class="ogl-acoes">'+
            '<button class="oge-add" data-eaddsetor="'+n.id+'">＋ setor</button>'+
            (pn ? '' : del)+
          '</div>';
    } else if(t==='setor'){
      var cats=categoriasApp(), atual=catDe(n);
      var opc='<option value="">sem categoria</option>'+cats.map(function(c){
        return '<option value="'+escapeAttr(c)+'"'+(c===atual?' selected':'')+'>'+escapeHTML(c)+'</option>'; }).join('');
      var lista=(typeof people!=='undefined'&&Array.isArray(people))
        ? people.filter(function(p){ return p&&!p.archived&&p.name&&p.id!=='p1779098378105'; }) : [];
      del='<button class="ogl-del" data-edel="'+n.id+'">Excluir</button>';
      h+= campo('Nome do setor','<input class="oge-i" data-esetor="'+n.id+'" value="'+escapeAttr(n.cargo||'')+'" placeholder="Nome do setor">')+
          campo('Responsável','<input class="oge-i" list="ogl-sug-'+n.id+'" data-eresp="'+n.id+'" value="'+escapeAttr(n.nome||'')+'" placeholder="ninguém — vaga aberta">'+
            '<datalist id="ogl-sug-'+n.id+'">'+lista.map(function(p){ return '<option value="'+escapeAttr(p.name)+'">'; }).join('')+'</datalist>')+
          (pn ? campo('Braço direito', bracoSelHTML(n)) : '')+
          campo('Categoria','<select class="oge-i" data-ecat="'+n.id+'">'+opc+'</select>')+
          campo('Responde a', botaoPai(n))+
          '<div class="ogl-acoes">'+
            '<span class="ogl-ord"><button data-emove="cima:'+n.id+'" title="Subir">↑</button>'+
              '<button data-emove="baixo:'+n.id+'" title="Descer">↓</button></span>'+
            '<button class="oge-add" data-eadd="'+n.id+'">＋ pessoa</button>'+
            '<button class="oge-add" data-eaddsetor="'+n.id+'">＋ subsetor</button>'+
            (pn ? '' : del)+
          '</div>';
    } else {
      var p=pai(n.id);
      var sobe = n.nome ? '<button class="oge-add" data-esobe="'+n.id+'">↑ tornar responsável por '+
        escapeHTML(p?(p.cargo||p.nome||'quem está acima'):'')+'</button>' : '';
      del='<button class="ogl-del" data-edel="'+n.id+'">Excluir</button>';
      h+= campo('Pessoa','<input class="oge-i" data-enome="'+n.id+'" value="'+escapeAttr(n.nome||'')+'" placeholder="Vaga aberta — sem ninguém">')+
          campo('Cargo','<input class="oge-i" data-ecargo="'+n.id+'" value="'+escapeAttr(n.cargo||'')+'" placeholder="cargo">')+
          campo('Responde a', botaoPai(n))+
          '<div class="ogl-acoes">'+
            '<span class="ogl-ord"><button data-emove="cima:'+n.id+'" title="Subir">↑</button>'+
              '<button data-emove="baixo:'+n.id+'" title="Descer">↓</button></span>'+
            '<label class="oge-br"><input type="checkbox" data-ebraco="'+n.id+'"'+(n.braco?' checked':'')+'><span>braço direito</span></label>'+
            // No painel as duas ações da pessoa vão EMPILHADAS, uma por linha: promover em cima,
            // abrir a vaga embaixo. Lado a lado, "tornar vaga" ficava solto no fim da linha da
            // caixinha e o Diego pediu para descer (01/12). Na lista segue como era.
            (pn ? (n.nome ? '<div class="og-pn-pilha">'+sobe+
                    '<button class="oge-add" data-evaga="'+n.id+'">tornar vaga aberta</button></div>' : '')
                : sobe+del)+
          '</div>';
    }
    // ⭐ Rodapé do painel: "Excluir" à esquerda e um OK à direita. O OK não grava nada — cada campo
    //    já vale na hora — ele só FECHA o painel. Sem ele não havia como saber que tinha acabado:
    //    "coloca um OK ou algo assim, pra entender que finalizei e posso fechar essa telinha"
    //    (Diego, 01/12). 📌 Tela limpa não é tela sem ponto final.
    if(pn) h+='<div class="og-pn-pe">'+del+'<button class="og-bt pri" data-pnok>OK</button></div>';
    return h+'</div>';
  }
  function campo(rot, dentro){
    return '<label class="ogl-c"><span>'+escapeHTML(rot)+'</span>'+dentro+'</label>';
  }

  function linhaHTML(n, nivel, visiveis){
    if(visiveis && !visiveis[n.id]) return '';
    var fs=(n.filhos||[]);
    var ab=aberto(n), r=rotuloLinha(n), ed=(S.eEdit===n.id);
    var qtd=(n.tipo==='pessoa')?0:contaPessoas(n);
    // ⚠️ A cor diz o PAPEL, não o nível: empresa azul, direção verde, braço direito roxo, vaga
    //    âmbar. ⚠️ Vaga ganha do braço quando os dois valem — a linha diz "vaga aberta", e a cor
    //    tem de concordar com o que está escrito.
    var cls=['ogl-l'];
    if(ed) cls.push('on');
    if(ehVaga(n)) cls.push('vaga'); else if(n.braco) cls.push('braco');
    // a empresa é a raiz: não se arrasta
    var arrasta = (n.tipo==='empresa') ? '' : ' draggable="true"';
    var h='<div class="'+cls.join(' ')+'" data-tipo="'+(n.tipo||'pessoa')+'" data-row="'+n.id+'"'+arrasta+'>'+
      (fs.length
        ? '<button class="ogl-tog" data-tog="'+n.id+'">'+(ab?'▾':'▸')+'</button>'
        : '<span class="ogl-tog vazio">·</span>')+
      '<span class="ogl-nome">'+escapeHTML(r.nome)+'</span>'+
      (n.braco && !ehVaga(n) ? '<span class="ogl-br">braço</span>' : '')+
      (r.sub?'<span class="ogl-sub">'+escapeHTML(r.sub)+'</span>':'')+
      (qtd?'<span class="ogl-qtd">'+qtd+'</span>':'')+
      '<button class="ogl-ed" data-oed="'+n.id+'">'+(ed?'fechar':'editar')+'</button>'+
      '</div>';
    if(ed) h+=formHTML(n);
    // ⚠️ Os filhos vão DENTRO de um `.ogl-kids`, não soltos com `padding-left` crescente. A
    //    indentação por padding dava a "tripa corrida" que o Diego viu (30/11): sem nada ligando
    //    uma linha à outra, o olho tem de contar pixels para saber de quem é filho de quem.
    //    Aninhado, a borda esquerda do `.ogl-kids` vira a LINHA-GUIA de cada nível, de graça.
    if(ab || visiveis){
      var dentro=fs.map(function(f){ return linhaHTML(f, nivel+1, visiveis); }).join('');
      if(dentro) h+='<div class="ogl-kids">'+dentro+'</div>';
    }
    return h;
  }

  function editorHTML(){
    var r=raiz(), q=norm(S.busca);
    // na busca, mostra quem casa E todos os pais dele — senão o resultado fica sem contexto
    var visiveis=null;
    if(q){
      visiveis={};
      (function w(n, pais){
        var txt=norm((n.nome||'')+' '+(n.cargo||''));
        var cadeia=pais.concat([n.id]);
        if(txt.indexOf(q)>=0) cadeia.forEach(function(id){ visiveis[id]=true; });
        (n.filhos||[]).forEach(function(f){ w(f, cadeia); });
      })(r, []);
      if(!Object.keys(visiveis).length) visiveis=null;
    }
    var desf = (ultimo && ultimo.perigoso)
      ? '<div class="og-desfazer"><button data-desfazer>↶ Desfazer</button>'+
        '<span>'+escapeHTML(ultimo.rotulo)+'</span></div>' : '';
    var corpo = (q && !visiveis)
      ? '<div class="og-nada" style="padding:14px">Nada com esse nome.</div>'
      : linhaHTML(r, 0, visiveis);
    return '<div class="oge">'+
      '<div class="oge-barra">'+
        '<input class="og-busca oge-busca" data-busca placeholder="Buscar pessoa ou setor" value="'+escapeAttr(S.busca)+'">'+
        '<button class="oge-aj'+(S.eAjuda?' on':'')+'" data-eajuda title="Como funciona">?</button>'+ desf +
      '</div>'+
      (S.eAjuda ? '<p class="oge-ajuda">Clique em <b>editar</b> na linha para abrir os campos dela. '+
        '<b>Responsável</b> é quem responde pelo setor: se o nome já estiver na equipe, a pessoa sobe '+
        'e some da lista de baixo. <b>Responde a</b> muda de chefe ou de setor.</p>' : '')+
      '<div class="ogl">'+corpo+'</div></div>';
  }
  function aplicarResponsavel(areaId, valor){
    var v=(valor||'').trim();
    var naEquipe = v ? daEquipe(areaId, v) : null;
    if(naEquipe) return tornarResponsavel(naEquipe.id);
    var p = v ? pessoaDoCadastroPorNome(v) : null;
    return definirResponsavel(areaId, v, p?p.id:null);
  }

  // ══ ARRASTAR NO ÍNDICE ═════════════════════════════════════════════════════════════════════
  // ⚠️ Aqui arrastar FAZ sentido, e na árvore não fazia. A diferença não é capricho: no índice o
  //    alvo é uma LINHA, as linhas são todas iguais e empilhadas, e dá para dizer "antes", "depois"
  //    ou "dentro" pela altura do ponteiro. Na árvore os alvos eram cartões espalhados em duas
  //    dimensões, e o mesmo gesto significava três coisas diferentes conforme onde caísse.
  // 📌 Reparentar continua existindo também no campo "Responde a": arrastar não serve no celular.
  var arrastandoL = null;

  // Quem pode morar onde. Sem isto o arrastar deixaria pôr um setor dentro de uma pessoa, que não
  // é estrutura — é engano que só se descobre depois.
  function podeEntrar(no, destino){
    if(!no || !destino) return false;
    if(no.id===destino.id || dentroDe(no.id, destino.id)) return false;
    if(destino.tipo==='empresa') return no.tipo==='direcao';
    if(no.tipo==='direcao') return false;                    // direção só mora na empresa
    if(no.tipo==='setor') return destino.tipo==='direcao' || destino.tipo==='setor';
    return true;                                             // pessoa vai em qualquer lugar
  }

  function zonaDrop(row, ev){
    var r=row.getBoundingClientRect(), y=ev.clientY-r.top;
    if(y < r.height*0.3) return 'antes';
    if(y > r.height*0.7) return 'depois';
    return 'dentro';
  }
  function limparZonas(){
    MAIN.querySelectorAll('.dz-antes,.dz-depois,.dz-dentro,.ogl-arrastando').forEach(function(e){
      e.classList.remove('dz-antes','dz-depois','dz-dentro','ogl-arrastando'); });
  }
  // o que o gesto significa, resolvido num lugar só — usado para pintar e para soltar
  function alvoDoDrop(row, ev){
    var alvoId=row.getAttribute('data-row'), z=zonaDrop(row, ev);
    var no=acha(arrastandoL), alvo=acha(alvoId);
    if(!no || !alvo) return null;
    if(z==='dentro'){
      return podeEntrar(no, alvo) ? {destino:alvo.id, antes:null, zona:'dentro'} : null;
    }
    var p=pai(alvoId);
    if(!p || !podeEntrar(no, p)) return null;
    var irmaos=(p.filhos||[]).map(function(f){ return f.id; });
    var i=irmaos.indexOf(alvoId);
    var antes = (z==='antes') ? alvoId : (irmaos[i+1]||null);
    if(antes===no.id) return null;                           // soltar no próprio lugar
    return {destino:p.id, antes:antes, zona:z};
  }

  function ligarArrastarIndice(){
    MAIN.querySelectorAll('.ogl-l[draggable="true"]').forEach(function(row){
      row.addEventListener('dragstart', function(ev){
        arrastandoL=row.getAttribute('data-row');
        try{ ev.dataTransfer.setData('text/plain', arrastandoL); ev.dataTransfer.effectAllowed='move'; }catch(e){}
        row.classList.add('ogl-arrastando');
      });
      row.addEventListener('dragend', function(){ arrastandoL=null; limparZonas(); });
      row.addEventListener('dragover', function(ev){
        if(!arrastandoL) return;
        var a=alvoDoDrop(row, ev); if(!a) return;
        ev.preventDefault(); limparZonas();
        MAIN.querySelectorAll('[data-row="'+arrastandoL+'"]').forEach(function(e){ e.classList.add('ogl-arrastando'); });
        row.classList.add(a.zona==='dentro'?'dz-dentro':(a.zona==='antes'?'dz-antes':'dz-depois'));
      });
      row.addEventListener('dragleave', function(){ row.classList.remove('dz-antes','dz-depois','dz-dentro'); });
      row.addEventListener('drop', function(ev){
        if(!arrastandoL) return;
        ev.preventDefault(); ev.stopPropagation();
        var a=alvoDoDrop(row, ev), id=arrastandoL;
        arrastandoL=null; limparZonas();
        if(!a) return;
        // cair dentro de uma linha fechada abre ela: senão o que você moveu some de vista
        if(a.zona==='dentro'){ if(!S.eAberto) S.eAberto={}; S.eAberto[a.destino]=true; }
        if(mover(id, a.destino, a.antes)){ salvar(); render(MAIN); }
      });
    });
  }

  // sobe/desce entre os irmãos — o caminho de quem não arrasta (celular, ou mão trêmula)
  function reordenar(id, dir){
    var n=acha(id), p=pai(id); if(!n||!p) return false;
    var f=p.filhos||[], i=f.indexOf(n), j=i+(dir==='cima'?-1:1);
    if(i<0 || j<0 || j>=f.length) return false;
    instantaneo('mudou a ordem');
    f.splice(i,1); f.splice(j,0,n);
    _orgSave(); return true;
  }

  function ligarEditor(){
    var q=function(s){ return MAIN.querySelectorAll(s); };
    q('[data-esetor]').forEach(function(i){ i.onchange=function(){
      var n=acha(i.getAttribute('data-esetor')); if(!n) return;
      var v=(i.value||'').trim(); if(v===(n.cargo||'')) return;
      instantaneo('renomeou o setor '+(n.cargo||v)); n.cargo=v; _orgSave(); aposCampo(); }; });
    q('[data-eresp]').forEach(function(i){ i.onchange=function(){
      var id=i.getAttribute('data-eresp'), n=acha(id); if(!n) return;
      if((i.value||'').trim()===(n.nome||'')) return;
      if(aplicarResponsavel(id, i.value)) aposCampo(); }; });
    q('[data-ecat]').forEach(function(s){ s.onchange=function(){
      var n=acha(s.getAttribute('data-ecat')); if(!n) return;
      instantaneo('mudou a categoria de '+(n.cargo||'uma área'));
      if(s.value) n.categoria=s.value; else delete n.categoria;
      _orgSave(); render(MAIN); }; });
    q('[data-enome]').forEach(function(i){ i.onchange=function(){
      var n=acha(i.getAttribute('data-enome')); if(!n) return;
      var v=(i.value||'').trim(); if(v===(n.nome||'')) return;
      instantaneo(v?('renomeou para '+v):'deixou uma função vaga');
      n.nome=v; if(!v){ n.pessoaId=null; n.vagaDesde=hojeBR(); } else { n.vagaDesde=null; }
      _orgSave(); aposCampo(); }; });
    q('[data-ecargo]').forEach(function(i){ i.onchange=function(){
      var n=acha(i.getAttribute('data-ecargo')); if(!n) return;
      var v=(i.value||'').trim(); if(v===(n.cargo||'')) return;
      instantaneo('mudou o cargo de '+(n.nome||'uma função')); n.cargo=v; _orgSave(); aposCampo(); }; });
    // o seletor de "responde a" virou painel: um botão por nó, abrindo a mesma lista
    q('[data-pai]').forEach(function(b){ b.onclick=function(ev){
      ev.stopPropagation();
      if(paiAberto && paiAberto.id===b.getAttribute('data-pai')){ fecharPai(); return; }
      abrirPai(b.getAttribute('data-pai'), b); }; });
    q('[data-ebraco]').forEach(function(c){ c.onchange=function(){
      marcarBraco(c.getAttribute('data-ebraco')); render(MAIN); }; });
    q('[data-esobe]').forEach(function(b){ b.onclick=function(){
      if(tornarResponsavel(b.getAttribute('data-esobe'))) render(MAIN); }; });
    q('[data-eadd]').forEach(function(b){ b.onclick=function(){
      var id=b.getAttribute('data-eadd'), p=acha(id); if(!p) return;
      instantaneo('acrescentou uma pessoa'); if(!p.filhos) p.filhos=[];
      var novo=cartaoPessoa('', null); p.filhos.push(novo); _orgSave();
      if(!S.eAberto) S.eAberto={}; S.eAberto[id]=true; S.eEdit=novo.id; render(MAIN);
      var i=MAIN.querySelector('[data-enome="'+novo.id+'"]'); if(i) i.focus(); }; });
    q('[data-edel]').forEach(function(b){ b.onclick=function(){ _orgDel(b.getAttribute('data-edel')); }; });
    var em=MAIN.querySelector('[data-eempresa]'); if(em) em.onchange=function(){
      var r=raiz(); var v=(em.value||'').trim(); if(v===(r.cargo||'')) return;
      instantaneo('renomeou a empresa'); r.cargo=v; _orgSave(); aposCampo(); };
    var ad=MAIN.querySelector('[data-eadddir]'); if(ad) ad.onclick=function(){
      var r=raiz(); instantaneo('acrescentou alguém na direção');
      var novo=cartaoPessoa('', null); novo.tipo='direcao';
      r.filhos.push(novo); _orgSave(); S.eEdit=novo.id; render(MAIN);
      var i=MAIN.querySelector('[data-enome="'+novo.id+'"]'); if(i) i.focus(); };

    // ── índice: abrir/fechar e o "editar" de cada linha ──
    q('[data-tog]').forEach(function(b){ b.onclick=function(){
      var id=b.getAttribute('data-tog'), n=acha(id);
      if(!S.eAberto) S.eAberto={};
      S.eAberto[id] = !aberto(n);   // parte do estado efetivo, não do objeto cru
      salvar(); render(MAIN); }; });
    q('[data-oed]').forEach(function(b){ b.onclick=function(){
      var id=b.getAttribute('data-oed');
      S.eEdit = (S.eEdit===id) ? null : id;
      // abrir o editar de um item fechado também o abre: senão o que você acabou de criar
      // dentro dele não aparece
      if(S.eEdit){ if(!S.eAberto) S.eAberto={}; S.eAberto[id]=true; }
      render(MAIN); }; });
    ligarArrastarIndice();
    q('[data-emove]').forEach(function(b){ b.onclick=function(){
      var v=b.getAttribute('data-emove').split(':');
      if(reordenar(v[1], v[0])) render(MAIN); }; });
    q('[data-eaddsetor]').forEach(function(b){ b.onclick=function(){
      var paiId=b.getAttribute('data-eaddsetor');
      var id=novoSetorEm(paiId);
      if(!S.eAberto) S.eAberto={}; S.eAberto[paiId]=true;
      S.eEdit=id; salvar(); render(MAIN);
      var i=MAIN.querySelector('[data-esetor="'+id+'"]'); if(i) i.focus(); }; });
  }

  // ══ VISÃO GERAL ════════════════════════════════════════════════════════════════════════════
  // ⭐ É uma ÁRVORE CLÁSSICA: a empresa no topo, a direção logo abaixo e os setores pendurados,
  //    tudo ligado por linha. Só os nós têm cara nova (avatar, cartão arredondado).
  // 🚨 NÃO troque a árvore por grade de cartões. Eu troquei, em 30/11: o Diego disse "acho ela
  //    feia", eu entendi "mude o formato" e publiquei uma grade bonita. Resposta dele: "mas eu
  //    queria permanecer com a Árvore Clássica, só mais moderna". O formato é DECISÃO DELE desde o
  //    blueprint (decisão 7) — "feio" era a tinta. 📌 Pedido de "mais moderno" mexe no acabamento;
  //    para mexer no formato, pergunte.
  // Como 20 setores não cabem lado a lado, o último nível é PENDENTE: os setores descem em coluna,
  // presos a uma linha vertical (o "hanging" do Visio/PowerPoint). Setor dentro de setor pendura
  // um nível mais para dentro — é assim que o "Gerente de produção" aparece com o que é dele.
  // ⭐ É a ÚNICA tela de ver (01/12): clicar num setor ABRE o cartão dele ali mesmo, com a equipe
  //    dentro. Não existe mais "a árvore de um setor" nem a lista lateral — pedido do Diego: "o
  //    normal dele é exatamente como está na print, e o expandir mostra as demais pessoas".
  // ⚠️ Continua SÓ LEITURA: abrir e fechar cartão é navegação, não mexe no dado.

  // ── avatar ────────────────────────────────────────────────────────────────────────────────
  // A foto vem da mesma gaveta do resto do app (`_personPhotos`, por id de pessoa) — então só
  // existe para nó com `pessoaId`. ⚠️ `_personPhotos` é `let` de topo no index.html: lê-se pelo
  // identificador nu com guarda de `typeof`, igual ao `_orgData` e ao `macroSetores`.
  function fotoDe(n){
    try{
      if(n && n.pessoaId && typeof _personPhotos!=='undefined' && _personPhotos){
        var d=_personPhotos[String(n.pessoaId)], f=d && (d.foto||d);
        if(typeof f==='string' && f) return { src:f, y:(d && d.offsetY!=null) ? d.offsetY : 50 };
      }
    }catch(e){}
    return null;
  }
  function iniciais(nome){
    var p=String(nome||'').trim().split(/\s+/).filter(Boolean);
    if(!p.length) return '';
    // nome de uma palavra só é o normal aqui ("Rogério"): duas letras dele distinguem mais do
    // que uma inicial solta, com meia dúzia de "M" e "J" na mesma tela
    if(p.length===1) return p[0].charAt(0).toUpperCase()+p[0].charAt(1).toLowerCase();
    return (p[0].charAt(0)+p[p.length-1].charAt(0)).toUpperCase();
  }
  // ⚠️ A cor do avatar diz o PAPEL (direção verde, braço roxo, vaga âmbar, resto neutro) — a mesma
  //    língua do índice do editar. Não é cor por pessoa, de propósito: 60 bolinhas cada uma de uma
  //    cor viram confete e a tela volta a ser pesada.
  function avHTML(n, cls, titulo){
    var c='og-av'+(cls?' '+cls:''), t=titulo ? ' title="'+escapeAttr(titulo)+'"' : '';
    if(ehVaga(n)) return '<span class="'+c+' vaga"'+t+'></span>';
    var f=fotoDe(n);
    if(f) return '<span class="'+c+' foto"'+t+'><img src="'+escapeAttr(f.src)+'" alt="" style="object-position:center '+f.y+'%"></span>';
    return '<span class="'+c+'"'+t+'>'+escapeHTML(iniciais(rotulo(n)))+'</span>';
  }
  function plural(n, um, varios){ return n+' '+(n===1?um:varios); }

  // ── a MESMA árvore serve para ver e para editar ───────────────────────────────────────────
  // `ED` fica ligado só enquanto a árvore é desenhada para o modo editar (ver `arvoreEdHTML`).
  // Ligado, o desenho é o mesmo e cada nó vira um botão com `data-sel`: clicar SELECIONA, e os
  // campos do selecionado aparecem no painel ao lado. ⚠️ Nenhum gesto novo mora no cartão — nem
  // arrastar, nem "⋯", nem hover: foi nisso que a edição em cima da árvore falhou em 30/11.
  var ED = false;
  function selCls(id){ return (ED && !S.novo && S.eEdit===id) ? ' sel' : ''; }
  function selAttr(id){ return ED ? ' data-sel="'+id+'"' : ''; }
  // "＋ pessoa" / "＋ setor": escritos, à vista, no lugar exato onde o item novo vai nascer
  function maisHTML(txt, attr){
    return '<button class="og-mais" '+attr+'><i class="ti ti-plus"></i>'+txt+'</button>';
  }
  // o item que está sendo criado aparece na árvore ANTES de existir, tracejado, para a pessoa
  // ver onde ele vai entrar enquanto preenche o painel
  function fantasmaPessoaHTML(){
    var d=S.novo, rot = d.vaga ? 'Vaga aberta' : ((d.nome||'').trim() || 'Nova pessoa');
    return '<div class="og-gi"><span class="og-g novo sel"><span class="og-av p novo"></span>'+
      '<span class="og-g-t"><b data-nvrot>'+escapeHTML(rot)+'</b></span></span></div>';
  }
  function fantasmaSetorHTML(){
    var d=S.novo;
    return '<span class="og-sv novo sel"><span class="og-av lider novo"></span>'+
      '<span class="og-sv-t"><b data-nvrot>'+escapeHTML((d.nome||'').trim() || 'Novo setor')+'</b>'+
      '<span class="og-sv-p" data-nvsub>'+escapeHTML((d.resp||'').trim() || 'Vaga aberta')+'</span></span></span>';
  }

  // ── nós do topo: a empresa, a direção e o braço direito dela ──────────────────────────────
  function noTV(n, cls, sub){
    var emp = n.tipo==='empresa';
    var nome = emp ? (n.cargo||'Empresa') : (n.nome||n.cargo||'—');
    var av = emp ? '<span class="og-av empresa">'+escapeHTML(nome.charAt(0).toUpperCase())+'</span>'
                 : avHTML(n, cls);
    var tag = ED ? 'button' : 'span';
    return '<'+tag+' class="og-nm '+cls+selCls(n.id)+'"'+selAttr(n.id)+(!emp && n.cargo ? ' title="'+escapeAttr(n.cargo)+'"' : '')+'>'+av+
      '<span class="og-nm-t"><b>'+escapeHTML(nome)+'</b>'+(sub?'<span>'+sub+'</span>':'')+'</span></'+tag+'>';
  }
  // o braço direito da direção sai como RAMO LATERAL: o padrão "assistant" dos organogramas
  // clássicos (o Visio põe o assistente ao lado do chefe, fora da fila)
  function direcaoTV(d){
    var secs=areas().filter(function(a){ return direcaoDe(a)===d; }).length;
    var gente=contaPessoas(d.filhos||[]);
    var no=noTV(d, 'direcao', plural(secs,'setor','setores')+(gente?' · '+plural(gente,'pessoa','pessoas'):''));
    var b=bracoDe(d);
    if(!b || b.tipo==='setor') return no;
    var tag = ED ? 'button' : 'span';
    return '<span class="og-dupla">'+no+'<span class="og-lig"></span>'+
      '<'+tag+' class="og-nm braco'+(ehVaga(b)?' vaga':'')+selCls(b.id)+'"'+selAttr(b.id)+(b.cargo?' title="'+escapeAttr(b.cargo)+'"':'')+'>'+avHTML(b,'braco')+
        '<span class="og-nm-t"><i>braço direito</i><b>'+escapeHTML(ehVaga(b)?'Vaga aberta':(b.nome||'—'))+'</b></span>'+
      '</'+tag+'></span>';
  }

  // ── a equipe, que aparece quando o cartão do setor abre ───────────────────────────────────
  // ⚠️ É a MESMA gente que o `proprios()` conta: o que é DO setor, sem o que é dos setores dentro
  //    dele — esses já estão pendurados logo abaixo, cada um com o seu cartão.
  // · O braço direito vem primeiro, em roxo, como no cartão.
  // · Quem responde a alguém de dentro da equipe (um operador sob um encarregado) entra um
  //   degrau para dentro, com um fio na lateral.
  // · Nó em branco e "grupo" antigo não viram linha: os filhos sobem para o lugar deles.
  //   ⚠️ No EDITAR o nó em branco APARECE, como "sem nome": escondido, ninguém conseguiria
  //   preenchê-lo nem apagá-lo.
  function genteHTML(n){
    var b=bracoDe(n), fs=[];
    (function junta(lista){ lista.forEach(function(f){
      if(f.tipo==='setor') return;
      if(f.nome || ehVaga(f) || (ED && f.tipo!=='grupo')) fs.push(f); else junta(f.filhos||[]);
    }); })(n.filhos||[]);
    if(b && fs.indexOf(b)>0){ fs.splice(fs.indexOf(b),1); fs.unshift(b); }
    var tag = ED ? 'button' : 'span';
    return fs.map(function(p){
      var vaga=ehVaga(p), ehBr=(p===b), sub=genteHTML(p), branco=(!p.nome && !vaga);
      return '<div class="og-gi"><'+tag+' class="og-g'+(vaga?' vago':'')+(branco?' branco':'')+selCls(p.id)+'"'+selAttr(p.id)+'>'+avHTML(p, 'p'+(ehBr?' braco':''))+
        '<span class="og-g-t">'+(ehBr?'<i>braço direito</i>':'')+
          '<b>'+escapeHTML(vaga?'Vaga aberta':(p.nome||'sem nome'))+'</b>'+
          (p.cargo?'<span>'+escapeHTML(p.cargo)+'</span>':'')+
          (vaga && p.vagaDesde?'<span>desde '+escapeHTML(p.vagaDesde)+'</span>':'')+
        '</span></'+tag+'>'+(sub?'<div class="og-gs">'+sub+'</div>':'')+'</div>';
    }).join('');
  }

  // ── o que pendura: setor (abre a equipe no próprio cartão) e pessoa solta ─────────────────
  // ⚠️ FECHADO, o cartão é o `<button class="og-sv">` de sempre, sem tirar nem pôr: o invólucro
  //    `.og-sx` não tem estilo nenhum até abrir. O Diego aprovou o cartão fechado "exatamente
  //    assim, como está" — o que é novo é abrir. A equipe já vai no HTML, escondida: abrir é
  //    trocar uma classe, sem redesenhar a árvore (a tela não pisca nem perde a rolagem).
  // Setor só com o responsável não tem o que abrir: aí o cartão não é botão (`.fixo`).
  // ⚠️ No EDITAR todo setor é botão e todo setor abre — até o vazio, porque é dentro da equipe
  //    aberta que mora o "＋ pessoa".
  function setorTV(a, acima){
    var vago=ehVaga(a), br=bracoDe(a);
    if(br && (br.tipo==='setor' || !br.nome)) br=null;
    var nv=proprios(a).filter(ehVaga).length, total=contaPessoas(a);
    var dentro=avHTML(a,'lider')+
      '<span class="og-sv-t">'+
        // o setor responde a outro que está em OUTRA coluna: sem esta linha ele pareceria solto
        (acima?'<span class="og-st-up">'+escapeHTML(acima)+'</span>':'')+
        '<b>'+escapeHTML(a.cargo||rotulo(a)||(ED?'Setor sem nome':'—'))+'</b>'+
        '<span class="og-sv-p">'+(vago?'Vaga aberta':escapeHTML(rotulo(a)||'—'))+
          (br?' <em title="Braço direito">'+escapeHTML(br.nome)+'</em>':'')+'</span>'+
      '</span>'+
      '<span class="og-st-q'+(nv?' v':'')+'" title="'+plural(total,'pessoa','pessoas')+
        (nv?' · '+plural(nv,'vaga aberta','vagas abertas'):'')+'">'+total+'</span>';
    var gente=genteHTML(a), cls='og-sv'+(vago?' vago':'');
    if(ED){
      var rasc = !!(S.novo && S.novo.tipo==='pessoa' && S.novo.paiId===a.id);
      var abE = !!S.ab[a.id] || rasc;
      return '<div class="og-sx'+(abE?' ab':'')+selCls(a.id)+'" data-setor="'+a.id+'">'+
        '<button class="'+cls+'" data-sel="'+a.id+'" data-cartao aria-expanded="'+(abE?'true':'false')+'">'+dentro+'</button>'+
        '<div class="og-gente">'+gente+
          (rasc ? fantasmaPessoaHTML() : maisHTML('pessoa', 'data-maispessoa="'+a.id+'"'))+'</div></div>';
    }
    if(!gente) return '<span class="'+cls+' fixo" data-setor="'+a.id+'">'+dentro+'</span>';
    var ab=!!S.ab[a.id];
    return '<div class="og-sx'+(ab?' ab':'')+'" data-setor="'+a.id+'">'+
      '<button class="'+cls+'" data-abre="'+a.id+'" aria-expanded="'+(ab?'true':'false')+'">'+dentro+'</button>'+
      '<div class="og-gente">'+gente+'</div></div>';
  }
  function pessoaTV(p){
    var vaga=ehVaga(p), tag = ED ? 'button' : 'span';
    return '<'+tag+' class="og-sv pes'+(vaga?' vago':'')+selCls(p.id)+'"'+selAttr(p.id)+'>'+avHTML(p, p.braco?'braco':'')+
      '<span class="og-sv-t"><b>'+escapeHTML(vaga?'Vaga aberta':(p.nome||(ED?'sem nome':'—')))+'</b>'+
      (p.cargo?'<span class="og-sv-p">'+escapeHTML(p.cargo)+'</span>':'')+'</span></'+tag+'>';
  }
  function mapaIds(lista){ var na={}; lista.forEach(function(a){ na[a.id]=true; }); return na; }
  function topoDe(lista, na){ return lista.filter(function(a){ var p=setorPai(a); return !(p && na[p.id]); }); }
  // ⚠️ Só pendura DENTRO o subsetor que está nesta coluna. Agrupado por categoria, um setor pode
  //    responder a outro de categoria diferente: aí ele sai na coluna dele, com o nome de quem
  //    está acima escrito em cima — senão o aninhamento sumiria sem deixar rastro.
  // 📌 A ordem é a da ÁRVORE, que é a que o Diego arruma arrastando no editar. Não reordeno por
  //    nome nem por tamanho: ele disse "quero reorganizar do meu jeito".
  // `fim` = o que entra como ÚLTIMO pendurado (o cartão-fantasma de um setor sendo criado): por
  // ser o último filho, ele ganha o cotovelo da linha de graça, e o anterior ganha a espinha.
  function pendHTML(lista, na, fim){
    return '<div class="og-pend">'+lista.map(function(a){
      var p=setorPai(a), acima=(p && !na[p.id]) ? (p.cargo||rotulo(p)||'') : '';
      var subs=subsetores(a).filter(function(s){ return na[s.id]; });
      var fant = (ED && S.novo && S.novo.tipo==='setor' && S.novo.paiId===a.id)
        ? '<div class="og-pi">'+fantasmaSetorHTML()+'</div>' : '';
      var dentro = subs.length ? pendHTML(subs, na, fant) : (fant ? '<div class="og-pend">'+fant+'</div>' : '');
      return '<div class="og-pi">'+setorTV(a, acima)+dentro+'</div>';
    }).join('')+(fim||'')+'</div>';
  }
  function pendPessoasHTML(lista){
    return '<div class="og-pend">'+lista.map(function(p){
      var fs=(p.filhos||[]).filter(function(f){ return f.tipo!=='setor' && (f.nome || ehVaga(f) || ED); });
      return '<div class="og-pi">'+pessoaTV(p)+(fs.length?pendPessoasHTML(fs):'')+'</div>';
    }).join('')+'</div>';
  }
  function linhasDe(a, na){
    return 1+subsetores(a).filter(function(s){ return na[s.id]; })
      .reduce(function(t,s){ return t+linhasDe(s, na); }, 0);
  }

  // ── as colunas que descem de uma direção ──────────────────────────────────────────────────
  // No EDITAR cada coluna termina num "＋ setor". O setor criado ali nasce sob esta direção e
  // já na categoria da coluna — é por isso que o botão fica na coluna, e não num lugar só.
  function maisSetorHTML(dirId, col, cat){
    return '<div class="og-mais-col">'+maisHTML('setor', 'data-maissetor="'+dirId+'" data-col="'+escapeAttr(col)+
      '" data-cat="'+escapeAttr(cat)+'"')+'</div>';
  }
  function colunasDe(d){
    var meus=areas().filter(function(a){ return direcaoDe(a)===d; }), h='';
    // gente ligada DIRETO à direção, fora de setor e que não é o braço direito (esse já saiu ao
    // lado): sem setor não tem onde aparecer, então ganha uma coluna só de pessoas
    var b=bracoDe(d);
    var soltos=(d.filhos||[]).filter(function(f){ return f.tipo!=='setor' && f!==b && (f.nome || ehVaga(f) || ED); });
    if(soltos.length) h+='<li class="og-col sem">'+pendPessoasHTML(soltos)+'</li>';

    // setor sendo criado direto sob esta direção: o fantasma entra no fim da coluna em que o
    // "＋ setor" foi clicado (ou da última, se veio do painel)
    var rasc = (ED && S.novo && S.novo.tipo==='setor' && S.novo.paiId===d.id) ? S.novo : null;
    var fant = rasc ? '<div class="og-pi">'+fantasmaSetorHTML()+'</div>' : '';

    var porCat={}; meus.forEach(function(a){ var c=catDe(a)||SEM_CAT; (porCat[c]=porCat[c]||[]).push(a); });
    var cats=categoriasEmOrdem().filter(function(c){ return porCat[c]; });
    // enquanto ninguém categorizou nada, não sai "Sem categoria" sozinho: só chamaria atenção para
    // uma arrumação que ainda não foi feita
    var comCat = S.eAgrupa!=='direcao' && cats.length && !(cats.length===1 && cats[0]===SEM_CAT);
    if(comCat){
      var chaves=cats.map(function(c){ return 'c:'+c; });
      var alvo = rasc ? (chaves.indexOf(rasc.col)>=0 ? rasc.col : chaves[chaves.length-1]) : null;
      cats.forEach(function(c){
        var lista=porCat[c], na=mapaIds(lista), gente=contaFaixa(lista), k='c:'+c, aqui=(alvo===k);
        h+='<li class="og-col"><span class="og-colh"><b>'+escapeHTML(rotuloCat(c))+'</b>'+
          '<span class="og-st-q" title="'+plural(lista.length,'setor','setores')+' · '+plural(gente,'pessoa','pessoas')+'">'+gente+'</span></span>'+
          pendHTML(topoDe(lista, na), na, aqui?fant:'')+
          (ED && !aqui ? maisSetorHTML(d.id, k, c===SEM_CAT?'':c) : '')+'</li>';
      });
    }else if(meus.length){
      // sem categoria para separar, reparte em colunas de altura parecida: uma fila só com 19
      // setores não cabe em tela nenhuma, e uma coluna só vira uma tripa
      var na=mapaIds(meus), topo=topoDe(meus, na);
      var total=topo.reduce(function(t,a){ return t+linhasDe(a, na); }, 0);
      var ncol=Math.max(1, Math.min(4, Math.ceil(total/7))), alvoN=Math.ceil(total/ncol);
      var cols=[[]], soma=0;
      topo.forEach(function(a){
        var l=linhasDe(a, na);
        if(soma && soma+l>alvoN && cols.length<ncol){ cols.push([]); soma=0; }
        cols[cols.length-1].push(a); soma+=l;
      });
      cols.forEach(function(col, i){
        var ult=(i===cols.length-1), aqui=(!!rasc && ult);
        h+='<li class="og-col sem">'+pendHTML(col, na, aqui?fant:'')+
          (ED && ult && !aqui ? maisSetorHTML(d.id, 'd:'+d.id, '') : '')+'</li>';
      });
    }else if(rasc){
      // direção ainda sem setor nenhum: o fantasma inaugura a primeira coluna
      h+='<li class="og-col sem"><div class="og-pend">'+fant+'</div></li>';
    }
    return h ? '<ul>'+h+'</ul>' : '';
  }
  // ⚠️ O topo é <ul>/<li> ANINHADOS, e isso é o ponto: assim TODO conector sai das mesmas duas
  //    regras `.og-tr` (`ul::before` e `li:only-child::after`). Um mecanismo só não tem como
  //    desalinhar consigo mesmo — misturar com um <div> centrado por margem já deu degrau de
  //    1px ("a linha não tá reta", 30/11). O trecho pendente tem as regras dele (`.og-pend`).
  function arvoreGeralHTML(){
    var ds=direcoes();
    return '<div class="og-tr og-tv">'+noTV(raiz(), 'empresa')+
      (ds.length ? '<ul>'+ds.map(function(d){
        return '<li><span class="og-cel">'+direcaoTV(d)+'</span>'+colunasDe(d)+'</li>'; }).join('')+'</ul>' : '')+
    '</div>';
  }

  // ══ EDITAR NA PRÓPRIA ÁRVORE (01/12) ═══════════════════════════════════════════════════════
  // Pedido do Diego, sobre um print da árvore: "pensei em criar algo agora, da parte do editar,
  // aqui nessa tela, tanto criar, editar, mover". Aprovado em mockup antes de construir.
  // ⚠️ Isto REVÊ a decisão dele de 30/11 (árvore só para ver). O que NÃO mudou é o motivo
  //    daquela decisão: ele se perdeu em gesto ESCONDIDO. Por isso, aqui:
  //    · a árvore é o mesmo desenho, e o único gesto nela é CLICAR para selecionar;
  //    · tudo o que se faz com o selecionado está ESCRITO num painel ao lado — e o formulário do
  //      painel é o MESMO `formHTML()` do editar em lista, com os mesmos manipuladores;
  //    · criar é um "＋" à vista no lugar onde o item nasce, e nada nasce antes do "Adicionar".
  // 📌 A coluna do painel fica RESERVADA o tempo todo no modo editar. Se ela só aparecesse ao
  //    selecionar, a árvore (que é centralizada) pularia para o lado a cada clique, com o cartão
  //    fugindo de baixo do ponteiro.
  // 📌 O editar em lista continua existindo (⚙ → "Editar em lista"), até este provar que o
  //    substitui. `S.eEdit` é o selecionado NAS DUAS telas, de propósito: os manipuladores do
  //    formulário já o usam, e assim servem às duas sem mudar.
  function naArvoreEd(){ return typeof _orgModo!=='undefined' && _orgModo==='editar' && !S.eLista; }
  function arvoreEdHTML(){
    ED=true;
    try{ return S.area===VAGAS ? vagasHTML() : geralHTML(); }
    finally{ ED=false; }
  }

  // ── painel do selecionado ─────────────────────────────────────────────────────────────────
  function painelCabHTML(olho, titulo, cls){
    return '<div class="og-pn-cab"><div class="og-pn-ct">'+
      '<span class="og-pn-olho'+(cls?' '+cls:'')+'">'+escapeHTML(olho)+'</span>'+
      '<b class="og-pn-t">'+escapeHTML(titulo)+'</b></div>'+
      '<button class="og-pn-x" data-pnfecha title="Fechar"><i class="ti ti-x"></i></button></div>';
  }
  function painelCabNo(n){
    var vaga = ehVaga(n) && n.tipo!=='setor';
    var olho = n.tipo==='empresa' ? 'Empresa' : (n.tipo==='direcao' ? 'Direção'
             : (n.tipo==='setor' ? 'Setor' : (vaga ? 'Vaga aberta' : 'Pessoa')));
    var t = n.tipo==='empresa' ? (n.cargo||'Empresa')
          : (n.tipo==='setor' ? (n.cargo||'Setor sem nome') : (n.nome||n.cargo||'sem nome'));
    return painelCabHTML(olho, t, n.tipo==='direcao' ? 'direcao' : (vaga ? 'vaga' : ''));
  }
  function painelHTML(){
    if(S.novo) return '<aside class="og-pn">'+rascunhoHTML()+'</aside>';
    var n = S.eEdit ? acha(S.eEdit) : null;
    if(!n) return '';
    return '<aside class="og-pn" data-pn="'+n.id+'">'+painelCabNo(n)+formHTML(n, true)+'</aside>';
  }
  // quem é o braço direito, escolhido no painel de quem ele ajuda (no editar em lista isso só
  // existe como uma caixinha no formulário da própria pessoa)
  function bracoSelHTML(n){
    var b=bracoDe(n);
    var cand=(n.filhos||[]).filter(function(f){ return f.tipo!=='setor' && f.nome; });
    return '<select class="oge-i" data-ebracosel="'+n.id+'"><option value="">ninguém</option>'+
      cand.map(function(f){ return '<option value="'+f.id+'"'+(b && b.id===f.id?' selected':'')+'>'+
        escapeHTML(f.nome)+'</option>'; }).join('')+'</select>';
  }

  // ── rascunho: o item novo, antes de existir ───────────────────────────────────────────────
  // ⚠️ `S.novo` vive só na memória e NÃO toca no dado. O editar em lista cria o nó em branco na
  //    hora e depois pede o nome — sobra nó vazio toda vez que alguém desiste. Aqui o nó só é
  //    criado no "Adicionar", já com o que foi digitado.
  function rascunhoHTML(){
    var d=S.novo, p=acha(d.paiId), onde='em '+(p ? nomeDe(p) : '—');
    if(d.tipo==='setor'){
      var opc='<option value="">sem categoria</option>'+categoriasApp().map(function(c){
        return '<option value="'+escapeAttr(c)+'"'+(c===d.cat?' selected':'')+'>'+escapeHTML(c)+'</option>'; }).join('');
      var lista=(typeof people!=='undefined'&&Array.isArray(people))
        ? people.filter(function(x){ return x&&!x.archived&&x.name&&x.id!=='p1779098378105'; }) : [];
      return painelCabHTML('Novo setor', onde, '')+'<div class="ogl-form">'+
        campo('Nome do setor','<input class="oge-i" data-nvnome value="'+escapeAttr(d.nome)+'" placeholder="Nome do setor">')+
        campo('Responsável','<input class="oge-i" list="ogl-sug-nv" data-nvresp value="'+escapeAttr(d.resp)+'" placeholder="ninguém — vaga aberta">'+
          '<datalist id="ogl-sug-nv">'+lista.map(function(x){ return '<option value="'+escapeAttr(x.name)+'">'; }).join('')+'</datalist>')+
        campo('Categoria','<select class="oge-i" data-nvcat>'+opc+'</select>')+
        '<div class="ogl-acoes"><button class="og-bt pri" data-nvok>Criar setor</button>'+
          '<button class="og-bt" data-nvnao>Cancelar</button></div></div>';
    }
    var dir = d.tipo==='direcao';
    return painelCabHTML(dir ? 'Nova pessoa na direção' : 'Nova pessoa', onde, '')+'<div class="ogl-form">'+
      campo('Pessoa','<input class="oge-i" data-nvnome value="'+escapeAttr(d.nome)+'" placeholder="Nome"'+(d.vaga?' disabled':'')+'>')+
      campo('Cargo','<input class="oge-i" data-nvcargo value="'+escapeAttr(d.cargo)+'" placeholder="cargo">')+
      (dir ? '' : '<label class="oge-br og-pn-chk"><input type="checkbox" data-nvvaga'+(d.vaga?' checked':'')+'>'+
        '<span>vaga aberta, ainda sem a pessoa</span></label>')+
      '<div class="ogl-acoes"><button class="og-bt pri" data-nvok>Adicionar</button>'+
        '<button class="og-bt" data-nvnao>Cancelar</button></div></div>';
  }
  function abrirRascunho(tipo, paiId, extra){
    if(!acha(paiId)) return;
    S.novo={ tipo:tipo, paiId:paiId, nome:'', cargo:'', resp:'', vaga:false,
             cat:(extra && extra.cat) || '', col:(extra && extra.col) || '' };
    // o fantasma mora na árvore: sair da busca e da lista de vagas para ele aparecer
    S.busca=''; if(S.area===VAGAS) S.area=GERAL;
    render(MAIN);
    var i=MAIN.querySelector('.og-pn [data-nvnome]'); if(i) i.focus();
    var f=MAIN.querySelector('.og-sv.novo, .og-g.novo');
    if(f){ try{ f.scrollIntoView({ block:'nearest', inline:'nearest' }); }catch(e){} }
  }
  // o rótulo do fantasma acompanha o que se digita, sem redesenhar nada (o foco fica no campo)
  function rotFantasma(){
    var d=S.novo; if(!d) return;
    var r=MAIN.querySelector('[data-nvrot]');
    if(r) r.textContent = d.vaga ? 'Vaga aberta'
      : ((d.nome||'').trim() || (d.tipo==='setor' ? 'Novo setor' : 'Nova pessoa'));
    var s=MAIN.querySelector('[data-nvsub]');
    if(s) s.textContent = (d.resp||'').trim() || 'Vaga aberta';
    aplicarZoom();          // o nome pode quebrar em duas linhas e mudar a altura da árvore
  }
  function confirmarRascunho(){
    var d=S.novo; if(!d) return;
    var p=acha(d.paiId); if(!p){ S.novo=null; render(MAIN); return; }
    var nome=(d.nome||'').trim(), id=null;
    var semNome=function(){ var i=MAIN.querySelector('.og-pn [data-nvnome]'); if(i) i.focus(); };
    if(d.tipo==='setor'){
      if(!nome){ semNome(); return; }
      id=novoSetorEm(d.paiId);
      var s=acha(id); if(!s) return;
      s.cargo=nome; if(d.cat) s.categoria=d.cat;
      _orgSave();
      if((d.resp||'').trim()) aplicarResponsavel(id, d.resp);
    } else {
      var vaga = (d.tipo==='pessoa' && d.vaga);
      if(!nome && !vaga){ semNome(); return; }
      instantaneo('acrescentou '+(vaga ? 'uma vaga' : nome));
      var novo=cartaoPessoa(vaga ? '' : nome, null);
      novo.cargo=(d.cargo||'').trim();
      if(d.tipo==='direcao') novo.tipo='direcao';
      if(vaga) novo.vagaDesde=hojeBR();
      if(!p.filhos) p.filhos=[];
      p.filhos.push(novo); _orgSave(); id=novo.id;
      if(p.tipo==='setor') S.ab[p.id]=true;
    }
    S.novo=null; S.eEdit=id; render(MAIN);
  }
  function ligarRascunho(){
    if(!S.novo) return;
    var q1=function(s){ return MAIN.querySelector('.og-pn '+s); };
    var nn=q1('[data-nvnome]'), cg=q1('[data-nvcargo]'), rp=q1('[data-nvresp]'),
        ct=q1('[data-nvcat]'), vg=q1('[data-nvvaga]');
    var enter=function(ev){ if(ev.key==='Enter'){ ev.preventDefault(); confirmarRascunho(); } };
    if(nn){ nn.oninput=function(){ S.novo.nome=nn.value; rotFantasma(); }; nn.onkeydown=enter; }
    if(cg){ cg.oninput=function(){ S.novo.cargo=cg.value; }; cg.onkeydown=enter; }
    // ⚠️ sem Enter-confirma no Responsável: ele tem lista de sugestões, e Enter ali é ESCOLHER
    if(rp) rp.oninput=function(){ S.novo.resp=rp.value; rotFantasma(); };
    if(ct) ct.onchange=function(){ S.novo.cat=ct.value; };
    if(vg) vg.onchange=function(){ S.novo.vaga=vg.checked; if(nn) nn.disabled=vg.checked; rotFantasma(); };
    var ok=q1('[data-nvok]'); if(ok) ok.onclick=confirmarRascunho;
    var nao=q1('[data-nvnao]'); if(nao) nao.onclick=function(){ S.novo=null; render(MAIN); };
  }

  // ── depois de mudar um campo de TEXTO ─────────────────────────────────────────────────────
  // ⚠️ No modo árvore redesenha a árvore e o cabeçalho, e DEIXA O FORMULÁRIO DO PAINEL COMO ESTÁ.
  //    O `change` de um campo dispara quando a pessoa aperta Tab para o campo seguinte: se o
  //    painel fosse refeito ali, o campo seguinte morreria antes de receber o foco, e ela teria
  //    de clicar de novo a cada campo. No editar em lista continua o redesenho inteiro de sempre.
  function aposCampo(){
    if(!(naArvoreEd() && MAIN.querySelector('.og-ed'))){ render(MAIN); return; }
    var topo=MAIN.querySelector('.og-topo'), vg=MAIN.querySelector('.og-ed > .og-vg');
    var mp=MAIN.querySelector('.og-mapa'), rol=mp ? mp.scrollLeft : 0;
    if(topo) topo.innerHTML=cabHTML();
    if(vg) vg.innerHTML=arvoreEdHTML();
    var pn=MAIN.querySelector('.og-pn[data-pn]'), n=pn && acha(pn.getAttribute('data-pn'));
    var cab=pn && pn.querySelector('.og-pn-cab');
    if(n && cab) cab.outerHTML=painelCabNo(n);
    ligarComum(); ligarVista(); ligarArvoreEd();
    aplicarZoom();
    mp=MAIN.querySelector('.og-mapa'); if(mp && rol) mp.scrollLeft=rol;
  }
  // O app redesenha a tela sozinho de tempos em tempos (o `render()` geral chama o `renderRH()`).
  // Sem isto, quem estivesse digitando no painel perderia o foco e o que ainda não confirmou.
  var CAMPOS_PN=['data-enome','data-ecargo','data-esetor','data-eresp','data-eempresa',
                 'data-nvnome','data-nvcargo','data-nvresp'];
  function guardaFoco(){
    var a=document.activeElement;
    if(!a || !a.closest || !MAIN.contains(a) || !a.closest('.og-pn')) return null;
    for(var i=0;i<CAMPOS_PN.length;i++){
      if(a.hasAttribute(CAMPOS_PN[i])) return { at:CAMPOS_PN[i], v:a.getAttribute(CAMPOS_PN[i]), txt:a.value, pos:a.selectionStart };
    }
    return null;
  }
  function devolveFoco(f){
    if(!f) return;
    var alvo=null;
    MAIN.querySelectorAll('.og-pn ['+f.at+']').forEach(function(e){ if(e.getAttribute(f.at)===f.v) alvo=e; });
    if(!alvo || alvo.disabled) return;
    alvo.value=f.txt; alvo.focus();
    try{ alvo.setSelectionRange(f.pos, f.pos); }catch(e){}
  }

  // ── cliques do modo árvore ────────────────────────────────────────────────────────────────
  // ⚠️ Tudo aqui é atribuição de `onclick`/`onchange` — pode rodar de novo sem duplicar nada, e
  //    roda: o `aposCampo()` refaz a árvore e chama isto outra vez.
  function ligarArvoreEd(){
    var q=function(s){ return MAIN.querySelectorAll(s); }, q1=function(s){ return MAIN.querySelector(s); };
    // clicar num nó SELECIONA. No cartão de setor, também abre a equipe; clicar de novo no que
    // já está selecionado fecha e abre a equipe dele.
    q('[data-sel]').forEach(function(b){ b.onclick=function(){
      var id=b.getAttribute('data-sel'), ja=(S.eEdit===id && !S.novo);
      S.novo=null; S.eEdit=id;
      if(b.hasAttribute('data-cartao')){ if(ja && S.ab[id]) delete S.ab[id]; else S.ab[id]=true; }
      render(MAIN); }; });
    q('[data-maispessoa]').forEach(function(b){ b.onclick=function(){
      abrirRascunho('pessoa', b.getAttribute('data-maispessoa')); }; });
    q('[data-maissetor]').forEach(function(b){ b.onclick=function(){
      abrirRascunho('setor', b.getAttribute('data-maissetor'),
        { col:b.getAttribute('data-col'), cat:b.getAttribute('data-cat') }); }; });
    // os "＋" do formulário criam o item em branco na hora (é assim no editar em lista). Aqui eles
    // abrem o mesmo rascunho dos "＋" da árvore.
    q('.og-pn [data-eadd]').forEach(function(b){ b.onclick=function(){
      abrirRascunho('pessoa', b.getAttribute('data-eadd')); }; });
    q('.og-pn [data-eaddsetor]').forEach(function(b){ b.onclick=function(){
      var id=b.getAttribute('data-eaddsetor'), p=acha(id);
      abrirRascunho('setor', id, { cat:(p && p.tipo==='setor') ? catDe(p) : '' }); }; });
    var ad=q1('.og-pn [data-eadddir]'); if(ad) ad.onclick=function(){ abrirRascunho('direcao', raiz().id); };
    q('[data-ebracosel]').forEach(function(s){ s.onchange=function(){
      var n=acha(s.getAttribute('data-ebracosel')); if(!n) return;
      var atual=bracoDe(n);
      if(s.value){ if(!atual || atual.id!==s.value) marcarBraco(s.value); }
      else if(atual) marcarBraco(atual.id);      // marcar quem já é braço TIRA a marca
      render(MAIN); }; });
    q('[data-evaga]').forEach(function(b){ b.onclick=function(){
      deixarVaga(b.getAttribute('data-evaga')); render(MAIN); }; });
    var fx=q1('[data-pnfecha]'); if(fx) fx.onclick=function(){
      if(S.novo) S.novo=null; else S.eEdit=null;
      render(MAIN); };
    // OK = terminei com este item. Fecha o painel; o que foi digitado já está gravado.
    var okb=q1('[data-pnok]'); if(okb) okb.onclick=function(){ S.eEdit=null; render(MAIN); };
    var cc=q1('[data-concluir]'); if(cc) cc.onclick=function(){
      S.novo=null; S.eEdit=null; _orgSetModo('ver'); };
    ligarRascunho();
  }

  // ── painéis ───────────────────────────────────────────────────────────────────────────────
  // a busca fica no alto da folha: é o único controle que se usa digitando
  function barraGeralHTML(){
    return '<div class="og-tools"><input class="og-busca" data-busca placeholder="Buscar pessoa ou setor" value="'+
      escapeAttr(S.busca)+'"></div>';
  }
  // resultado da busca: aqui sim é uma LISTA (de onde está quem você procurou), não a hierarquia
  function achadoHTML(a, pes){
    var vago=ehVaga(a), total=contaPessoas(a);
    return '<button class="og-st'+(vago?' vago':'')+'" data-ir="'+a.id+'">'+
      '<span class="og-st-top"><span class="og-st-n">'+escapeHTML(a.cargo||rotulo(a)||'—')+'</span>'+
        '<span class="og-st-q" title="'+plural(total,'pessoa','pessoas')+'">'+total+'</span></span>'+
      '<span class="og-st-p resp">'+avHTML(a,'lider')+
        '<span class="og-st-pn">'+(vago?'Vaga aberta':escapeHTML(rotulo(a)||'—'))+'</span></span>'+
      pes.slice(0,4).map(function(p){
        return '<span class="og-st-p ach">'+avHTML(p,'p'+(p.braco?' braco':''))+
          '<span class="og-st-pn">'+escapeHTML(p.nome)+(p.cargo?'<em>'+escapeHTML(p.cargo)+'</em>':'')+'</span></span>';
      }).join('')+'</button>';
  }
  function geralHTML(){
    var q=norm(S.busca);
    if(!q) return barraGeralHTML()+'<div class="og-mapa"><div class="og-esc">'+arvoreGeralHTML()+'</div></div>';
    var itens=areas().map(function(a){
      var pes = q.length>=2 ? proprios(a).filter(function(p){ return p.nome && norm(p.nome).indexOf(q)>=0; }) : [];
      var bate = norm(a.cargo).indexOf(q)>=0 || norm(rotulo(a)).indexOf(q)>=0;
      return (bate || pes.length) ? achadoHTML(a, pes) : '';
    }).join('');
    return barraGeralHTML()+(itens ? '<div class="og-grade">'+itens+'</div>'
                                   : '<div class="og-vazio">Nada com esse nome.</div>');
  }

  function vagasHTML(){
    var vs=listaVagas();
    var h='<div class="og-fx"><span class="og-fx-t vaga">Vagas abertas</span><span class="og-fx-c">'+vs.length+'</span>'+
      '<i class="og-fx-l"></i>'+
      '<button class="og-volta" data-geral><i class="ti ti-arrow-left"></i> Visão geral</button></div>';
    if(!vs.length) return h+'<div class="og-vazio">Nenhuma vaga aberta.</div>';
    return h+'<div class="og-grade">'+vs.map(function(v){
      // a vaga pode ser a do RESPONSÁVEL do setor: aí o nome da função é o nome do setor
      var doSetor=(v.no===v.area);
      return '<button class="og-st vago" data-ir="'+v.area.id+'">'+
        '<span class="og-st-top"><span class="og-st-n">'+escapeHTML(v.no.cargo||'Vaga aberta')+'</span></span>'+
        '<span class="og-st-p resp">'+avHTML(v.no,'lider')+'<span class="og-st-pn">'+
          (doSetor ? 'Responsável do setor' : escapeHTML(v.area.cargo||rotulo(v.area)||'—'))+'</span></span>'+
        (v.no.vagaDesde ? '<span class="og-st-d">desde '+escapeHTML(v.no.vagaDesde)+'</span>' : '')+
      '</button>';
    }).join('')+'</div>';
  }

  // ── escala ────────────────────────────────────────────────────────────────────────────────
  // ⚠️ A árvore se AJUSTA SOZINHA à largura da tela, até o piso de legibilidade (70%). Não há
  //    mais zoom manual: ele era da árvore de um setor, que deixou de existir em 01/12. Abaixo do
  //    piso ela rola DENTRO do bloco — rolar é chato, letra de 6px é impossível.
  // 📌 Chame de novo sempre que a ALTURA mudar (abrir ou fechar um cartão): com escala, a altura
  //    do bloco é cravada aqui, e sem recalcular a equipe aberta sairia cortada embaixo.
  function aplicarZoom(){
    var esc=MAIN.querySelector('.og-esc'), mapa=MAIN.querySelector('.og-mapa');
    if(!esc||!mapa) return;
    esc.style.transform='none'; esc.style.marginRight=''; mapa.style.height='';
    if(window.innerWidth<=820) return;          // no celular a árvore empilha; escalar só atrapalha
    // 🐞 A largura NATURAL é medida SEM o `min-width:100%` do CSS. Com ele, uma árvore que cabia
    //    com folga media a largura do bloco, perdia para a folga da conta e saía sempre a 99,8%
    //    — escala à toa, que só serve para amolecer a letra. Achado em 01/12.
    esc.style.minWidth='0'; var nat=esc.offsetWidth; esc.style.minWidth='';
    var disp=largUtil(mapa);
    var z = (nat>disp && disp>80) ? Math.max(PISO, Math.min(1, (disp-2)/nat)) : 1;
    if(z===1) return;
    // 🐞 `transform` NÃO muda o layout: a caixa continua com a largura natural. Com a origem no
    //    centro (como era), uma árvore de 1270px encolhida para caber em 1030 ficava 120px
    //    deslocada para a direita, cortada, e com a barra de rolagem ainda lá. Por isso: origem
    //    no canto esquerdo (CSS) e a MARGEM desconta o que a escala tirou. Medido: 1270 → 1027
    //    sem rolagem.
    var h=esc.scrollHeight;
    esc.style.transform='scale('+z+')';
    esc.style.marginRight=Math.round(nat*z-nat)+'px';
    mapa.style.height=Math.ceil(h*z+8)+'px';
  }
  // largura que a árvore pode ocupar: a do bloco, menos o padding dele (2+2). A folga de 2px
  // entra só na hora de encolher, não na hora de decidir SE encolhe.
  function largUtil(mapa){ return mapa.clientWidth-4; }

  // ══ PAINEL DE CONTROLES (o ícone ⚙) ════════════════════════════════════════════════════════
  // ⚠️ Tudo o que era botão solto na barra foi para dentro de UM ícone: modo, agrupamento, filtro
  //    de setor, novo setor, tela cheia e a ajuda. Pedido do Diego em 30/11 — "coloca em um ícone,
  //    dentro, e organiza". 📌 Fora dele sobra só a BUSCA, que é o único controle que se usa
  //    digitando e não clicando.
  var cfgAberto = false;

  function cfgHTML(){
    var ed = _orgModo==='editar';
    // `lista` = o editar antigo, em índice. O editar NA ÁRVORE usa os controles da árvore.
    var lista = ed && S.eLista;
    var foco = document.body.classList.contains('og-focus');
    var marca = function(on){ return on ? '<span class="og-ok">✓</span>' : ''; };
    var h = '<div class="og-mt">modo</div>'+
      '<button data-cfgmodo="ver"'+(!ed?' class="hi"':'')+'>Visualizar'+marca(!ed)+'</button>';
    if(podeEditar()){
      h += '<button data-cfgmodo="editar"'+(ed&&!lista?' class="hi"':'')+'>Editar'+marca(ed&&!lista)+'</button>'+
        '<button data-cfgmodo="lista"'+(lista?' class="hi"':'')+'>Editar em lista'+marca(lista)+'</button>';
    }

    // ⚠️ "organizar por" não existe no editar EM LISTA: o índice JÁ é hierárquico, agrupar por
    //    categoria em cima da hierarquia seriam duas organizações brigando. Vale para a árvore,
    //    vendo ou editando.
    if(!lista){
      h += '<hr><div class="og-mt">visão geral por</div>'+
        '<button data-cfgagr="categoria"'+(S.eAgrupa!=='direcao'?' class="hi"':'')+'>Categoria'+marca(S.eAgrupa!=='direcao')+'</button>'+
        '<button data-cfgagr="direcao"'+(S.eAgrupa==='direcao'?' class="hi"':'')+'>Direção'+marca(S.eAgrupa==='direcao')+'</button>';
      // abrir/fechar a equipe de TODOS os setores de uma vez (pedido do Diego, 01/12). Só aparece
      // com a árvore na tela — na lista de vagas e no resultado da busca não há cartão para abrir.
      // Cada botão só existe quando faz alguma coisa: tudo aberto não oferece "abrir".
      if(S.area!==VAGAS && !norm(S.busca)){
        var podem=areas().filter(temEquipe), abertos=podem.filter(function(a){ return S.ab[a.id]; }).length;
        if(podem.length) h += '<hr><div class="og-mt">setores</div>'+
          (abertos<podem.length ? '<button data-cfgab="1">Abrir todos</button>' : '')+
          (abertos ? '<button data-cfgab="0">Fechar todos</button>' : '');
      }
    }

    // ⚠️ O filtro de setor é SÓ do editar em lista: deixa na tela apenas aquele bloco. Na árvore
    //    não se "abre um setor" à parte — lá ele abre no próprio cartão (01/12).
    if(lista){
      var as = areas().slice().sort(function(x,y){
        return (x.cargo||rotulo(x)||'').localeCompare(y.cargo||rotulo(y)||'','pt-BR'); });
      h += '<hr><div class="og-mt">setor</div>'+
        '<button data-cfgarea=""'+(!S.area||S.area===VAGAS?' class="hi"':'')+'>Todos os setores'+marca(!S.area||S.area===VAGAS)+'</button>'+
        '<div class="og-cfgrol">'+as.map(function(a){
          return '<button data-cfgarea="'+a.id+'"'+(S.area===a.id?' class="hi"':'')+'>'+
            escapeHTML(a.cargo||rotulo(a)||'—')+'<span class="og-sub2">'+contaPessoas(a)+' pessoas</span>'+
            marca(S.area===a.id)+'</button>'; }).join('')+'</div>';
    }

    h += '<hr>';
    if(ed) h += '<button data-cfgnovo class="gr">＋ Novo setor</button>';
    h += '<button data-cfgfoco>'+(foco?'Reduzir':'Tela cheia')+'</button>';
    if(lista) h += '<button data-cfgajuda>'+(S.eAjuda?'Esconder a ajuda':'Como funciona')+'</button>';
    return h;
  }

  function fecharCfg(){ cfgAberto=false; var e=MAIN&&MAIN.querySelector('.og-cfg'); if(e) e.remove(); }

  function abrirCfg(btn){
    cfgAberto=true;
    var e=MAIN.querySelector('.og-cfg');
    if(!e){ e=document.createElement('div'); e.className='og-menu og-cfg'; MAIN.appendChild(e);
      e.onclick=function(ev){ ev.stopPropagation(); }; }
    e.innerHTML=cfgHTML();
    var r=btn.getBoundingClientRect();
    e.style.top=(r.bottom+8)+'px';
    e.style.left=Math.max(8, Math.min(r.right-250, window.innerWidth-262))+'px';
    e.querySelectorAll('button').forEach(function(b){
      b.onclick=function(ev){
        ev.stopPropagation();
        if(b.hasAttribute('data-cfgmodo')){
          var m=b.getAttribute('data-cfgmodo'); fecharCfg();
          // "lista" não é um terceiro modo do app: é o MESMO modo editar, com a tela antiga
          if(m!=='ver'){ S.eLista=(m==='lista'); salvar(); }
          S.novo=null; if(m==='ver') S.eEdit=null;
          _orgSetModo(m==='ver' ? 'ver' : 'editar'); return; }
        if(b.hasAttribute('data-cfgagr')){ S.eAgrupa=b.getAttribute('data-cfgagr'); salvar(); fecharCfg(); render(MAIN); return; }
        if(b.hasAttribute('data-cfgab')){
          S.ab={};
          if(b.getAttribute('data-cfgab')==='1') areas().forEach(function(a){ if(temEquipe(a)) S.ab[a.id]=true; });
          fecharCfg(); render(MAIN); return; }
        if(b.hasAttribute('data-cfgarea')){ S.area=b.getAttribute('data-cfgarea'); S.busca=''; salvar(); fecharCfg(); render(MAIN); return; }
        if(b.hasAttribute('data-cfgnovo')){ fecharCfg();
          // na árvore abre o rascunho (nada nasce antes do "Criar setor"); na lista, como sempre
          if(naArvoreEd()){ var d0=direcoes()[0]; if(d0) abrirRascunho('setor', d0.id); return; }
          var id=novaArea();
          S.eEdit=id; render(MAIN);
          var i=MAIN.querySelector('[data-esetor="'+id+'"]'); if(i) i.focus(); return; }
        if(b.hasAttribute('data-cfgfoco')){ fecharCfg(); document.body.classList.toggle('og-focus'); render(MAIN); return; }
        if(b.hasAttribute('data-cfgajuda')){ S.eAjuda=!S.eAjuda; salvar(); fecharCfg(); render(MAIN); return; }
      };
    });
  }

  // ══ SELETOR DE "RESPONDE A" ════════════════════════════════════════════════════════════════
  // ⚠️ Era um <select> nativo com `optgroup` e espaços ideográficos para fingir indentação. Com
  //    20 setores e 60 pessoas virava uma lista comprida e ilegível — "podia ficar mais clean e
  //    fácil de entender" (Diego, 30/11). Agora é o mesmo painel do ⚙: seções com título, a
  //    hierarquia indentada de verdade, o atual marcado, e busca quando a lista é longa.
  // 📌 UM componente serve aos dois usos (setor e pessoa). Dois controles diferentes para a mesma
  //    pergunta — "a quem isto responde?" — seria pior que o select feio.
  var paiAberto = null;   // {id, busca}

  function nomeDe(n){
    if(!n) return '—';
    if(n.tipo==='setor' || n.tipo==='empresa') return n.cargo || n.nome || '—';
    return n.nome || n.cargo || '—';
  }

  // Todos os destinos possíveis, já na ordem da árvore e com o nível para indentar.
  // ⚠️ Para um SETOR só entram direções e setores: pendurar um setor numa pessoa não é estrutura,
  //    é engano. Para uma PESSOA entra tudo.
  function destinosDe(no){
    var soEstrutura = (no.tipo==='setor');
    var out=[];
    direcoes().forEach(function(d){
      if(d.id===no.id || dentroDe(no.id, d.id)) return;
      out.push({ id:d.id, txt:nomeDe(d), nivel:0, grupo:'direcao' });
      (function w(n, niv){
        (n.filhos||[]).forEach(function(f){
          if(f.id===no.id || dentroDe(no.id, f.id)) return;
          if(soEstrutura && f.tipo!=='setor') return;
          out.push({ id:f.id, txt:nomeDe(f), nivel:niv, grupo:(f.tipo==='setor'?'setor':'pessoa') });
          w(f, niv+1);
        });
      })(d, 1);
    });
    return out;
  }

  function paiHTML(){
    if(!paiAberto) return '';
    var no=acha(paiAberto.id); if(!no) return '';
    var atual=pai(no.id), q=norm(paiAberto.busca||'');
    var lista=destinosDe(no);
    var temMuito = lista.length>12;
    var h = temMuito
      ? '<input class="og-addinp" data-paibusca placeholder="Filtrar" value="'+escapeAttr(paiAberto.busca||'')+'">'
      : '';
    var vis = q ? lista.filter(function(x){ return norm(x.txt).indexOf(q)>=0; }) : lista;
    if(!vis.length) return h+'<div class="og-nada" style="padding:8px">Nada com esse nome.</div>';
    // ⚠️ SEM títulos de seção. A primeira versão punha "direção" / "setores", e o cabeçalho
    //    "direção" saía DUAS vezes — uma antes do Diego e outra antes do Mauro, porque os setores
    //    do Diego vêm no meio. A hierarquia indentada já diz quem é o quê: direção em negrito no
    //    nível 0, o resto encaixado abaixo. Título que se repete explica menos que o desenho.
    h += '<div class="og-pairol">'+vis.map(function(x){
      var sel = atual && atual.id===x.id;
      var cls = [];
      if(x.nivel===0) cls.push('og-pai-top');
      if(sel) cls.push('hi');
      return '<button data-paidest="'+x.id+'"'+(cls.length?' class="'+cls.join(' ')+'"':'')+
        ' style="padding-left:'+(9+x.nivel*14)+'px">'+escapeHTML(x.txt)+
        (sel?'<span class="og-ok">✓</span>':'')+'</button>';
    }).join('')+'</div>';
    return h;
  }

  function fecharPai(){ paiAberto=null; var e=MAIN&&MAIN.querySelector('.og-pai'); if(e) e.remove(); }

  function pintarPai(btn){
    var e=MAIN.querySelector('.og-pai');
    if(!e){ e=document.createElement('div'); e.className='og-menu og-pai'; MAIN.appendChild(e);
      e.onclick=function(ev){ ev.stopPropagation(); }; }
    e.innerHTML=paiHTML();
    if(btn){ var r=btn.getBoundingClientRect();
      e.style.top=(r.bottom+5)+'px';
      e.style.left=Math.max(8, Math.min(r.left, window.innerWidth-270))+'px'; }
    e._btn=btn;
    var inp=e.querySelector('[data-paibusca]');
    if(inp){
      inp.oninput=function(){ paiAberto.busca=inp.value; var p=inp.selectionStart; pintarPai(e._btn);
        var n2=MAIN.querySelector('[data-paibusca]'); if(n2){ n2.focus(); try{ n2.setSelectionRange(p,p); }catch(x){} } };
      inp.focus();
    }
    e.querySelectorAll('[data-paidest]').forEach(function(b){
      b.onclick=function(ev){ ev.stopPropagation();
        var id=paiAberto.id, dest=b.getAttribute('data-paidest');
        fecharPai();
        if(mover(id, dest)) render(MAIN); else render(MAIN);
      };
    });
  }

  function abrirPai(id, btn){ fecharCfg(); paiAberto={id:id, busca:''}; pintarPai(btn); }

  // o botão que substitui o <select>, usado no setor e na pessoa
  function botaoPai(no){
    var p=pai(no.id);
    return '<button class="oge-pai" data-pai="'+no.id+'">'+
      '<span>'+escapeHTML(p?nomeDe(p):'—')+'</span><i>▾</i></button>';
  }

  // ── cabeçalho da tela ─────────────────────────────────────────────────────────────────────
  // Sai numa função porque o editar na árvore o refaz sozinho depois de cada campo (`aposCampo`).
  function cabHTML(){
    var arvEd = naArvoreEd();
    var nv = contaVagas(raiz());
    var sub = contaPessoas(raiz())+' pessoas em '+areas().length+' setores'+
      (nv ? ' · <button class="og-sub-vaga" data-vagas role="button">● '+nv+(nv>1?' vagas abertas':' vaga aberta')+'</button>' : '');
    // ⚠️ UM ícone só no cabeçalho. Modo, agrupamento, filtro de setor, novo setor, tela cheia e
    //    ajuda vivem dentro dele. Fora fica apenas a busca, que se usa digitando.
    // 📌 A exceção é o "Concluir" do editar na árvore: sair do modo não pode depender de a
    //    pessoa lembrar que a saída está dentro do ⚙.
    var barra = (arvEd ? '<button class="og-bt pri" data-concluir>Concluir</button>' : '')+
      '<button class="og-cfgbt'+(cfgAberto?' on':'')+'" data-cfg title="Controles">'+
      '<i class="ti ti-adjustments-horizontal"></i></button>';
    var titulo = 'Organograma'+(arvEd ? ' <span class="og-chip-ed">Editando</span>' : '');
    return (typeof hubHead==='function') ? hubHead(titulo, sub, barra) : '<h2>'+titulo+'</h2>'+barra;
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
    // digitar na busca estando na lista de vagas leva para a visão geral, que é quem filtra
    if(S.area===VAGAS && S.busca) S.area=GERAL;

    // sem permissão, a tela nunca fica em modo editar — nem por estado herdado de antes
    if(!podeEditar() && typeof _orgModo!=='undefined' && _orgModo==='editar') _orgModo='ver';

    var head = cabHTML();

    // ⚠️ EDITAR EM LISTA: o índice recolhível, numa tela à parte. É o editar de 30/11, mantido
    //    até o editar na árvore provar que o substitui.
    if(_orgModo==='editar' && S.eLista){
      MAIN.innerHTML = '<div class="og" style="padding:20px 4px 40px">'+head+editorHTML()+'</div>';
      ligarComum(); ligarEditor();
      return;
    }

    // ⭐ EDITAR NA ÁRVORE: a mesma árvore de ver, mais o painel do que está selecionado. A coluna
    //    do painel existe SEMPRE neste modo, vazia ou não, para a árvore não pular de lugar.
    if(_orgModo==='editar'){
      if(S.eEdit && !acha(S.eEdit)) S.eEdit=null;           // foi excluído: a seleção some
      if(S.novo && !acha(S.novo.paiId)) S.novo=null;
      var foco=guardaFoco();
      var mp=MAIN.querySelector('.og-mapa'), rol=mp ? mp.scrollLeft : 0;
      // 🐞 A barra do app (`.hdr`) é `position:sticky` no topo da janela, com 59px. O painel também
      //    gruda no topo: sem descontar a barra, ele ficava ESCONDIDO atrás dela assim que a página
      //    rolava (visto no primeiro teste, 01/12). A altura vai medida, não cravada — na tela
      //    cheia a barra some e o desconto tem de sumir junto.
      var hd=document.querySelector('.hdr'), hs=hd ? getComputedStyle(hd) : null;
      var topo=(hs && hs.display!=='none' && (hs.position==='sticky' || hs.position==='fixed'))
        ? Math.round(hd.getBoundingClientRect().height) : 0;
      MAIN.innerHTML = '<div class="og" style="padding:20px 4px 40px;--og-hdr:'+topo+'px"><div class="og-topo">'+head+'</div>'+
        '<div class="og-ed"><div class="og-vg">'+arvoreEdHTML()+'</div>'+
        '<div class="og-pn-col">'+painelHTML()+'</div></div></div>';
      ligarComum(); ligarVista(); ligarEditor(); ligarArvoreEd();
      aplicarZoom();
      mp=MAIN.querySelector('.og-mapa'); if(mp && rol) mp.scrollLeft=rol;
      devolveFoco(foco);
      requestAnimationFrame(aplicarZoom);
      return;
    }

    // ⭐ UMA tela só para ver: a árvore da empresa inteira, na largura toda. Não há mais lista
    //    lateral nem "árvore de um setor" (01/12) — o setor abre no próprio cartão. Por isso,
    //    aqui, `S.area` só distingue a lista de vagas: um id de setor guardado nele é o FILTRO DO
    //    EDITAR, e nesta tela não muda nada.
    MAIN.innerHTML = '<div class="og" style="padding:20px 4px 40px">'+head+
      '<div class="og-vg">'+(S.area===VAGAS ? vagasHTML() : geralHTML())+'</div></div>';
    ligarComum(); ligarVista();
    requestAnimationFrame(aplicarZoom);
  }

  // repintar sem reconstruir a casca: é o que o _orgRender() do index.html chama depois de
  // salvar/criar/excluir, para o formulário em linha continuar funcionando como antes
  function repintar(){
    if(!MAIN || !MAIN.querySelector('.og')) return;
    render(MAIN);
  }

  // o que vale nas duas telas
  function ligarComum(){
    var q=function(s){ return MAIN.querySelectorAll(s); };
    var cb=MAIN.querySelector('[data-cfg]'); if(cb) cb.onclick=function(ev){
      ev.stopPropagation();
      if(cfgAberto){ fecharCfg(); cb.classList.remove('on'); return; }
      abrirCfg(cb); cb.classList.add('on');
    };
    // o chip "× setor" do editar usa o mesmo atributo do painel, para limpar o filtro
    q('.oge-barra [data-cfgarea]').forEach(function(b){ b.onclick=function(){
      S.area=b.getAttribute('data-cfgarea'); salvar(); render(MAIN); }; });
    var db=MAIN.querySelector('[data-desfazer]'); if(db) db.onclick=function(){ desfazer(); };
    var bs=MAIN.querySelector('[data-busca]');
    if(bs) bs.oninput=function(){ S.busca=bs.value; var p=bs.selectionStart; render(MAIN);
      var n=MAIN.querySelector('[data-busca]'); if(n){ n.focus(); try{ n.setSelectionRange(p,p); }catch(e){} } };
  }

  // só na árvore: abrir/fechar cartão e ir de uma lista para a árvore. ⚠️ Nada aqui muda dado.
  function ligarVista(){
    var q=function(s){ return MAIN.querySelectorAll(s); };
    // abrir/fechar a equipe de um setor: troca a classe NO LUGAR (sem render) e refaz a escala,
    // porque a altura mudou
    q('[data-abre]').forEach(function(b){ b.onclick=function(){
      var id=b.getAttribute('data-abre'), abre=!S.ab[id];
      if(abre) S.ab[id]=true; else delete S.ab[id];
      b.parentNode.classList.toggle('ab', abre);
      b.setAttribute('aria-expanded', abre?'true':'false');
      aplicarZoom(); }; });
    q('[data-ir]').forEach(function(b){ b.onclick=function(){ irPara(b.getAttribute('data-ir')); }; });
    var vg=MAIN.querySelector('[data-geral]'); if(vg) vg.onclick=function(){ S.area=GERAL; salvar(); render(MAIN); };
    var vb=MAIN.querySelector('[data-vagas]'); if(vb) vb.onclick=function(){ S.area=VAGAS; salvar(); render(MAIN); };
  }
  // de uma LISTA (resultado da busca, vagas abertas) para a árvore: abre o cartão do setor e
  // leva a tela até ele, com um realce que some sozinho — senão a pessoa cai numa árvore de 20
  // setores sem saber para onde olhar
  function irPara(id){
    S.busca=''; S.area=GERAL; S.ab[id]=true;
    if(naArvoreEd()){ S.novo=null; S.eEdit=id; }          // no editar, chegar já seleciona
    salvar(); render(MAIN);
    aplicarZoom();          // já, para a posição do cartão ser a final antes de rolar até ele
    var el=MAIN.querySelector('[data-setor="'+id+'"]');
    if(!el) return;
    el.classList.add('foco');
    try{ el.scrollIntoView({ block:'center', inline:'center', behavior:'smooth' }); }catch(e){ el.scrollIntoView(); }
  }

  if(!window._ogBound){
    window._ogBound=true;
    window.addEventListener('resize', function(){
      if(MAIN&&MAIN.querySelector('.og-mapa')) aplicarZoom(); });
    document.addEventListener('keydown', function(e){
      if(e.key!=='Escape') return;
      if(paiAberto){ fecharPai(); return; }
      if(cfgAberto){ fecharCfg(); return; }
      if(document.body.classList.contains('og-focus')){
        document.body.classList.remove('og-focus'); if(MAIN&&MAIN.querySelector('.og')) render(MAIN);
      }
    });
    document.addEventListener('click', function(){ if(cfgAberto) fecharCfg(); if(paiAberto) fecharPai(); });
  }

  // `instantaneo` sai para fora porque o `_orgDel` vive no index.html e precisa gravar o ponto de
  // retorno antes de excluir — senão o desfazer não cobriria justamente a operação mais perigosa.
  window.ORG = { render:render, repintar:repintar, instantaneo:instantaneo,
                 podeEditar:podeEditar, _estado:function(){ return S; } };
})();
