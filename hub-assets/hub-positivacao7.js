/* ══ COMERCIAL › POSITIVAÇÃO (hub-positivacao7) — formato PLACAR ══
   (3 = o 2 + a DIFERENÇA nos cartões das semanas: "Falta" em vermelho, "Passou" em verde.
    4 = o 3 + a mesma diferença na LISTA por representante, e as CAIXAS junto do kg nos dois
    lugares. Ver dif() e difHTML().
    5 = o 4 com o MÊS virando um cartão igual aos das semanas: 5 cartões numa linha só. Saíram
    da tela "Bonificação" e "Metas semanais batidas".
    6 = o 5 com o cartão do MÊS de cor própria (azulado), para destacar dos das semanas. A
    mudança é só no CSS (`.psv-sem.mes`); este arquivo é igual ao 5, renumerado para o par
    andar junto. Pedidos do Diego em 05/12/2026.
    7 = o 6 + o botão "Simular" (🎭 TEMPORÁRIO): mostra seis ideias de melhoria, uma a uma,
    sobre esta mesma tela. A tela do dia a dia NÃO mudou. Tudo da simulação mora em
    hub-positivacao-sim1.js/.css, que só são baixados no clique — ver `simLigar` e `KIT`.)
   Positivação = um ou mais produtos em que o Comercial põe foco de venda. A tela responde, de
   cima para baixo: (1) o mês e cada semana, lado a lado — quanto foi vendido da meta e quanto
   falta — e (2) quem vendeu quanto, do melhor para o pior.

   HISTÓRICO DO FORMATO: o Diego escolheu entre 7 mockups (04/12/2026) escrevendo "modelo 01,
   que é o grade". No quadro o 01 é o PLACAR e o Grade é o 02; fui pelo nome e publiquei a Grade
   (hub-positivacao1, que fica no repo). Em 05/12 ele corrigiu: "era o formato PLACAR e não
   grade". Este arquivo é o Placar. A Grade saiu do ar — não há botão para alternar.

   NOMES DA TELA (trocados de propósito — os da planilha e do Power BI confundiam):
     Meta (era "Total") · Vendido (era "Execução"/"Atingido") · Falta (era "Diferença") ·
     Bonificação. As semanas aparecem pela DATA e em ordem de calendário: na planilha vinham
     como "Semana 1..4", que é o número do ciclo de rota, e fora de ordem.

   ⚠️ DADO REAL — EXCEÇÃO dada pelo Diego só para ESTA tela (04/12/2026): pode usar o nome real
      das pessoas, SÓ o primeiro nome (sem sobrenome), e os valores reais. Não vale para as
      outras telas, e não inclui cliente, razão social, código do representante nem cidade.
      Os números vieram das telas do Power BI que ele mandou (meta e atingido por representante
      e por semana). A planilha do PCP dá um total de "Execução" 238,50 kg maior que a soma dos
      representantes — ver o log no CLAUDE.md; aqui tudo soma a partir dos representantes.

   Entrada: renderComercial() chama PSV.render(main) quando comercialView==='positivacao'.
   CSS: hub-positivacao7.css (prefixo .psv-). Sem estado e sem localStorage: é só leitura. */
(function(){
  'use strict';

  /* Uma entrada por positivação. Hoje só existe a da batata em novembro/2026; com mais de uma,
     as etiquetas do cabeçalho viram seletores (ver render()).
     kgPorCaixa: conversão usada nas caixas da diferença (na planilha, 6.401,89 kg = 3.766 cx).
     reps: [primeiro nome, meta em kg por semana, vendido em kg por semana, bonificação em R$
     por semana] — as semanas na MESMA ordem de `semanas`. A bonificação é a que veio no dado:
     a regra de quanto se paga não é calculada aqui. */
  var POSITIVACOES=[{
    produto:'Batata', mes:'Novembro 2026', kgPorCaixa:1.7,
    semanas:['02 a 08/11','09 a 15/11','16 a 22/11','23 a 29/11'],
    reps:[
      ['Fernando', [201.76, 301.37, 135.61, 187.15], [378.38, 329.28, 225.00, 260.98], [1000, 1000, 1000, 1000]],
      ['Jean',     [121.95, 173.81,  65.65,  46.59], [ 54.53,  28.05,  85.58, 108.95], [0, 0, 1000, 1000]],
      ['Matheus',  [244.09,  66.02,  47.60, 118.29], [ 37.13,  14.00,   5.53,  13.85], [0, 0, 0, 0]],
      ['José',     [ 34.00,  34.00, 111.45, 160.55], [  9.65,   5.95,  34.83,  20.50], [0, 0, 0, 0]],
      ['Vanderlei',[145.42, 174.05, 205.29, 155.24], [113.15, 199.23, 209.15, 245.90], [0, 1000, 1000, 1000]],
      ['Adelmo',   [194.57,  57.90,  81.81, 107.72], [ 55.93,  66.43,  88.75, 119.08], [0, 1000, 1000, 1000]],
      ['Geferson', [160.67,  64.75,  92.90,  89.68], [ 13.75,  12.85,  12.28,  20.48], [0, 0, 0, 0]],
      ['Everson',  [187.00,  34.00,  34.00,  85.00], [ 11.95,  34.38,  23.20,  33.35], [0, 500, 0, 0]],
      ['Gilmar',   [224.93,  44.27,  42.31,  96.49], [  6.68,  48.03,  11.53,   4.35], [0, 1000, 0, 0]],
      ['Fabiano',  [ 80.70,  60.87, 199.27,  67.16], [ 15.60,   2.55, 238.95,   0.00], [0, 0, 1000, 0]],
      ['Joel',     [ 40.80, 204.00, 122.40,  40.80], [  2.70,   5.08,   6.30,   0.00], [0, 0, 0, 0]],
      ['Jardel',   [192.62,  70.85, 101.17,  77.35], [ 34.73,  40.25,  39.73,  34.95], [0, 0, 0, 0]],
      ['Patrick',  [130.36, 141.98,  94.86,  40.80], [  8.50,   3.95, 103.76, 140.23], [0, 0, 1000, 1000]],
      ['Valdeni',  [ 40.80, 122.40,  40.80, 204.00], [ 41.78,   6.80,  45.05,   3.80], [1000, 0, 1000, 0]]
    ]
  }];

  function esc(s){ return String(s==null?'':s).replace(/[&<>"']/g,function(c){ return ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]; }); }
  function soma(a){ var s=0; for(var i=0;i<a.length;i++) s+=(+a[i]||0); return s; }
  function n0(v){ return Math.round(v).toLocaleString('pt-BR'); }
  function n2(v){ return (+v||0).toLocaleString('pt-BR',{minimumFractionDigits:2, maximumFractionDigits:2}); }
  function kg(v){ return n0(v)+' kg'; }
  function bateu(v,m){ return m>0 && v>=m; }
  /* Percentual inteiro. Quem NÃO bateu nunca aparece como 100% (99,6% arredondaria para 100
     sem o ✓ ao lado, e a linha se contradiria). */
  function pct(v,m){
    if(!(m>0)) return '—';
    var p=Math.round(v/m*100);
    if(p>=100 && !bateu(v,m)) p=99;
    return p+'%';
  }
  function larg(v,m){ return (m>0 ? Math.max(0, Math.min(v/m*100, 100)) : 0).toFixed(1)+'%'; }
  /* dica do mouse: os kg exatos e quanto falta ou passou (+ linhas extras) */
  function dica(titulo, v, m, extra){
    var dif=v-m;
    var t=titulo+'\nVendido: '+n2(v)+' kg\nMeta: '+n2(m)+' kg'
      +(dif>0 ? '\nPassou: '+n2(dif)+' kg' : (dif<0 ? '\nFalta: '+n2(-dif)+' kg' : ''))
      +(extra ? '\n'+extra.join('\n') : '');
    return esc(t).replace(/\n/g,'&#10;');
  }
  var CHECK=function(rotulo){ return '<i class="ti ti-check" role="img" aria-label="'+rotulo+'"></i>'; };
  /* A diferença que aparece ESCRITA na tela é a dos números inteiros que estão ao lado dela, para
     a conta fechar à vista: "784 kg de 2.000 kg" → falta 1.216 (o exato, 1.215,21, arredondaria
     para 1.215 e pareceria erro de soma). O valor exato continua na dica do mouse. */
  function difKg(v,m){ return Math.abs(Math.round(m)-Math.round(v)); }
  /* A diferença (cartões das semanas e lista por representante): vermelho quando falta, verde
     quando passou. A palavra vem sempre junto — a cor sozinha não diz nada a quem não distingue
     vermelho de verde. Devolve {cls, kg, cx}: `kg` = "Falta: 1.216 kg" e `cx` = "715 caixas".
     As caixas saem da diferença EXATA em kg ÷ kgPorCaixa, arredondadas para caixa inteira; com
     menos de meia caixa (ou menos de 1 kg) o `cx` vem vazio. */
  function dif(v, m, kgCx){
    if(!(m>0)) return { cls:'', kg:'', cx:'' };
    if(v===m) return { cls:'ok', kg:'Bateu a meta', cx:'' };
    var ok=bateu(v,m), d=difKg(v,m);
    var n=(d>0 && kgCx>0) ? Math.round(Math.abs(v-m)/kgCx) : 0;
    return { cls: ok?'ok':'falta',
      kg:(ok?'Passou: ':'Falta: ')+(d>0 ? n0(d)+' kg' : 'menos de 1 kg'),
      cx: n>=1 ? n0(n)+(n===1?' caixa':' caixas') : '' };
  }
  /* `base` = psv-s-dif (cartão) ou psv-r-dif (lista). O separador fica num <span> próprio para
     o CSS poder escondê-lo quando as caixas descem para a linha de baixo (cartão estreito). */
  function difHTML(base, v, m, kgCx){
    var D=dif(v, m, kgCx);
    return '<div class="'+base+(D.cls?' '+D.cls:'')+'">'
      +(D.kg ? '<span class="psv-d-kg">'+D.kg+'</span>' : '')
      +(D.cx ? '<span class="psv-d-sep"> · </span><span class="psv-d-cx">'+D.cx+'</span>' : '')
      +'</div>';
  }

  /* Tudo o que a tela mostra sai daqui: nada é digitado duas vezes. */
  function calc(P){
    var reps=P.reps.map(function(d){
      var meta=soma(d[1]), vend=soma(d[2]);
      return { nome:d[0], m:d[1], v:d[2], meta:meta, vend:vend, bon:soma(d[3]),
        frac: meta>0 ? vend/meta : 0,
        batidas: d[1].filter(function(m,i){ return bateu(d[2][i], m); }).length };
    });
    var sem=P.semanas.map(function(rot,i){
      return { rot:rot,
        meta:soma(reps.map(function(r){ return r.m[i]; })),
        vend:soma(reps.map(function(r){ return r.v[i]; })),
        bon:soma(P.reps.map(function(d){ return d[3][i]; })),
        bateram:reps.filter(function(r){ return bateu(r.v[i], r.m[i]); }).length };
    });
    return { reps:reps, sem:sem,
      meta:soma(sem.map(function(s){ return s.meta; })),
      vend:soma(sem.map(function(s){ return s.vend; })),
      bon:soma(reps.map(function(r){ return r.bon; })),
      noMes:reps.filter(function(r){ return bateu(r.vend, r.meta); }).length };
  }

  /* 1 · os cartões: o MÊS primeiro e depois cada semana, todos com o mesmo desenho — período,
     percentual, medidor, "vendido de meta", a diferença (kg e caixas) e quantos bateram a meta.
     O do mês leva a classe `mes`: em corpo estreito é ele que ocupa a linha inteira (ver o CSS).
     A bonificação NÃO aparece na tela (o Diego tirou em 05/12); ficou só na dica do mouse. */
  function cartaoHTML(o){
    var ok=bateu(o.v, o.m);
    return '<article class="psv-folha psv-sem'+(o.mes?' mes':'')+'" title="'+dica(o.titulo, o.v, o.m, ['Bonificação: R$ '+n0(o.bon)])+'">'
      +'<div class="psv-rot">'+esc(o.rot)+'</div>'
      +'<div class="psv-s-pct">'+pct(o.v, o.m)+(ok?CHECK(o.mes?'Bateu a meta do mês':'Bateu a meta da semana'):'')+'</div>'
      +'<span class="psv-m'+(ok?' ok':'')+'" aria-hidden="true"><i style="width:'+larg(o.v, o.m)+'"></i></span>'
      +'<div class="psv-s-kg"><b>'+kg(o.v)+'</b> de '+kg(o.m)+'</div>'
      +difHTML('psv-s-dif', o.v, o.m, o.kgCx)
      +'<div class="psv-s-bat">'+o.bateram+' de '+o.total+' bateram a meta</div>'
      +'</article>';
  }
  /* os cinco cartões como dados (a simulação usa a mesma lista para desenhar variações) */
  function cartoesLista(P, C){
    var n=C.reps.length, kgCx=P.kgPorCaixa;
    return [{ rot:String(P.mes).split(' ')[0], titulo:'Todos · mês', v:C.vend, m:C.meta,
              bateram:C.noMes, total:n, bon:C.bon, kgCx:kgCx, mes:true }]
      .concat(C.sem.map(function(s){
        return { rot:s.rot, titulo:'Todos · semana de '+s.rot, v:s.vend, m:s.meta,
                 bateram:s.bateram, total:n, bon:s.bon, kgCx:kgCx, mes:false };
      }));
  }
  function cartoesHTML(P, C){
    return '<section class="psv-sems">'+cartoesLista(P, C).map(cartaoHTML).join('')+'</section>';
  }

  /* 2 · por representante. A barra usa UMA escala para todos (0 até `escala` × a meta), com o
     risco da meta sempre no mesmo lugar: assim dá para comparar o comprimento entre as linhas.
     A escala começa em 150% e cresce de 25 em 25 se alguém passar disso. */
  function rankHTML(P, C){
    var maior=Math.max.apply(null, C.reps.map(function(r){ return r.frac; }).concat([0]));
    var escala=Math.max(1.5, Math.ceil(maior*4)/4);
    var risco=(100/escala).toFixed(3)+'%';
    var h='<section class="psv-folha psv-rank">'
      +'<div class="psv-r-cab"><h3 class="psv-tit">Por representante</h3>'
      +'<span class="psv-leg"><i aria-hidden="true"></i>meta do mês</span></div>'
      +'<div role="list">';
    // do maior para o menor percentual do mês (no empate, quem vendeu mais kg)
    C.reps.slice().sort(function(a,b){ return (b.frac-a.frac) || (b.vend-a.vend); }).forEach(function(r){
      var ok=bateu(r.vend, r.meta);
      var w=Math.max(0, Math.min(r.frac/escala*100, 100)).toFixed(1)+'%';
      var extra=['Semanas batidas: '+r.batidas+' de '+P.semanas.length,
                 'Bonificação: '+(r.bon>0 ? 'R$ '+n0(r.bon) : 'sem')];
      h+='<div class="psv-r'+(ok?' ok':'')+'" role="listitem" title="'+dica(r.nome+' · mês', r.vend, r.meta, extra)+'">'
        +'<div class="psv-r-nome">'+esc(r.nome)+'</div>'
        +'<span class="psv-r-bar" aria-hidden="true"><i style="width:'+w+'"></i><b style="left:'+risco+'"></b></span>'
        +'<div class="psv-r-kg"><b>'+kg(r.vend)+'</b> de '+kg(r.meta)+'</div>'
        +difHTML('psv-r-dif', r.vend, r.meta, P.kgPorCaixa)
        +'<div class="psv-r-pct">'+pct(r.vend, r.meta)+'</div>'
        +'<div class="psv-r-chk">'+(ok?CHECK('Bateu a meta do mês'):'')+'</div>'
        +'</div>';
    });
    return h+'</div></section>';
  }

  /* 🎭 SIMULAÇÃO (05/12/2026, TEMPORÁRIA). Pedido do Diego, depois de eu sugerir seis melhorias:
     "Faz uma simulação com essas novas ideias suas, para ver uma a uma como ficaria".
     O botão "Simular" do cabeçalho baixa (uma vez só) hub-positivacao-sim1.css e .js e entrega
     a tela ao `PSV_SIM.render`, que redesenha tudo com a ideia escolhida no aviso flutuante.
     ⚠️ Fica NA TELA, e não num link: ele abre o app pelo menu e não clica em link do chat.
     ⚠️ Nada é gravado: `SIMON` vive só na memória, e um F5 desfaz. O que a simulação inventa
        (clientes, outubro, "hoje é 15/11") está só no arquivo dela, nunca em POSITIVACOES.
     PARA TIRAR quando ele decidir: apagar este bloco, o botão em render() e o `.psv-bt` do CSS.
     A ideia aprovada é construída de verdade aqui; o arquivo da simulação não vira produção. */
  var MAIN=null, SIMON=false, simBaixando=false;
  function simLigar(){
    var pronto=function(){
      if(!window.PSV_SIM || typeof window.PSV_SIM.render!=='function') return false;
      SIMON=true; render(MAIN); return true;
    };
    if(pronto() || simBaixando) return;
    simBaixando=true;
    var falhou=function(){ simBaixando=false; if(typeof toast==='function') toast('Não consegui carregar a simulação'); };
    // o CSS vai para o FIM do <body>: tem de vir depois do hub-positivacao7.css (que é carregado
    // no corpo da página) para as regras da simulação valerem sobre as da tela
    var css=document.createElement('link');
    css.rel='stylesheet'; css.href='hub-assets/hub-positivacao-sim1.css';
    css.onload=function(){
      var sc=document.createElement('script');
      sc.src='hub-assets/hub-positivacao-sim1.js';
      sc.onload=function(){ simBaixando=false; if(!pronto()) falhou(); };
      sc.onerror=falhou;
      document.body.appendChild(sc);
    };
    css.onerror=falhou;
    document.body.appendChild(css);
  }
  function simSair(){ SIMON=false; render(MAIN); }

  function render(main){
    if(!main) return;
    MAIN=main;
    if(SIMON && window.PSV_SIM){ window.PSV_SIM.render(main, KIT); return; }
    var P=POSITIVACOES[0], C=calc(P);
    // etiquetas, não botões: hoje só existe uma positivação (com mais de uma, viram seletores)
    var acao='<button type="button" class="psv-bt" data-psv-sim title="Ver seis ideias de melhoria, uma a uma, sobre esta tela">Simular</button>'
      +'<span class="psv-chip">'+esc(P.produto)+'</span><span class="psv-chip">'+esc(P.mes)+'</span>';
    var corpo='<div class="psv-corpo">'+cartoesHTML(P, C)+rankHTML(P, C)+'</div>';
    var tela=(typeof _cpTela==='function')
      ? _cpTela('Positivação', '', corpo, null, acao)
      : '<div style="padding:20px 4px 60px"><h2 style="font-size:20px;margin:0 0 20px">Positivação</h2>'+corpo+'</div>';
    main.innerHTML='<div class="psv">'+tela+'</div>';
    var b=main.querySelector('[data-psv-sim]');
    if(b) b.onclick=simLigar;
  }

  /* 🎭 o que a simulação recebe: o dado e as mesmas funções da tela, para ela não repetir conta */
  var KIT={ P:POSITIVACOES[0], calc:calc, esc:esc, soma:soma, n0:n0, n2:n2, kg:kg, bateu:bateu,
            pct:pct, larg:larg, dica:dica, CHECK:CHECK, dif:dif, difHTML:difHTML,
            cartaoHTML:cartaoHTML, cartoesLista:cartoesLista, sair:simSair };

  window.PSV={ render:render, _calc:function(){ return calc(POSITIVACOES[0]); }, _dif:dif,
               simulando:function(){ return SIMON; } };
})();
