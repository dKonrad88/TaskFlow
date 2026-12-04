/* ══ Qualidade › Análise sensorial — TELA INICIAL ════════════════════════════════════════════
   Namespace SENS · prefixo .sn- · par do hub-sensorial6.css

   O QUE É: a tela que abre ao entrar em Análise sensorial, vista por quem está LOGADO.
   UMA lista só, uma linha enxuta por teste, com três filtros: Todos · Encerrados · Para avaliar.

   ⭐ (04/12/2026) Decisão do Diego, olhando a simulação com 25 testes: "Vamos deixar somente
      essas informações [as da linha enxuta]. E daí teria Todos, Encerrados, Para avaliar (Em
      andamento estaria junto ali, ou seja, na hora que se deu o start, vira em andamento)".
      · Acabou a seção separada "Para você avaliar" (linhas grandes com botão "Avaliar") e acabou
        o "Histórico" de cinco colunas: os dois viraram esta lista.
      · A vida de um teste tem dois estados à vista: EM ANDAMENTO (do start até encerrar — é o
        que o filtro "Para avaliar" mostra) e ENCERRADO. Os filtros "Avaliei" e "Em andamento"
        saíram.
      · Quem ainda tem de avaliar se reconhece pela FALTA do ✓ num teste em andamento; esses
        vêm no topo da lista.
   ⚠️ Leitura minha do pedido, não confirmada: "Para avaliar" mostra TODOS os testes em andamento,
      inclusive os que esta conta já avaliou (com ✓) — foi o que ele disse com "Em andamento
      estaria junto ali".

   Histórico da tela: 03/12 nasceu com cartões grandes; 04/12 de manhã virou linhas por dia
   (hub-sensorial2) e ganhou a simulação (3) e a proposta enxuta (4, 5).

   ⚠️ TESTE CEGO: a linha de um teste EM ANDAMENTO não mostra resultado nenhum, nem parcial. Só
      o encerrado mostra quem venceu. Quem ainda vai provar não pode ver o ranking antes.
   ⚠️ O QUE ESTE ARQUIVO NÃO FAZ: responder, resultados, editor e modo apresentação continuam no
      index.html (bloco "ANÁLISE SENSORIAL"). Daqui só se chama `abrirSensorial`,
      `editarTesteSensorial` e `novoTesteSensorial`.
   ⚠️ DEPENDE do index.html: `sensorialTestes`, `CURRENT_USER_ID`, `today` (são `let`/`const` de
      topo: lê-se pelo identificador nu, com guarda de `typeof`), `_sensMediaGeral`, `hubHead`,
      `escapeHTML`, `escapeAttr`, `toast`, `setQualidadeView`.
   ─────────────────────────────────────────────────────────────────────────────────────────── */
(function(){
  'use strict';

  var MAIN = null;
  // filtro, busca e "ver todos": só na memória — a tela sempre abre mostrando tudo.
  // `filtro`: 'todos' | 'encerrados' | 'avaliar' | 'rascunhos'. `todos` desfaz o corte dos
  // encerrados nos `LIM` mais recentes.
  var S = { filtro:'todos', busca:'', todos:false };
  var LIM = 8;   // quantos ENCERRADOS aparecem antes do "Ver todos" (em andamento aparece sempre)
  // 🎭 SIMULAÇÃO (04/12/2026): lista de testes FICTÍCIOS que substitui os de verdade só no
  //    desenho desta tela. Pedido do Diego: "crie uma simulação, uns 20 de histórico e uns 5 para
  //    fazer, para vermos como será (…) somente a parte de fora". Liga pelo botão "Simular" do
  //    cabeçalho ou com `?simular=sensorial` no endereço (ver `simLigar` e o fim do arquivo);
  //    os testes vêm do hub-sensorial-sim2.js.
  // 🚨 NUNCA entra em `sensorialTestes` nem é gravada: fica só nesta variável. Misturar teste
  //    de mentira com os de verdade e alguém salvar = dado falso no banco.
  var SIM = null;

  // ── leitura ───────────────────────────────────────────────────────────────────────────────
  function testes(){
    if(SIM) return SIM;
    return (typeof sensorialTestes!=='undefined' && Array.isArray(sensorialTestes)) ? sensorialTestes : [];
  }
  function eu(){ return (typeof CURRENT_USER_ID!=='undefined') ? CURRENT_USER_ID : ''; }
  function hoje(){ return (typeof today!=='undefined' && today) ? today : new Date().toISOString().slice(0,10); }
  function plural(n, um, varios){ return n+' '+(n===1?um:varios); }

  function jaAvaliei(t){ var u=eu(); return (t.respostas||[]).some(function(r){ return r.avaliador===u; }); }
  // teste sem `criadoPor` é dado antigo: o app inteiro o trata como "de quem está olhando"
  function ehMeu(t){ return !t.criadoPor || t.criadoPor===eu(); }
  function ehRascunho(t){ return t.status==='rascunho'; }
  function ehEncerrado(t){ return t.status==='encerrado'; }
  // ⚠️ "aberto" (= EM ANDAMENTO) é tudo o que não é rascunho nem encerrado — inclusive teste
  //    antigo sem status
  function ehAberto(t){ return !ehRascunho(t) && !ehEncerrado(t); }
  function paraMim(t){ return ehAberto(t) && !jaAvaliei(t); }

  // ── datas ─────────────────────────────────────────────────────────────────────────────────
  // ⚠️ A lista antiga mostrava a data crua do banco ("2026-06-25"). Aqui ela sai como gente fala.
  var MESES = ['jan','fev','mar','abr','mai','jun','jul','ago','set','out','nov','dez'];
  function partes(iso){ return /^(\d{4})-(\d{2})-(\d{2})/.exec(iso||''); }
  function dataCurta(iso){
    var m=partes(iso); if(!m) return '';
    return m[3]+' '+MESES[(+m[2])-1]+(m[1]!==hoje().slice(0,4) ? ' '+m[1] : '');
  }
  function diasAte(iso){
    if(!partes(iso)) return null;
    // meio-dia nos dois lados: com meia-noite, o horário de verão faria a conta errar um dia
    var a=new Date(hoje().slice(0,10)+'T12:00:00'), b=new Date(iso.slice(0,10)+'T12:00:00');
    if(isNaN(a.getTime()) || isNaN(b.getTime())) return null;
    return Math.round((b-a)/86400000);
  }
  // a data da linha: curta, e com palavra quando é hoje, ontem ou amanhã
  function dataLinha(iso){
    var d=diasAte(iso);
    if(d===0) return 'hoje';
    if(d===-1) return 'ontem';
    if(d===1) return 'amanhã';
    return dataCurta(iso);
  }

  // ── resultado ─────────────────────────────────────────────────────────────────────────────
  function media(t, amostraId){
    try{ var m=_sensMediaGeral(t, amostraId); return m ? m.media : 0; }catch(e){ return 0; }
  }
  function ranking(t){
    return (t.amostras||[]).map(function(a){ return { a:a, m:media(t, a.id) }; })
      .sort(function(x,y){ return y.m-x.m; });
  }
  function nota(v){ return v.toFixed(2).replace('.', ','); }
  // o que ainda falta num rascunho — as mesmas três exigências do "Salvar teste" do editor
  function falta(t){
    if(!String(t.titulo||'').trim()) return 'Falta o título';
    var sem=(t.amostras||[]).filter(function(a){ return !String(a.codigo||'').trim(); }).length;
    if(sem) return sem===1 ? 'Falta o código de 1 amostra' : 'Faltam os códigos de '+sem+' amostras';
    if(!(t.perguntas||[]).length) return 'Faltam as perguntas';
    return 'Pronto para abrir';
  }

  // busca sem acento. ⚠️ A faixa dos acentos é montada por código de caractere, NÃO escrita como
  //    escape na regex: a barra-u digitada num arquivo por ferramenta chega já convertida (ver o
  //    CLAUDE.md, 01/12) e a busca pararia de achar "Pão" digitando "pao", sem erro nenhum.
  var ACENTOS = new RegExp('['+String.fromCharCode(768)+'-'+String.fromCharCode(879)+']', 'g');
  function norm(s){ return String(s||'').normalize('NFD').replace(ACENTOS, '').trim().toLowerCase(); }

  // ── ordem da lista ────────────────────────────────────────────────────────────────────────
  // De cima para baixo: (0) em andamento que ESTA conta ainda não avaliou — o mais antigo
  // primeiro, é o que está esperando há mais tempo; (1) em andamento que ela já avaliou;
  // (2) rascunhos dela; (3) encerrados. De (1) em diante, o mais recente primeiro.
  // ⚠️ É esta ordem que substitui a antiga seção "Para você avaliar": o que a pessoa tem de
  //    fazer fica no topo sem precisar de bloco próprio.
  function porData(a, b){ return String(a.data||'').localeCompare(String(b.data||'')); }
  function ordem(t){ return ehRascunho(t) ? 2 : (ehEncerrado(t) ? 3 : (jaAvaliei(t) ? 1 : 0)); }
  function ordenar(a, b){
    var oa=ordem(a), ob=ordem(b);
    if(oa!==ob) return oa-ob;
    return oa===0 ? porData(a, b) : porData(b, a);
  }

  // ── desenho ───────────────────────────────────────────────────────────────────────────────
  // ⚠️ O subtítulo do `hubHead` cai direto sobre o "véu" da Aparência, em `--text3`: sobre o véu
  //    padrão ele quase some. Por isso a contagem vai numa pílula com fundo próprio — DISCRETA
  //    (cor de folha, não azul cheio). Sem nada pendente, texto comum.
  function cabHTML(n){
    var sub = n ? '<span class="sn-espera">'+plural(n,'teste esperando','testes esperando')+' sua avaliação</span>'
                : 'Nada esperando sua avaliação';
    // 🎭 "Simular" (04/12/2026, TEMPORÁRIO): liga a simulação daqui mesmo, sem depender do
    //    endereço. O Diego abriu a tela pelo menu e perguntou "cadê os vários testes que iria pôr
    //    aqui na tela pra mim?" — o link com `?simular=sensorial` não bastou. Fica enquanto ele
    //    estiver acertando o desenho com a lista cheia; depois sai. Na simulação ele some (lá o
    //    aviso tem o "Sair").
    var acao = (SIM ? '' : '<button class="sn-bt sn-simb" data-sim-liga title="Ver esta tela com 25 testes fictícios">Simular</button>')+
      '<button class="sn-bt pri" data-novo><i class="ti ti-plus"></i>Novo teste</button>';
    return (typeof hubHead==='function') ? hubHead('Análise sensorial', sub, acao)
                                         : '<h2>Análise sensorial</h2>'+acao;
  }
  // só quando não existe teste nenhum
  function vazioHTML(){
    return '<div class="sn-vazio"><i class="ti ti-circle-check"></i><div><b>Nenhum teste por aqui ainda</b>'+
      '<span>Quando um teste for criado, ele aparece aqui.</span></div></div>';
  }

  // ── a linha ───────────────────────────────────────────────────────────────────────────────
  // Uma linha de 40px por teste, e a linha inteira abre (é um <button>, sem botão dentro):
  //   ✓ (esta conta avaliou) · título + produto · situação OU resultado · data · seta
  // · a situação só aparece quando NÃO é "Encerrado": "Em andamento" ou "Rascunho";
  // · "Você avaliou" é o ✓ na frente; quem não avaliou fica sem ele;
  // · o resultado vai na mesma linha, sem "de 5" e sem "Sua preferida" (isso está no teste).
  // ⚠️ Dentro de <button> só cabe <span>/<b>/<i> — nada de <div>, <h3> ou <p>.
  function resultadoHTML(t){
    if(ehRascunho(t)) return '<span class="sn-chip rasc">Rascunho</span><span class="sn-ep">'+escapeHTML(falta(t))+'</span>';
    // 🚨 em andamento NÃO mostra parcial: é teste cego
    if(!ehEncerrado(t)) return '<span class="sn-chip and">Em andamento</span>';
    var r=ranking(t), top=r[0];
    if(!top || top.m<=0) return '<span class="sn-ep">Sem avaliações</span>';
    var seg=r[1];
    // empate técnico: a mesma folga de 0,05 que a aba Resultados usa
    if(seg && seg.m>0 && top.m-seg.m<0.05){
      return '<span><b>'+escapeHTML(top.a.codigo||'')+'</b> e <b>'+escapeHTML(seg.a.codigo||'')+
        '</b> empataram · '+nota(top.m)+'</span>';
    }
    return '<span><b>'+escapeHTML(top.a.codigo||'')+'</b> venceu · '+nota(top.m)+'</span>'+
      // o nome de verdade só depois de a identidade ser revelada no teste
      ((t.revelado && top.a.identidadeReal) ? '<span class="sn-ep">'+escapeHTML(top.a.identidadeReal)+'</span>' : '');
  }
  function linhaHTML(t){
    var rasc=ehRascunho(t), avaliei=jaAvaliei(t);
    return '<button type="button" class="sn-el" data-abrir="'+escapeAttr(t.id)+'" data-acao="'+(rasc?'editar':'abrir')+'">'+
      // o ✓ tem texto escondido junto: quem usa leitor de tela ouve "Você avaliou"
      '<span class="sn-e0">'+(avaliei ? '<i class="ti ti-check" title="Você avaliou" aria-hidden="true"></i>'+
        '<span class="sn-so">Você avaliou. </span>' : '')+'</span>'+
      // ⚠️ os espaços entre os <span> não aparecem (é grade), mas separam as palavras para o
      //    leitor de tela — sem eles o nome do botão sai "baunilhaBiscoito maisenaEm andamento"
      '<span class="sn-e1"><span class="sn-et">'+escapeHTML(t.titulo||'Teste sem nome')+'</span> '+
        (t.produtoBase ? '<span class="sn-ep">'+escapeHTML(t.produtoBase)+'</span>' : '')+'</span> '+
      '<span class="sn-e2">'+resultadoHTML(t).replace(/<\/span></g, '</span> <')+'</span> '+
      '<span class="sn-e3">'+escapeHTML(dataLinha(t.data))+'</span>'+
      '<i class="ti ti-chevron-right sn-e4" aria-hidden="true"></i></button>';
  }
  function passa(t){
    // ⚠️ "Para avaliar" = EM ANDAMENTO, tenha esta conta avaliado ou não (ver o topo do arquivo)
    if(S.filtro==='avaliar' && !ehAberto(t)) return false;
    if(S.filtro==='encerrados' && !ehEncerrado(t)) return false;
    if(S.filtro==='rascunhos' && !ehRascunho(t)) return false;
    var q=norm(S.busca);
    return !q || norm((t.titulo||'')+' '+(t.produtoBase||'')).indexOf(q)>=0;
  }

  // ── a tela ────────────────────────────────────────────────────────────────────────────────
  function inicio(main){
    MAIN = main || document.getElementById('task-container');
    if(!MAIN) return;
    // ⚠️ rascunho de OUTRA pessoa não aparece para ninguém além dela: ainda não é um teste
    var todos=testes().filter(function(t){ return !(ehRascunho(t) && !ehMeu(t)); }).sort(ordenar);
    var nPend=todos.filter(paraMim).length;
    var temRasc=todos.some(ehRascunho);
    if(S.filtro==='rascunhos' && !temRasc) S.filtro='todos';
    var vis=todos.filter(passa), buscando=!!norm(S.busca);

    // Com o tempo os encerrados são a maioria: aparecem só os `LIM` mais recentes, com um "Ver
    // todos" no fim. Em andamento e rascunho aparecem SEMPRE — é neles que há o que fazer.
    // Buscando, aparece tudo o que foi achado.
    var nEnc=vis.filter(ehEncerrado).length, sobra=!buscando && nEnc>LIM, vistos=0;
    var mostra=(sobra && !S.todos) ? vis.filter(function(t){ return !ehEncerrado(t) || (++vistos<=LIM); }) : vis;
    var rodape=sobra ? '<button type="button" class="sn-mais" data-todos>'+
      (S.todos ? 'Mostrar só os '+LIM+' encerrados mais recentes' : 'Ver todos os '+nEnc+' encerrados')+'</button>' : '';

    // Na ordem em que o Diego ditou. "Rascunhos" só existe quando há rascunho: botão que nunca
    // acha nada é ruído.
    var chips=[['todos','Todos'],['encerrados','Encerrados'],['avaliar','Para avaliar']]
      .concat(temRasc ? [['rascunhos','Rascunhos']] : [])
      .map(function(c){ var on=(S.filtro===c[0]);
        return '<button class="sn-fl'+(on?' on':'')+'" data-filtro="'+c[0]+'" aria-pressed="'+(on?'true':'false')+'">'+c[1]+'</button>'; })
      .join('');
    var nada=buscando ? 'Nada encontrado.'
      : (S.filtro==='avaliar' ? 'Nenhum teste em andamento agora.'
      : (S.filtro==='encerrados' ? 'Nenhum teste encerrado ainda.' : 'Nada aqui.'));

    MAIN.innerHTML = '<div class="sn" style="padding:20px 4px 40px; max-width:1180px">'+cabHTML(nPend)+
      // ⚠️ `.sn-sec` é como o `simular()` sabe que esta tela está no ar: não tirar a classe
      '<section class="sn-sec">'+
        (todos.length
          ? '<div class="sn-hcab"><div class="sn-chips" role="group" aria-label="Filtrar testes">'+chips+'</div>'+
              '<input class="sn-busca" data-busca aria-label="Buscar teste ou produto" placeholder="Buscar teste ou produto" value="'+escapeAttr(S.busca)+'"></div>'+
            '<div class="sn-tab">'+(vis.length ? mostra.map(linhaHTML).join('')+rodape
                                               : '<p class="sn-nada">'+nada+'</p>')+'</div>'
          : vazioHTML())+
      '</section>'+
      // 🎭 o aviso da simulação flutua embaixo, FORA do fluxo: a tela fica igual à do dia a dia
      (SIM ? '<div class="sn-sim" role="group" aria-label="Simulação"><span>Simulação · dados fictícios</span>'+
        '<button type="button" class="sn-sg" data-sim-sair>Sair</button></div>' : '')+
    '</div>';
    ligar();
  }

  // 🎭 liga (com uma lista) ou desliga (com null) a simulação. Ao desligar, tira o parâmetro do
  //    endereço — senão um F5 traria a simulação de volta.
  function simular(lista){
    SIM = (Array.isArray(lista) && lista.length) ? lista : null;
    S.filtro='todos'; S.busca=''; S.todos=false;
    if(!SIM){ try{ history.replaceState(null, '', location.pathname+location.hash); }catch(e){} }
    // só redesenha se a tela inicial estiver no ar agora
    if(MAIN && MAIN.querySelector('.sn-sec')) inicio(MAIN);
  }
  // 🎭 Liga a simulação: baixa (uma vez só) o arquivo dos testes fictícios e entrega a lista ao
  //    `simular`. `depois` é opcional — o caminho do endereço usa para navegar até a tela.
  var simBaixando=false;
  function simLigar(depois){
    var pronto=function(){
      if(typeof window.SENS_SIM_LISTA!=='function') return false;
      simular(window.SENS_SIM_LISTA());
      if(typeof depois==='function') depois();
      return true;
    };
    if(pronto() || simBaixando) return;
    simBaixando=true;
    var sc=document.createElement('script');
    sc.src='hub-assets/hub-sensorial-sim2.js';
    sc.onload=function(){ simBaixando=false; pronto(); };
    sc.onerror=function(){ simBaixando=false; if(typeof toast==='function') toast('Não consegui carregar a simulação'); };
    document.body.appendChild(sc);
  }

  function ligar(){
    var q=function(s){ return MAIN.querySelectorAll(s); };
    if(SIM){
      // 🎭 os testes da simulação não existem no app: nada abre, e "Novo teste" também não —
      //    criar um teste de verdade no meio dos de mentira só confundiria
      q('[data-novo],[data-abrir]').forEach(function(b){ b.onclick=function(){
        if(typeof toast==='function') toast('Simulação: aqui os testes não abrem'); }; });
      q('[data-sim-sair]').forEach(function(b){ b.onclick=function(){ simular(null); }; });
    } else {
      q('[data-sim-liga]').forEach(function(b){ b.onclick=function(){ simLigar(); }; });
      q('[data-novo]').forEach(function(b){ b.onclick=function(){
        if(typeof novoTesteSensorial==='function') novoTesteSensorial(); }; });
      // ⚠️ `abrirSensorial` SEM o segundo argumento: ele mesmo abre em "Responder" se o teste
      //    está em andamento e esta conta ainda não avaliou, e em "Resultados" nos outros casos
      q('[data-abrir]').forEach(function(b){ b.onclick=function(){
        var id=b.getAttribute('data-abrir');
        if(b.getAttribute('data-acao')==='editar'){ if(typeof editarTesteSensorial==='function') editarTesteSensorial(id); }
        else if(typeof abrirSensorial==='function') abrirSensorial(id); }; });
    }
    // a tela é redesenhada a cada clique: o foco volta para o botão que a pessoa apertou
    q('[data-filtro]').forEach(function(b){ b.onclick=function(){
      var f=b.getAttribute('data-filtro');
      S.filtro=f; inicio(MAIN);
      var n=MAIN.querySelector('[data-filtro="'+f+'"]'); if(n) n.focus(); }; });
    q('[data-todos]').forEach(function(b){ b.onclick=function(){
      S.todos=!S.todos; inicio(MAIN);
      var n=MAIN.querySelector('[data-todos]'); if(n) n.focus(); }; });
    var bs=MAIN.querySelector('[data-busca]');
    if(bs) bs.oninput=function(){
      S.busca=bs.value; var p=bs.selectionStart; inicio(MAIN);
      var n=MAIN.querySelector('[data-busca]'); if(n){ n.focus(); try{ n.setSelectionRange(p,p); }catch(e){} } };
  }

  window.SENS = { inicio:inicio, simular:simular, simLigar:simLigar, simulando:function(){ return !!SIM; },
    _estado:function(){ return S; } };

  // 🎭 `?simular=sensorial` no endereço: o app sobe e cai direto na tela, já simulando. (O outro
  //    jeito de ligar é o botão "Simular" da própria tela.) O arquivo dos testes fictícios só é
  //    baixado quando alguém liga — no uso normal não pesa nada.
  // ⚠️ O boot do app é assíncrono e, no fim, restaura a última tela: navegar antes disso seria
  //    desfeito. `_mcBoot` vira true na última linha do boot. Se em 8 segundos não virar, vai
  //    assim mesmo.
  try{
    if(/[?&]simular=sensorial(&|$)/.test(location.search)){
      var voltas=0;
      (function esperar(){
        var subiu=(typeof _mcBoot!=='undefined' && _mcBoot) || voltas>=80;
        if(!(typeof setQualidadeView==='function' && document.getElementById('task-container') && subiu)){
          if(++voltas<200) setTimeout(esperar, 100);
          return;
        }
        simLigar(function(){
          try{
            if(typeof sensorialSubview!=='undefined') sensorialSubview='lista';
            setQualidadeView('sensorial');
          }catch(e){ console.warn('[sensorial] a simulação não abriu', e); }
        });
      })();
    }
  }catch(e){}
})();
