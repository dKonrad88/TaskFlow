/* ══ COMERCIAL › LOJA DE FÁBRICA (hub-loja3) ═══════════════════════════════════════════════════
   As vendas da loja de fábrica (o balcão da empresa), a partir dos INDICADORES do Power BI
   "Vendas Loja de Fábrica" — não do layout dele. O Diego pediu a tela em cima do que o HUB já
   tem (Comercial › Pedidos e PCP › Cobertura como ideia de layout), viu 5 mockups e escolheu
   quatro peças (05/12/2026: "Para produtos, pode ser esse. Sobre cupons por dia e hora pode
   ser esse. Todas prints que coloquei ali, é legal"):
     1. a MOLDURA da ideia 1 — cartões pequenos no topo + abas;
     2. a TABELA DE PRODUTOS da ideia 3 — colunas agrupadas (Quantidade · Cupons · Valor), com
        as categorias como linhas que abrem e fecham;
     3. os blocos de CATEGORIAS e de FORMA DE PAGAMENTO da ideia 2;
     4. o MAPA de dia × hora da ideia 4.
   Aqui os quatro viram UMA tela, de cima para baixo: os seis cartões (sempre à vista) e três
   abas — Produtos · Categorias e pagamento · Pico de venda.

   2 (07/12/2026) = o 1 + o PICO DE VENDA EM DOIS FORMATOS, escolhidos na hora por um seletor à
     direita das abas: MAPA (o de antes, que "ficou muito bom") e BARRAS (cupons por dia da
     semana + cupons por hora, como no mockup do Painel). No formato Barras dá para COMPARAR
     PERÍODOS: semana com semana ou mês com mês. Pedido do Diego: "traga tbm, mais um formato
     de visualizar, ou seja, esse de barras, dai a pessoa escolhe na hora. E nesse formato de
     hora, quero pode comparar periodos, seja semanas ou meses, algo assim".
     Ver formato(), periodos(), par(), barrasHTML() e cmpHTML().

   3 (07/12/2026) = o 2 + os CONSERTOS DA REVISÃO das telas (o Diego, sobre a lista: "Sim,
     corrige"). Nada mudou de formato:
     · a tela não é mais refeita pelo relógio de 60 s do app — a busca perdia o cursor no meio
       da digitação e o menu da comparação fechava sozinho (ver renderDeFora());
     · abrir e fechar a engrenagem não refaz mais o cabeçalho: com ela aberta, o clique na
       busca fechava o menu e era jogado fora (ver pintarEng());
     · "Itens diferentes" passou a ser CALCULADO (em quantos cupons cada produto apareceu,
       somado, ÷ cupons). Digitado, não fechava com a tabela: dizia 5,4 e a conta dá 4,5. O
       "no ano" da amostra desceu para a ordem de grandeza da semana (era R$ 1,8 milhão);
     · "em 1 dia" (era "em 1 dias"); as horas do Mapa em minúsculas, como nas Barras ("07h");
       o menu que sairia pela esquerda da tela abre para a direita (encaixarMenu());
     · número grande não estoura mais: o espaço de cada número acompanha quantos algarismos
       ele tem (`--nc` nos cartões, `--nd` no Mapa e nas Barras). Com a amostra multiplicada
       por 30 — volume de um mês — o total do dia no Mapa era cortado e, comparando, os dois
       números de cada hora ficavam um por cima do outro;
     · saiu o que não era usado: o ramo "no mês" da dica, o `onsearch`, o redesenhar() da
       tela inteira e as classes sem regra no CSS.
     FICOU DE FORA, esperando decisão dele: comparar meses pela MÉDIA por dia (hoje é o total,
     e os meses têm números de dias diferentes) e o que hoje só aparece na dica do mouse.

   ⚠️ DADO 100% INVENTADO. O repo é público e o Diego NÃO liberou dado real para esta tela (a
      exceção que ele deu vale só para a Positivação). Do Power BI vieram só o FORMATO e os
      NOMES das categorias e das formas de pagamento. Todo produto leva "demo" no nome; nenhum
      número saiu do BI. Com o dado de verdade, troca-se só o objeto LOJA — a tela calcula o
      resto (totais, percentuais, picos) a partir dele.

   NOMES DA TELA (trocados de propósito — os do BI confundiam):
     "Und/cupom" (era "Ticket M." na tabela de produtos: lá é quantidade ÷ cupons, não dinheiro) ·
     "Ticket médio" fica só para valor ÷ cupons · "Itens diferentes" (era "itens distintos").

   DECISÕES MINHAS (não ditadas por ele):
     · "Categorias" e "Pagamento" eram duas abas nos mockups; viraram UMA ("Categorias e
       pagamento"), com os dois blocos lado a lado, como no print que ele aprovou;
     · as abas ficam DENTRO de uma folha: direto na página o texto cairia sobre o "véu" da
       Aparência, de cor desconhecida (ver o .css);
     · a busca e a engrenagem falam de PRODUTO: usar qualquer uma delas leva para a aba
       Produtos. A engrenagem só tem "Ordenar produtos por";
     · no mapa, a hora 12h aparece vazia (a loja fecha ao meio-dia): no BI ela nem existe no
       eixo. O mapa supõe que cada cupom tem data e hora — no BI são dois gráficos separados;
     · (2) o seletor Mapa | Barras fica À VISTA, ao lado das abas, e não dentro da engrenagem:
       ele pediu que a pessoa "escolha na hora". O formato que abre é o Mapa;
     · (2) a comparação vale para os DOIS gráficos (dia da semana e hora) e é um botão só, com
       a lista dos períodos que existem no dado: a semana da tela contra outra semana, ou o mês
       dela contra outro mês. Escolher um mês troca a base para o mês inteiro — nunca se
       compara semana com mês (são totais, e não médias);
     · (2) na comparação a série da frente é o azul cheio e a de referência é cinza com
       contorno: o que diz qual é qual é a legenda e o preenchimento, não só a cor.
   Ficaram de fora (existem no BI): a troca "Quantidade Controle Estoque × Quantidade Cupom" e
   o quadro de cupons e quantidade por ano/mês.

   Entrada: renderComercial() chama LJF.render(main) quando comercialView==='loja'.
   CSS: hub-loja3.css (prefixo .ljf-). Sem localStorage: aba, ordem, busca, categorias
   recolhidas, formato do pico e comparação vivem só na memória (`S`) — recarregar a página
   volta tudo ao começo. */
(function(){
  'use strict';

  /* O período na tela: os cartões e as três abas falam SEMPRE desta semana. Os outros períodos
     (mais abaixo) existem só para a comparação do Pico de venda — por isso a etiqueta do
     cabeçalho não é seletor.
     dias: [nome, data, cupons por hora (na MESMA ordem de `horas`), valor em R$, unidades].
     categorias: [nome, cupons que levaram a categoria, produtos]. Esse número de cupons NÃO é
       a soma dos produtos: um cupom com dois biscoitos conta uma vez só. Por isso vem pronto.
     produtos: [nome, unidades, cupons, valor em R$].
     pagamentos: [nome, cupons, valor em R$].
     ano / maior: o acumulado do ano e a maior compra do período — vêm prontos porque não saem
       da soma do que está aqui. (Os "itens diferentes por cupom" saem: ver dados().)
     Os totais do período saem dos DIAS; as categorias e os pagamentos têm de fechar com eles
     (LJF._confere() verifica). */
  var LOJA={
    periodo:'Semana 23 a 28/11',
    ano:548930.60, maior:598.00,
    horas:['07h','08h','09h','10h','11h','12h','13h','14h','15h','16h','17h'],
    dias:[
      ['Segunda','23/11',[0,1,3,3,4,0,2,3,4, 5, 6], 1612.30, 368],
      ['Terça',  '24/11',[0,1,3,2,3,0,2,3,4, 5, 5], 1455.80, 331],
      ['Quarta', '25/11',[1,1,5,5,6,0,4,5,7, 9, 9], 2790.40, 628],
      ['Quinta', '26/11',[0,1,4,4,5,0,4,5,6, 7, 8], 2318.60, 525],
      ['Sexta',  '27/11',[1,1,5,5,6,0,5,7,9,13,16], 3731.20, 829],
      ['Sábado', '28/11',[0,1,3,3,4,0,0,0,0, 0, 0],  572.60, 127]
    ],
    /* OUTROS PERÍODOS — só para a comparação do Pico de venda (formato Barras). De cada um
       existem apenas os CUPONS por dia da semana (segunda a sábado, na ordem de `dias`) e por
       hora (na ordem de `horas`): é o que os dois gráficos mostram. Também 100% inventados.
       semanas: [nome, cupons por dia da semana, cupons por hora] — as outras semanas do mês.
       avulsos: [data, por dia da semana, por hora] — dias do mês fora das semanas listadas.
       meses:   [nome, dias com a loja aberta, por dia da semana, por hora] — outros meses.
       O MÊS DA TELA (`mesNome`) não é digitado: é a soma da semana da tela + `semanas` +
       `avulsos` (ver periodos()). Em todos, a soma por dia tem de dar a soma por hora
       (LJF._confere() verifica). */
    mesNome:'Novembro',
    semanas:[
      ['Semana 16 a 21/11', [29,27,47,45,62,11], [1,5,22,21,27,0,16,22,28,37,42]],
      ['Semana 09 a 14/11', [27,26,44,40,58,13], [2,6,20,21,25,0,15,20,27,33,39]],
      ['Semana 02 a 07/11', [34,30,50,46,73,14], [3,7,24,24,30,0,18,25,31,40,45]]
    ],
    avulsos:[
      ['30/11', [30,0,0,0,0,0], [0,1,3,3,4,0,2,3,4,5,5]]
    ],
    meses:[
      ['Outubro',  27, [118,104,176,214,318,62], [9,27,96,95,119,0,72, 98,126,165,185]],
      ['Setembro', 25, [ 96,128,221,163,236,46], [7,23,86,85,107,0,65, 88,113,148,168]]
    ],
    pagamentos:[
      ['À vista', 158, 9930.40],
      ['Convênio funcionários', 66, 2010.50],
      ['A prazo', 10, 540.00]
    ],
    categorias:[
      ['Biscoitos', 131, [
        ['Biscoito amanteigado demo 300g', 212, 74, 1060.00],
        ['Biscoito de mel demo 250g',      188, 61,  902.40],
        ['Rosquinha de coco demo 400g',    164, 58,  811.80],
        ['Biscoito de polvilho demo 100g', 236, 66,  519.20],
        ['Biscoito de nata demo 300g',      74, 33,  366.30],
        ['Biscoito de leite demo 350g',     62, 29,  334.80],
        ['Sequilho de coco demo 200g',      58, 27,  284.20],
        ['Biscoito de chocolate demo 250g', 51, 24,  270.30],
        ['Broa de milho demo 300g',         44, 22,  215.60],
        ['Biscoito integral demo 200g',     39, 18,  167.70],
        ['Rosquinha de leite demo 400g',    33, 17,  148.50],
        ['Biscoito de canela demo 200g',    27, 14,  105.30],
        ['Biscoito sortido demo 80g',       22, 12,   54.00]
      ]],
      ['Snacks', 108, [
        ['Palito sabor bacon demo 140g',   142, 49,  667.40],
        ['Salgadinho de queijo demo 50g',  310, 71,  620.00],
        ['Salgadinho de milho demo 90g',   128, 44,  396.80],
        ['Mix de salgados demo 300g',       28, 17,  392.00],
        ['Palito sabor queijo demo 140g',   68, 30,  319.60],
        ['Batata palha demo 120g',          45, 26,  310.50],
        ['Torresmo crocante demo 80g',      22, 13,  240.70],
        ['Pipoca doce demo 100g',           40, 21,  180.00],
        ['Salgadinho de bacon demo 50g',    86, 34,  172.00],
        ['Salgadinho de cebola demo 90g',   36, 19,  111.60]
      ]],
      ['Amendoins', 52, [
        ['Amendoim crocante demo 300g',         96, 38, 566.40],
        ['Amendoim japonês demo 200g',          88, 29, 334.40],
        ['Amendoim torrado salgado demo 150g',  64, 22, 224.00],
        ['Amendoim doce demo 150g',             42, 16, 151.20],
        ['Pasta de amendoim demo 380g',         28, 11, 114.40]
      ]],
      ['Diversos', 44, [
        ['Torrone demo 90g',           48, 21, 331.20],
        ['Kit presente demo',           2,  2, 178.00],
        ['Chocolate ao leite demo 80g',14,  9, 121.80],
        ['Paçoca rolha demo 20g',      24, 11, 110.40],
        ['Bombom sortido demo 100g',   11,  7, 104.50],
        ['Café torrado demo 500g',      4,  4,  99.60],
        ['Geleia de fruta demo 250g',   5,  4,  72.50],
        ['Bala de goma demo 30g',      22, 10,  46.20],
        ['Mandolate demo 40g',         10,  6,  46.00],
        ['Barra de cereal demo 25g',   18,  9,  45.00],
        ['Flocos de arroz demo 100g',   7,  5,  30.80],
        ['Sacola de presente demo',     8,  8,  28.00]
      ]],
      ['Alfajores', 37, [
        ['Alfajor de doce de leite demo 50g',    118, 31, 472.00],
        ['Caixa de alfajores demo 6 un',          12,  8, 372.30],
        ['Alfajor de chocolate branco demo 50g',  34, 12, 136.00]
      ]],
      ['Massas', 9, [
        ['Massa caseira demo 400g', 38, 9, 245.50]
      ]]
    ]
  };

  var ABAS=[['produtos','Produtos'],['categorias','Categorias e pagamento'],['pico','Pico de venda']];
  /* as ordens da tabela de produtos (engrenagem): [chave, nome no menu] */
  var ORDENS=[['val','Valor'],['und','Unidades'],['cup','Cupons']];
  /* os formatos da aba Pico de venda: [chave, nome no seletor, ícone] */
  var FORMATOS=[['mapa','Mapa','ti-layout-grid'],['barras','Barras','ti-chart-bar']];

  /* estado só de memória: a aba, a ordem dos produtos, a engrenagem aberta ou fechada, as
     categorias recolhidas (pelo nome), o que está escrito na busca, o formato do pico de venda
     (`pico`), o período comparado (`cmp` = id dele; vazio = sem comparação) e o menu da
     comparação aberto ou fechado */
  var S={ aba:'produtos', ordem:'val', eng:false, fechadas:{}, busca:'', pico:'mapa', cmp:'', cmpAberto:false };

  function esc(s){ return String(s==null?'':s).replace(/[&<>"']/g,function(c){ return ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]; }); }
  function soma(a){ var s=0; for(var i=0;i<a.length;i++) s+=(+a[i]||0); return s; }
  function n0(v){ return Math.round(v).toLocaleString('pt-BR'); }
  function n1(v){ return (+v||0).toLocaleString('pt-BR',{minimumFractionDigits:1, maximumFractionDigits:1}); }
  function n2(v){ return (+v||0).toLocaleString('pt-BR',{minimumFractionDigits:2, maximumFractionDigits:2}); }
  function brl(v){ return 'R$ '+n2(v); }
  function pc(v,t){ return t>0 ? n1(v/t*100)+'%' : '—'; }
  function larg(v,t){ return (t>0 ? Math.max(0, Math.min(v/t*100, 100)) : 0).toFixed(1)+'%'; }
  function cupons(n){ return n0(n)+(n===1?' cupom':' cupons'); }
  function produtos(n){ return n0(n)+(n===1?' produto':' produtos'); }
  /* texto de dica do mouse, pronto para o atributo title (quebra de linha = &#10;) */
  function attr(t){ return esc(t).replace(/\n/g,'&#10;'); }
  /* para a busca: minúsculas e sem acento ("pacoca" acha "Paçoca") */
  function plano(s){ return String(s==null?'':s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,''); }
  function termo(){ return plano(S.busca).trim(); }

  /* Tudo o que a tela mostra sai daqui. O dado não muda com a tela aberta: calcula uma vez. */
  var DADOS=null;
  function dados(){
    if(DADOS) return DADOS;
    var L=LOJA;
    var dias=L.dias.map(function(d){ return { nome:d[0], data:d[1], horas:d[2], cup:soma(d[2]), val:d[3], und:d[4] }; });
    var T={ val:soma(dias.map(function(d){ return d.val; })),
            cup:soma(dias.map(function(d){ return d.cup; })),
            und:soma(dias.map(function(d){ return d.und; })) };
    var horaTot=L.horas.map(function(_, i){ return soma(dias.map(function(d){ return d.horas[i]; })); });
    var maxCel=0;
    dias.forEach(function(d){ d.horas.forEach(function(v){ if(v>maxCel) maxCel=v; }); });
    var cats=L.categorias.map(function(c, i){
      var prods=c[2].map(function(p){ return { nome:p[0], und:p[1], cup:p[2], val:p[3], cat:c[0] }; });
      return { i:i, nome:c[0], cup:c[1], prods:prods,
               und:soma(prods.map(function(p){ return p.und; })),
               val:soma(prods.map(function(p){ return p.val; })) };
    });
    var pags=L.pagamentos.map(function(p){ return { nome:p[0], cup:p[1], val:p[2] }; });
    /* itens diferentes por cupom: cada produto conta uma vez em cada cupom em que apareceu —
       a soma dos cupons de todos os produtos, dividida pelos cupons do período */
    var linhas=soma(cats.map(function(c){ return soma(c.prods.map(function(p){ return p.cup; })); }));
    DADOS={ T:T, dias:dias, horaTot:horaTot, maxCel:maxCel, cats:cats, pags:pags,
            nProd:soma(cats.map(function(c){ return c.prods.length; })),
            itensDif: T.cup>0 ? linhas/T.cup : 0 };
    return DADOS;
  }
  /* PERÍODOS do formato Barras. Cada um: { id, tipo:'semana'|'mes', nome, curto, dia:[cupons
     por dia da semana], hora:[cupons por hora], cup, abertos:dias com a loja aberta }.
     semA / mesA = a semana da tela e o mês dela (as BASES); sems / meses = com quem comparar. */
  var PERS=null;
  function periodos(){
    if(PERS) return PERS;
    var L=LOJA, D=dados();
    var mk=function(id, tipo, nome, dia, hora, abertos){
      return { id:id, tipo:tipo, nome:nome, curto:String(nome).replace(/^Semana\s+/i, ''),
               dia:dia, hora:hora, cup:soma(dia),
               abertos: abertos!=null ? abertos : dia.filter(function(v){ return v>0; }).length };
    };
    var semA=mk('sem0', 'semana', L.periodo, D.dias.map(function(d){ return d.cup; }), D.horaTot.slice());
    var sems=(L.semanas||[]).map(function(s, i){ return mk('sem'+(i+1), 'semana', s[0], s[1], s[2]); });
    /* o mês da tela = a semana da tela + as outras semanas + os dias avulsos */
    var partes=[semA].concat(sems).concat((L.avulsos||[]).map(function(a){ return mk('', '', a[0], a[1], a[2]); }));
    var col=function(k, n){
      var r=[], i;
      for(i=0;i<n;i++) r.push(soma(partes.map(function(p){ return p[k][i]; })));
      return r;
    };
    var mesA=mk('mes0', 'mes', L.mesNome, col('dia', D.dias.length), col('hora', L.horas.length),
                soma(partes.map(function(p){ return p.abertos; })));
    var meses=(L.meses||[]).map(function(m, i){ return mk('mes'+(i+1), 'mes', m[0], m[2], m[3], m[1]); });
    PERS={ semA:semA, sems:sems, mesA:mesA, meses:meses };
    return PERS;
  }
  /* o par que está na tela: A = a base, B = o comparado (null = sem comparação). Escolher um
     MÊS troca a base para o mês da tela: semana só se compara com semana, mês com mês. */
  function par(){
    var P=periodos(), i;
    for(i=0;i<P.sems.length;i++) if(P.sems[i].id===S.cmp) return { A:P.semA, B:P.sems[i] };
    for(i=0;i<P.meses.length;i++) if(P.meses[i].id===S.cmp) return { A:P.mesA, B:P.meses[i] };
    return { A:P.semA, B:null };
  }
  function formato(){ return S.pico==='barras' ? 'barras' : 'mapa'; }
  /* a diferença de A para B, com sinal: "+13 (+5,9%)" · "−52 (−5,2%)" · "igual" */
  function difTxt(a, b){
    var d=a-b, s=d>0 ? '+' : '−';
    if(d===0) return 'igual';
    return s+n0(Math.abs(d))+(b>0 ? ' ('+s+n1(Math.abs(d)/b*100)+'%)' : '');
  }
  /* maior primeiro pela medida escolhida; empate → maior valor, depois o nome */
  function cmp(k){
    return function(a, b){ return (b[k]-a[k]) || (b.val-a.val) || a.nome.localeCompare(b.nome, 'pt-BR'); };
  }
  function ordem(){ return ORDENS.some(function(o){ return o[0]===S.ordem; }) ? S.ordem : 'val'; }
  /* os produtos que batem com a busca (no nome do produto OU no da categoria) */
  function achados(D){
    var t=termo(), r=[];
    if(!t) return r;
    D.cats.forEach(function(c){
      var catBate=plano(c.nome).indexOf(t)>=0;
      c.prods.forEach(function(p){ if(catBate || plano(p.nome).indexOf(t)>=0) r.push(p); });
    });
    return r.sort(cmp(ordem()));
  }

  /* ── 1 · os seis cartões do período (sempre à vista, em qualquer aba) ───────────────────── */
  function kpisHTML(D){
    var T=D.T;
    var k=[
      ['Valor vendido',    brl(T.val),                      brl(LOJA.ano)+' no ano'],
      ['Cupons',           n0(T.cup),                       n0(D.dias.length>0 ? T.cup/D.dias.length : 0)+' por dia'],
      ['Unidades',         n0(T.und),                       (T.cup>0 ? n1(T.und/T.cup) : '—')+' por cupom'],
      ['Ticket médio',     brl(T.cup>0 ? T.val/T.cup : 0),  'por cupom'],
      ['Itens diferentes', T.cup>0 ? n1(D.itensDif) : '—',  'por cupom'],
      ['Maior compra',     brl(LOJA.maior),                 'em um cupom']
    ];
    return '<div class="ljf-kpis">'+k.map(function(x){
      /* `--nc` = quantos caracteres o número tem: o CSS encolhe a letra se ele não couber */
      return '<div class="ljf-folha ljf-kpi"><div class="ljf-k-r">'+x[0]+'</div>'
        +'<div class="ljf-k-v" style="--nc:'+x[1].length+'">'+x[1]+'</div><div class="ljf-k-s">'+x[2]+'</div></div>';
    }).join('')+'</div>';
  }

  /* ── 2 · as abas. À direita, só na aba Produtos e fora da busca: "Recolher todas"; só na aba
        Pico de venda: o seletor de formato (Mapa | Barras). ─────────────────────────────────── */
  function abasHTML(D, nAchados){
    var buscando=!!termo();
    var h='<div class="ljf-folha ljf-abas"><div class="ljf-tabs" role="tablist" aria-label="Visões da loja">';
    ABAS.forEach(function(a){
      var on=a[0]===S.aba;
      var n=a[0]==='produtos'
        ? '<span class="ljf-n">'+(buscando ? n0(nAchados)+' de '+n0(D.nProd) : n0(D.nProd))+'</span>' : '';
      h+='<button type="button" class="ljf-tab" role="tab" id="ljf-tab-'+a[0]+'" aria-controls="ljf-painel"'
        +' aria-selected="'+(on?'true':'false')+'" tabindex="'+(on?'0':'-1')+'" data-aba="'+a[0]+'">'+a[1]+n+'</button>';
    });
    h+='</div>';
    if(S.aba==='produtos' && !buscando){
      var todas=D.cats.every(function(c){ return !!S.fechadas[c.nome]; });
      h+='<button type="button" class="ljf-bt ljf-rec" data-rec>'+(todas?'Abrir todas':'Recolher todas')+'</button>';
    }
    if(S.aba==='pico'){
      var f=formato();
      h+='<div class="ljf-seg" role="group" aria-label="Formato do pico de venda">'
        +FORMATOS.map(function(x){
          return '<button type="button" class="ljf-seg-b" data-pico="'+x[0]+'" aria-pressed="'+(x[0]===f?'true':'false')+'">'
            +'<i class="ti '+x[2]+'" aria-hidden="true"></i>'+x[1]+'</button>';
        }).join('')+'</div>';
    }
    return h+'</div>';
  }

  /* ── 3 · aba PRODUTOS: uma tabela com as colunas agrupadas (Quantidade · Cupons · Valor).
        `.s` = a 1ª coluna de cada grupo (leva o fio vertical). "Und/cupom" é o que o BI chama
        de "Ticket M.": quantidade ÷ cupons. A coluna da ordem escolhida leva aria-sort (e a
        seta, no CSS). ─────────────────────────────────────────────────────────────────────── */
  function numsHTML(o, T){
    return '<td class="s">'+n0(o.und)+'</td><td class="pc">'+pc(o.und, T.und)+'</td>'
      +'<td class="s">'+n0(o.cup)+'</td><td class="pc">'+pc(o.cup, T.cup)+'</td>'
      +'<td>'+(o.cup>0 ? n1(o.und/o.cup) : '—')+'</td>'
      +'<td class="s">'+n2(o.val)+'</td><td class="pc">'+pc(o.val, T.val)+'</td>';
  }
  function cabProdHTML(buscando){
    var o=ordem();
    var s=function(k){ return o===k ? ' aria-sort="descending"' : ''; };
    return '<caption class="ljf-oculto">Produtos vendidos na loja de fábrica, por categoria</caption>'
      +'<colgroup><col><col class="c-n"><col class="c-p"><col class="c-n"><col class="c-p"><col class="c-u"><col class="c-v"><col class="c-pf"></colgroup>'
      +'<thead><tr class="g"><th scope="col" rowspan="2" class="e">'+(buscando?'Produto':'Categoria / produto')+'</th>'
      +'<th scope="colgroup" colspan="2" class="s">Quantidade</th>'
      +'<th scope="colgroup" colspan="3" class="s" title="'+attr('Um cupom pode levar mais de um produto:\na soma dos % passa de 100.')+'">Cupons</th>'
      +'<th scope="colgroup" colspan="2" class="s">Valor</th></tr>'
      +'<tr class="c"><th scope="col" class="s"'+s('und')+'>Und</th><th scope="col">%</th>'
      +'<th scope="col" class="s"'+s('cup')+'>Nº</th><th scope="col">%</th>'
      +'<th scope="col" title="Unidades por cupom (quantidade ÷ cupons)">Und/cupom</th>'
      +'<th scope="col" class="s"'+s('val')+'>R$</th><th scope="col">%</th></tr></thead>';
  }
  function produtosHTML(D, lista){
    var T=D.T, t=termo(), k=cmp(ordem());
    var h='<section class="ljf-folha"><div class="ljf-rolo"><table class="ljf-tbl">'+cabProdHTML(!!t)+'<tbody>';
    if(t){
      /* buscando: só os produtos que batem, numa lista corrida (sem categoria nem total) */
      if(!lista.length){
        return '<section class="ljf-folha ljf-vazio">Nenhum produto com “'+esc(S.busca.trim())+'”.</section>';
      }
      lista.forEach(function(p){
        h+='<tr><th scope="row" class="e b" title="'+attr(p.nome+'\n'+p.cat)+'">'+esc(p.nome)
          +'<span class="ljf-p-c">'+esc(p.cat)+'</span></th>'+numsHTML(p, T)+'</tr>';
      });
      return h+'</tbody></table></div></section>';
    }
    D.cats.slice().sort(k).forEach(function(c){
      var aberta=!S.fechadas[c.nome];
      h+='<tr class="grp"><th scope="row" class="e"><button type="button" class="ljf-g" data-gi="'+c.i+'" aria-expanded="'+(aberta?'true':'false')+'">'
        +'<i class="ti ti-chevron-'+(aberta?'down':'right')+'" aria-hidden="true"></i><span>'+esc(c.nome)+'</span>'
        +'<small>'+produtos(c.prods.length)+'</small></button></th>'+numsHTML(c, T)+'</tr>';
      if(!aberta) return;
      c.prods.slice().sort(k).forEach(function(p){
        h+='<tr><th scope="row" class="e p" title="'+attr(p.nome)+'">'+esc(p.nome)+'</th>'+numsHTML(p, T)+'</tr>';
      });
    });
    h+='</tbody><tfoot><tr class="tot"><th scope="row" class="e">Total</th>'+numsHTML(T, T)+'</tr></tfoot>';
    return h+'</table></div></section>';
  }

  /* ── 4 · aba CATEGORIAS E PAGAMENTO: os dois blocos lado a lado. A barra dos dois é a fatia
        dos CUPONS; o valor em R$ vai escrito. Nas categorias a soma passa de 100% (um cupom
        leva mais de uma categoria); no pagamento fecha em 100%. ────────────────────────────── */
  function barra(v, t){ return '<span class="ljf-bar" aria-hidden="true"><i style="width:'+larg(v, t)+'"></i></span>'; }
  function catsHTML(D){
    var T=D.T;
    var h='<section class="ljf-folha ljf-bloco ljf-cats"><div class="ljf-b-cab"><h3 class="ljf-tit">Categorias</h3>'
      +'<span class="ljf-leg">barra = cupons com a categoria</span></div><div role="list">';
    D.cats.slice().sort(cmp('cup')).forEach(function(c){
      var dica=c.nome+'\n'+cupons(c.cup)+' de '+n0(T.cup)+' ('+pc(c.cup, T.cup)+')\n'+n0(c.und)+' unidades\n'
        +brl(c.val)+' ('+pc(c.val, T.val)+' do valor)\n'+produtos(c.prods.length);
      h+='<div class="ljf-c" role="listitem" title="'+attr(dica)+'"><div class="ljf-c-n">'+esc(c.nome)+'</div>'
        +barra(c.cup, T.cup)
        +'<div class="ljf-c-q"><b>'+n0(c.cup)+'</b> '+(c.cup===1?'cupom':'cupons')+' · '+pc(c.cup, T.cup)+'</div>'
        +'<div class="ljf-c-v">'+brl(c.val)+'</div></div>';
    });
    return h+'</div></section>';
  }
  function pagsHTML(D){
    var T=D.T;
    var h='<section class="ljf-folha ljf-bloco"><div class="ljf-b-cab"><h3 class="ljf-tit">Forma de pagamento</h3></div><div role="list">';
    D.pags.slice().sort(cmp('cup')).forEach(function(p){
      var dica=p.nome+'\n'+cupons(p.cup)+' de '+n0(T.cup)+' ('+pc(p.cup, T.cup)+')\n'
        +brl(p.val)+' ('+pc(p.val, T.val)+' do valor)'+(p.cup>0 ? '\nTicket médio: '+brl(p.val/p.cup) : '');
      h+='<div class="ljf-p" role="listitem" title="'+attr(dica)+'"><div class="ljf-p-l"><span class="ljf-c-n">'+esc(p.nome)+'</span>'
        +'<span class="ljf-c-v">'+brl(p.val)+'</span></div>'+barra(p.cup, T.cup)
        +'<div class="ljf-c-q"><b>'+n0(p.cup)+'</b> '+(p.cup===1?'cupom':'cupons')+' · '+pc(p.cup, T.cup)+'</div></div>';
    });
    return h+'</div></section>';
  }

  /* ── 5 · aba PICO DE VENDA, em dois formatos (o seletor fica ao lado das abas):
        MAPA   — a grade de dia × hora da semana da tela;
        BARRAS — cupons por dia da semana e cupons por hora, com comparação de períodos. ────── */
  function picoHTML(D){ return formato()==='barras' ? barrasHTML(D) : mapaHTML(D); }

  /* ── 5a · formato MAPA: dia × hora. Cada casa leva o NÚMERO de cupons e um de
        cinco tons (q1..q5, do mais claro ao mais forte); casa sem venda fica vazia (q0). O tom
        é a fatia do maior valor do mapa. O pico do dia e o da hora levam a palavra "pico" — o
        tom sozinho não diz nada a quem não distingue as cores. ─────────────────────────────── */
  function tom(v, max){ return (v>0 && max>0) ? Math.min(5, Math.max(1, Math.ceil(v/max*5))) : 0; }
  function mapaHTML(D){
    var L=LOJA, T=D.T;
    var maxDia=Math.max.apply(null, D.dias.map(function(d){ return d.cup; }).concat([0]));
    var maxHora=Math.max.apply(null, D.horaTot.concat([0]));
    var PICO='<span class="ljf-pico">pico</span>';
    var h='<section class="ljf-folha ljf-bloco ljf-pk"><div class="ljf-b-cab"><h3 class="ljf-tit">Cupons por dia e hora</h3>'
      +'<span class="ljf-leg" aria-hidden="true">menos<span class="ljf-esc"><i class="q1"></i><i class="q2"></i><i class="q3"></i><i class="q4"></i><i class="q5"></i></span>mais</span></div>'
      /* `--nd` = quantos caracteres tem o maior total: a coluna do número cresce com ele */
      +'<div class="ljf-rolo"><table class="ljf-mapa" style="--nd:'+n0(T.cup).length+'"><caption class="ljf-oculto">Número de cupons por dia da semana e por hora</caption>'
      +'<colgroup><col class="c-d">'+L.horas.map(function(){ return '<col>'; }).join('')+'<col class="c-t"></colgroup>'
      +'<thead><tr><td></td>'+L.horas.map(function(x){ return '<th scope="col">'+esc(x)+'</th>'; }).join('')
      +'<th scope="col" class="t">Total do dia</th></tr></thead><tbody>';
    D.dias.forEach(function(d){
      var pico=maxDia>0 && d.cup===maxDia;
      h+='<tr><th scope="row">'+esc(d.nome)+' <small>'+esc(d.data)+'</small></th>';
      d.horas.forEach(function(v, i){
        h+='<td class="q q'+tom(v, D.maxCel)+'" title="'+attr(d.nome+' '+d.data+' · '+L.horas[i]+'\n'+(v>0 ? cupons(v) : 'Sem venda'))+'">'
          +(v>0 ? n0(v) : '<span class="ljf-oculto">0</span>')+'</td>';
      });
      var dica=d.nome+' '+d.data+'\n'+cupons(d.cup)+(pico?' (dia de pico)':'')+'\n'+brl(d.val)+'\n'+n0(d.und)+' unidades'
        +(d.cup>0 ? '\nTicket médio: '+brl(d.val/d.cup) : '');
      h+='<td class="t" title="'+attr(dica)+'"><span class="ljf-td">'+barra(d.cup, maxDia)+'<b>'+n0(d.cup)+'</b>'+(pico?PICO:'<span></span>')+'</span></td></tr>';
    });
    h+='</tbody><tfoot><tr><th scope="row">Total da hora</th>';
    D.horaTot.forEach(function(v, i){
      var pico=maxHora>0 && v===maxHora;
      h+='<td title="'+attr(L.horas[i]+'\n'+(v>0 ? cupons(v)+' na semana'+(pico?' (hora de pico)':'') : 'Sem venda'))+'">'
        +(v>0 ? '<b>'+n0(v)+'</b>' : '<span aria-hidden="true">–</span><span class="ljf-oculto">0</span>')+(pico?PICO:'')+'</td>';
    });
    h+='<td class="t"><span class="ljf-td"><span></span><b>'+n0(T.cup)+'</b><span></span></span></td></tr></tfoot></table></div></section>';
    return h;
  }

  /* ── 5b · formato BARRAS: UMA folha com dois gráficos — à esquerda os cupons por dia da
        semana (barras deitadas), à direita os cupons por hora (colunas). Todo valor vai
        escrito na ponta da barra; o pico leva a palavra "pico" (e, sem comparação, é a única
        barra de azul cheio).
        COMPARANDO: cada dia e cada hora ganham DUAS barras — A (a base, azul cheio) e B (o
        período comparado, cinza com contorno) — na MESMA escala, e a folha ganha uma linha de
        legenda com o total de cada período e a diferença. O "pico" marca o pico de A.
        A largura/altura de cada barra vem de `--f` (fatia do maior valor, 0 a 1): o CSS
        desconta o espaço do número para a maior barra não empurrar o texto para fora. ──────── */
  function cmpHTML(X){
    var P=periodos(), A=X.A, B=X.B, atual=B ? B.id : '';
    var it=function(id, nome, falado){
      var on=id===atual;
      return '<button type="button" role="menuitemradio" aria-checked="'+(on?'true':'false')+'" data-cmp-id="'+id+'"'
        +(falado ? ' aria-label="'+attr(falado)+'"' : '')+'>'
        +'<span>'+esc(nome)+'</span>'+(on?'<i class="ti ti-check" aria-hidden="true"></i>':'')+'</button>';
    };
    var grupo=function(base, lista){
      if(!lista.length) return '';
      return '<div class="ljf-menu-t" aria-hidden="true">'+esc(base.nome)+' com</div>'
        +lista.map(function(p){ return it(p.id, p.nome, base.nome+' com '+p.nome); }).join('');
    };
    var h='<span class="ljf-cmp"><button type="button" class="ljf-bt ljf-cmpb" data-cmp aria-haspopup="menu"'
      +' aria-expanded="'+(S.cmpAberto?'true':'false')+'"'
      +(B ? ' aria-label="'+attr('Comparando '+A.nome+' com '+B.nome+'. Trocar a comparação')+'"' : '')+'>'
      +'<i class="ti ti-arrows-left-right" aria-hidden="true"></i>'
      +'<span>'+(B ? esc(A.curto)+' × '+esc(B.curto) : 'Comparar períodos')+'</span>'
      +'<i class="ti ti-chevron-down" aria-hidden="true"></i></button>';
    if(S.cmpAberto){
      h+='<div class="ljf-menu" role="menu" aria-label="Comparar períodos">'+it('', 'Não comparar')
        +grupo(P.semA, P.sems)+grupo(P.mesA, P.meses)+'</div>';
    }
    return h+'</span>';
  }
  function barrasHTML(D){
    var L=LOJA, X=par(), A=X.A, B=X.B;
    var teto=function(k){ return Math.max.apply(null, A[k].concat(B ? B[k] : []).concat([0])); };
    var maxDia=teto('dia'), maxHora=teto('hora');
    var picoDia=Math.max.apply(null, A.dia.concat([0])), picoHora=Math.max.apply(null, A.hora.concat([0]));
    var PICO='<span class="ljf-pico">pico</span>';
    var fr=function(v, max){ return (max>0 ? Math.max(0, Math.min(v/max, 1)) : 0).toFixed(4); };
    /* comparando, cada número leva (só para leitor de tela) o nome do período dele */
    var de=function(p){ return B ? '<span class="ljf-oculto">'+esc(p.curto)+': </span>' : ''; };
    var fio=function(v, max){ return v>0 ? '<i style="--f:'+fr(v, max)+'" aria-hidden="true"></i>' : ''; };
    var dicaCmp=function(rot, a, b){
      return rot+'\n'+A.nome+': '+cupons(a)+'\n'+B.nome+': '+cupons(b)+'\nDiferença: '+difTxt(a, b);
    };

    var hDia='';
    D.dias.forEach(function(d, i){
      var a=A.dia[i], b=B ? B.dia[i] : 0, pk=picoDia>0 && a===picoDia;
      var dica=B ? dicaCmp(d.nome, a, b)
        : d.nome+' '+d.data+'\n'+cupons(d.cup)+(pk?' (dia de pico)':'')+'\n'+brl(d.val)+'\n'+n0(d.und)+' unidades'
          +(d.cup>0 ? '\nTicket médio: '+brl(d.val/d.cup) : '');
      hDia+='<div class="ljf-hb-r'+(pk?' pk':'')+'" role="listitem" title="'+attr(dica)+'">'
        +'<div class="ljf-hb-n">'+esc(d.nome)+(B ? '' : ' <small>'+esc(d.data)+'</small>')+'</div>'
        +'<div class="ljf-hb-bs">'
          +'<div class="ljf-hb-l a">'+fio(a, maxDia)+'<b>'+de(A)+n0(a)+'</b>'+(pk?PICO:'')+'</div>'
          +(B ? '<div class="ljf-hb-l b">'+fio(b, maxDia)+'<b>'+de(B)+n0(b)+'</b></div>' : '')
        +'</div></div>';
    });

    var hHora='';
    L.horas.forEach(function(x, i){
      var a=A.hora[i], b=B ? B.hora[i] : 0, pk=picoHora>0 && a===picoHora, vazio=!(a>0) && !(b>0);
      /* sem comparação a base é sempre a semana da tela (o mês só entra como base comparando) */
      var dica=vazio ? x+'\nSem venda'
        : (B ? dicaCmp(x, a, b) : x+'\n'+cupons(a)+' na semana'+(pk?' (hora de pico)':''));
      /* hora sem venda nos dois períodos: a coluna fica vazia (o zero vai só para leitor de tela) */
      var col=function(v, cls, p){
        return '<div class="ljf-vb-s '+cls+'">'
          +(vazio ? '<span class="ljf-oculto">'+de(p).replace(/<[^>]+>/g, '')+'0</span>' : '<b>'+de(p)+n0(v)+'</b>')
          +fio(v, maxHora)+'</div>';
      };
      hHora+='<div class="ljf-vb-c'+(pk?' pk':'')+'" role="listitem" title="'+attr(dica)+'">'
        +'<div class="ljf-vb-p">'+col(a, 'a', A)+(B ? col(b, 'b', B) : '')+'</div>'
        +'<div class="ljf-vb-x">'+esc(x)+'</div>'+(pk?PICO:'')+'</div>';
    });

    var leg='';
    if(B){
      /* meses têm números diferentes de dias abertos: a legenda diz quantos, e a dica dá a média */
      var comDias=A.tipo==='mes' || A.abertos!==B.abertos;
      var item=function(p, cls){
        var dica=p.nome+'\n'+cupons(p.cup)+' em '+p.abertos+(p.abertos===1?' dia aberto':' dias abertos')
          +(p.abertos>0 ? '\n'+n1(p.cup/p.abertos)+' cupons por dia' : '');
        return '<span class="ljf-lg-i" title="'+attr(dica)+'"><i class="ljf-sw '+cls+'" aria-hidden="true"></i><b>'+esc(p.nome)+'</b>'
          +'<span>'+cupons(p.cup)+(comDias ? ' em '+p.abertos+(p.abertos===1?' dia':' dias') : '')+'</span></span>';
      };
      leg='<div class="ljf-lg">'+item(A, 'a')+item(B, 'b')
        +'<span class="ljf-lg-d">Diferença: <b>'+difTxt(A.cup, B.cup)+'</b></span></div>';
    }

    return '<section class="ljf-folha ljf-bloco ljf-bz'+(B?' cmp':'')+'">'
      +'<div class="ljf-b-cab"><h3 class="ljf-tit">Cupons por dia da semana e por hora</h3>'+cmpHTML(X)+'</div>'
      +leg
      +'<div class="ljf-bz-g">'
        /* `--nd` = quantos caracteres tem o maior número de cada gráfico: o CSS reserva o
           espaço dele (na barra deitada) e alarga as colunas (no gráfico por hora) */
        +'<div class="ljf-bz-c"><h4 class="ljf-bz-t">Por dia da semana</h4><div role="list" style="--nd:'+n0(maxDia).length+'">'+hDia+'</div></div>'
        +'<div class="ljf-bz-c"><h4 class="ljf-bz-t">Por hora</h4><div class="ljf-rolo"><div class="ljf-vb" role="list" style="--n:'+L.horas.length+';--nd:'+n0(maxHora).length+'">'+hHora+'</div></div></div>'
      +'</div></section>';
  }

  /* o MEIO da tela: as abas + o painel da aba escolhida. É o pedaço que se redesenha sozinho
     (busca, troca de aba, abrir/recolher categoria) — o cabeçalho fica como está, e a busca
     não perde o cursor enquanto se digita. */
  function meioHTML(D){
    var lista=achados(D), corpo;
    var barras=S.aba==='pico' && formato()==='barras';
    /* o menu da comparação só existe no formato Barras: saindo dele, começa fechado na volta */
    if(!barras) S.cmpAberto=false;
    if(S.aba==='categorias') corpo='<div class="ljf-duo">'+catsHTML(D)+pagsHTML(D)+'</div>';
    else if(S.aba==='pico') corpo=picoHTML(D);
    else corpo=produtosHTML(D, lista);
    /* o painel só entra na ordem do Tab quando não tem nada clicável dentro */
    var foco=(S.aba==='produtos' || barras) ? '' : ' tabindex="0"';
    return abasHTML(D, lista.length)
      +'<div class="ljf-painel" id="ljf-painel" role="tabpanel" aria-labelledby="ljf-tab-'+S.aba+'"'+foco+'>'+corpo+'</div>';
  }

  /* cabeçalho: a busca de produto · a etiqueta do período (não é botão: os cartões e as abas
     são sempre desta semana) · a ENGRENAGEM, que guarda a ordem da tabela de produtos. O menu
     dela não vem daqui: entra e sai pelo pintarEng(), sem refazer o cabeçalho. */
  function acaoHTML(){
    return '<label class="ljf-busca"><i class="ti ti-search" aria-hidden="true"></i>'
      // a classe no <input> não é enfeite: o HUB dá 40px de altura a todo input SEM classe
      +'<input type="search" class="ljf-b-in" data-busca placeholder="Buscar produto" aria-label="Buscar produto" autocomplete="off" value="'+esc(S.busca)+'"></label>'
      +'<span class="ljf-chip">'+esc(LOJA.periodo)+'</span>'
      +'<span class="ljf-eng"><button type="button" class="ljf-bt ljf-engb" data-eng aria-haspopup="menu"'
      +' aria-expanded="false" aria-label="Opções da tabela de produtos" title="Opções da tabela de produtos">'
      +'<i class="ti ti-settings" aria-hidden="true"></i></button></span>';
  }
  function engMenuHTML(){
    var o=ordem();
    return '<div class="ljf-menu" role="menu" aria-label="Ordenar produtos por"><div class="ljf-menu-t" aria-hidden="true">Ordenar produtos por</div>'
      +ORDENS.map(function(x){
        var on=x[0]===o;
        return '<button type="button" role="menuitemradio" aria-checked="'+(on?'true':'false')+'" data-ordem="'+x[0]+'">'
          +'<span>'+x[1]+'</span>'+(on?'<i class="ti ti-check" aria-hidden="true"></i>':'')+'</button>';
      }).join('')+'</div>';
  }

  var MAIN=null;
  /* Um menu abre para a esquerda do botão dele (`right:0`). Se com isso ele sair pela esquerda
     da tela — o botão "Comparar períodos" desce para a esquerda quando a folha é estreita —,
     passa a abrir para a direita (classe `esq`, no CSS). */
  function encaixarMenu(m){
    var raiz=m && MAIN && MAIN.querySelector('.ljf');
    if(!raiz) return;
    if(m.getBoundingClientRect().left<raiz.getBoundingClientRect().left) m.classList.add('esq');
  }
  /* redesenha só o meio e devolve o foco (sem rolar a página) */
  function pintarMeio(foco){
    var m=MAIN && MAIN.querySelector('[data-ljf-meio]');
    if(!m) return;
    m.innerHTML=meioHTML(dados());
    ligarMeio(m);
    encaixarMenu(m.querySelector('.ljf-cmp .ljf-menu'));
    var f=foco && m.querySelector(foco);
    if(f){ try{ f.focus({ preventScroll:true }); }catch(e){ f.focus(); } }
  }
  /* A ENGRENAGEM abre e fecha sem refazer o cabeçalho: só o menu dela entra e sai. Até o
     hub-loja2 a tela inteira era redesenhada, e a busca (que mora no mesmo cabeçalho) nascia de
     novo — com a engrenagem aberta, o clique na busca fechava o menu e era jogado fora. */
  function pintarEng(foco){
    var e=MAIN && MAIN.querySelector('.ljf-eng'), b=e && e.querySelector('[data-eng]');
    if(!b) return;
    var m=e.querySelector('.ljf-menu');
    if(m) e.removeChild(m);
    b.setAttribute('aria-expanded', S.eng?'true':'false');
    if(S.eng){
      b.insertAdjacentHTML('afterend', engMenuHTML());
      ligarEng(e);
      encaixarMenu(e.querySelector('.ljf-menu'));
    }
    var f=foco && MAIN.querySelector(foco);
    if(f) f.focus();
  }
  function irAba(a, foco){
    if(!ABAS.some(function(x){ return x[0]===a; })) return;
    S.aba=a; S.cmpAberto=false;
    pintarMeio(foco ? '#ljf-tab-'+a : null);
  }
  /* setas ↑ ↓ (e Home/End) andam pelas opções de um menu (o da engrenagem e o da comparação) */
  function teclasMenu(m){
    m.onkeydown=function(e){
      var its=[].slice.call(m.querySelectorAll('button')), i=its.indexOf(document.activeElement);
      var para=({ ArrowDown:i+1, ArrowUp:i-1, Home:0, End:its.length-1 })[e.key];
      if(para==null) return;
      e.preventDefault();
      its[(para+its.length)%its.length].focus();
    };
  }
  function ligarMeio(m){
    var q=function(s){ return m.querySelectorAll(s); };
    q('[data-aba]').forEach(function(b){
      b.onclick=function(){ irAba(b.getAttribute('data-aba'), true); };
      /* setas ← → (e Home/End) trocam de aba, como manda o padrão de abas */
      b.onkeydown=function(e){
        var i=ABAS.map(function(x){ return x[0]; }).indexOf(S.aba);
        var para=({ ArrowRight:i+1, ArrowLeft:i-1, Home:0, End:ABAS.length-1 })[e.key];
        if(para==null) return;
        e.preventDefault();
        irAba(ABAS[(para+ABAS.length)%ABAS.length][0], true);
      };
    });
    q('[data-rec]').forEach(function(b){ b.onclick=function(){
      var D=dados(), todas=D.cats.every(function(c){ return !!S.fechadas[c.nome]; });
      S.fechadas={};
      if(!todas) D.cats.forEach(function(c){ S.fechadas[c.nome]=true; });
      pintarMeio('[data-rec]');
    }; });
    q('[data-gi]').forEach(function(b){ b.onclick=function(){
      var gi=b.getAttribute('data-gi'), c=dados().cats[+gi];
      if(!c) return;
      if(S.fechadas[c.nome]) delete S.fechadas[c.nome]; else S.fechadas[c.nome]=true;
      pintarMeio('[data-gi="'+gi+'"]');
    }; });
    /* Pico de venda: o seletor de formato (Mapa | Barras) */
    q('[data-pico]').forEach(function(b){ b.onclick=function(){
      var f=b.getAttribute('data-pico');
      if(!FORMATOS.some(function(x){ return x[0]===f; })) return;
      S.pico=f; S.cmpAberto=false;
      pintarMeio('[data-pico="'+f+'"]');
    }; });
    /* formato Barras: o botão da comparação abre e fecha o menu dos períodos. Se a engrenagem
       estiver aberta, fecha (um menu de cada vez). */
    q('[data-cmp]').forEach(function(b){ b.onclick=function(){
      S.cmpAberto=!S.cmpAberto;
      if(S.eng){ S.eng=false; pintarEng(); }
      pintarMeio(S.cmpAberto ? '.ljf-cmp .ljf-menu [aria-checked="true"]' : '[data-cmp]');
    }; });
    q('[data-cmp-id]').forEach(function(b){ b.onclick=function(){
      S.cmp=b.getAttribute('data-cmp-id')||''; S.cmpAberto=false;
      pintarMeio('[data-cmp]');
    }; });
    q('.ljf-cmp .ljf-menu').forEach(teclasMenu);
  }
  /* o menu da engrenagem, cada vez que ele entra na tela */
  function ligarEng(e){
    /* escolher uma ordem também leva para a aba Produtos: é a tabela dela que muda */
    e.querySelectorAll('[data-ordem]').forEach(function(b){ b.onclick=function(){
      S.ordem=b.getAttribute('data-ordem'); S.eng=false; S.aba='produtos';
      pintarEng('[data-eng]');
      pintarMeio();
    }; });
    e.querySelectorAll('.ljf-menu').forEach(teclasMenu);
  }
  function ligar(main){
    var q=function(s){ return main.querySelectorAll(s); };
    /* o cabeçalho vem pronto do hubHead(), que não deixa quebrar linha: em tela estreita a
       busca passava por cima do título. Estas duas classes deixam o CSS quebrar e encolher. */
    q('.ljf-busca').forEach(function(b){
      var acao=b.parentElement, cab=acao && acao.parentElement;
      if(acao) acao.classList.add('ljf-acao');
      if(cab) cab.classList.add('ljf-cab');
    });
    /* a busca é de produto: digitar leva para a aba Produtos. Só o meio é redesenhado. */
    q('[data-busca]').forEach(function(b){
      var f=function(){
        if(b.value===S.busca) return;
        S.busca=b.value; S.aba='produtos';
        pintarMeio();
      };
      /* o "x" do campo também dispara `input`: não precisa de `onsearch` */
      b.oninput=f;
      /* Esc limpa a busca e fica no campo. O stopPropagation é necessário: o HUB tem um Esc
         geral que tira o foco daqui (e o Esc do próprio navegador não chega a limpar). */
      b.onkeydown=function(e){
        if(e.key!=='Escape' || !b.value) return;
        e.preventDefault(); e.stopPropagation();
        b.value=''; f();
      };
    });
    q('[data-eng]').forEach(function(b){ b.onclick=function(){
      S.eng=!S.eng;
      /* um menu de cada vez: abrir a engrenagem fecha o da comparação */
      if(S.eng && S.cmpAberto){ S.cmpAberto=false; pintarMeio(); }
      pintarEng(S.eng ? '.ljf-eng .ljf-menu [aria-checked="true"]' : '[data-eng]');
    }; });
    q('[data-ljf-meio]').forEach(ligarMeio);
  }
  /* Monta a tela inteira. Só acontece quando ela ENTRA no ar (ver renderDeFora()): por dentro,
     quem redesenha é o pintarMeio() (abas e painel) e o pintarEng() (o menu da engrenagem). */
  function render(main){
    if(!main) return;
    MAIN=main;
    // a tela entra sempre com a engrenagem e o menu da comparação fechados
    S.eng=false; S.cmpAberto=false;
    var D=dados();
    var corpo='<div class="ljf-corpo">'+kpisHTML(D)+'<div class="ljf-meio" data-ljf-meio>'+meioHTML(D)+'</div></div>';
    var tela=(typeof _cpTela==='function')
      ? _cpTela('Loja de fábrica', '', corpo, null, acaoHTML())
      : '<div style="padding:20px 4px 60px"><h2 style="font-size:20px;margin:0 0 20px">Loja de fábrica</h2>'+corpo+'</div>';
    main.innerHTML='<div class="ljf">'+tela+'</div>';
    ligar(main);
  }
  /* É ESTA a função que o app chama (LJF.render). O index.html tem um relógio que, a cada
     60 s, redesenha a área aberta — e chama de novo a cada sincronização. Com a tela já
     montada no mesmo lugar não há o que refazer: o dado não muda com ela aberta, e refazer
     tirava o cursor da busca no meio da digitação e fechava o menu da comparação. */
  function renderDeFora(main){
    if(main && main===MAIN && main.querySelector('.ljf')) return;
    render(main);
  }
  /* a engrenagem fecha com clique fora ou Esc (só enquanto a tela está no ar) */
  function naTela(){ return !!(MAIN && MAIN.querySelector('.ljf-eng')); }
  document.addEventListener('click', function(e){
    if(!S.eng || !naTela()) return;
    if(e.target && e.target.closest && e.target.closest('.ljf-eng')) return;
    S.eng=false; pintarEng();
  });
  document.addEventListener('keydown', function(e){
    if(e.key!=='Escape' || !S.eng || !naTela()) return;
    S.eng=false; pintarEng('[data-eng]');
  });
  /* o menu da comparação (formato Barras) fecha do mesmo jeito: clique fora ou Esc */
  document.addEventListener('click', function(e){
    if(!S.cmpAberto || !naTela()) return;
    if(e.target && e.target.closest && e.target.closest('.ljf-cmp')) return;
    S.cmpAberto=false; pintarMeio();
  });
  document.addEventListener('keydown', function(e){
    if(e.key!=='Escape' || !S.cmpAberto || !naTela()) return;
    S.cmpAberto=false; pintarMeio('[data-cmp]');
  });

  /* Confere se o dado fecha: as categorias e os pagamentos têm de dar o total dos dias.
     Devolve a lista do que NÃO fecha (vazia = tudo certo). Serve para quando o LOJA for
     trocado pelo dado de verdade. */
  function confere(){
    var D=dados(), T=D.T, r=[];
    var perto=function(a, b){ return Math.abs(a-b)<0.005; };
    var s=function(l, k){ return soma(l.map(function(x){ return x[k]; })); };
    if(!perto(s(D.cats, 'val'), T.val)) r.push('valor das categorias ≠ valor dos dias');
    if(s(D.cats, 'und')!==T.und) r.push('unidades das categorias ≠ unidades dos dias');
    if(!perto(s(D.pags, 'val'), T.val)) r.push('valor dos pagamentos ≠ valor dos dias');
    if(s(D.pags, 'cup')!==T.cup) r.push('cupons dos pagamentos ≠ cupons dos dias');
    D.cats.forEach(function(c){
      if(c.cup>T.cup) r.push(c.nome+': mais cupons que o total');
      c.prods.forEach(function(p){ if(p.cup>c.cup) r.push(p.nome+': mais cupons que a categoria'); });
    });
    /* os períodos da comparação: em cada um, a soma por dia tem de dar a soma por hora */
    var P=periodos();
    P.sems.concat(P.meses).concat([P.mesA]).forEach(function(p){
      if(p.dia.length!==D.dias.length || p.hora.length!==LOJA.horas.length) r.push(p.nome+': faltam dias ou horas');
      else if(soma(p.dia)!==soma(p.hora)) r.push(p.nome+': cupons por dia ≠ cupons por hora');
    });
    return r;
  }

  window.LJF={ render:renderDeFora, _dados:dados, _confere:confere, _periodos:periodos,
               aba:function(a){ if(a) irAba(a); return S.aba; },
               /* formato do pico de venda ('mapa' | 'barras') e período comparado (id; '' = nenhum) */
               pico:function(f){ if(f && FORMATOS.some(function(x){ return x[0]===f; })){ S.pico=f; S.cmpAberto=false; pintarMeio(); } return formato(); },
               comparar:function(id){ if(id!=null){ S.cmp=String(id); S.cmpAberto=false; pintarMeio(); } var X=par(); return X.B ? X.B.id : ''; },
               ordem:function(o){ if(o && ORDENS.some(function(x){ return x[0]===o; })){ S.ordem=o; if(S.eng) pintarEng(); pintarMeio(); } return S.ordem; } };
})();
