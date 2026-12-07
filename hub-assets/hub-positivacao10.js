/* ══ COMERCIAL › POSITIVAÇÃO (hub-positivacao10) — formato PLACAR ══
   (3 = o 2 + a DIFERENÇA nos cartões das semanas: "Falta" em vermelho, "Passou" em verde.
    4 = o 3 + a mesma diferença na LISTA por representante, e as CAIXAS junto do kg nos dois
    lugares. Ver dif() e difHTML().
    5 = o 4 com o MÊS virando um cartão igual aos das semanas: 5 cartões numa linha só. Saíram
    da tela "Bonificação" e "Metas semanais batidas".
    6 = o 5 com o cartão do MÊS de cor própria (azulado), para destacar dos das semanas.
    7 = o 6 + o botão "Simular" (🎭 TEMPORÁRIO), com seis ideias de melhoria, uma a uma.
    8 = TRÊS das seis ideias entraram na tela DE VERDADE, para o Diego usar e decidir quais
        ficam ("Pode fazer, e vemos quais desses vou ficar", 05/12/2026):
          · SEMANAS — quatro marcas ao lado de cada nome (bateu / não bateu cada semana);
          · ORDENAR — engrenagem no cabeçalho com "Ordenar por";
          · FAIXAS — a tira entre os cartões e a lista.
        São as três que usam só dado real. As outras três (Ritmo, Clientes, Mês anterior)
        dependem de dado que não existe e continuam SÓ no "Simular" — ver o bloco 🎭.
        Cada uma é um pedaço à parte (semanasHTML, a engrenagem, faixasHTML): tirar uma não
        mexe nas outras. Pedidos do Diego em 05/12/2026.
    9 = o 8 + a tira das FAIXAS com TÍTULO ("Por faixa da meta") e o TOTAL de representantes
        à direita. Pedido do Diego em 07/12/2026: "Coloque um titulo e tbm traga a informação
        do total de representantes". O texto do título é escolha minha — faz par com o "Por
        representante" da lista de baixo.
   10 = o 9 + o TEMPO DO VERBO: período que já encerrou diz "Faltou", não "Falta". Pedido do
        Diego em 07/12/2026: "Quando é uma semana que ja passou, não é falta, e sim faltou, no
        passado". Ver encerrou() e encerrouMes(). O CSS é o mesmo do 9, só com o número novo.)
   Positivação =um ou mais produtos em que o Comercial põe foco de venda. A tela responde, de
   cima para baixo: (1) o mês e cada semana, lado a lado — quanto foi vendido da meta e quanto
   falta —, (2) como a equipe se distribui (as faixas) e (3) quem vendeu quanto.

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
   CSS: hub-positivacao10.css (prefixo .psv-). Sem localStorage: a ordem escolhida na engrenagem
   vive só na memória (`S`) e volta para "% da meta" ao recarregar a página. */
(function(){
  'use strict';

  /* Uma entrada por positivação. Hoje só existe a da batata em novembro/2026; com mais de uma,
     as etiquetas do cabeçalho viram seletores (ver acaoHTML()).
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

  /* estado só de memória: a ordem da lista e a engrenagem aberta ou fechada */
  var S={ ordem:'pct', eng:false };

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
  function pctNum(v,m){ var p=parseInt(pct(v,m), 10); return isNaN(p) ? 0 : p; }
  function larg(v,m){ return (m>0 ? Math.max(0, Math.min(v/m*100, 100)) : 0).toFixed(1)+'%'; }
  /* texto de dica do mouse, pronto para o atributo title (quebra de linha = &#10;) */
  function attr(t){ return esc(t).replace(/\n/g,'&#10;'); }
  /* TEMPO DO VERBO: período que já ENCERROU fala no passado — "Faltou", e não "Falta" (a meta
     daquela semana não pode mais ser alcançada). "Passou" serve aos dois tempos.
     Uma semana encerra quando acaba o último dia do rótulo dela ("02 a 08/11" → fim de 08/11).
     O MÊS (cartão do mês e lista por representante) encerra junto com a última semana.
     O ano vem de `mes`; semana que vira o ano (dezembro terminando em janeiro) é ajustada.
     Rótulo que não dá para ler = período em aberto ("Falta"), que era o texto de antes.
     O relógio é o do navegador (Date.now()): com a positivação do mês corrente no ar, cada
     semana troca de "Falta" para "Faltou" sozinha na virada do dia. */
  var MESES=['janeiro','fevereiro','março','abril','maio','junho','julho','agosto','setembro','outubro','novembro','dezembro'];
  function fimDaSemana(P, i){
    var d=/(\d{1,2})\/(\d{1,2})\s*$/.exec(P.semanas[i]||''), a=/(\d{4})/.exec(P.mes||'');
    if(!d || !a) return null;
    var ano=+a[1], mesFim=+d[2]-1, mesPos=MESES.indexOf(String(P.mes).split(' ')[0].toLowerCase());
    if(mesPos>=0){ if(mesPos-mesFim>6) ano++; else if(mesFim-mesPos>6) ano--; }
    return new Date(ano, mesFim, +d[1], 23, 59, 59, 999);
  }
  function encerrou(P, i){ var f=fimDaSemana(P, i); return !!f && Date.now()>f.getTime(); }
  function encerrouMes(P){ return P.semanas.length>0 && encerrou(P, P.semanas.length-1); }
  function falta(fim){ return fim ? 'Faltou' : 'Falta'; }
  /* dica do mouse: os kg exatos e quanto falta (ou faltou) ou passou (+ linhas extras).
     `fim` = o período já encerrou. */
  function dica(titulo, v, m, extra, fim){
    var dif=v-m;
    return attr(titulo+'\nVendido: '+n2(v)+' kg\nMeta: '+n2(m)+' kg'
      +(dif>0 ? '\nPassou: '+n2(dif)+' kg' : (dif<0 ? '\n'+falta(fim)+': '+n2(-dif)+' kg' : ''))
      +(extra ? '\n'+extra.join('\n') : ''));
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
     menos de meia caixa (ou menos de 1 kg) o `cx` vem vazio.
     `fim` = o período já encerrou → "Faltou" (a classe continua `falta`: é só a cor). */
  function dif(v, m, kgCx, fim){
    if(!(m>0)) return { cls:'', kg:'', cx:'' };
    if(v===m) return { cls:'ok', kg:'Bateu a meta', cx:'' };
    var ok=bateu(v,m), d=difKg(v,m);
    var n=(d>0 && kgCx>0) ? Math.round(Math.abs(v-m)/kgCx) : 0;
    return { cls: ok?'ok':'falta',
      kg:(ok?'Passou':falta(fim))+': '+(d>0 ? n0(d)+' kg' : 'menos de 1 kg'),
      cx: n>=1 ? n0(n)+(n===1?' caixa':' caixas') : '' };
  }
  /* `base` = psv-s-dif (cartão) ou psv-r-dif (lista). O separador fica num <span> próprio para
     o CSS poder escondê-lo quando as caixas descem para a linha de baixo (cartão estreito). */
  function difHTML(base, v, m, kgCx, fim){
    var D=dif(v, m, kgCx, fim);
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
     A bonificação NÃO aparece na tela (o Diego tirou em 05/12); ficou só na dica do mouse.
     `linha` (opcional) = HTML de uma linha a mais no fim do cartão — só a simulação usa. */
  function cartaoHTML(o, linha){
    var ok=bateu(o.v, o.m);
    return '<article class="psv-folha psv-sem'+(o.mes?' mes':'')+'" title="'+dica(o.titulo, o.v, o.m, ['Bonificação: R$ '+n0(o.bon)], o.fim)+'">'
      +'<div class="psv-rot">'+esc(o.rot)+'</div>'
      +'<div class="psv-s-pct">'+pct(o.v, o.m)+(ok?CHECK(o.mes?'Bateu a meta do mês':'Bateu a meta da semana'):'')+'</div>'
      +'<span class="psv-m'+(ok?' ok':'')+'" aria-hidden="true"><i style="width:'+larg(o.v, o.m)+'"></i></span>'
      +'<div class="psv-s-kg"><b>'+kg(o.v)+'</b> de '+kg(o.m)+'</div>'
      +difHTML('psv-s-dif', o.v, o.m, o.kgCx, o.fim)
      +'<div class="psv-s-bat">'+o.bateram+' de '+o.total+' bateram a meta</div>'
      +(linha||'')
      +'</article>';
  }
  /* os cinco cartões como dados (a simulação usa a mesma lista para desenhar variações).
     `fim` = o período do cartão já encerrou (ver o TEMPO DO VERBO, lá em cima). */
  function cartoesLista(P, C){
    var n=C.reps.length, kgCx=P.kgPorCaixa;
    return [{ rot:String(P.mes).split(' ')[0], titulo:'Todos · mês', v:C.vend, m:C.meta,
              bateram:C.noMes, total:n, bon:C.bon, kgCx:kgCx, mes:true, fim:encerrouMes(P) }]
      .concat(C.sem.map(function(s, i){
        return { rot:s.rot, titulo:'Todos · semana de '+s.rot, v:s.vend, m:s.meta,
                 bateram:s.bateram, total:n, bon:s.bon, kgCx:kgCx, mes:false, fim:encerrou(P, i) };
      }));
  }
  function cartoesHTML(P, C, opt){
    return '<section class="psv-sems">'+cartoesLista(P, C).map(function(o){
      return cartaoHTML(o, o.mes ? opt.mesLinha : '');
    }).join('')+'</section>';
  }

  /* 2 · FAIXAS: como a equipe se distribui. Em cima, o título e o TOTAL de representantes (é
     a soma das quatro faixas: todo mundo cai em uma). Depois uma barra dividida em até quatro
     pedaços, do tamanho de quantas pessoas há em cada faixa, e a legenda com a contagem embaixo.
     Cada pessoa cai na PRIMEIRA faixa que serve, pelo percentual INTEIRO que a lista mostra
     (quem aparece com 70% está em "perto", sem depender de casa decimal).
     A cor nunca vai sozinha: a legenda diz o número e o nome da faixa, e a dica do mouse de
     cada item lista as pessoas. */
  var FAIXAS=[
    { k:'f1', um:'bateu a meta', rot:'bateram a meta', t:function(r){ return bateu(r.vend, r.meta); } },
    { k:'f2', rot:'perto · 70 a 99%',   t:function(r, p){ return p>=70; } },
    { k:'f3', rot:'no meio · 40 a 69%', t:function(r, p){ return p>=40; } },
    { k:'f4', rot:'abaixo de 40%',      t:function(){ return true; } }
  ];
  function faixasHTML(P, C){
    var F=FAIXAS.map(function(f){ return { k:f.k, um:f.um, rot:f.rot, t:f.t, nomes:[] }; });
    C.reps.slice().sort(CMP.pct).forEach(function(r){
      var p=pctNum(r.vend, r.meta);
      for(var i=0;i<F.length;i++){ if(F[i].t(r, p)){ F[i].nomes.push(r.nome); break; } }
    });
    var txt=function(f){ return f.nomes.length+' '+(f.nomes.length===1 && f.um ? f.um : f.rot); };
    var total=C.reps.length, totTxt=(total===1 ? 'representante' : 'representantes');
    return '<section class="psv-folha psv-fx">'
      +'<div class="psv-fx-cab"><h3 class="psv-tit">Por faixa da meta</h3>'
        +'<span class="psv-fx-tot"><b>'+total+'</b> '+totTxt+'</span></div>'
      +'<div class="psv-fx-b" role="img" aria-label="'+attr(total+' '+totTxt+': '+F.map(txt).join(', '))+'">'
        +F.map(function(f){ return f.nomes.length ? '<i class="'+f.k+'" style="flex-grow:'+f.nomes.length+'"></i>' : ''; }).join('')
      +'</div>'
      +'<div class="psv-fx-l">'
        +F.map(function(f){
          return '<span title="'+attr(f.nomes.join(', ')||'ninguém')+'"><i class="'+f.k+'" aria-hidden="true"></i>'
            +'<b>'+f.nomes.length+'</b> '+(f.nomes.length===1 && f.um ? f.um : f.rot)+'</span>';
        }).join('')
      +'</div></section>';
  }

  /* 3 · por representante. A barra usa UMA escala para todos (0 até `escala` × a meta), com o
     risco da meta sempre no mesmo lugar: assim dá para comparar o comprimento entre as linhas.
     A escala começa em 150% e cresce de 25 em 25 se alguém passar disso. */
  /* ORDENAR (engrenagem): o padrão é o maior percentual do mês primeiro. "Kg que falta" põe em
     cima quem mais pesa no que faltou; quem passou da meta vai para o fim. Com o mês encerrado
     o nome da opção também vai para o passado ("Kg que faltou") — ver ordemRot(). */
  var ORDENS=[ ['pct','% da meta'], ['falta','Kg que falta'], ['vend','Kg vendido'] ];
  function ordemRot(o, P){ return (o[0]==='falta' && encerrouMes(P)) ? 'Kg que faltou' : o[1]; }
  var CMP={
    pct:  function(a,b){ return (b.frac-a.frac)||(b.vend-a.vend); },
    falta:function(a,b){ return ((b.meta-b.vend)-(a.meta-a.vend))||(a.frac-b.frac); },
    vend: function(a,b){ return (b.vend-a.vend)||(b.frac-a.frac); }
  };
  /* SEMANAS: as quatro semanas de uma pessoa, em ordem de calendário — quadrado cheio com ✓ =
     bateu a meta da semana · vazado = não bateu. A dica do mouse de cada um dá os kg. */
  function semanasHTML(P, r){
    return '<span class="psv-ws" role="img" aria-label="Semanas batidas: '+r.batidas+' de '+P.semanas.length+'">'
      +r.m.map(function(m, i){
        var ok=bateu(r.v[i], m);
        return '<span class="psv-w'+(ok?' ok':'')+'" title="'+attr(P.semanas[i]+' · '+n0(r.v[i])+' de '+n0(m)+' kg · '+(ok?'bateu':'não bateu'))+'">'
          +(ok?'<i class="ti ti-check" aria-hidden="true"></i>':'')+'</span>';
      }).join('')+'</span>';
  }
  /* a célula do nome: nome + as marcas das semanas na mesma linha; `sub` (opcional, HTML) é
     uma linha miúda embaixo — só a simulação usa */
  function nomeHTML(nome, marcas, sub){
    return '<div class="psv-r-nome"><span class="psv-r-nl"><span class="psv-r-n">'+esc(nome)+'</span>'+(marcas||'')+'</span>'+(sub||'')+'</div>';
  }
  var LEG_META='<span class="psv-leg"><i aria-hidden="true"></i>meta do mês</span>';
  function cabListaHTML(leg){
    return '<section class="psv-folha psv-rank"><div class="psv-r-cab"><h3 class="psv-tit">Por representante</h3>'
      +'<span class="psv-legs">'+leg+'</span></div><div role="list">';
  }
  function rankHTML(P, C, opt){
    var maior=Math.max.apply(null, C.reps.map(function(r){ return r.frac; }).concat([0]));
    var escala=Math.max(1.5, Math.ceil(maior*4)/4);
    var risco=(100/escala).toFixed(3)+'%';
    var ordem=CMP[S.ordem] ? S.ordem : 'pct';
    var fim=encerrouMes(P);
    // a ordem só aparece escrita quando NÃO é a padrão
    var leg=(ordem!=='pct' ? '<span class="psv-leg">ordem: '+ordemRot(ORDENS.filter(function(o){ return o[0]===ordem; })[0], P).toLowerCase()+'</span>' : '')
      +'<span class="psv-leg"><span class="psv-w ok" aria-hidden="true"><i class="ti ti-check"></i></span>semana batida</span>'
      +LEG_META;
    var h=cabListaHTML(leg);
    C.reps.slice().sort(CMP[ordem]).forEach(function(r){
      var ok=bateu(r.vend, r.meta);
      var w=Math.max(0, Math.min(r.frac/escala*100, 100)).toFixed(1)+'%';
      var extra=['Semanas batidas: '+r.batidas+' de '+P.semanas.length,
                 'Bonificação: '+(r.bon>0 ? 'R$ '+n0(r.bon) : 'sem')];
      h+='<div class="psv-r'+(ok?' ok':'')+'" role="listitem" title="'+dica(r.nome+' · mês', r.vend, r.meta, extra, fim)+'">'
        +nomeHTML(r.nome, semanasHTML(P, r), typeof opt.sub==='function' ? opt.sub(r) : '')
        +'<span class="psv-r-bar" aria-hidden="true"><i style="width:'+w+'"></i><b style="left:'+risco+'"></b></span>'
        +'<div class="psv-r-kg"><b>'+kg(r.vend)+'</b> de '+kg(r.meta)+'</div>'
        +difHTML('psv-r-dif', r.vend, r.meta, P.kgPorCaixa, fim)
        +'<div class="psv-r-pct">'+pct(r.vend, r.meta)+'</div>'
        +'<div class="psv-r-chk">'+(ok?CHECK('Bateu a meta do mês'):'')+'</div>'
        +'</div>';
    });
    return h+'</div></section>';
  }

  /* cabeçalho: [Simular] · as etiquetas (produto e mês; não são botões — hoje só existe uma
     positivação, e com mais de uma viram seletores) · a ENGRENAGEM, que guarda todo controle
     da tela (regra da casa). Hoje ela só tem "Ordenar por". */
  function acaoHTML(P, opt){
    var sim=opt.semSimular ? '' : '<button type="button" class="psv-bt" data-psv-sim title="Ver as ideias que ainda dependem de dado: ritmo, clientes e mês anterior">Simular</button>';
    var eng=opt.semEng ? '' :
      '<span class="psv-eng"><button type="button" class="psv-bt psv-engb" data-eng aria-haspopup="menu"'
      +' aria-expanded="'+(S.eng?'true':'false')+'" aria-label="Opções da lista" title="Opções da lista">'
      +'<i class="ti ti-settings" aria-hidden="true"></i></button>'
      +(S.eng ? '<div class="psv-menu" role="menu" aria-label="Ordenar por"><div class="psv-menu-t" aria-hidden="true">Ordenar por</div>'
          +ORDENS.map(function(o){
            var on=o[0]===S.ordem;
            return '<button type="button" role="menuitemradio" aria-checked="'+(on?'true':'false')+'" data-ordem="'+o[0]+'">'
              +'<span>'+ordemRot(o, P)+'</span>'+(on?'<i class="ti ti-check" aria-hidden="true"></i>':'')+'</button>';
          }).join('')+'</div>' : '')
      +'</span>';
    return sim+'<span class="psv-chip">'+esc(P.produto)+'</span><span class="psv-chip">'+esc(P.mes)+'</span>'+eng;
  }

  /* 🎭 SIMULAÇÃO (TEMPORÁRIA). Das seis ideias de 05/12, três entraram na tela (ver o topo) e
     três continuam aqui porque dependem de dado que não existe: RITMO (precisa do mês em
     andamento), CLIENTES (contagem de clientes por representante) e MÊS ANTERIOR (histórico).
     O botão "Simular" baixa (uma vez só) hub-positivacao-sim2.css e .js e entrega a tela ao
     `PSV_SIM.render`, que chama o `desenhar()` daqui com as variações de cada ideia.
     ⚠️ Fica NA TELA, e não num link: ele abre o app pelo menu e não clica em link do chat.
     ⚠️ Nada é gravado: `SIMON` vive só na memória, e um F5 desfaz. O que a simulação inventa
        está só no arquivo dela, nunca em POSITIVACOES.
     PARA TIRAR quando ele decidir: apagar este bloco, o botão em acaoHTML() e o que o `opt`
     carrega só para a simulação (mesLinha, sub, corpo, depois, classe, ligar, sem*). */
  var MAIN=null, SIMON=false, simBaixando=false, INTERNO=false;
  function simLigar(){
    var pronto=function(){
      if(!window.PSV_SIM || typeof window.PSV_SIM.render!=='function') return false;
      SIMON=true; render(MAIN); return true;
    };
    if(pronto() || simBaixando) return;
    simBaixando=true;
    var falhou=function(){ simBaixando=false; if(typeof toast==='function') toast('Não consegui carregar a simulação'); };
    // o CSS vai para o FIM do <body>: tem de vir depois do hub-positivacao10.css (que é carregado
    // no corpo da página) para as regras da simulação valerem sobre as da tela
    var css=document.createElement('link');
    css.rel='stylesheet'; css.href='hub-assets/hub-positivacao-sim2.css';
    css.onload=function(){
      var sc=document.createElement('script');
      sc.src='hub-assets/hub-positivacao-sim2.js';
      sc.onload=function(){ simBaixando=false; if(!pronto()) falhou(); };
      sc.onerror=falhou;
      document.body.appendChild(sc);
    };
    css.onerror=falhou;
    document.body.appendChild(css);
  }
  function simSair(){ SIMON=false; render(MAIN); }

  /* redesenha por dentro (clique na engrenagem): mantém a engrenagem como está e devolve o foco */
  function redesenhar(foco){
    if(!MAIN) return;
    INTERNO=true; render(MAIN);
    var f=foco && MAIN.querySelector(foco);
    if(f) f.focus();
  }
  function ligar(main, opt){
    var q=function(s){ return main.querySelectorAll(s); };
    q('[data-psv-sim]').forEach(function(b){ b.onclick=simLigar; });
    q('[data-eng]').forEach(function(b){ b.onclick=function(){
      S.eng=!S.eng;
      redesenhar(S.eng ? '.psv-menu [aria-checked="true"]' : '[data-eng]');
    }; });
    q('[data-ordem]').forEach(function(b){ b.onclick=function(){
      S.ordem=b.getAttribute('data-ordem'); S.eng=false;
      redesenhar('[data-eng]');
    }; });
    // setas ↑ ↓ (e Home/End) andam pelas opções do menu
    q('.psv-menu').forEach(function(m){ m.onkeydown=function(e){
      var its=[].slice.call(m.querySelectorAll('button')), i=its.indexOf(document.activeElement);
      var para=({ ArrowDown:i+1, ArrowUp:i-1, Home:0, End:its.length-1 })[e.key];
      if(para==null) return;
      e.preventDefault();
      its[(para+its.length)%its.length].focus();
    }; });
    if(typeof opt.ligar==='function') opt.ligar(main);
  }
  /* Desenha a tela. `opt` vem vazio no dia a dia; a simulação passa as variações dela. */
  function desenhar(main, opt){
    opt=opt||{};
    var P=POSITIVACOES[0], C=calc(P);
    var corpo=opt.corpo || ('<div class="psv-corpo">'+cartoesHTML(P, C, opt)+faixasHTML(P, C)+rankHTML(P, C, opt)+'</div>');
    var tela=(typeof _cpTela==='function')
      ? _cpTela('Positivação', '', corpo, null, acaoHTML(P, opt))
      : '<div style="padding:20px 4px 60px"><h2 style="font-size:20px;margin:0 0 20px">Positivação</h2>'+corpo+'</div>';
    main.innerHTML='<div class="psv'+(opt.classe?' '+opt.classe:'')+'">'+tela+(opt.depois||'')+'</div>';
    ligar(main, opt);
  }
  function render(main){
    if(!main) return;
    MAIN=main;
    // chegando de fora (menu do app, sincronização) a engrenagem começa fechada
    if(!INTERNO) S.eng=false;
    INTERNO=false;
    if(SIMON && window.PSV_SIM){ window.PSV_SIM.render(main, KIT); return; }
    desenhar(main, {});
  }
  /* a engrenagem fecha com clique fora ou Esc (só enquanto a tela está no ar) */
  function naTela(){ return !!(MAIN && MAIN.querySelector('.psv-eng')); }
  document.addEventListener('click', function(e){
    if(!S.eng || !naTela()) return;
    if(e.target && e.target.closest && e.target.closest('.psv-eng')) return;
    S.eng=false; redesenhar();
  });
  document.addEventListener('keydown', function(e){
    if(e.key!=='Escape' || !S.eng || !naTela()) return;
    S.eng=false; redesenhar('[data-eng]');
  });

  /* 🎭 o que a simulação recebe: o dado e as mesmas funções da tela, para ela não repetir conta */
  var KIT={ P:POSITIVACOES[0], calc:calc, esc:esc, attr:attr, soma:soma, n0:n0, n2:n2, kg:kg,
            bateu:bateu, pct:pct, pctNum:pctNum, larg:larg, CHECK:CHECK, cartaoHTML:cartaoHTML,
            cartoesLista:cartoesLista, nomeHTML:nomeHTML, cabListaHTML:cabListaHTML,
            LEG_META:LEG_META, desenhar:desenhar, sair:simSair };

  window.PSV={ render:render, _calc:function(){ return calc(POSITIVACOES[0]); }, _dif:dif,
               simulando:function(){ return SIMON; },
               ordem:function(o){ if(o && CMP[o]){ S.ordem=o; redesenhar(); } return S.ordem; } };
})();
