/* ══ COMERCIAL › RUPTURAS (hub-rupturas2) ══════════════════════════════════════════════════════
   Pedido do Diego (10/12/2026), com quatro prints do Power BI (produto × qtd. pedido/corte;
   pedidos com corte por mês; quantidade pedida × faturada, ruptura % em R$ e em unidades; corte
   por mês comparando anos): "Quero montar um tela, de rupturas, sera outra aba no comercial
   […] usa dados fake. Quero seguir a mesma ideia da campanha, ou seja, indicadores, resumo.
   Porém a parte da planilha, usa a mesma ideia que usou no resumo de pedidos. As imagens é só
   para usar as informações que temos hoje, nao use esse layout".
   Mockup aprovado ("Pode construir") em claude.ai/artifact/CH4x3wVnduWakAb3W1prWf: Resumo e
   Produtos. Representantes e Histórico estavam no mockup só como nome de aba — o conteúdo
   deles é escolha minha.

   ⚠️ DADO 100% INVENTADO (todo produto leva "demo" no nome; os representantes são nomes
      inventados). Ele NÃO liberou dado real para esta tela. Os números saem de uma conta fixa
      (rnd(), sem sorteio): o mesmo mês dá sempre os mesmos números.

   ⚠️ O QUE EU ASSUMI (perguntei no mockup e ele aprovou sem responder):
      · "Corte" = a quantidade pedida que NÃO foi entregue. Ruptura = cortado ÷ pedido.
      · Tudo em UNIDADES (como o Power BI) e em R$; nada em caixas.
      · A tela abre no último mês FECHADO (hoje, novembro), como a Campanha.
      · O filtro "Divisão: todas" do mockup NÃO entrou: com dado inventado ele só multiplicaria
        a invenção. Entra quando houver dado de verdade.

   As abas:
     RESUMO — o cartão do mês (ruptura em unidades), quatro indicadores (ruptura em R$, pedidos
       com corte, produtos que cortaram, SKUs por pedido), "Pedidos com corte, mês a mês" (12
       meses até o mês escolhido), "Onde cortou" (R$ por linha) e a faixa de saúde
       (concentração, repetição, mesmo mês do ano passado).
     PRODUTOS — a "planilha" no jeito do Resumo de pedidos (Comercial › Pedidos): títulos das
       colunas UMA vez, fora dos cartões; um cartão por LINHA de produto, que recolhe; total
       num cartão próprio. Ordena pelo título da coluna, "Só com corte | Todos", busca.
     REPRESENTANTES — quem mais teve pedido cortado (inventado).
     HISTÓRICO — os 12 meses numa tabela, com o mesmo mês do ano anterior.

   Entrada: renderComercial() chama RUP.render(main) quando comercialView==='rupturas'.
   CSS: hub-rupturas2.css (prefixo .rup-). Sem localStorage: aba, mês, filtro, ordem e busca
   vivem só na memória (`S`).

   Pares:
   1 = a tela nova (mockup aprovado).
   2 = "Coloca um totalizador emabxio […] segue a mesma ideia que em campanha, deixe os cards mais
       modernos, e coloca o icone de explicação tbm" + "Coloque um totalizador tbm" (Histórico):
       linha de Total em Representantes e no Histórico; (i) com a dica branca da Campanha em todos
       os cartões (`infoHTML`); títulos no desenho da Campanha (título · linha cinza · número). */
(function(){
  'use strict';

  /* ── o DADO (inventado) ──────────────────────────────────────────────────────────────────── */
  // [código, nome, preço por unidade em R$, unidades pedidas num mês "médio"]
  var LINHAS=[
    ['Biscoitos', [
      ['101', 'Biscoito Leite demo 200g',            4.90, 2400],
      ['102', 'Biscoito Coco demo 180g',             4.60, 1300],
      ['103', 'Biscoito Amanteigado demo 240g',      7.80, 1100],
      ['104', 'Biscoito Amendoim c/ Chocolate demo 250g', 9.40, 1600],
      ['105', 'Biscoito Maisena demo 350g',          5.20, 2100],
      ['106', 'Biscoito Rosquinha demo 300g',        6.10,  900],
      ['107', 'Biscoito Recheado Morango demo 120g', 3.20, 1800]]],
    ['Suspiros', [
      ['201', 'Suspiro Tradicional demo 100g',            4.30, 1250],
      ['202', 'Suspiro c/ Chocolate ao Leite demo 140g',  7.90,  700],
      ['203', 'Suspiro c/ Chocolate Branco demo 140g',    7.90,  460],
      ['204', 'Suspiro Colorido demo 100g',               4.50,  520]]],
    ['Batatas', [
      ['301', 'Batata Ondulada demo 85g', 6.50, 820],
      ['302', 'Batata Lisa demo 85g',     6.50, 760],
      ['303', 'Batata Palha demo 80g',    5.40, 640],
      ['304', 'Batata Lisa demo 40g',     3.10, 300]]],
    ['Massas', [
      ['401', 'Massa Caseira demo 400g',   6.90,  900],
      ['402', 'Massa Ninho demo 400g',     7.20,  520],
      ['403', 'Massa Espaguete demo 500g', 5.80, 1100],
      ['404', 'Massa Parafuso demo 500g',  5.80,  850]]],
    ['Coberturas e recheios', [
      ['501', 'Cobertura Ao Leite demo 1kg',         29.90, 380],
      ['502', 'Cobertura Meio Amargo demo 1kg',      31.50, 520],
      ['503', 'Recheio Forneável Avelã demo 1kg',    38.00,  90],
      ['504', 'Recheio Forneável Ao Leite demo 1kg', 34.00,  60],
      ['505', 'Cobertura Branca demo 1kg',           30.50, 200]]]
  ];
  // 24 meses, de dez/2024 a nov/2026: pedidos no mês e % dos pedidos que saíram com corte
  var INI=[2024, 11];   // dezembro de 2024 (mês 0-11)
  var PED=[3050, 3210, 3380, 4150, 4020, 4510, 4390, 5320, 5210, 5640, 5480, 5390,
           4110, 3870, 3620, 4790, 4710, 5080, 5730, 5210, 5300, 5420, 5490, 5516];
  var PCC=[ 5.2,  2.1,  1.8,  1.6,  2.4,  3.9,  7.8,  6.2,  4.4,  3.6,  5.9,  6.1,
           29.4, 22.8, 15.2, 19.7, 13.1, 10.6, 21.9, 12.7,  3.4,  6.8,  9.1, 16.4];
  var REPS=['Adriana', 'Bruno', 'Cíntia', 'Daniel', 'Eduarda', 'Fábio', 'Gisele', 'Henrique',
            'Íris', 'Jonas', 'Karina', 'Lucas'];
  var MES_C=['jan','fev','mar','abr','mai','jun','jul','ago','set','out','nov','dez'];
  var MES_L=['Janeiro','Fevereiro','Março','Abril','Maio','Junho','Julho','Agosto','Setembro','Outubro','Novembro','Dezembro'];
  var N_MES=PED.length, ESCOLHA=12, ESCALA=50;   // a tela deixa escolher os 12 últimos meses

  // número fixo entre 0 e 1 para (a, b): a mesma conta sempre dá o mesmo número
  function rnd(a, b){
    var h=Math.imul(a+1, 73856093) ^ Math.imul(b+7, 19349663);
    h=Math.imul(h ^ (h>>>13), 1274126177);
    return ((h ^ (h>>>16))>>>0)%10000/10000;
  }
  function ym(i){ var m=INI[1]+i; return { a:INI[0]+Math.floor(m/12), m:m%12 }; }
  function curto(i){ var d=ym(i); return MES_C[d.m]+'/'+String(d.a).slice(2); }
  function longo(i){ var d=ym(i); return MES_L[d.m]+' '+d.a; }

  /* um mês inteiro, pronto para a tela (guardado: a conta é feita uma vez por mês) */
  var CACHE={};
  function mes(i){
    if(CACHE[i]) return CACHE[i];
    // ESCALA = unidades de um mês "médio" na tabela LINHAS × 50 (fica na casa de 1,5 milhão de
    // unidades e R$ 9 milhões por mês, para a tela ter cara de mês de verdade)
    var cc=PCC[i]/100, saz=PED[i]/5000*ESCALA, nivel=cc*0.07, chance=Math.min(0.92, cc*2.6+0.15);
    var prods=[], k=0;
    LINHAS.forEach(function(L){
      L[1].forEach(function(p){
        k++;
        var ped=Math.round(p[3]*saz*(0.85+0.3*rnd(k, i)));
        var fr=0;
        if(rnd(k, i+100)<chance) fr=Math.min(0.8, nivel*(0.4+7*Math.pow(rnd(k, i+200), 3)));
        var cor=Math.round(ped*fr);
        prods.push({ k:k, cod:p[0], nome:p[1], linha:L[0], preco:p[2], ped:ped, cor:cor, ent:ped-cor,
          rsPed:ped*p[2], rsCor:cor*p[2] });
      });
    });
    var M={ i:i, prods:prods, pedidos:PED[i], comCorte:Math.round(PED[i]*cc), sku:8+Math.round(rnd(i, 999)*6)/10 };
    M.uPed=soma(prods, 'ped'); M.uCor=soma(prods, 'cor'); M.uEnt=M.uPed-M.uCor;
    M.rsPed=soma(prods, 'rsPed'); M.rsCor=soma(prods, 'rsCor');
    M.nCor=prods.filter(function(p){ return p.cor>0; }).length;
    CACHE[i]=M;
    return M;
  }
  function soma(L, c){ return L.reduce(function(s, x){ return s+(+x[c]||0); }, 0); }

  /* os representantes do mês: cada um com a sua parte dos pedidos e um "azar" próprio no corte;
     o R$ cortado é repartido para fechar no total do mês */
  function reps(i){
    var M=mes(i);
    var L=REPS.map(function(n, r){
      var w=0.5+rnd(r, 7)*1.5;
      return { nome:n, w:w, f:0.4+1.4*rnd(r, i+300) };
    });
    var tw=soma(L, 'w');
    L.forEach(function(r){
      r.ped=Math.max(1, Math.round(M.pedidos*r.w/tw));
      r.cc=Math.min(r.ped, Math.round(r.ped*PCC[i]/100*r.f));
    });
    // (par 2) com o Total na tela, a soma dos representantes tem de fechar com o mês: reparte
    // M.comCorte na proporção de cada um (maiores restos levam a sobra)
    var tc0=soma(L, 'cc');
    if(tc0>0){
      L.forEach(function(r){ r.x=M.comCorte*r.cc/tc0; r.cc=Math.min(r.ped, Math.floor(r.x)); });
      var sobra=M.comCorte-soma(L, 'cc');
      L.slice().sort(function(a, b){ return (b.x-Math.floor(b.x))-(a.x-Math.floor(a.x)); }).forEach(function(r){
        if(sobra>0 && r.cc<r.ped){ r.cc++; sobra--; } });
    }
    var tc=soma(L, 'cc');
    L.forEach(function(r){ r.rs=tc>0 ? M.rsCor*r.cc/tc : 0; });
    return L;
  }

  /* ── formatação ─────────────────────────────────────────────────────────────────────────── */
  function esc(s){ return String(s==null?'':s).replace(/[&<>"']/g, function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]; }); }
  function attr(t){ return esc(t).replace(/\n/g, '&#10;'); }
  function n0(v){ return Math.round(v).toLocaleString('pt-BR'); }
  function p1(v){ return (Math.round(v*10)/10).toLocaleString('pt-BR', { minimumFractionDigits:1, maximumFractionDigits:1 })+'%'; }
  function p2(v){ return v.toLocaleString('pt-BR', { minimumFractionDigits:2, maximumFractionDigits:2 })+'%'; }
  function rs(v){ return 'R$ '+n0(v); }
  function rsMi(v){ return v>=1e6 ? 'R$ '+(v/1e6).toLocaleString('pt-BR', { minimumFractionDigits:2, maximumFractionDigits:2 })+' mi' : rs(v); }
  function pct(a, b){ return b>0 ? a/b*100 : 0; }
  function semAcento(s){ return String(s).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase(); }

  /* a variação contra o mês anterior, em pontos percentuais. Subir é PIOR (mais corte): a
     pílula diz o número e o mês de comparação — a cor nunca vem sozinha. */
  /* (par 2) o (i) de cada cartão, igual ao da Campanha: [['De onde vem', html], ['Para que serve', html]] */
  function infoHTML(id, partes, rot){
    var corpo=partes.map(function(x){ return '<span class="rup-dica-p"><b>'+x[0]+'</b> '+x[1]+'</span>'; }).join('');
    return '<button type="button" class="rup-inf" data-inf aria-label="'+attr(rot||'O que é este quadro')+'" aria-describedby="rup-inf-'+id+'"><i class="ti ti-info-circle" aria-hidden="true"></i></button>'
      +'<span class="rup-dica" id="rup-inf-'+id+'" role="tooltip"><span class="rup-dica-b">'+corpo+'</span></span>';
  }
  function tituloHTML(txt, id, partes, tag){
    tag=tag||'h3';
    return '<'+tag+' class="rup-tit rup-rot-i">'+txt+infoHTML(id, partes, 'O que é: '+txt.replace(/<[^>]*>/g, ''))+'</'+tag+'>';
  }
  function varHTML(agora, antes, mesAnt){
    var d=Math.round((agora-antes)*10)/10;
    var cls=d>0 ? 'pior' : (d<0 ? 'melhor' : '');
    var t=(d>0?'+':(d<0?'−':''))+Math.abs(d).toLocaleString('pt-BR', { minimumFractionDigits:1 })+' p.p.';
    return '<span class="rup-var '+cls+'" title="'+attr('Em '+mesAnt+': '+p1(antes))+'">'+t+' <small>vs '+esc(mesAnt)+'</small></span>';
  }

  /* ── estado ─────────────────────────────────────────────────────────────────────────────── */
  var ABAS=[['resumo','Resumo (mês)'],['produtos','Produtos'],['reps','Representantes'],['hist','Histórico']];
  var COLS=[['nome','Produto'],['ped','Pedido'],['ent','Entregue'],['cor','Cortado'],['pc','% cortado'],['rs','R$ cortado']];
  var S={ aba:'resumo', mes:N_MES-1, so:'corte', q:'', ord:'rs', dir:-1, rec:{} };

  /* ── 1 · RESUMO ─────────────────────────────────────────────────────────────────────────── */
  function resumoHTML(){
    var i=S.mes, M=mes(i), A=mes(i-1), ant=curto(i-1);
    var ruU=pct(M.uCor, M.uPed), ruR=pct(M.rsCor, M.rsPed), pc=pct(M.comCorte, M.pedidos);
    var h='<div class="rup-top">'
      // o cartão do mês: ruptura em unidades
      +'<article class="rup-folha rup-mes">'
        +tituloHTML('Ruptura em unidades', 'mes', [['De onde vem', 'Unidades pedidas que não foram entregues ÷ tudo o que foi pedido no mês.'],
            ['Para que serve', 'Ver quanto do que o cliente pediu ficou sem entregar.']], 'div')
        +'<div class="rup-rot">'+esc(MES_L[ym(i).m])+'</div>'
        +'<div class="rup-big">'+p2(ruU)+'</div>'
        +'<div class="rup-sub">dos itens pedidos não foram entregues</div>'
        +'<span class="rup-m" aria-hidden="true"><i style="width:'+Math.min(100, pct(M.uEnt, M.uPed)).toFixed(1)+'%"></i></span>'
        +'<div class="rup-sub"><b>'+n0(M.uEnt)+'</b> entregues de '+n0(M.uPed)+'</div>'
        +'<div class="rup-cort">Cortou: '+n0(M.uCor)+' unidades</div>'
      +'</article>'
      +'<div class="rup-kpis">'
        +kpi('Ruptura em R$', p2(ruR), varHTML(ruR, pct(A.rsCor, A.rsPed), ant),
            '<b class="rup-vm">'+rs(M.rsCor)+'</b> cortados de '+rsMi(M.rsPed)+' pedidos', 'rs',
            [['De onde vem', 'Valor dos itens cortados ÷ valor de tudo o que foi pedido. A etiqueta compara com o mês anterior.'],
             ['Para que serve', 'Medir o corte em dinheiro: produto caro cortado pesa mais.']])
        +kpi('Pedidos com corte', p1(pc), varHTML(pc, pct(A.comCorte, A.pedidos), ant),
            '<b>'+n0(M.comCorte)+'</b> de '+n0(M.pedidos)+' pedidos saíram incompletos', 'pc',
            [['De onde vem', 'Pedidos que saíram com pelo menos um item faltando ÷ todos os pedidos do mês.'],
             ['Para que serve', 'Ver quantos clientes sentiram o corte.']])
        +kpi('Produtos que cortaram', n0(M.nCor)+' <small>de '+M.prods.length+'</small>', '',
            'produtos pedidos no mês com pelo menos um corte', 'np',
            [['De onde vem', 'Produtos pedidos no mês que tiveram ao menos uma unidade cortada.'],
             ['Para que serve', 'Ver se o corte está espalhado ou preso em poucos produtos.']])
        +kpi('SKUs por pedido', M.sku.toLocaleString('pt-BR', { minimumFractionDigits:1 }), '',
            'média de itens diferentes em cada pedido', 'sku',
            [['De onde vem', 'Média de produtos diferentes em cada pedido do mês.'],
             ['Para que serve', 'Dar o tamanho do pedido: com mais itens, mais chance de algum cortar.']])
      +'</div></div>';
    h+='<div class="rup-meio">'+graficoHTML(i)+linhasHTML(M)+'</div>';
    h+=saudeHTML(i);
    return h;
  }
  function kpi(rot, val, vr, sub, id, partes){
    return '<section class="rup-folha rup-kpi">'+tituloHTML(rot, id, partes)+'<span class="rup-rot">'+esc(longo(S.mes))+'</span>'
      +'<div class="rup-kv"><span class="rup-kn">'+val+'</span>'+vr+'</div>'
      +'<span class="rup-sub">'+sub+'</span></section>';
  }
  /* "Pedidos com corte, mês a mês": os 12 meses até o escolhido. A escala vai até o maior
     valor arredondado para cima (no mínimo 10%). O mês escolhido tem a barra cheia e o rótulo
     em negrito — não só a cor. */
  function graficoHTML(i){
    var ini=Math.max(0, i-11), L=[];
    for(var j=ini; j<=i; j++) L.push({ j:j, v:pct(mes(j).comCorte, mes(j).pedidos) });
    var max=Math.max(10, Math.ceil(Math.max.apply(null, L.map(function(x){ return x.v; }))/10)*10);
    return '<section class="rup-folha rup-graf"><div class="rup-cab">'+tituloHTML('Pedidos com corte, mês a mês', 'graf', [['De onde vem', '% dos pedidos com corte em cada um dos 12 meses até o escolhido (em azul).'], ['Para que serve', 'Ver se o corte está subindo ou caindo.']])
      +'<span class="rup-sub">'+L.length+' meses · % dos pedidos</span></div>'
      +'<div class="rup-bars" role="img" aria-label="'+attr('Pedidos com corte por mês: '+L.map(function(x){ return curto(x.j)+' '+p1(x.v); }).join(', '))+'"'
      +' style="--rup-nb:'+L.length+'">'
      +L.map(function(x){
        var M=mes(x.j), on=x.j===i;
        return '<div class="rup-bar'+(on?' on':'')+'" title="'+attr(longo(x.j)+'\n'+n0(M.comCorte)+' de '+n0(M.pedidos)+' pedidos com corte ('+p1(x.v)+')')+'">'
          +'<span class="rup-bar-v">'+p1(x.v)+'</span><i style="height:'+(x.v/max*100).toFixed(1)+'%"></i></div>';
      }).join('')+'</div>'
      +'<div class="rup-bars rup-bars-x" aria-hidden="true" style="--rup-nb:'+L.length+'">'
      +L.map(function(x){ return '<span'+(x.j===i?' class="on"':'')+'>'+curto(x.j)+'</span>'; }).join('')+'</div></section>';
  }
  /* "Onde cortou": R$ cortado por linha, da maior para a menor. Barra comparando as linhas
     entre si (a maior = cheia); o % é do total cortado e soma 100. */
  function linhasHTML(M){
    var L=LINHAS.map(function(l){
      var p=M.prods.filter(function(x){ return x.linha===l[0]; });
      return { n:l[0], v:soma(p, 'rsCor'), c:p.filter(function(x){ return x.cor>0; }).length, t:p.length };
    }).sort(function(a, b){ return b.v-a.v; });
    var max=Math.max.apply(null, L.map(function(x){ return x.v; }).concat([0]));
    var pp=partes100(L.map(function(x){ return x.v; }));
    return '<section class="rup-folha rup-onde"><div class="rup-cab">'+tituloHTML('Onde cortou', 'onde', [['De onde vem', 'R$ cortado no mês somado por linha de produto; o % é a parte de cada linha no total.'], ['Para que serve', 'Saber em que linha olhar primeiro.']])
      +'<span class="rup-sub">R$ cortado por linha</span></div>'
      +L.map(function(x, k){
        return '<div class="rup-ol" title="'+attr(x.n+'\nCortado: '+rs(x.v)+'\n'+x.c+' de '+x.t+' produtos com corte')+'">'
          +'<span class="rup-ol-n">'+esc(x.n)+'</span>'
          +'<span class="rup-ol-b" aria-hidden="true">'+(x.v>0 && max>0 ? '<i style="width:'+Math.max(1, x.v/max*100).toFixed(1)+'%"></i>' : '')+'</span>'
          +'<b class="rup-ol-v">'+rs(x.v)+'</b><span class="rup-ol-p">'+pp[k]+'%</span></div>';
      }).join('')+'</section>';
  }
  function partes100(vals){
    var tot=vals.reduce(function(s, v){ return s+v; }, 0);
    if(!(tot>0)) return vals.map(function(){ return 0; });
    var ex=vals.map(function(v){ return v/tot*100; }), p=ex.map(Math.floor);
    var falta=100-p.reduce(function(s, v){ return s+v; }, 0);
    ex.map(function(x, i){ return { i:i, r:x-p[i] }; }).sort(function(a, b){ return b.r-a.r; })
      .slice(0, falta).forEach(function(o){ p[o.i]++; });
    return p;
  }
  /* a faixa de saúde (como a da Campanha): CONCENTRAÇÃO (quanto do R$ cortado veio dos 5
     produtos que mais cortaram), REPETIÇÃO (produtos que cortaram neste mês e no anterior) e o
     MESMO MÊS do ano passado (% de pedidos com corte). */
  function saudeHTML(i){
    var M=mes(i), A=mes(i-1), Y=i>=12 ? mes(i-12) : null;
    var top=M.prods.slice().sort(function(a, b){ return b.rsCor-a.rsCor; }).slice(0, 5);
    var conc=pct(soma(top, 'rsCor'), M.rsCor);
    var rep=M.prods.filter(function(p, k){ return p.cor>0 && A.prods[k].cor>0; });
    var pc=pct(M.comCorte, M.pedidos);
    var blocos=[
      ['Concentração', M.rsCor>0 ? Math.round(conc)+'%' : '—',
        'do valor cortado veio de <b>5 produtos</b>',
        top.map(function(p){ return p.nome+': '+rs(p.rsCor); }).join('\n'),
        [['De onde vem', 'R$ cortado dos 5 produtos que mais cortaram ÷ todo o R$ cortado do mês.'], ['Para que serve', 'Alto = resolver poucos produtos resolve quase todo o corte.']]],
      ['Repetição', String(rep.length),
        (rep.length===1 ? 'produto cortou' : 'produtos cortaram')+' também em <b>'+esc(MES_L[ym(i-1).m].toLowerCase())+'</b>',
        rep.map(function(p){ return p.nome; }).join('\n'),
        [['De onde vem', 'Produtos que cortaram neste mês e também no mês anterior.'], ['Para que serve', 'Separar o corte que se repete de um mês ruim isolado.']]],
      ['Mesmo mês, ano passado', Y ? p1(pct(Y.comCorte, Y.pedidos)) : '—',
        Y ? 'dos pedidos com corte em '+esc(curto(i-12))+' — agora <b class="rup-vm">'+p1(pc)+'</b>' : 'ainda sem o ano anterior',
        Y ? n0(Y.comCorte)+' de '+n0(Y.pedidos)+' pedidos' : '',
        [['De onde vem', '% dos pedidos com corte no mesmo mês do ano anterior.'], ['Para que serve', 'Comparar sem o efeito da época do ano.']]]
    ];
    return '<section class="rup-folha rup-saude"><h3 class="rup-tit">Saúde do mês</h3><div class="rup-sd">'
      +blocos.map(function(b, k){
        return '<div class="rup-sd-c"><span class="rup-sd-t rup-rot-i">'+b[0]+infoHTML('sd'+k, b[4], 'O que é: '+b[0])+'</span>'
          +'<span class="rup-sd-n"'+(b[3] ? ' title="'+attr(b[3])+'"' : '')+'>'+b[1]+'</span><span class="rup-sub">'+b[2]+'</span></div>';
      }).join('')+'</div></section>';
  }

  /* ── 2 · PRODUTOS — a planilha no jeito do Resumo de pedidos ────────────────────────────── */
  function valor(p, c){
    return c==='nome' ? semAcento(p.nome) : (c==='pc' ? pct(p.cor, p.ped) : (c==='rs' ? p.rsCor : p[c]));
  }
  function produtosLista(M){
    var q=semAcento(S.q.trim());
    return M.prods.filter(function(p){
      if(S.so==='corte' && !(p.cor>0)) return false;
      return !q || semAcento(p.nome+' '+p.cod+' '+p.linha).indexOf(q)>=0;
    });
  }
  function colgroup(){
    return '<colgroup><col style="width:40%"><col style="width:11%"><col style="width:11%"><col style="width:11%"><col style="width:11%"><col style="width:16%"></colgroup>';
  }
  function linhaProd(p){
    var pc=pct(p.cor, p.ped);
    return '<tr><th scope="row" class="rup-pn"><span class="rup-cod">'+esc(p.cod)+'</span>'+esc(p.nome)+'</th>'
      +'<td>'+n0(p.ped)+'</td><td>'+n0(p.ent)+'</td>'
      +'<td class="'+(p.cor>0?'rup-vm':'rup-zero')+'">'+(p.cor>0 ? n0(p.cor) : '—')+'</td>'
      +'<td>'+(p.cor>0 ? '<span class="rup-pc'+(pc>=20?' alto':'')+'"'+(pc>=20?' title="20% ou mais do pedido foi cortado"':'')+'>'+p1(pc)+'</span>' : '<span class="rup-zero">—</span>')+'</td>'
      +'<td><b>'+(p.cor>0 ? rs(p.rsCor) : '—')+'</b></td></tr>';
  }
  function produtosHTML(){
    var M=mes(S.mes), V=produtosLista(M);
    var nCor=M.nCor, nTot=M.prods.length;
    var bar='<div class="rup-barra">'
      +'<div class="rup-seg" role="group" aria-label="Quais produtos">'
        +'<button type="button" class="rup-seg-b" data-so="corte" aria-pressed="'+(S.so==='corte')+'">Só com corte <span class="rup-n">'+nCor+'</span></button>'
        +'<button type="button" class="rup-seg-b" data-so="todos" aria-pressed="'+(S.so==='todos')+'">Todos <span class="rup-n">'+nTot+'</span></button></div>'
      +'<button type="button" class="rup-bt" data-rec-todas>'+(LINHAS.every(function(l){ return S.rec[l[0]]; }) ? 'Abrir todas' : 'Recolher todas')+'</button>'
      +'<label class="rup-busca"><i class="ti ti-search" aria-hidden="true"></i>'
        +'<input type="search" class="rup-q" data-q placeholder="Buscar produto, código ou linha" aria-label="Buscar produto, código ou linha" value="'+esc(S.q)+'"></label>'
      +'</div>';
    // os títulos das colunas: UMA vez, fora dos cartões, e ordenam (clicar de novo inverte)
    var th='<table class="rup-t rup-ths">'+colgroup()+'<thead><tr>'
      +COLS.map(function(c){
        var on=S.ord===c[0], seta=on ? (S.dir<0 ? 'ti-chevron-down' : 'ti-chevron-up') : '';
        return '<th scope="col"'+(on ? ' aria-sort="'+(S.dir<0?'descending':'ascending')+'"' : '')+'>'
          +'<button type="button" class="rup-ord'+(on?' on':'')+'" data-ord="'+c[0]+'">'+c[1]
          +(seta ? '<i class="ti '+seta+'" aria-hidden="true"></i>' : '')+'</button></th>';
      }).join('')+'</tr></thead></table>';
    var grupos='';
    LINHAS.forEach(function(l, gi){
      var P=V.filter(function(p){ return p.linha===l[0]; });
      if(!P.length) return;
      P.sort(function(a, b){
        var x=valor(a, S.ord), y=valor(b, S.ord);
        return (x<y ? -1 : (x>y ? 1 : 0))*S.dir || (b.rsCor-a.rsCor) || (a.k-b.k);
      });
      var fechado=!!S.rec[l[0]], rsG=soma(P, 'rsCor');
      grupos+='<section class="rup-folha rup-grp">'
        +'<button type="button" class="rup-grp-h" data-rec="'+gi+'" aria-expanded="'+(!fechado)+'">'
          +'<span class="rup-grp-n"><i class="ti '+(fechado?'ti-chevron-right':'ti-chevron-down')+'" aria-hidden="true"></i>'+esc(l[0])
          +'<span class="rup-n">'+P.length+(P.length===1?' produto':' produtos')+'</span></span>'
          +'<span class="rup-sub">cortado <b class="'+(rsG>0?'rup-vm':'')+'">'+(rsG>0 ? rs(rsG) : 'nada')+'</b></span></button>'
        +(fechado ? '' : '<table class="rup-t">'+colgroup()+'<tbody>'+P.map(linhaProd).join('')+'</tbody></table>')
        +'</section>';
    });
    var corpo;
    if(!V.length) corpo='<p class="rup-vazio">'+(S.q ? 'Nenhum produto com "'+esc(S.q)+'".' : 'Nenhum produto cortou neste mês.')+'</p>';
    else {
      // o total: com busca ou "Só com corte", soma o que está na tela — e diz isso
      var tudo=!S.q && S.so==='todos';
      var tP=soma(V, 'ped'), tC=soma(V, 'cor');
      corpo=th+grupos+'<section class="rup-folha rup-grp rup-tot"><table class="rup-t">'+colgroup()+'<tbody><tr>'
        +'<th scope="row" class="rup-pn">'+(tudo ? 'Total do mês' : 'Total do que está na tela')+' · '+V.length+(V.length===1?' produto':' produtos')+'</th>'
        +'<td>'+n0(tP)+'</td><td>'+n0(tP-tC)+'</td><td class="rup-vm">'+n0(tC)+'</td>'
        +'<td><b>'+p1(pct(tC, tP))+'</b></td><td><b>'+rs(soma(V, 'rsCor'))+'</b></td></tr></tbody></table></section>';
    }
    return bar+'<div class="rup-rolo"><div class="rup-plan">'+corpo+'</div></div>'
      +'<p class="rup-nota">Quantidades em unidades. Clique no título da coluna para ordenar e no nome da linha para recolher.</p>';
  }

  /* ── 3 · REPRESENTANTES — quem mais teve pedido cortado ──────────────────────────────────── */
  function repsHTML(){
    var L=reps(S.mes).sort(function(a, b){ return b.rs-a.rs || b.cc-a.cc; });
    var max=Math.max.apply(null, L.map(function(r){ return r.rs; }).concat([0]));
    return '<section class="rup-folha rup-lista"><div class="rup-cab">'+tituloHTML('Pedidos cortados por representante', 'reps', [['De onde vem', 'Pedidos de cada representante no mês e quantos saíram com corte; R$ cortado é o valor que faltou entregar.'], ['Para que serve', 'Ver quais carteiras mais sentiram o corte.']])
      +'<span class="rup-sub">'+esc(longo(S.mes))+' · do maior R$ cortado para o menor</span></div>'
      +'<div class="rup-rl rup-rl-th" aria-hidden="true"><span>Representante</span><span></span><span class="r">Pedidos</span><span class="r">Com corte</span><span class="r">% com corte</span><span class="r">R$ cortado</span></div>'
      +'<div role="list">'+L.map(function(r){
        var pc=pct(r.cc, r.ped);
        return '<div class="rup-rl" role="listitem" title="'+attr(r.nome+'\n'+n0(r.cc)+' de '+n0(r.ped)+' pedidos com corte ('+p1(pc)+')\nCortado: '+rs(r.rs))+'">'
          +'<span class="rup-rl-n">'+esc(r.nome)+'</span>'
          +'<span class="rup-ol-b" aria-hidden="true">'+(r.rs>0 && max>0 ? '<i style="width:'+Math.max(1, r.rs/max*100).toFixed(1)+'%"></i>' : '')+'</span>'
          +'<span class="r">'+n0(r.ped)+'</span><span class="r"><b>'+n0(r.cc)+'</b></span>'
          +'<span class="r">'+p1(pc)+'</span><b class="r rup-vm">'+rs(r.rs)+'</b></div>';
      }).join('')
      // (par 2) "Coloca um totalizador emabxio": a soma de todos; o % é do total, não a média
      +(function(){ var tp=soma(L, 'ped'), tc=soma(L, 'cc');
        return '<div class="rup-rl rup-rl-tot" role="listitem"><span class="rup-rl-n">Total</span><span></span>'
          +'<span class="r">'+n0(tp)+'</span><span class="r"><b>'+n0(tc)+'</b></span><span class="r"><b>'+p1(pct(tc, tp))+'</b></span>'
          +'<b class="r rup-vm">'+rs(soma(L, 'rs'))+'</b></div>'; })()
      +'</div>'
      +'<p class="rup-nota">Nomes e números inventados, só para mostrar o desenho.</p></section>';
  }

  /* ── 4 · HISTÓRICO — os 12 meses até o escolhido, numa tabela ───────────────────────────── */
  function histHTML(){
    var i=S.mes, ini=Math.max(0, i-11), linhas='', T={ p:0, c:0, uC:0, uP:0, rC:0, rP:0, yc:0, yp:0, sY:true };
    for(var j=i; j>=ini; j--){
      var M=mes(j), Y=j>=12 ? mes(j-12) : null;
      var pc=pct(M.comCorte, M.pedidos), pY=Y ? pct(Y.comCorte, Y.pedidos) : null;
      T.p+=M.pedidos; T.c+=M.comCorte; T.uC+=M.uCor; T.uP+=M.uPed; T.rC+=M.rsCor; T.rP+=M.rsPed;
      if(Y){ T.yc+=Y.comCorte; T.yp+=Y.pedidos; } else T.sY=false;
      linhas+='<tr'+(j===i?' class="on"':'')+'><th scope="row">'+esc(longo(j))+'</th>'
        +'<td>'+n0(M.pedidos)+'</td><td>'+n0(M.comCorte)+'</td><td><b>'+p1(pc)+'</b></td>'
        +'<td>'+p1(pct(M.uCor, M.uPed))+'</td><td>'+p2(pct(M.rsCor, M.rsPed))+'</td>'
        +'<td class="rup-vm">'+rs(M.rsCor)+'</td>'
        +'<td>'+(pY==null ? '—' : p1(pY)+' '+varHTML(pc, pY, curto(j-12)).replace(/<small>.*<\/small>/, ''))+'</td></tr>';
    }
    // (par 2) "Coloque um totalizador tbm": os 12 meses somados; os % saem do total (não da média)
    var n=i-ini+1, tpc=pct(T.c, T.p), tpY=T.sY ? pct(T.yc, T.yp) : null;
    var tot='<tfoot><tr class="rup-h-tot"><th scope="row">Total · '+n+' meses</th><td>'+n0(T.p)+'</td><td>'+n0(T.c)+'</td>'
      +'<td><b>'+p1(tpc)+'</b></td><td>'+p1(pct(T.uC, T.uP))+'</td><td>'+p2(pct(T.rC, T.rP))+'</td><td class="rup-vm">'+rs(T.rC)+'</td>'
      +'<td>'+(tpY==null ? '—' : p1(tpY)+' '+varHTML(tpc, tpY, 'ano anterior').replace(/<small>.*<\/small>/, ''))+'</td></tr></tfoot>';
    return '<section class="rup-folha rup-lista"><div class="rup-cab">'+tituloHTML('Mês a mês', 'hist', [['De onde vem', 'Os números de cada mês, do mais recente ao mais antigo; a última coluna compara com o mesmo mês do ano anterior.'], ['Para que serve', 'Ver a tendência e o efeito da época do ano.']])
      +'<span class="rup-sub">do mais recente para o mais antigo</span></div>'
      +'<div class="rup-rolo"><table class="rup-h"><thead><tr><th scope="col">Mês</th><th scope="col">Pedidos</th><th scope="col">Com corte</th>'
      +'<th scope="col">% com corte</th><th scope="col">Ruptura (unid.)</th><th scope="col">Ruptura (R$)</th><th scope="col">R$ cortado</th>'
      +'<th scope="col">% com corte, ano anterior</th></tr></thead><tbody>'+linhas+'</tbody>'+tot+'</table></div></section>';
  }

  /* ── a TELA ─────────────────────────────────────────────────────────────────────────────── */
  function abasHTML(){
    return '<div class="rup-folha rup-abas"><div class="rup-tabs" role="tablist" aria-label="Partes das rupturas">'
      +ABAS.map(function(a){
        var on=a[0]===S.aba;
        return '<button type="button" class="rup-tab" role="tab" id="rup-tab-'+a[0]+'" aria-controls="rup-painel"'
          +' aria-selected="'+on+'" tabindex="'+(on?'0':'-1')+'" data-aba="'+a[0]+'">'+a[1]
          +(a[0]==='produtos' ? '<span class="rup-n">'+mes(S.mes).nCor+'</span>' : '')+'</button>';
      }).join('')+'</div></div>';
  }
  function acaoHTML(){
    var op='';
    for(var j=N_MES-1; j>=N_MES-ESCOLHA; j--) op+='<option value="'+j+'"'+(j===S.mes?' selected':'')+'>'+esc(longo(j))+'</option>';
    return '<label class="rup-mesSel"><span class="rup-oculto">Mês</span><select data-mes aria-label="Mês">'+op+'</select></label>';
  }
  function painelHTML(){
    var c=S.aba==='produtos' ? produtosHTML() : (S.aba==='reps' ? repsHTML() : (S.aba==='hist' ? histHTML() : resumoHTML()));
    return '<div class="rup-painel" id="rup-painel" role="tabpanel" aria-labelledby="rup-tab-'+S.aba+'">'+c+'</div>';
  }

  var MAIN=null;
  function montada(){ return !!(MAIN && MAIN.querySelector('.rup')); }
  function desenhar(main){
    var corpo='<div class="rup-corpo">'+abasHTML()+painelHTML()+'</div>';
    var tela=(typeof _cpTela==='function')
      ? _cpTela('Rupturas', '', corpo, null, acaoHTML())
      : '<div style="padding:20px 4px 60px"><h2 style="font-size:20px;margin:0 0 20px">Rupturas</h2>'+corpo+'</div>';
    main.innerHTML='<div class="rup">'+tela+'</div>';
    ligar(main);
  }
  function redesenhar(foco){
    if(!montada()) return;
    desenhar(MAIN);
    var f=foco && MAIN.querySelector(foco);
    if(f){ try{ f.focus({ preventScroll:true }); }catch(e){ f.focus(); } }
    return f;
  }
  function irAba(a, foco){
    if(!ABAS.some(function(x){ return x[0]===a; })) return;
    S.aba=a; redesenhar(foco ? '#rup-tab-'+a : null);
  }
  function ligar(main){
    var q=function(s){ return main.querySelectorAll(s); };
    q('[data-inf]').forEach(function(b){
      var estava=false;
      var fechar=function(){ b.classList.add('fx'); b.blur(); };
      b.onkeydown=function(e){ if(e.key==='Escape'){ e.stopPropagation(); fechar(); } };
      b.onmousedown=function(){ estava=(document.activeElement===b); };
      b.onclick=function(){ if(estava) fechar(); else b.focus(); estava=false; };
      b.onfocus=function(){ b.classList.remove('fx'); };
      b.onmouseleave=function(){ b.classList.remove('fx'); };
    });
    q('[data-aba]').forEach(function(b){
      b.onclick=function(){ irAba(b.getAttribute('data-aba'), true); };
      b.onkeydown=function(e){
        var i=ABAS.map(function(x){ return x[0]; }).indexOf(S.aba);
        var para=({ ArrowRight:i+1, ArrowLeft:i-1, Home:0, End:ABAS.length-1 })[e.key];
        if(para==null) return;
        e.preventDefault();
        irAba(ABAS[(para+ABAS.length)%ABAS.length][0], true);
      };
    });
    q('[data-mes]').forEach(function(s){ s.onchange=function(){
      var v=+s.value;
      if(v>=N_MES-ESCOLHA && v<N_MES){ S.mes=v; redesenhar('[data-mes]'); }
    }; });
    q('[data-so]').forEach(function(b){ b.onclick=function(){
      var v=b.getAttribute('data-so');
      if(v==='corte' || v==='todos'){ S.so=v; redesenhar('[data-so="'+v+'"]'); }
    }; });
    q('[data-ord]').forEach(function(b){ b.onclick=function(){
      var c=b.getAttribute('data-ord');
      if(!COLS.some(function(x){ return x[0]===c; })) return;
      if(S.ord===c) S.dir=-S.dir; else { S.ord=c; S.dir=(c==='nome') ? 1 : -1; }
      redesenhar('[data-ord="'+c+'"]');
    }; });
    q('[data-rec]').forEach(function(b){ b.onclick=function(){
      var l=LINHAS[+b.getAttribute('data-rec')];
      if(!l) return;
      S.rec[l[0]]=!S.rec[l[0]];
      redesenhar('[data-rec="'+b.getAttribute('data-rec')+'"]');
    }; });
    q('[data-rec-todas]').forEach(function(b){ b.onclick=function(){
      var fechar=!LINHAS.every(function(l){ return S.rec[l[0]]; });
      LINHAS.forEach(function(l){ S.rec[l[0]]=fechar; });
      redesenhar('[data-rec-todas]');
    }; });
    // a busca redesenha a cada letra e devolve o cursor ao fim do campo
    q('[data-q]').forEach(function(inp){ inp.oninput=function(){
      S.q=inp.value;
      var f=redesenhar('[data-q]');
      if(f && f.setSelectionRange){ var n=f.value.length; try{ f.setSelectionRange(n, n); }catch(e){} }
    }; });
  }
  function render(main){ if(!main) return; MAIN=main; desenhar(main); }
  /* A PORTA DE FORA (RUP.render): o index.html redesenha a área aberta a cada 60 s. O dado é
     fixo, então se a tela já está montada neste `main`, não redesenha (não perde foco, busca
     nem o que está recolhido). */
  function renderDeFora(main){
    if(main && main===MAIN && main.querySelector('.rup')) return;
    render(main);
  }

  window.RUP={ render:renderDeFora,
    aba:function(a){ if(a) irAba(a, false); return S.aba; },
    mes:function(i){ if(i!=null && i>=N_MES-ESCOLHA && i<N_MES){ S.mes=i; redesenhar(); } return S.mes; },
    _mes:mes, _reps:reps };
})();
