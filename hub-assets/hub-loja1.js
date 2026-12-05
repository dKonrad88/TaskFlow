/* ══ COMERCIAL › LOJA DE FÁBRICA (hub-loja1) ═══════════════════════════════════════════════════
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
       eixo. O mapa supõe que cada cupom tem data e hora — no BI são dois gráficos separados.
   Ficaram de fora (existem no BI): a troca "Quantidade Controle Estoque × Quantidade Cupom" e
   o quadro de cupons e quantidade por ano/mês.

   Entrada: renderComercial() chama LJF.render(main) quando comercialView==='loja'.
   CSS: hub-loja1.css (prefixo .ljf-). Sem localStorage: aba, ordem, busca e categorias
   recolhidas vivem só na memória (`S`) — recarregar a página volta tudo ao começo. */
(function(){
  'use strict';

  /* O período na tela. Hoje só existe esta semana de amostra; com mais de uma, a etiqueta do
     cabeçalho vira seletor (ver acaoHTML()).
     dias: [nome, data, cupons por hora (na MESMA ordem de `horas`), valor em R$, unidades].
     categorias: [nome, cupons que levaram a categoria, produtos]. Esse número de cupons NÃO é
       a soma dos produtos: um cupom com dois biscoitos conta uma vez só. Por isso vem pronto.
     produtos: [nome, unidades, cupons, valor em R$].
     pagamentos: [nome, cupons, valor em R$].
     ano / maior / itensDif: acumulado do ano, a maior compra do período e a média de itens
       diferentes por cupom — vêm prontos porque não saem da soma do que está aqui.
     Os totais do período saem dos DIAS; as categorias e os pagamentos têm de fechar com eles
     (LJF._confere() verifica). */
  var LOJA={
    periodo:'Semana 23 a 28/11',
    ano:1846212.40, maior:598.00, itensDif:5.4,
    horas:['07h','08h','09h','10h','11h','12h','13h','14h','15h','16h','17h'],
    dias:[
      ['Segunda','23/11',[0,1,3,3,4,0,2,3,4, 5, 6], 1612.30, 368],
      ['Terça',  '24/11',[0,1,3,2,3,0,2,3,4, 5, 5], 1455.80, 331],
      ['Quarta', '25/11',[1,1,5,5,6,0,4,5,7, 9, 9], 2790.40, 628],
      ['Quinta', '26/11',[0,1,4,4,5,0,4,5,6, 7, 8], 2318.60, 525],
      ['Sexta',  '27/11',[1,1,5,5,6,0,5,7,9,13,16], 3731.20, 829],
      ['Sábado', '28/11',[0,1,3,3,4,0,0,0,0, 0, 0],  572.60, 127]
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

  /* estado só de memória: a aba, a ordem dos produtos, a engrenagem aberta ou fechada, as
     categorias recolhidas (pelo nome) e o que está escrito na busca */
  var S={ aba:'produtos', ordem:'val', eng:false, fechadas:{}, busca:'' };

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
    DADOS={ T:T, dias:dias, horaTot:horaTot, maxCel:maxCel, cats:cats, pags:pags,
            nProd:soma(cats.map(function(c){ return c.prods.length; })) };
    return DADOS;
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
      ['Itens diferentes', n1(LOJA.itensDif),               'por cupom'],
      ['Maior compra',     brl(LOJA.maior),                 'em um cupom']
    ];
    return '<div class="ljf-kpis">'+k.map(function(x){
      return '<div class="ljf-folha ljf-kpi"><div class="ljf-k-r">'+x[0]+'</div>'
        +'<div class="ljf-k-v">'+x[1]+'</div><div class="ljf-k-s">'+x[2]+'</div></div>';
    }).join('')+'</div>';
  }

  /* ── 2 · as abas. À direita, só na aba Produtos e fora da busca: "Recolher todas". ──────── */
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
    var h='<section class="ljf-folha ljf-prod"><div class="ljf-rolo"><table class="ljf-tbl">'+cabProdHTML(!!t)+'<tbody>';
    if(t){
      /* buscando: só os produtos que batem, numa lista corrida (sem categoria nem total) */
      if(!lista.length){
        return '<section class="ljf-folha ljf-vazio">Nenhum produto com “'+esc(S.busca.trim())+'”.</section>';
      }
      lista.forEach(function(p){
        h+='<tr><th scope="row" class="e b" title="'+attr(p.nome+'\n'+p.cat)+'"><span class="ljf-p-n">'+esc(p.nome)+'</span>'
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
    var h='<section class="ljf-folha ljf-bloco ljf-pags"><div class="ljf-b-cab"><h3 class="ljf-tit">Forma de pagamento</h3></div><div role="list">';
    D.pags.slice().sort(cmp('cup')).forEach(function(p){
      var dica=p.nome+'\n'+cupons(p.cup)+' de '+n0(T.cup)+' ('+pc(p.cup, T.cup)+')\n'
        +brl(p.val)+' ('+pc(p.val, T.val)+' do valor)'+(p.cup>0 ? '\nTicket médio: '+brl(p.val/p.cup) : '');
      h+='<div class="ljf-p" role="listitem" title="'+attr(dica)+'"><div class="ljf-p-l"><span class="ljf-c-n">'+esc(p.nome)+'</span>'
        +'<span class="ljf-c-v">'+brl(p.val)+'</span></div>'+barra(p.cup, T.cup)
        +'<div class="ljf-c-q"><b>'+n0(p.cup)+'</b> '+(p.cup===1?'cupom':'cupons')+' · '+pc(p.cup, T.cup)+'</div></div>';
    });
    return h+'</div></section>';
  }

  /* ── 5 · aba PICO DE VENDA: o mapa de dia × hora. Cada casa leva o NÚMERO de cupons e um de
        cinco tons (q1..q5, do mais claro ao mais forte); casa sem venda fica vazia (q0). O tom
        é a fatia do maior valor do mapa. O pico do dia e o da hora levam a palavra "pico" — o
        tom sozinho não diz nada a quem não distingue as cores. ─────────────────────────────── */
  function tom(v, max){ return (v>0 && max>0) ? Math.min(5, Math.max(1, Math.ceil(v/max*5))) : 0; }
  function picoHTML(D){
    var L=LOJA, T=D.T;
    var maxDia=Math.max.apply(null, D.dias.map(function(d){ return d.cup; }).concat([0]));
    var maxHora=Math.max.apply(null, D.horaTot.concat([0]));
    var PICO='<span class="ljf-pico">pico</span>';
    var h='<section class="ljf-folha ljf-bloco ljf-pk"><div class="ljf-b-cab"><h3 class="ljf-tit">Cupons por dia e hora</h3>'
      +'<span class="ljf-leg" aria-hidden="true">menos<span class="ljf-esc"><i class="q1"></i><i class="q2"></i><i class="q3"></i><i class="q4"></i><i class="q5"></i></span>mais</span></div>'
      +'<div class="ljf-rolo"><table class="ljf-mapa"><caption class="ljf-oculto">Número de cupons por dia da semana e por hora</caption>'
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

  /* o MEIO da tela: as abas + o painel da aba escolhida. É o pedaço que se redesenha sozinho
     (busca, troca de aba, abrir/recolher categoria) — o cabeçalho fica como está, e a busca
     não perde o cursor enquanto se digita. */
  function meioHTML(D){
    var lista=achados(D), corpo;
    if(S.aba==='categorias') corpo='<div class="ljf-duo">'+catsHTML(D)+pagsHTML(D)+'</div>';
    else if(S.aba==='pico') corpo=picoHTML(D);
    else corpo=produtosHTML(D, lista);
    /* o painel só entra na ordem do Tab quando não tem nada clicável dentro */
    var foco=(S.aba==='produtos') ? '' : ' tabindex="0"';
    return abasHTML(D, lista.length)
      +'<div class="ljf-painel" id="ljf-painel" role="tabpanel" aria-labelledby="ljf-tab-'+S.aba+'"'+foco+'>'+corpo+'</div>';
  }

  /* cabeçalho: a busca de produto · a etiqueta do período (não é botão — hoje só existe uma
     semana de amostra; com mais de uma vira seletor) · a ENGRENAGEM, que guarda o controle da
     tela (regra da casa). Hoje ela só tem "Ordenar produtos por". */
  function acaoHTML(){
    var o=ordem();
    return '<label class="ljf-busca"><i class="ti ti-search" aria-hidden="true"></i>'
      // a classe no <input> não é enfeite: o HUB dá 40px de altura a todo input SEM classe
      +'<input type="search" class="ljf-b-in" data-busca placeholder="Buscar produto" aria-label="Buscar produto" autocomplete="off" value="'+esc(S.busca)+'"></label>'
      +'<span class="ljf-chip">'+esc(LOJA.periodo)+'</span>'
      +'<span class="ljf-eng"><button type="button" class="ljf-bt ljf-engb" data-eng aria-haspopup="menu"'
      +' aria-expanded="'+(S.eng?'true':'false')+'" aria-label="Opções da tabela de produtos" title="Opções da tabela de produtos">'
      +'<i class="ti ti-settings" aria-hidden="true"></i></button>'
      +(S.eng ? '<div class="ljf-menu" role="menu" aria-label="Ordenar produtos por"><div class="ljf-menu-t" aria-hidden="true">Ordenar produtos por</div>'
          +ORDENS.map(function(x){
            var on=x[0]===o;
            return '<button type="button" role="menuitemradio" aria-checked="'+(on?'true':'false')+'" data-ordem="'+x[0]+'">'
              +'<span>'+x[1]+'</span>'+(on?'<i class="ti ti-check" aria-hidden="true"></i>':'')+'</button>';
          }).join('')+'</div>' : '')
      +'</span>';
  }

  var MAIN=null, INTERNO=false;
  /* redesenha só o meio e devolve o foco (sem rolar a página) */
  function pintarMeio(foco){
    var m=MAIN && MAIN.querySelector('[data-ljf-meio]');
    if(!m) return;
    m.innerHTML=meioHTML(dados());
    ligarMeio(m);
    var f=foco && m.querySelector(foco);
    if(f){ try{ f.focus({ preventScroll:true }); }catch(e){ f.focus(); } }
  }
  /* redesenha a tela inteira por dentro (engrenagem): mantém a engrenagem como está */
  function redesenhar(foco){
    if(!MAIN) return;
    INTERNO=true; render(MAIN);
    var f=foco && MAIN.querySelector(foco);
    if(f) f.focus();
  }
  function irAba(a, foco){
    if(!ABAS.some(function(x){ return x[0]===a; })) return;
    S.aba=a;
    pintarMeio(foco ? '#ljf-tab-'+a : null);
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
      b.oninput=f; b.onsearch=f;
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
      redesenhar(S.eng ? '.ljf-menu [aria-checked="true"]' : '[data-eng]');
    }; });
    /* escolher uma ordem também leva para a aba Produtos: é a tabela dela que muda */
    q('[data-ordem]').forEach(function(b){ b.onclick=function(){
      S.ordem=b.getAttribute('data-ordem'); S.eng=false; S.aba='produtos';
      redesenhar('[data-eng]');
    }; });
    /* setas ↑ ↓ (e Home/End) andam pelas opções do menu */
    q('.ljf-menu').forEach(function(m){ m.onkeydown=function(e){
      var its=[].slice.call(m.querySelectorAll('button')), i=its.indexOf(document.activeElement);
      var para=({ ArrowDown:i+1, ArrowUp:i-1, Home:0, End:its.length-1 })[e.key];
      if(para==null) return;
      e.preventDefault();
      its[(para+its.length)%its.length].focus();
    }; });
    q('[data-ljf-meio]').forEach(ligarMeio);
  }
  function render(main){
    if(!main) return;
    MAIN=main;
    // chegando de fora (menu do app, sincronização) a engrenagem começa fechada
    if(!INTERNO) S.eng=false;
    INTERNO=false;
    var D=dados();
    var corpo='<div class="ljf-corpo">'+kpisHTML(D)+'<div class="ljf-meio" data-ljf-meio>'+meioHTML(D)+'</div></div>';
    var tela=(typeof _cpTela==='function')
      ? _cpTela('Loja de fábrica', '', corpo, null, acaoHTML())
      : '<div style="padding:20px 4px 60px"><h2 style="font-size:20px;margin:0 0 20px">Loja de fábrica</h2>'+corpo+'</div>';
    main.innerHTML='<div class="ljf">'+tela+'</div>';
    ligar(main);
  }
  /* a engrenagem fecha com clique fora ou Esc (só enquanto a tela está no ar) */
  function naTela(){ return !!(MAIN && MAIN.querySelector('.ljf-eng')); }
  document.addEventListener('click', function(e){
    if(!S.eng || !naTela()) return;
    if(e.target && e.target.closest && e.target.closest('.ljf-eng')) return;
    S.eng=false; redesenhar();
  });
  document.addEventListener('keydown', function(e){
    if(e.key!=='Escape' || !S.eng || !naTela()) return;
    S.eng=false; redesenhar('[data-eng]');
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
    return r;
  }

  window.LJF={ render:render, _dados:dados, _confere:confere,
               aba:function(a){ if(a) irAba(a); return S.aba; },
               ordem:function(o){ if(o && ORDENS.some(function(x){ return x[0]===o; })){ S.ordem=o; redesenhar(); } return S.ordem; } };
})();
