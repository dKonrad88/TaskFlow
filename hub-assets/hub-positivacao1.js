/* ══ COMERCIAL › POSITIVAÇÃO (hub-positivacao1) — formato GRADE ══
   Positivação = um ou mais produtos em que o Comercial põe foco de venda. A tela responde, de
   relance: quanto cada representante vendeu da meta, semana a semana e no mês.

   Formato escolhido pelo Diego entre 7 mockups (04/12/2026): a GRADE — uma linha por
   representante, uma coluna por semana e uma do mês; cada célula mostra o percentual da meta,
   "vendido de meta" em kg e uma barrinha. Bateu a meta = fundo verde + ✓ + barra cheia.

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
   CSS: hub-positivacao1.css (prefixo .psv-). Sem estado e sem localStorage: é só leitura. */
(function(){
  'use strict';

  /* Uma entrada por positivação. Hoje só existe a da batata em novembro/2026; com mais de uma,
     as etiquetas do cabeçalho viram seletores (ver render()).
     reps: [primeiro nome, meta em kg por semana, vendido em kg por semana, bonificação em R$
     por semana] — as semanas na MESMA ordem de `semanas`. A bonificação é a que veio no dado:
     a regra de quanto se paga não é calculada aqui. */
  var POSITIVACOES=[{
    produto:'Batata', mes:'Novembro 2026',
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
  function bateu(v,m){ return m>0 && v>=m; }
  /* Percentual inteiro. Quem NÃO bateu nunca aparece como 100% (99,6% arredondaria para 100
     sem o ✓ ao lado, e a célula se contradiria). */
  function pct(v,m){
    if(!(m>0)) return '—';
    var p=Math.round(v/m*100);
    if(p>=100 && !bateu(v,m)) p=99;
    return p+'%';
  }

  /* Tudo o que a tela mostra sai daqui: nada é digitado duas vezes. */
  function calc(P){
    var reps=P.reps.map(function(d){
      var meta=soma(d[1]), vend=soma(d[2]);
      return { nome:d[0], m:d[1], v:d[2], meta:meta, vend:vend, bon:soma(d[3]),
        frac: meta>0 ? vend/meta : 0,
        batidas: d[1].filter(function(m,i){ return bateu(d[2][i], m); }).length };
    });
    var semM=P.semanas.map(function(_,i){ return soma(reps.map(function(r){ return r.m[i]; })); });
    var semV=P.semanas.map(function(_,i){ return soma(reps.map(function(r){ return r.v[i]; })); });
    return { reps:reps, semM:semM, semV:semV, meta:soma(semM), vend:soma(semV),
      bon:soma(reps.map(function(r){ return r.bon; })),
      batidas:soma(reps.map(function(r){ return r.batidas; })),
      possiveis:reps.length*P.semanas.length };
  }

  /* Uma célula: percentual (+ ✓), "vendido de meta" em kg e a barrinha (até 100%).
     A dica traz os números exatos, com centavos de kg, e quanto falta ou passou. */
  function cel(v, m, quem, quando, ehMes){
    var ok=bateu(v,m), dif=v-m;
    var larg=m>0 ? Math.max(0, Math.min(v/m*100, 100)) : 0;
    var dica=quem+' · '+quando+'\nVendido: '+n2(v)+' kg\nMeta: '+n2(m)+' kg'
      +(dif>0 ? '\nPassou: '+n2(dif)+' kg' : (dif<0 ? '\nFalta: '+n2(-dif)+' kg' : ''));
    return '<div class="psv-c'+(ehMes?' mes':'')+(ok?' ok':'')+'" role="cell" title="'+esc(dica).replace(/\n/g,'&#10;')+'">'
      +'<div class="psv-ct"><span class="psv-pct">'+pct(v,m)
        +(ok?'<i class="ti ti-check" role="img" aria-label="Bateu a meta"></i>':'')+'</span>'
      +'<span class="psv-txt">'+n0(v)+' de '+n0(m)+' kg</span></div>'
      +'<span class="psv-bar" aria-hidden="true"><i style="width:'+larg.toFixed(1)+'%"></i></span>'
      +'</div>';
  }

  function linha(P, nome, m, v, bon, total){
    var h='<div class="psv-lin'+(total?' tot':'')+'" role="row"><div class="psv-nome" role="rowheader">'+esc(nome)+'</div>';
    for(var i=0;i<m.length;i++) h+=cel(v[i], m[i], nome, 'semana de '+P.semanas[i], false);
    h+=cel(soma(v), soma(m), nome, 'mês', true);
    h+='<div class="psv-bon'+(bon>0?'':' zero')+'" role="cell"'+(bon>0?'':' aria-label="Sem bonificação"')+'>'
      +(bon>0 ? 'R$ '+n0(bon) : '—')+'</div></div>';
    return h;
  }

  function resumoHTML(C){
    var falta=C.meta-C.vend;
    var itens=[
      ['Vendido', n0(C.vend)+' kg · '+pct(C.vend, C.meta)],
      ['Meta', n0(C.meta)+' kg'],
      [falta>=0 ? 'Falta' : 'Passou da meta', n0(Math.abs(falta))+' kg'],
      ['Metas semanais batidas', C.batidas+' de '+C.possiveis],
      ['Bonificação', 'R$ '+n0(C.bon)]
    ];
    return '<div class="psv-resumo">'+itens.map(function(k){
      return '<div><div class="psv-k-r">'+k[0]+'</div><div class="psv-k-v">'+k[1]+'</div></div>';
    }).join('')+'</div>';
  }

  function gradeHTML(P, C){
    var h='<div class="psv-folha"><div class="psv-grade" role="table" aria-label="'+esc('Positivação: '+P.produto+', '+P.mes)+'">';
    h+='<div class="psv-lin cab" role="row"><div class="psv-nome" role="columnheader">Representante</div>';
    P.semanas.forEach(function(s){ h+='<div class="psv-c" role="columnheader">'+esc(s)+'</div>'; });
    h+='<div class="psv-c mes" role="columnheader">Mês</div><div class="psv-bon" role="columnheader">Bonificação</div></div>';
    h+=linha(P, 'Todos', C.semM, C.semV, C.bon, true);
    // do maior para o menor percentual do mês (no empate, quem vendeu mais kg)
    C.reps.slice().sort(function(a,b){ return (b.frac-a.frac) || (b.vend-a.vend); })
      .forEach(function(r){ h+=linha(P, r.nome, r.m, r.v, r.bon, false); });
    return h+'</div></div>';
  }

  function render(main){
    if(!main) return;
    var P=POSITIVACOES[0], C=calc(P);
    // etiquetas, não botões: hoje só existe uma positivação (com mais de uma, viram seletores)
    var acao='<span class="psv-chip">'+esc(P.produto)+'</span><span class="psv-chip">'+esc(P.mes)+'</span>';
    var corpo=resumoHTML(C)+gradeHTML(P, C);
    var tela=(typeof _cpTela==='function')
      ? _cpTela('Positivação', '', corpo, null, acao)
      : '<div style="padding:20px 4px 60px"><h2 style="font-size:20px;margin:0 0 20px">Positivação</h2>'+corpo+'</div>';
    main.innerHTML='<div class="psv">'+tela+'</div>';
  }

  window.PSV={ render:render, _calc:function(){ return calc(POSITIVACOES[0]); } };
})();
