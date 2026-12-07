/* ══ COMERCIAL › POSITIVAÇÃO (hub-positivacao13) — formato PLACAR, em ABAS ══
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
        passado". Ver encerrou() e encerrouMes(). O CSS é o mesmo do 9, só com o número novo.
   11 = a tela em ABAS, mais a SAÚDE e o HISTÓRICO. Pedidos do Diego em 07/12/2026: "para não
        ficar tudo aparecendo na tela, poderiamos categorizar melhor, ou seja, agrupar, faz abas
        dentro da positivação, sobre um resumo, e dai outra para ver sobre os representante e
        assim por diante"; antes, "queria trazer alguma informação, de saúde ou eficiencia" e
        "um histórico de % de eficiencia por representante, ou seja, de todas as positivações,
        quantas ele conseguiu". Ele viu 5 mockups e ficou com a tira de saúde e o histórico.
          · RESUMO ......... os cinco cartões + a SAÚDE (saudeHTML) + as faixas;
          · REPRESENTANTES . a lista de sempre; a engrenagem ("Ordenar por") veio para a barra
                             das abas, porque só serve a esta aba;
          · HISTÓRICO ...... representante × positivação (histHTML), contando pela meta do mês
                             ou pelas metas semanais (a pessoa escolhe na hora). Um mês pode ter
                             MAIS DE UM produto ("podem ser mais que um produto naquele mes"):
                             cada produto é uma coluna, agrupada embaixo do mês.
        ⚠️ Só existe UMA positivação de verdade (batata, novembro). O histórico mostra só ela;
           o botão "Ver exemplo" (🎭 TEMPORÁRIO) acrescenta meses INVENTADOS — ver EX_POS.
        A simulação antiga (botão "Simular") continua como era, numa página só, sem abas.
   12 = o 11 + ESCOLHER O PRODUTO no Histórico. Pedido do Diego em 07/12/2026, com um print da
        grade: "pode trazer assim como ta, porém preciso tbm poder escolher o produto. Mas tbm,
        quero poder ver o resultado dele, contemplando os dois itens, ou seja, talvez na batata
        ele foi bem e na outra nao". À direita da barra das abas entrou um botão com menu:
        "Todos os produtos" (o padrão — é a grade de antes, com os produtos do mês lado a lado
        e o "Bateu N de M" contando todos) ou um produto só (ficam só as colunas dele, e a
        contagem, o acerto e a tendência passam a ser só daquele produto). `S.prod`, só na
        memória. O botão só aparece quando o histórico tem dois produtos ou mais — hoje, só
        com o exemplo ligado. O exemplo mudou para ter produto REPETIDO em meses diferentes
        (senão escolher um produto daria sempre uma coluna só).
   13 = SAIU o seletor de produto do 12 e ENTROU "Por produto | Por mês" no Histórico. Pedido
        do Diego em 07/12/2026, com um print da grade: "nao precisa ter todos os produtos, o
        filtro. Poderiamos fazer o seguinte, esse que aparece todos fica e outro filtro que
        unifica todos os produtos do mes, ou seja, faz uma nova media de meta. Com isso teremos
        uma dividida por produto e outra com tudo unificado por mes. La em cima, pode tirar
        aquele filtro batata".
          · POR PRODUTO (o padrão) — a grade de sempre: uma coluna por produto, agrupada no mês;
          · POR MÊS — uma coluna por mês. Mês com mais de um produto vale a MÉDIA SIMPLES do
            % da meta de cada produto (117% e 102% → 110%), e bateu = média de 100% ou mais.
            Nas semanas é a mesma conta, semana a semana. Ver unificar(). ⚠️ "Média simples" é
            leitura minha do "nova media de meta": cada produto pesa igual, não importa o kg.
            Se ele quiser a outra conta (kg vendido somado ÷ kg de meta somado), muda só lá.
          · a escolha só aparece quando algum mês tem mais de um produto — hoje, só com o
            exemplo ligado. `S.agr`, só na memória.
          · no CABEÇALHO saiu a etiqueta do PRODUTO ("Batata"): parecia um filtro e não
            filtrava nada. Ficou só a do mês. ⚠️ Entendi "aquele filtro batata, lá em cima"
            como essa etiqueta; se era só o seletor do 12, é devolver uma linha em acaoHTML().)
   Positivação =um ou mais produtos em que o Comercial põe foco de venda. A tela responde, em
   três abas: RESUMO — o mês e cada semana, lado a lado (quanto foi vendido da meta e quanto
   falta), a saúde e como a equipe se distribui (as faixas) —, REPRESENTANTES — quem vendeu
   quanto — e HISTÓRICO — como cada um vem se saindo de uma positivação para a outra.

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
   CSS: hub-positivacao13.css (prefixo .psv-). Sem localStorage: a aba aberta, a ordem escolhida
   na engrenagem e o modo do histórico vivem só na memória (`S`) e voltam ao padrão (Resumo,
   "% da meta", "Meta do mês", sem exemplo) ao recarregar a página. */
(function(){
  'use strict';

  /* Uma entrada por positivação. Hoje só existe a da batata em novembro/2026; com mais de uma,
     a etiqueta do mês, no cabeçalho, vira seletor (ver acaoHTML()).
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

  /* 🎭 EXEMPLO DO HISTÓRICO (TEMPORÁRIO) — positivações INVENTADAS, só para o Diego ver o
     desenho do histórico com mais de uma coluna enquanto só existe a de novembro. Entram na
     tela SÓ com o botão "Ver exemplo" (aba Histórico), sempre com a marca "exemplo" no
     cabeçalho da coluna e um aviso em cima da grade. NUNCA se misturam com POSITIVACOES.
     ⚠️ REPO PÚBLICO: os números abaixo são FICTÍCIOS de propósito; os nomes são os primeiros
        nomes que a tela já mostra (exceção do Diego para a Positivação). Os produtos são nomes
        genéricos de categoria, não itens do cadastro.
     Outubro tem DOIS produtos de propósito: é o caso que o Diego avisou que acontece.
     EX_POS: [mês, produto] · EX_REPS: por pessoa, na ordem de EX_POS, [% da meta do mês,
     semanas batidas ('1' = bateu)].
     PARA TIRAR quando houver histórico de verdade: apagar este bloco, `S.ex`, o botão em
     ctlHistHTML() e o que historico() faz com exemploLigado(). O botão já some sozinho quando
     POSITIVACOES tiver duas ou mais entradas (ver EX_OK). */
  /* (par 12) os produtos se REPETEM de propósito — Wafer em julho e outubro, Recheado em
     setembro e outubro, e uma Batata inventada em agosto ao lado da de verdade, de novembro.
     (par 13) OUTUBRO, com dois produtos, é o mês que mostra a diferença entre "Por produto" e
     "Por mês". */
  var EX_POS=[ ['Julho 2026','Wafer'], ['Agosto 2026','Batata'], ['Setembro 2026','Recheado'],
               ['Outubro 2026','Wafer'], ['Outubro 2026','Recheado'] ];
  var EX_REPS={
    Fernando: [[112,'1101'],[ 96,'1011'],[128,'1111'],[104,'0111'],[ 88,'1100']],
    Jean:     [[ 74,'0110'],[103,'1101'],[ 61,'0010'],[ 92,'1011'],[108,'0111']],
    Matheus:  [[ 45,'0100'],[ 82,'1010'],[101,'1101'],[ 38,'0000'],[ 57,'0010']],
    'José':   [[ 66,'0101'],[ 49,'0010'],[ 71,'1001'],[105,'1110'],[ 33,'0000']],
    Vanderlei:[[121,'1111'],[109,'1011'],[ 84,'0110'],[117,'1101'],[102,'0111']],
    Adelmo:   [[ 93,'1010'],[107,'1110'],[ 78,'0101'],[ 69,'0010'],[111,'1011']],
    Geferson: [[ 52,'0010'],[ 61,'0100'],[100,'0111'],[ 44,'0000'],[ 73,'1001']],
    Everson:  [[ 86,'0110'],[ 41,'0000'],[ 63,'0100'],[ 97,'1011'],[ 58,'0010']],
    Gilmar:   [[102,'1101'],[ 77,'0110'],[ 55,'0001'],[ 81,'1010'],[ 46,'0000']],
    Fabiano:  [[ 59,'0010'],[ 91,'1100'],[106,'1011'],[ 72,'0101'],[ 99,'1110']],
    Joel:     [[ 35,'0000'],[ 68,'0100'],[ 47,'0010'],[101,'0111'],[ 54,'0001']],
    Jardel:   [[ 79,'1001'],[ 56,'0010'],[ 88,'0110'],[ 63,'0100'],[104,'1101']],
    Patrick:  [[ 97,'1010'],[114,'1111'],[ 69,'0100'],[108,'1011'],[ 76,'0110']],
    Valdeni:  [[ 64,'0100'],[ 72,'1001'],[ 93,'0111'],[ 51,'0010'],[100,'1011']]
  };
  var EX_OK=POSITIVACOES.length<2;
  /* 🎭 o exemplo só diz "bateu / não bateu" em cada semana. A visão POR MÊS faz a média dos
     produtos também nas semanas, e para isso cada semana precisa de um %. Sai daqui, INVENTADO
     e sempre igual: semana batida = 101% a 130% · não batida = 45% a 99%. */
  function exSemPct(p, ok, i){ return ok ? 101+((p*7+i*13)%30) : 99-((p*5+i*17)%55); }

  /* estado só de memória: a aba aberta, a ordem da lista, a engrenagem aberta ou fechada, o
     modo do histórico ('mes' = meta do mês · 'sem' = metas semanais), as colunas do histórico
     ('prod' = uma por produto · 'mes' = uma por mês, com os produtos unificados) e o exemplo
     ligado */
  var S={ aba:'resumo', ordem:'pct', eng:false, hist:'mes', agr:'prod', ex:false };
  var ABAS=[ ['resumo','Resumo'], ['reps','Representantes'], ['hist','Histórico'] ];
  var HIST=[ ['mes','Meta do mês'], ['sem','Semanas'] ];
  var AGR=[ ['prod','Por produto','Uma coluna para cada produto'],
            ['mes','Por mês','Uma coluna por mês: junta os produtos do mês e faz a média deles'] ];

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

  /* SAÚDE DA POSITIVAÇÃO (aba Resumo): três leituras que o total do mês esconde. O Diego pediu
     "alguma informação, de saúde ou eficiencia" que desse para analisar "e não só por estar
     la"; preferi três números simples, lado a lado, a uma nota única misturada.
       a · ACERTO DE METAS — das metas semanais dadas (pessoas × semanas), quantas foram
           batidas. É o número que acompanha a bonificação. Embaixo, uma linha por semana com
           um quadrado por pessoa (cheio = bateu).
       b · METADE DA EQUIPE — a MEDIANA do % da meta do mês: metade ficou abaixo disso. Era
           "Representante típico" no mockup; o Diego não entendeu o nome ("só não entendi o que
           seria o representante típico"), então o rótulo virou a frase inteira. Serve para
           comparar com o % do cartão do mês: se a equipe somada fez 58% e a metade ficou
           abaixo de 32%, poucos estão carregando o resultado. Embaixo, um ponto por pessoa
           na mesma escala da lista (0 até `escala`), com o risco da meta.
       c · DEPENDÊNCIA — quanto do que foi vendido veio dos DOIS que mais venderam.
     Tudo sai de calc(): nada é digitado. Com menos de 3 pessoas a dependência não aparece. */
  function mediana(a){
    var s=a.slice().sort(function(x, y){ return x-y; }), n=s.length;
    if(!n) return 0;
    return n%2 ? s[(n-1)/2] : (s[n/2-1]+s[n/2])/2;
  }
  function escalaDe(C){
    var maior=Math.max.apply(null, C.reps.map(function(r){ return r.frac; }).concat([0]));
    return Math.max(1.5, Math.ceil(maior*4)/4);
  }
  function saudeHTML(P, C){
    var n=C.reps.length, T=P.semanas.length, fim=encerrouMes(P);
    if(!n || !T) return '';
    // a · acerto de metas
    var bat=soma(C.sem.map(function(s){ return s.bateram; })), tot=n*T;
    var a='<div class="psv-sd-c"><div class="psv-rot">Acerto de metas</div>'
      +'<div class="psv-sd-v">'+Math.round(bat/tot*100)+'%</div>'
      +'<div class="psv-sd-s"><b>'+bat+' de '+tot+'</b> metas semanais batidas</div>'
      +'<div class="psv-wf" role="img" aria-label="'+attr('Metas batidas em cada semana, de '+n+': '
          +C.sem.map(function(s){ return s.rot+', '+s.bateram; }).join('; '))+'">'
      +C.sem.map(function(s){
        var q='';
        for(var i=0;i<n;i++) q+='<i class="psv-q'+(i<s.bateram?' ok':'')+'"></i>';
        return '<div class="psv-wf-l" title="'+attr(s.rot+' · '+s.bateram+' de '+n+' bateram a meta')+'">'
          +'<span class="psv-wf-r">'+esc(s.rot)+'</span><span class="psv-wf-q'+(n>20?' mt':'')+'" style="--psv-wn:'+n+'">'+q+'</span><b>'+s.bateram+'</b></div>';
      }).join('')+'</div></div>';
    // b · metade da equipe (a mediana)
    var escala=escalaDe(C), med=mediana(C.reps.map(function(r){ return r.frac; })), medP=Math.round(med*100);
    var x=function(f){ return Math.max(0, Math.min(f/escala*100, 100)).toFixed(2)+'%'; };
    var xm=med/escala;
    var b='<div class="psv-sd-c"><div class="psv-rot">Metade da equipe '+(fim?'ficou':'está')+' abaixo de</div>'
      +'<div class="psv-sd-v">'+medP+'%</div>'
      +'<div class="psv-sd-s">da meta do mês</div>'
      +'<div class="psv-tp" role="img" aria-label="'+attr('Um ponto por representante, de 0 a '+Math.round(escala*100)+'% da meta do mês. Metade '+(fim?'ficou':'está')+' abaixo de '+medP+'%.')+'">'
        +'<span class="psv-tp-e"></span>'
        +'<span class="psv-tp-m" style="left:'+x(1)+'"></span><span class="psv-tp-mr" style="left:'+x(1)+'">meta</span>'
        +'<span class="psv-tp-d" style="left:'+x(med)+'"></span><span class="psv-tp-dr" style="left:'+x(med)+'">metade</span>'
        +C.reps.slice().sort(function(p, q){ return p.frac-q.frac; }).map(function(r){
          return '<i class="psv-tp-p'+(bateu(r.vend, r.meta)?' ok':'')+'" style="left:'+x(r.frac)+'" title="'+attr(r.nome+' · '+pct(r.vend, r.meta)+' da meta')+'"></i>';
        }).join('')
        // as pontas da escala somem quando a marca da metade cairia em cima delas
        +(xm>=0.14 ? '<span class="psv-tp-0">0%</span>' : '')
        +(xm<=0.84 ? '<span class="psv-tp-1">'+Math.round(escala*100)+'%</span>' : '')
      +'</div></div>';
    // c · dependência (os dois que mais venderam)
    var c='';
    if(n>=3 && C.vend>0){
      var top=C.reps.slice().sort(CMP.vend);
      var pd=Math.round((top[0].vend+top[1].vend)/C.vend*100), p1=Math.round(top[0].vend/C.vend*100), p2=pd-p1, p3=100-pd;
      c='<div class="psv-sd-c"><div class="psv-rot">Dependência</div>'
        +'<div class="psv-sd-v">'+pd+'%</div>'
        +'<div class="psv-sd-s">do que foi vendido veio de <b>2 representantes</b></div>'
        +'<div class="psv-dp" role="img" aria-label="'+attr(top[0].nome+' '+p1+'%, '+top[1].nome+' '+p2+'%, os outros '+(n-2)+' somam '+p3+'%')+'">'
          +'<i class="d1" style="flex-grow:'+p1+'"></i><i class="d2" style="flex-grow:'+p2+'"></i><i class="d3" style="flex-grow:'+p3+'"></i></div>'
        +'<div class="psv-dp-l"><span><i class="d1" aria-hidden="true"></i>'+esc(top[0].nome)+' <b>'+p1+'%</b></span>'
          +'<span><i class="d2" aria-hidden="true"></i>'+esc(top[1].nome)+' <b>'+p2+'%</b></span>'
          +'<span><i class="d3" aria-hidden="true"></i>outros '+(n-2)+' <b>'+p3+'%</b></span></div></div>';
    }
    return '<section class="psv-folha psv-sd"><h3 class="psv-tit">Saúde da positivação</h3>'
      +'<div class="psv-sd-g">'+a+b+c+'</div></section>';
  }

  /* 3 · por representante. A barra usa UMA escala para todos (0 até `escala` × a meta), com o
     risco da meta sempre no mesmo lugar: assim dá para comparar o comprimento entre as linhas.
     A escala começa em 150% e cresce de 25 em 25 se alguém passar disso (ver escalaDe()). */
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
    var escala=escalaDe(C);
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

  /* a ENGRENAGEM: guarda todo controle da lista (regra da casa). Hoje ela só tem "Ordenar por".
     Mora na barra das abas, à direita, e só na aba Representantes — é a única que ela mexe.
     (Na simulação, que não tem abas, ela continua no cabeçalho.) */
  function engHTML(P){
    return '<span class="psv-eng"><button type="button" class="psv-bt psv-engb" data-eng aria-haspopup="menu"'
      +' aria-expanded="'+(S.eng?'true':'false')+'" aria-label="Opções da lista" title="Opções da lista">'
      +'<i class="ti ti-settings" aria-hidden="true"></i></button>'
      +(S.eng ? '<div class="psv-menu" role="menu" aria-label="Ordenar por"><div class="psv-menu-t" aria-hidden="true">Ordenar por</div>'
          +ORDENS.map(function(o){
            var on=o[0]===S.ordem;
            return '<button type="button" role="menuitemradio" aria-checked="'+(on?'true':'false')+'" data-ordem="'+o[0]+'">'
              +'<span>'+ordemRot(o, P)+'</span>'+(on?'<i class="ti ti-check" aria-hidden="true"></i>':'')+'</button>';
          }).join('')+'</div>' : '')
      +'</span>';
  }
  /* cabeçalho: [Simular] · a etiqueta do MÊS (não é botão — hoje só existe uma positivação, e
     com mais de uma vira seletor). A etiqueta do PRODUTO saiu no par 13 ("La em cima, pode
     tirar aquele filtro batata"); para devolver, é pôr de volta, antes da do mês,
     '<span class="psv-chip">'+esc(P.produto)+'</span>'. `comEng` = a engrenagem vem junto (só
     a simulação pede). */
  function acaoHTML(P, opt, comEng){
    var sim=opt.semSimular ? '' : '<button type="button" class="psv-bt" data-psv-sim title="Ver as ideias que ainda dependem de dado: ritmo, clientes e mês anterior">Simular</button>';
    return sim+'<span class="psv-chip">'+esc(P.mes)+'</span>'
      +(comEng && !opt.semEng ? engHTML(P) : '');
  }

  /* ── HISTÓRICO: como cada representante vem se saindo de uma positivação para a outra ─────
     Uma COLUNA por positivação (mês + produto), em ordem de calendário. Um mês pode ter mais
     de um produto: as colunas dele ficam juntas, embaixo do mesmo rótulo de mês.
     Duas contagens, escolhidas na hora (S.hist):
       'mes' — a célula traz o % da meta do MÊS; cheia e com ✓ = bateu. "Bateu N de M" conta
               em quantas positivações a pessoa bateu a meta do mês;
       'sem' — a célula traz um quadrado por SEMANA (os mesmos da lista); "Bateu N de M" conta
               metas semanais. Só aqui aparece a TENDÊNCIA: metas semanais batidas na metade
               mais recente das positivações menos as da metade anterior — +2 ou mais =
               subindo · −2 ou menos = caindo · no meio = estável. Com uma positivação só não
               há o que comparar e a coluna não aparece.
     Quem não participou de uma positivação fica com "—" e ela não entra no "de M" dele.
     As colunas de verdade saem de POSITIVACOES (mesmas contas da tela: calc(), bateu(), pct()).
     As do exemplo (🎭) só entram com `S.ex` ligado — ver EX_POS, lá em cima.
     DUAS GRADES (S.agr): 'prod' = uma coluna por produto (a de cima) · 'mes' = uma coluna por
     MÊS, com os produtos do mês unificados — ver unificar(). */
  function quando(mes){
    var a=/(\d{4})/.exec(mes||''), m=MESES.indexOf(String(mes||'').split(' ')[0].toLowerCase());
    return (a ? +a[1]*12 : 0)+(m>=0 ? m : 0);
  }
  function curto(mes){ return String(mes||'').split(' ')[0].slice(0, 3); }
  function exemploLigado(){ return EX_OK && S.ex; }
  function mediaDe(a){ return a.length ? soma(a)/a.length : 0; }
  /* POR MÊS: junta as colunas (produtos) de um mesmo mês numa coluna só.
       · o % do mês = a MÉDIA SIMPLES do % da meta de cada produto de que a pessoa participou
         (117% e 102% → 110%). Cada produto pesa igual, não importa quantos kg tem a meta dele.
         Bateu = média de 100% ou mais; como no resto da tela, quem não bateu nunca aparece
         como 100% (99,6% vira 99).
       · cada SEMANA = a mesma média, com o % daquela semana em cada produto (`semX`).
       · `de` guarda de onde a média saiu (produto e %), para a dica do mouse.
     Mês com um produto só passa como está. Quem participou de um produto e não do outro fica
     com o número do que participou. Para trocar de conta (ex.: kg vendido somado ÷ kg de meta
     somado), é só aqui. */
  function unificar(cols){
    var grupos=[];
    cols.forEach(function(c){
      var g=grupos[grupos.length-1];
      if(g && g.mes===c.mes) g.push(c); else { g=[c]; g.mes=c.mes; grupos.push(g); }
    });
    return grupos.map(function(g){
      var por={}, nomes=[];
      g.forEach(function(c){ c.nomes.forEach(function(nm){ if(nomes.indexOf(nm)<0) nomes.push(nm); }); });
      nomes.forEach(function(nm){
        var ps=g.filter(function(c){ return !!c.por[nm]; }).map(function(c){ return { produto:c.produto, d:c.por[nm] }; });
        var x=mediaDe(ps.map(function(o){ return o.d.x; })), ok=x>=100, p=Math.round(x);
        if(p>=100 && !ok) p=99;
        var ns=Math.max.apply(null, ps.map(function(o){ return o.d.sem.length; })), semX=[];
        for(var i=0;i<ns;i++){
          semX.push(mediaDe(ps.filter(function(o){ return i<o.d.sem.length; }).map(function(o){ return o.d.semX[i]; })));
        }
        por[nm]={ p:p, x:x, ok:ok, semX:semX, sem:semX.map(function(v){ return v>=100; }),
          de:ps.map(function(o){ return { produto:o.produto, p:o.d.p }; }) };
      });
      return { mes:g.mes, produto:g.map(function(c){ return c.produto; }).join(' + '), np:g.length,
        ex:g.some(function(c){ return c.ex; }), por:por, nomes:nomes };
    });
  }
  function historico(){
    /* `x` = o % exato do mês e `semX` = o % exato de cada semana: só a visão POR MÊS usa (para
       fazer a média); o que aparece escrito na grade por produto continua sendo `p` e `sem`. */
    var cols=POSITIVACOES.map(function(P){
      var C=calc(P), por={};
      C.reps.forEach(function(r){
        por[r.nome]={ p:pctNum(r.vend, r.meta), x:r.meta>0 ? r.vend/r.meta*100 : 0, ok:bateu(r.vend, r.meta),
          sem:r.m.map(function(m, i){ return bateu(r.v[i], m); }),
          semX:r.m.map(function(m, i){ return m>0 ? r.v[i]/m*100 : 0; }) };
      });
      return { mes:P.mes, produto:P.produto, np:1, ex:false, por:por, nomes:C.reps.map(function(r){ return r.nome; }) };
    });
    if(exemploLigado()){
      EX_POS.forEach(function(x, j){
        var por={}, nomes=[];
        Object.keys(EX_REPS).forEach(function(nome){
          var d=EX_REPS[nome][j];
          if(!d) return;
          var sem=d[1].split('').map(function(c){ return c==='1'; });
          por[nome]={ p:d[0], x:d[0], ok:d[0]>=100, sem:sem,
            semX:sem.map(function(ok, i){ return exSemPct(d[0], ok, i); }) };
          nomes.push(nome);
        });
        cols.push({ mes:x[0], produto:x[1], np:1, ex:true, por:por, nomes:nomes });
      });
    }
    // ordem de calendário; dentro do mesmo mês vale a ordem em que foram escritas
    cols=cols.map(function(c, i){ return { c:c, i:i }; })
      .sort(function(a, b){ return (quando(a.c.mes)-quando(b.c.mes))||(a.i-b.i); })
      .map(function(x){ return x.c; });
    /* POR PRODUTO | POR MÊS: `multi` = algum mês tem mais de um produto (só aí as duas grades
       são diferentes, e só aí a escolha aparece na barra das abas). Com "Por mês" escolhido as
       colunas são unificadas, e tudo o que vem depois — "Bateu N de M", o acerto, a tendência —
       é contado nas colunas unificadas. */
    var multi=cols.some(function(c, i){ return i>0 && cols[i-1].mes===c.mes; });
    var uni=multi && S.agr==='mes';
    if(uni) cols=unificar(cols);
    var vistos={}, nomes=[];
    cols.slice().reverse().forEach(function(c){
      c.nomes.forEach(function(nm){ if(!vistos[nm]){ vistos[nm]=1; nomes.push(nm); } });
    });
    var nc=cols.length, h=Math.floor(nc/2);
    var hits=function(a){ return soma(a.map(function(x){ return x ? x.sem.filter(Boolean).length : 0; })); };
    return { cols:cols, multi:multi, uni:uni, reps:nomes.map(function(nm){
      var cel=cols.map(function(c){ return c.por[nm]||null; }), part=cel.filter(Boolean);
      return { nome:nm, cel:cel, n:part.length,
        mesOk:part.filter(function(x){ return x.ok; }).length,
        semN:hits(part), semT:soma(part.map(function(x){ return x.sem.length; })),
        media:part.length ? soma(part.map(function(x){ return x.p; }))/part.length : 0,
        d:h>=1 ? hits(cel.slice(nc-h))-hits(cel.slice(nc-2*h, nc-h)) : null };
    }) };
  }
  var TEND={ sobe:['ti-arrow-up-right','subindo'], cai:['ti-arrow-down-right','caindo'], igual:['ti-arrow-right','estável'] };
  function tendencia(d){ return d>=2 ? TEND.sobe : (d<=-2 ? TEND.cai : TEND.igual); }
  function histHTML(H){
    H=H||historico();
    var sem=S.hist==='sem', nc=H.cols.length, ex=exemploLigado(), uni=!!H.uni;
    var comTend=sem && nc>=2;
    // POR MÊS: a coluna de um mês com vários produtos diz "2 produtos" (os nomes vão na dica)
    var juntou=function(c){ return uni && c.np>1; };
    var fr=function(a, b){ return b>0 ? a/b : 0; };
    var N=function(r){ return sem ? r.semN : r.mesOk; }, T=function(r){ return sem ? r.semT : r.n; };
    var reps=H.reps.slice().sort(function(a, b){
      return (fr(N(b), T(b))-fr(N(a), T(a))) || (N(b)-N(a)) || (sem ? (b.d||0)-(a.d||0) : b.media-a.media);
    });
    var bat=soma(reps.map(N)), tot=soma(reps.map(T));
    var maxSem=Math.max.apply(null, [4].concat(H.cols.map(function(c){
      return Math.max.apply(null, [0].concat(Object.keys(c.por).map(function(k){ return c.por[k].sem.length; })));
    })));
    // largura de cada positivação: 84px para o "✓ 145%"; por semana, o que os quadrados pedem
    // (14px cada + 3 de vão), com 72 de mínimo
    var cw=sem ? Math.max(72, maxSem*17+4) : 84;
    // o rótulo do mês, uma vez só, por cima das colunas (produtos) daquele mês
    var grupos=[];
    H.cols.forEach(function(c){
      var g=grupos[grupos.length-1];
      if(g && g.mes===c.mes) g.n++; else grupos.push({ mes:c.mes, n:1 });
    });
    var h='<div class="psv-h-l psv-h-gr" aria-hidden="true"><div></div>'
      +grupos.map(function(g){ return '<div class="psv-h-mes" style="grid-column:span '+g.n+'" title="'+attr(g.mes)+'">'+esc(curto(g.mes))+'</div>'; }).join('')
      +'<div style="grid-column:span '+(comTend?4:3)+'"></div></div>';
    h+='<div class="psv-h-l psv-h-cab" role="row"><div class="psv-h-ch" role="columnheader">Representante</div>'
      +H.cols.map(function(c){
        var j=juntou(c);
        return '<div class="psv-h-col" role="columnheader" aria-label="'+attr(c.mes+', '+(j ? 'média de '+c.np+' produtos: ' : '')+c.produto+(ex ? (c.ex?', exemplo':', dado real') : ''))+'"'
          +' title="'+attr(c.mes+' · '+c.produto+(j ? '\nO número é a média dos '+c.np+' produtos' : ''))+'">'
          +'<span>'+(j ? c.np+' produtos' : esc(c.produto))+'</span>'+(ex ? '<em>'+(c.ex?'exemplo':'dado real')+'</em>' : '')+'</div>';
      }).join('')
      +'<div class="psv-h-ch r" role="columnheader">Bateu</div>'
      +'<div class="psv-h-ch" role="columnheader" style="grid-column:span 2">Acerto</div>'
      +(comTend ? '<div class="psv-h-ch" role="columnheader" title="'+attr('Metas semanais batidas '+(uni ? 'nos '+Math.floor(nc/2)+' meses mais recentes contra os ' : 'nas '+Math.floor(nc/2)+' positivações mais recentes contra as ')+Math.floor(nc/2)+' anteriores')+'">Tendência</div>' : '')
      +'</div>';
    reps.forEach(function(r){
      var p=Math.round(fr(N(r), T(r))*100);
      h+='<div class="psv-h-l" role="row"><div class="psv-h-n" role="rowheader">'+esc(r.nome)+'</div>'
        +r.cel.map(function(x, j){
          var c=H.cols[j], onde=r.nome+' · '+c.mes+' · '+c.produto;
          if(!x) return '<div class="psv-hc vz" role="cell" title="'+attr(onde+': não participou')+'">—</div>';
          // POR MÊS, mês com vários produtos: a dica mostra de onde a média saiu
          var conta='';
          if(juntou(c)){
            onde=r.nome+' · '+c.mes;
            conta=x.de.length>1
              ? '\n'+(sem ? 'Cada semana é a média de ' : 'Média de ')+x.de.length+' produtos'
                +(sem ? '' : ': '+x.de.map(function(o){ return o.produto+' '+o.p+'%'; }).join(' · '))
              : '\nSó participou de '+x.de[0].produto;
          }
          if(sem){
            var k=x.sem.filter(Boolean).length;
            return '<div class="psv-hs" role="cell" title="'+attr(onde+': '+k+' de '+x.sem.length+' semanas batidas'+conta)+'">'
              +'<span class="psv-ws" role="img" aria-label="'+k+' de '+x.sem.length+' semanas batidas">'
              +x.sem.map(function(ok){ return '<span class="psv-w'+(ok?' ok':'')+'">'+(ok?'<i class="ti ti-check" aria-hidden="true"></i>':'')+'</span>'; }).join('')
              +'</span></div>';
          }
          return '<div class="psv-hc'+(x.ok?' ok':'')+'" role="cell" title="'+attr(onde+': '+x.p+'% da meta do mês'+(x.ok?' (bateu)':'')+conta)+'">'
            +(x.ok?CHECK('Bateu a meta'):'')+x.p+'%</div>';
        }).join('')
        +'<div class="psv-h-k" role="cell"><b>'+N(r)+'</b> de '+T(r)+'</div>'
        +'<div class="psv-h-b" aria-hidden="true"><i style="width:'+(fr(N(r), T(r))*100).toFixed(1)+'%"></i></div>'
        +'<div class="psv-h-p" role="cell">'+p+'%</div>'
        +(comTend ? (function(t){ return '<div class="psv-h-t" role="cell"><i class="ti '+t[0]+'" aria-hidden="true"></i>'+t[1]+'</div>'; })(tendencia(r.d||0)) : '')
        +'</div>';
    });
    h+='<div class="psv-h-l psv-h-pe" role="row"><div class="psv-h-n" role="rowheader">'+(sem?'Metas batidas':'Bateram a meta')+'</div>'
      +H.cols.map(function(c){
        var ks=Object.keys(c.por);
        var a=sem ? soma(ks.map(function(k){ return c.por[k].sem.filter(Boolean).length; })) : ks.filter(function(k){ return c.por[k].ok; }).length;
        var b=sem ? soma(ks.map(function(k){ return c.por[k].sem.length; })) : ks.length;
        return '<div class="psv-h-k c" role="cell"><b>'+a+'</b> de '+b+'</div>';
      }).join('')
      +'<div class="psv-h-k" role="cell"><b>'+bat+'</b> de '+tot+'</div><div aria-hidden="true"></div>'
      +'<div class="psv-h-p" role="cell">'+Math.round(fr(bat, tot)*100)+'%</div>'
      +(comTend ? '<div aria-hidden="true"></div>' : '')+'</div>';
    var leg=sem
      ? '<span class="psv-leg"><span class="psv-w ok" aria-hidden="true"><i class="ti ti-check"></i></span>semana com a meta batida</span>'
        +'<span class="psv-leg"><span class="psv-w" aria-hidden="true"></span>semana sem bater</span>'
      : '<span class="psv-leg"><span class="psv-h-sw ok" aria-hidden="true"></span>bateu a meta do mês</span>'
        +'<span class="psv-leg"><span class="psv-h-sw" aria-hidden="true"></span>não bateu · o número é o % da meta</span>';
    // POR MÊS: a legenda diz o que vale num mês com mais de um produto (senão o número não se explica)
    if(uni) leg+='<span class="psv-leg">mês com mais de um produto: '+(sem ? 'cada semana é a média dos produtos' : 'vale a média dos produtos')+'</span>';
    var exs=H.cols.filter(function(c){ return c.ex; });
    var nomeMes=function(c){ return String(c.mes).split(' ')[0]; };
    var nota=(ex && exs.length)
      ? '<p class="psv-h-nota"><b>Exemplo:</b> '+esc(exs.length>1 && nomeMes(exs[0])!==nomeMes(exs[exs.length-1])
            ? nomeMes(exs[0])+' a '+nomeMes(exs[exs.length-1]).toLowerCase()+' são inventados'
            : nomeMes(exs[0])+' é inventado')+', só para mostrar o desenho. O dado de verdade é o que está marcado "dado real".</p>'
      : '';
    return '<section class="psv-folha psv-hist">'
      +'<div class="psv-r-cab"><h3 class="psv-tit">'+(sem?'Metas semanais batidas em cada ':'Quem bateu a meta em cada ')
        +(uni ? 'mês' : 'positivação')+'</h3>'
        +'<span class="psv-h-tot"><b>'+bat+' de '+tot+'</b> '+(sem?'metas semanais batidas':(tot===1?'meta do mês batida':'metas do mês batidas'))
        +' · acerto da equipe <b>'+Math.round(fr(bat, tot)*100)+'%</b></span></div>'
      +nota
      +'<div class="psv-rolo"><div class="psv-h'+(sem?' sem':'')+(comTend?' tend':'')+'" role="table" aria-label="Histórico por representante"'
        +' style="--psv-nc:'+nc+';--psv-cw:'+cw+'px">'+h+'</div></div>'
      +'<div class="psv-legs psv-h-leg">'+leg+'</div></section>';
  }

  /* ── as ABAS: Resumo · Representantes · Histórico (mesmo desenho das da Loja de fábrica).
        À direita da barra ficam os controles da aba aberta: a engrenagem (Representantes) e
        "Por produto | Por mês" + "Meta do mês | Semanas" + "Ver exemplo" (Histórico). O Resumo
        não tem controle. ──────────────────────────────────────────────────────────────────── */
  /* "Por produto | Por mês": só aparece quando algum mês tem mais de um produto (`H.multi`) —
     sem isso as duas grades são iguais. */
  function agrHTML(H){
    if(!H || !H.multi) return '';
    return '<div class="psv-seg" role="group" aria-label="Colunas do histórico">'
      +AGR.map(function(x){
        return '<button type="button" class="psv-seg-b" data-agr="'+x[0]+'" aria-pressed="'+(x[0]===(H.uni?'mes':'prod')?'true':'false')+'"'
          +' title="'+attr(x[2])+'">'+x[1]+'</button>';
      }).join('')+'</div>';
  }
  function ctlHistHTML(H){
    return '<div class="psv-ctl">'+agrHTML(H)+'<div class="psv-seg" role="group" aria-label="Contar o histórico por">'
      +HIST.map(function(x){
        return '<button type="button" class="psv-seg-b" data-hist="'+x[0]+'" aria-pressed="'+(x[0]===S.hist?'true':'false')+'">'+x[1]+'</button>';
      }).join('')+'</div>'
      // 🎭 TEMPORÁRIO — some sozinho quando houver histórico de verdade (EX_OK)
      +(EX_OK ? '<button type="button" class="psv-bt" data-ex title="'+attr(S.ex ? 'Voltar a mostrar só o dado de verdade' : 'Ver como fica com mais positivações (meses inventados)')+'">'
          +(S.ex?'Sair do exemplo':'Ver exemplo')+'</button>' : '')
      +'</div>';
  }
  function abasHTML(P, C, H){
    var h='<div class="psv-folha psv-abas"><div class="psv-tabs" role="tablist" aria-label="Partes da positivação">';
    ABAS.forEach(function(a){
      var on=a[0]===S.aba;
      h+='<button type="button" class="psv-tab" role="tab" id="psv-tab-'+a[0]+'" aria-controls="psv-painel"'
        +' aria-selected="'+(on?'true':'false')+'" tabindex="'+(on?'0':'-1')+'" data-aba="'+a[0]+'">'+a[1]
        +(a[0]==='reps' ? '<span class="psv-n">'+C.reps.length+'</span>' : '')+'</button>';
    });
    h+='</div>';
    if(S.aba==='reps') h+=engHTML(P);
    if(S.aba==='hist') h+=ctlHistHTML(H);
    return h+'</div>';
  }
  function painelHTML(P, C, opt, H){
    var corpo=S.aba==='reps' ? rankHTML(P, C, opt)
      : (S.aba==='hist' ? histHTML(H) : cartoesHTML(P, C, opt)+saudeHTML(P, C)+faixasHTML(P, C));
    return '<div class="psv-painel" id="psv-painel" role="tabpanel" aria-labelledby="psv-tab-'+S.aba+'" tabindex="0">'+corpo+'</div>';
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
    // o CSS vai para o FIM do <body>: tem de vir depois do hub-positivacao13.css (que é carregado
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

  /* redesenha por dentro (aba, engrenagem, modo do histórico): mantém a engrenagem como está e
     devolve o foco, sem rolar a página */
  function redesenhar(foco){
    if(!MAIN) return;
    INTERNO=true; render(MAIN);
    var f=foco && MAIN.querySelector(foco);
    if(f){ try{ f.focus({ preventScroll:true }); }catch(e){ f.focus(); } }
  }
  function irAba(a, foco){
    if(!ABAS.some(function(x){ return x[0]===a; })) return;
    S.aba=a; S.eng=false;
    redesenhar(foco ? '#psv-tab-'+a : null);
  }
  function ligar(main, opt){
    var q=function(s){ return main.querySelectorAll(s); };
    q('[data-psv-sim]').forEach(function(b){ b.onclick=simLigar; });
    q('[data-aba]').forEach(function(b){
      b.onclick=function(){ irAba(b.getAttribute('data-aba'), true); };
      // setas ← → (e Home/End) trocam de aba, como manda o padrão de abas
      b.onkeydown=function(e){
        var i=ABAS.map(function(x){ return x[0]; }).indexOf(S.aba);
        var para=({ ArrowRight:i+1, ArrowLeft:i-1, Home:0, End:ABAS.length-1 })[e.key];
        if(para==null) return;
        e.preventDefault();
        irAba(ABAS[(para+ABAS.length)%ABAS.length][0], true);
      };
    });
    q('[data-hist]').forEach(function(b){ b.onclick=function(){
      var m=b.getAttribute('data-hist');
      if(!HIST.some(function(x){ return x[0]===m; })) return;
      S.hist=m;
      redesenhar('[data-hist="'+m+'"]');
    }; });
    q('[data-ex]').forEach(function(b){ b.onclick=function(){ S.ex=!S.ex; redesenhar('[data-ex]'); }; });
    // Histórico: uma coluna por produto ou uma por mês (os produtos do mês unificados)
    q('[data-agr]').forEach(function(b){ b.onclick=function(){
      var a=b.getAttribute('data-agr');
      if(!AGR.some(function(x){ return x[0]===a; })) return;
      S.agr=a;
      redesenhar('[data-agr="'+a+'"]');
    }; });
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
  /* Desenha a tela. `opt` vem vazio no dia a dia; a simulação passa as variações dela.
     ⚠️ A SIMULAÇÃO (🎭) não tem abas: ela foi feita em cima da tela de uma página só (cartões +
        faixas + lista, com a engrenagem no cabeçalho) e continua assim até o Diego decidir o
        que fica. Quem chama pela simulação sempre manda `semSimular`. */
  function desenhar(main, opt){
    opt=opt||{};
    var P=POSITIVACOES[0], C=calc(P), sim=!!opt.semSimular;
    if(!ABAS.some(function(x){ return x[0]===S.aba; })) S.aba='resumo';
    // o histórico é montado uma vez só: a barra das abas ("Por produto | Por mês") e a grade usam o mesmo
    var H=(!sim && !opt.corpo && S.aba==='hist') ? historico() : null;
    var corpo=opt.corpo || ('<div class="psv-corpo">'+(sim
      ? cartoesHTML(P, C, opt)+faixasHTML(P, C)+rankHTML(P, C, opt)
      : abasHTML(P, C, H)+painelHTML(P, C, opt, H))+'</div>');
    var tela=(typeof _cpTela==='function')
      ? _cpTela('Positivação', '', corpo, null, acaoHTML(P, opt, sim))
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
               _hist:historico,
               simulando:function(){ return SIMON; },
               ordem:function(o){ if(o && CMP[o]){ S.ordem=o; redesenhar(); } return S.ordem; },
               aba:function(a){ if(a) irAba(a, false); return S.aba; },
               hist:function(m){ if(m && HIST.some(function(x){ return x[0]===m; })){ S.hist=m; redesenhar(); } return S.hist; },
               exemplo:function(b){ if(b!=null && EX_OK){ S.ex=!!b; redesenhar(); } return exemploLigado(); },
               agr:function(a){ if(a && AGR.some(function(x){ return x[0]===a; })){ S.agr=a; redesenhar(); } return S.agr; } };
})();
