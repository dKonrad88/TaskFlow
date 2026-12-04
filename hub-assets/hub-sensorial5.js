/* ══ Qualidade › Análise sensorial — TELA INICIAL ════════════════════════════════════════════
   Namespace SENS · prefixo .sn- · par do hub-sensorial5.css

   O QUE É: a tela que abre ao entrar em Análise sensorial, vista por quem está LOGADO.
   · PARA VOCÊ AVALIAR — uma LINHA por teste aberto que esta conta ainda não respondeu, agrupadas
     por dia, com um "Avaliar" que abre a avaliação direto (sem escolher nome).
   · HISTÓRICO — todo o resto, em linhas: se você avaliou, a situação e o resultado.

   Pedido do Diego em 03/12/2026, sobre um mockup aprovado: "não quero ter nome de pessoas para
   escolher, quero criar a tela de fato como vai ser depois, cada um já logado na sua conta (…)
   uma tela inicial onde podemos ter os itens a serem avaliados, o histórico também".

   ⚠️ TESTE CEGO: a linha de um teste EM ANDAMENTO não mostra resultado nenhum, nem parcial. Só
      o encerrado mostra quem venceu. Quem ainda vai provar não pode ver o ranking antes.
   ⚠️ O QUE ESTE ARQUIVO NÃO FAZ: responder, resultados, editor e modo apresentação continuam no
      index.html (bloco "ANÁLISE SENSORIAL"). Daqui só se chama `abrirSensorial`,
      `editarTesteSensorial` e `novoTesteSensorial`.
   ⚠️ DEPENDE do index.html: `sensorialTestes`, `CURRENT_USER_ID`, `today` (são `let`/`const` de
      topo: lê-se pelo identificador nu, com guarda de `typeof`), `_sensMediaGeral`, `_sensEsc`,
      `_sensNotaScore`, `hubHead`, `escapeHTML`, `escapeAttr`.
   ─────────────────────────────────────────────────────────────────────────────────────────── */
(function(){
  'use strict';

  var MAIN = null;
  // filtro e busca do histórico: só na memória — a tela sempre abre mostrando tudo
  // `enxuto` e `todos` são do HISTÓRICO ENXUTO, que por enquanto só existe na simulação (ver
  // `linhaEnxutaHTML`): `enxuto` liga a proposta, `todos` desfaz o corte nos mais recentes.
  var S = { filtro:'todos', busca:'', enxuto:false, todos:false };
  var LIM = 8;   // quantos testes o histórico enxuto mostra antes do "Ver todos"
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
  // ⚠️ "aberto" é tudo o que não é rascunho nem encerrado — inclusive teste antigo sem status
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
  // no cartão de quem vai avaliar: a data e a distância até ela
  function quando(iso){
    var d=diasAte(iso), c=dataCurta(iso);
    if(d===null) return c;
    if(d===0) return 'Hoje';
    if(d===1) return c+' · amanhã';
    if(d===-1) return c+' · ontem';
    return c+' · '+(d>0 ? 'em '+d+' dias' : 'há '+(-d)+' dias');
  }
  // no histórico: só a data, curta
  function dataHist(iso){
    var d=diasAte(iso);
    if(d===0) return 'hoje';
    if(d===-1) return 'ontem';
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
  // A amostra de que ESTA conta mais gostou, pelas respostas dela às perguntas de nota.
  // ⚠️ Empate no topo devolve null: escolher uma das duas seria pôr na boca da pessoa uma
  //    preferência que ela não declarou.
  function minhaPreferida(t){
    var u=eu(), r=(t.respostas||[]).filter(function(x){ return x.avaliador===u; })[0];
    if(!r) return null;
    var notas;
    try{
      notas=(t.amostras||[]).map(function(a){
        var soma=0, n=0, va=(r.valores||{})[a.id]||{};
        (t.perguntas||[]).forEach(function(p){
          var esc=_sensEsc(p); if(esc.tipo!=='nota') return;
          var s=_sensNotaScore(esc, va[p.id]); if(s!=null){ soma+=s; n++; }
        });
        return { a:a, m:n ? soma/n : 0 };
      }).sort(function(x,y){ return y.m-x.m; });
    }catch(e){ return null; }
    if(!notas.length || notas[0].m<=0) return null;
    if(notas[1] && Math.abs(notas[0].m-notas[1].m)<0.001) return null;
    return notas[0].a;
  }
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

  // ── desenho ───────────────────────────────────────────────────────────────────────────────
  // ⚠️ O subtítulo do `hubHead` cai direto sobre o "véu" da Aparência, em `--text3`: sobre o véu
  //    padrão ele quase some. Por isso a contagem vai numa pílula com fundo próprio — desde
  //    04/12 uma pílula DISCRETA (cor de folha, não azul cheio). Sem nada pendente, texto comum.
  function cabHTML(n){
    var sub = n ? '<span class="sn-espera">'+plural(n,'teste esperando','testes esperando')+' sua avaliação</span>'
                : 'Nada esperando sua avaliação';
    // 🎭 "Simular" (04/12/2026, TEMPORÁRIO): liga a simulação daqui mesmo, sem depender do
    //    endereço. O Diego abriu a tela pelo menu e perguntou "cadê os vários testes que iria pôr
    //    aqui na tela pra mim?" — o link com `?simular=sensorial` não bastou. Sai quando o
    //    desenho do histórico estiver decidido. Na simulação ele some (lá o aviso tem o "Sair").
    var acao = (SIM ? '' : '<button class="sn-bt sn-simb" data-sim-liga title="Ver esta tela com 25 testes fictícios">Simular</button>')+
      '<button class="sn-bt pri" data-novo><i class="ti ti-plus"></i>Novo teste</button>';
    return (typeof hubHead==='function') ? hubHead('Análise sensorial', sub, acao)
                                         : '<h2>Análise sensorial</h2>'+acao;
  }
  // ⭐ (04/12/2026) PARA VOCÊ AVALIAR em LINHAS, agrupadas por dia — não mais um cartão grande por
  //    teste com um botão azul cheio. Pedido do Diego: "não quero que chame tanta atenção assim
  //    (…) pense em algo diferente, pois poderemos ter em uma única sensorial até 4 itens ou
  //    mais". Uma sensorial = os testes do mesmo dia: o dia vira o cabeçalho do grupo e cada
  //    produto ocupa UMA linha, do mesmo peso das linhas do Histórico.
  // ⚠️ A LINHA inteira abre a avaliação (alvo grande no celular). O botão dentro dela não tem
  //    ação própria: o clique dele sobe até a linha. Ele existe para o foco do teclado.
  function pendLinhaHTML(t){
    var na=(t.amostras||[]).length, np=(t.perguntas||[]).length, tit=t.titulo||'Teste sem nome';
    var sub=[t.produtoBase, plural(na,'amostra','amostras'), plural(np,'pergunta','perguntas')].filter(Boolean).join(' · ');
    return '<div class="sn-lin sn-plin" data-avaliar="'+escapeAttr(t.id)+'">'+
      '<div class="sn-c1"><h3>'+escapeHTML(tit)+'</h3><p>'+escapeHTML(sub)+'</p></div>'+
      '<button type="button" class="sn-bt" aria-label="Avaliar '+escapeAttr(tit)+'">Avaliar</button></div>';
  }
  // `pend` chega ordenado por data: testes do mesmo dia estão juntos
  function pendGruposHTML(pend){
    var html='', i=0, j, n, dia;
    while(i<pend.length){
      dia=String(pend[i].data||'');
      for(j=i; j<pend.length && String(pend[j].data||'')===dia; j++){}
      n=j-i;
      html+='<div class="sn-grp">'+escapeHTML(quando(dia)||'Sem data')+(n>1 ? ' · '+n+' testes' : '')+'</div>'+
        pend.slice(i,j).map(pendLinhaHTML).join('');
      i=j;
    }
    return '<div class="sn-tab">'+html+'</div>';
  }
  function vazioHTML(){
    return '<div class="sn-vazio"><i class="ti ti-circle-check"></i><div><b>Nada esperando você agora</b>'+
      '<span>Quando um teste abrir, ele aparece aqui.</span></div></div>';
  }
  function resultadoHTML(t){
    if(ehRascunho(t)) return '<span class="sn-v2">'+escapeHTML(falta(t))+'</span>';
    // 🚨 em andamento NÃO mostra parcial: é teste cego
    if(!ehEncerrado(t)) return '<span class="sn-v2">O resultado sai quando o teste encerrar</span>';
    var r=ranking(t), top=r[0];
    if(!top || top.m<=0) return '<span class="sn-v2">Encerrado sem avaliações</span>';
    var seg=r[1];
    // empate técnico: a mesma folga de 0,05 que a aba Resultados usa
    if(seg && seg.m>0 && top.m-seg.m<0.05){
      return '<span class="sn-venc"><b>'+escapeHTML(top.a.codigo||'')+'</b> e <b>'+escapeHTML(seg.a.codigo||'')+
        '</b> empataram · '+nota(top.m)+' de 5</span>';
    }
    return '<span class="sn-venc"><b>'+escapeHTML(top.a.codigo||'')+'</b> venceu · '+nota(top.m)+' de 5</span>'+
      // o nome de verdade só depois de a identidade ser revelada no teste
      ((t.revelado && top.a.identidadeReal) ? '<span class="sn-v2">'+escapeHTML(top.a.identidadeReal)+'</span>' : '');
  }
  function linhaHTML(t){
    var rasc=ehRascunho(t), enc=ehEncerrado(t), avaliei=jaAvaliei(t);
    var pref=(enc && avaliei) ? minhaPreferida(t) : null;
    var voce = rasc ? '<span class="sn-v2">Criado por você</span>'
      : (avaliei ? '<span class="sn-ok"><i class="ti ti-check"></i>Você avaliou</span>'+
                   (pref ? '<span class="sn-v2">Sua preferida: '+escapeHTML(pref.codigo||'')+'</span>' : '')
                 : '<span class="sn-v2">Você não participou</span>');
    var sit = rasc ? '<span class="sn-chip rasc">Rascunho</span>'
      : (enc ? '<span class="sn-chip enc">Encerrado</span>' : '<span class="sn-chip and">Em andamento</span>');
    var sub=[t.produtoBase, dataHist(t.data)].filter(Boolean).join(' · ');
    return '<div class="sn-lin">'+
      '<div class="sn-c1"><h3>'+escapeHTML(t.titulo||'Teste sem nome')+'</h3>'+(sub?'<p>'+escapeHTML(sub)+'</p>':'')+'</div>'+
      '<div class="sn-c2">'+voce+'</div>'+
      '<div class="sn-c3">'+sit+'</div>'+
      '<div class="sn-c4">'+resultadoHTML(t)+'</div>'+
      '<div class="sn-c5"><button class="sn-bt" data-abrir="'+escapeAttr(t.id)+'" data-acao="'+(rasc?'editar':'abrir')+'">'+
        (rasc ? 'Continuar' : (enc ? 'Ver resultado' : 'Abrir'))+'</button></div></div>';
  }

  // 🧪 (04/12/2026) HISTÓRICO ENXUTO — PROPOSTA, só dentro da simulação (`S.enxuto`), para o Diego
  //    comparar com o atual antes de decidir. A simulação com 20 testes mostrou o histórico atual
  //    com 1346px (65px por linha, cinco colunas e um botão com borda em cada uma). Aqui:
  //    · cada teste é UMA linha de 40px, e a linha inteira abre (é um <button>, sem botão dentro);
  //    · a situação só aparece quando NÃO é "Encerrado" — encerrado é o normal do histórico;
  //    · "Você avaliou" vira um ✓ na frente; "Você não participou" vira a falta dele;
  //    · o resultado cabe na mesma linha, sem o "de 5" e sem "Sua preferida" (isso está no teste);
  //    · aparecem os 8 mais recentes (`LIM`) e um "Ver todos os N". Buscando, aparecem todos.
  //    ⚠️ Dentro de <button> só cabe <span>/<b>/<i> — nada de <div>, <h3> ou <p>.
  //    ⚠️ NÃO vale fora da simulação: quem decide o desenho é ele. Se aprovar, é trocar o
  //       `SIM && S.enxuto` do `inicio()`.
  function resultadoEnxutoHTML(t){
    if(ehRascunho(t)) return '<span class="sn-chip rasc">Rascunho</span><span class="sn-ep">'+escapeHTML(falta(t))+'</span>';
    // 🚨 em andamento NÃO mostra parcial: é teste cego
    if(!ehEncerrado(t)) return '<span class="sn-chip and">Em andamento</span>';
    var r=ranking(t), top=r[0];
    if(!top || top.m<=0) return '<span class="sn-ep">Sem avaliações</span>';
    var seg=r[1];
    // empate técnico: a mesma folga de 0,05 do histórico atual e da aba Resultados
    if(seg && seg.m>0 && top.m-seg.m<0.05){
      return '<span><b>'+escapeHTML(top.a.codigo||'')+'</b> e <b>'+escapeHTML(seg.a.codigo||'')+
        '</b> empataram · '+nota(top.m)+'</span>';
    }
    return '<span><b>'+escapeHTML(top.a.codigo||'')+'</b> venceu · '+nota(top.m)+'</span>'+
      ((t.revelado && top.a.identidadeReal) ? '<span class="sn-ep">'+escapeHTML(top.a.identidadeReal)+'</span>' : '');
  }
  function linhaEnxutaHTML(t){
    var rasc=ehRascunho(t), avaliei=jaAvaliei(t);
    return '<button type="button" class="sn-el" data-abrir="'+escapeAttr(t.id)+'" data-acao="'+(rasc?'editar':'abrir')+'">'+
      // o ✓ tem texto escondido junto: quem usa leitor de tela ouve "Você avaliou"
      '<span class="sn-e0">'+(avaliei ? '<i class="ti ti-check" title="Você avaliou" aria-hidden="true"></i>'+
        '<span class="sn-so">Você avaliou. </span>' : '')+'</span>'+
      // ⚠️ os espaços entre os <span> não aparecem (é flex), mas separam as palavras para o
      //    leitor de tela — sem eles o nome do botão sai "baunilhaBiscoito maisenaEm andamento"
      '<span class="sn-e1"><span class="sn-et">'+escapeHTML(t.titulo||'Teste sem nome')+'</span> '+
        (t.produtoBase ? '<span class="sn-ep">'+escapeHTML(t.produtoBase)+'</span>' : '')+'</span> '+
      '<span class="sn-e2">'+resultadoEnxutoHTML(t).replace(/<\/span></g, '</span> <')+'</span> '+
      '<span class="sn-e3">'+escapeHTML(dataHist(t.data))+'</span>'+
      '<i class="ti ti-chevron-right sn-e4" aria-hidden="true"></i></button>';
  }
  function passa(t){
    if(S.filtro==='avaliei' && !jaAvaliei(t)) return false;
    if(S.filtro==='andamento' && !ehAberto(t)) return false;
    if(S.filtro==='encerrados' && !ehEncerrado(t)) return false;
    if(S.filtro==='rascunhos' && !ehRascunho(t)) return false;
    var q=norm(S.busca);
    return !q || norm((t.titulo||'')+' '+(t.produtoBase||'')).indexOf(q)>=0;
  }

  // ── a tela ────────────────────────────────────────────────────────────────────────────────
  function inicio(main){
    MAIN = main || document.getElementById('task-container');
    if(!MAIN) return;
    var todos=testes().slice();
    var porData=function(a,b){ return String(a.data||'').localeCompare(String(b.data||'')); };
    // para avaliar: o mais próximo primeiro. Histórico: o mais recente primeiro.
    var pend=todos.filter(paraMim).sort(porData);
    // ⚠️ rascunho de OUTRA pessoa não aparece para ninguém além dela: ainda não é um teste
    var hist=todos.filter(function(t){ return !paraMim(t) && !(ehRascunho(t) && !ehMeu(t)); })
      .sort(function(a,b){ return porData(b,a); });
    var temRasc=hist.some(ehRascunho);
    if(S.filtro==='rascunhos' && !temRasc) S.filtro='todos';
    var vis=hist.filter(passa);
    // 🧪 histórico enxuto: só na simulação. Corta nos `LIM` mais recentes — menos quando a pessoa
    //    pediu todos ou está buscando (quem busca quer ver tudo o que achou).
    var enx=!!(SIM && S.enxuto), buscando=!!norm(S.busca);
    var cabe=!enx || S.todos || buscando || vis.length<=LIM;
    var mostra=cabe ? vis : vis.slice(0, LIM);
    var rodape=(enx && !buscando && vis.length>LIM)
      ? '<button type="button" class="sn-mais" data-todos>'+
          (S.todos ? 'Mostrar só os '+LIM+' mais recentes' : 'Ver todos os '+vis.length)+'</button>'
      : '';

    // o filtro "Rascunhos" só existe quando há rascunho: botão que nunca acha nada é ruído
    var chips=[['todos','Todos'],['avaliei','Avaliei'],['andamento','Em andamento'],['encerrados','Encerrados']]
      .concat(temRasc ? [['rascunhos','Rascunhos']] : [])
      .map(function(c){ var on=(S.filtro===c[0]);
        return '<button class="sn-fl'+(on?' on':'')+'" data-filtro="'+c[0]+'" aria-pressed="'+(on?'true':'false')+'">'+c[1]+'</button>'; })
      .join('');

    MAIN.innerHTML = '<div class="sn" style="padding:20px 4px 40px; max-width:1180px">'+cabHTML(pend.length)+
      '<section class="sn-sec"><h2 class="sn-rot">Para você avaliar</h2>'+
        (pend.length ? pendGruposHTML(pend) : vazioHTML())+
      '</section>'+
      (hist.length ? '<section class="sn-sec">'+
        '<div class="sn-hcab"><div class="sn-hesq"><h2 class="sn-rot">Histórico</h2><div class="sn-chips">'+chips+'</div></div>'+
          '<input class="sn-busca" data-busca aria-label="Buscar no histórico" placeholder="Buscar teste ou produto" value="'+escapeAttr(S.busca)+'"></div>'+
        '<div class="sn-tab">'+(vis.length ? mostra.map(enx ? linhaEnxutaHTML : linhaHTML).join('')+rodape
                                           : '<p class="sn-nada">Nada aqui.</p>')+'</div>'+
      '</section>' : '')+
      // 🎭 o aviso da simulação flutua embaixo, FORA do fluxo: a tela fica igual à do dia a dia.
      //    É nele que se troca o histórico entre o desenho atual e a proposta enxuta.
      (SIM ? '<div class="sn-sim" role="group" aria-label="Simulação"><span>Simulação · dados fictícios</span>'+
        '<span class="sn-seg"><span>Histórico</span>'+
          '<button type="button" class="sn-sg" data-sim-hist="atual" aria-pressed="'+(enx?'false':'true')+'">Atual</button>'+
          '<button type="button" class="sn-sg" data-sim-hist="enxuto" aria-pressed="'+(enx?'true':'false')+'">Enxuto</button></span>'+
        '<button type="button" class="sn-sg" data-sim-sair>Sair</button></div>' : '')+
    '</div>';
    ligar();
  }

  // 🎭 liga (com uma lista) ou desliga (com null) a simulação. Ao desligar, tira o parâmetro do
  //    endereço — senão um F5 traria a simulação de volta.
  function simular(lista){
    SIM = (Array.isArray(lista) && lista.length) ? lista : null;
    S.filtro='todos'; S.busca='';
    // a simulação abre já na proposta enxuta do histórico; "Atual" no aviso volta ao de hoje
    S.enxuto=!!SIM; S.todos=false;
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
      q('[data-novo],[data-avaliar],[data-abrir]').forEach(function(b){ b.onclick=function(){
        if(typeof toast==='function') toast('Simulação: aqui os testes não abrem'); }; });
      q('[data-sim-sair]').forEach(function(b){ b.onclick=function(){ simular(null); }; });
      q('[data-sim-hist]').forEach(function(b){ b.onclick=function(){
        var v=b.getAttribute('data-sim-hist');
        S.enxuto=(v==='enxuto'); S.todos=false; inicio(MAIN);
        // a tela foi redesenhada: devolve o foco ao botão que a pessoa acabou de apertar
        var n=MAIN.querySelector('[data-sim-hist="'+v+'"]'); if(n) n.focus(); }; });
    } else {
    q('[data-sim-liga]').forEach(function(b){ b.onclick=function(){ simLigar(); }; });
    q('[data-novo]').forEach(function(b){ b.onclick=function(){
      if(typeof novoTesteSensorial==='function') novoTesteSensorial(); }; });
    // "Avaliar" abre a avaliação direto, na conta logada (o `data-avaliar` está na LINHA)
    q('[data-avaliar]').forEach(function(b){ b.onclick=function(){
      if(typeof abrirSensorial==='function') abrirSensorial(b.getAttribute('data-avaliar'), 'responder'); }; });
    q('[data-abrir]').forEach(function(b){ b.onclick=function(){
      var id=b.getAttribute('data-abrir');
      if(b.getAttribute('data-acao')==='editar'){ if(typeof editarTesteSensorial==='function') editarTesteSensorial(id); }
      else if(typeof abrirSensorial==='function') abrirSensorial(id); }; });
    }
    q('[data-filtro]').forEach(function(b){ b.onclick=function(){
      S.filtro=b.getAttribute('data-filtro'); inicio(MAIN); }; });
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
