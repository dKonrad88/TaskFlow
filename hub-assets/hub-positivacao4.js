/* ══ COMERCIAL › POSITIVAÇÃO (hub-positivacao4) — formato PLACAR ══
   (3 = o 2 + a DIFERENÇA nos cartões das semanas: "Falta" em vermelho, "Passou" em verde.
    4 = o 3 + a mesma diferença na LISTA por representante, e as CAIXAS junto do kg nos dois
    lugares. Pedidos do Diego em 05/12/2026. Ver dif() e difHTML().)
   Positivação = um ou mais produtos em que o Comercial põe foco de venda. A tela responde, de
   cima para baixo: (1) quanto do mês foi vendido da meta, (2) como foi cada semana e (3) quem
   vendeu quanto, do melhor para o pior.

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
   CSS: hub-positivacao4.css (prefixo .psv-). Sem estado e sem localStorage: é só leitura. */
(function(){
  'use strict';

  /* Uma entrada por positivação. Hoje só existe a da batata em novembro/2026; com mais de uma,
     as etiquetas do cabeçalho viram seletores (ver render()).
     kgPorCaixa: conversão usada só no "falta para a meta" (na planilha, 6.401,89 kg = 3.766 cx).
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
      batidas:soma(reps.map(function(r){ return r.batidas; })),
      possiveis:reps.length*P.semanas.length,
      noMes:reps.filter(function(r){ return bateu(r.vend, r.meta); }).length };
  }

  /* 1 · o mês */
  function heroiHTML(P, C){
    var ok=bateu(C.vend, C.meta), dif=C.meta-C.vend;
    var mesCurto=String(P.mes).split(' ')[0].toLowerCase();
    var cx=P.kgPorCaixa>0 ? ' · '+n0(Math.abs(dif)/P.kgPorCaixa)+' caixas' : '';
    var ind=[
      ['Metas semanais batidas', C.batidas+' de '+C.possiveis],
      ['Bateram a meta do mês', C.noMes+' de '+C.reps.length],
      ['Bonificação', 'R$ '+n0(C.bon)]
    ];
    return '<section class="psv-folha psv-heroi">'
      +'<div class="psv-h-esq">'
        +'<div class="psv-rot">Vendido em '+esc(mesCurto)+'</div>'
        +'<div class="psv-h-num"><span class="psv-h-pct">'+pct(C.vend, C.meta)+(ok?CHECK('Bateu a meta do mês'):'')+'</span>'
          +'<span class="psv-h-txt">da meta · <b>'+kg(C.vend)+'</b> de '+kg(C.meta)+'</span></div>'
        +'<span class="psv-m'+(ok?' ok':'')+'" title="'+dica('Todos · mês', C.vend, C.meta)+'"><i style="width:'+larg(C.vend, C.meta)+'"></i></span>'
        +(dif!==0 ? '<div class="psv-h-falta">'+(dif>0?'Falta para a meta: ':'Passou da meta: ')+kg(difKg(C.vend, C.meta))+cx+'</div>' : '')
      +'</div>'
      +'<div class="psv-h-dir">'+ind.map(function(k){
        return '<div><div class="psv-k-r">'+k[0]+'</div><div class="psv-k-v">'+k[1]+'</div></div>';
      }).join('')+'</div>'
      +'</section>';
  }

  /* 2 · as semanas */
  function semanasHTML(P, C){
    return '<section class="psv-sems">'+C.sem.map(function(s){
      var ok=bateu(s.vend, s.meta);
      return '<article class="psv-folha psv-sem" title="'+dica('Todos · semana de '+s.rot, s.vend, s.meta, ['Bonificação: R$ '+n0(s.bon)])+'">'
        +'<div class="psv-rot">'+esc(s.rot)+'</div>'
        +'<div class="psv-s-pct">'+pct(s.vend, s.meta)+(ok?CHECK('Bateu a meta da semana'):'')+'</div>'
        +'<span class="psv-m p'+(ok?' ok':'')+'" aria-hidden="true"><i style="width:'+larg(s.vend, s.meta)+'"></i></span>'
        +'<div class="psv-s-kg"><b>'+kg(s.vend)+'</b> de '+kg(s.meta)+'</div>'
        +difHTML('psv-s-dif', s.vend, s.meta, P.kgPorCaixa)
        +'<div class="psv-s-bat">'+s.bateram+' de '+C.reps.length+' bateram a meta</div>'
        +'</article>';
    }).join('')+'</section>';
  }

  /* 3 · por representante. A barra usa UMA escala para todos (0 até `escala` × a meta), com o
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

  function render(main){
    if(!main) return;
    var P=POSITIVACOES[0], C=calc(P);
    // etiquetas, não botões: hoje só existe uma positivação (com mais de uma, viram seletores)
    var acao='<span class="psv-chip">'+esc(P.produto)+'</span><span class="psv-chip">'+esc(P.mes)+'</span>';
    var corpo='<div class="psv-corpo">'+heroiHTML(P, C)+semanasHTML(P, C)+rankHTML(P, C)+'</div>';
    var tela=(typeof _cpTela==='function')
      ? _cpTela('Positivação', '', corpo, null, acao)
      : '<div style="padding:20px 4px 60px"><h2 style="font-size:20px;margin:0 0 20px">Positivação</h2>'+corpo+'</div>';
    main.innerHTML='<div class="psv">'+tela+'</div>';
  }

  window.PSV={ render:render, _calc:function(){ return calc(POSITIVACOES[0]); }, _dif:dif };
})();
