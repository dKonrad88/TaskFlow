/* ══ 🎭 COMERCIAL › CAMPANHA › FOCO — SIMULAÇÃO das ideias que dependem de dado (hub-positivacao-sim3) ══
   (sim3 = o sim2 acompanhando o hub-positivacao14.js, de 07/12/2026: as semanas viraram ROTAS e
    a tela passou a trabalhar em ordem de rota — Rota 1 = 09 a 15/11 … Rota 4 = 02 a 08/11. O
    RITMO precisa do tempo correndo, então usa `K.Pcal`, o mesmo mês em ordem de CALENDÁRIO: lá
    os cartões aparecem Rota 4, Rota 1, Rota 2, Rota 3. As outras duas ideias seguem a tela. A
    tira das faixas saiu da tela e, com ela, daqui.)
   TEMPORÁRIO. Em 05/12/2026 sugeri seis melhorias ao Diego e ele pediu uma simulação para ver
   "uma a uma" (hub-positivacao-sim1). Depois disse "Pode fazer, e vemos quais desses vou ficar":
   as três que usam só dado real (Semanas, Ordenar, Faixas) entraram na tela de verdade, no
   hub-positivacao8.js. Aqui ficaram as TRÊS que não dá para fazer de verdade ainda:
     · Ritmo .......... como estaria a tela em 15/11: risco de "onde deveria estar", projeção de
                        fechamento e quanto precisa por semana. Só faz sentido com o mês em
                        andamento — novembro já fechou.            → inventa só a DATA de hoje
     · Clientes ....... quantos clientes compraram, do total da carteira.  → números INVENTADOS
     · Mês anterior ... variação em pontos contra outubro.                → outubro INVENTADO

   Como liga: botão "Simular" no cabeçalho da tela (hub-positivacao14.js › simLigar). Este
   arquivo e o hub-positivacao-sim3.css só são baixados nesse clique. O `PSV_SIM.render(main, K)`
   NÃO redesenha a tela por conta própria: chama o `K.desenhar(main, opt)` da tela e só passa
   as variações (uma linha a mais no cartão do mês, uma linha embaixo do nome, ou — no Ritmo —
   o corpo inteiro). Assim a simulação anda sempre em cima da tela de verdade, com as rotas e
   a engrenagem funcionando.

   ⚠️ REPO PÚBLICO: o que é inventado (CLIENTES, OUTUBRO) é FICTÍCIO de propósito e fica só neste
      arquivo. Os nomes são os primeiros nomes que a tela já mostra (exceção do Diego para a
      Positivação). Não há cliente, razão social nem código aqui — só contagens inventadas.
   ⚠️ Nada é gravado (sem localStorage). Um F5 volta à tela normal.
   ⚠️ Isto NÃO é o código de produção de nenhuma ideia: a que ele aprovar é construída de
      verdade no arquivo da tela, quando o dado existir. Aqui o desenho foi conferido no tema
      claro e no escuro, não medido tema a tema. */
(function(){
  'use strict';

  var IDEIAS=[
    { k:'ritmo',    nome:'Ritmo',        nota:'Como se hoje fosse 15/11, fim da 2ª semana.' },
    { k:'clientes', nome:'Clientes',     nota:'Os números de clientes são inventados.' },
    { k:'outubro',  nome:'Mês anterior', nota:'Outubro é inventado.' }
  ];
  var S={ ideia:'ritmo' };
  var MAIN=null, KIT=null;

  /* Ritmo — quantas semanas já fecharam no "hoje" simulado (2 = até 15/11) */
  var HOJE=2;
  /* Clientes — FICTÍCIO: [clientes na carteira, clientes que compraram o produto no mês] */
  var CLIENTES={ Fernando:[64,41], Vanderlei:[58,22], Adelmo:[47,26], Jean:[52,19], Fabiano:[45,6],
    Patrick:[49,17], Jardel:[55,14], Everson:[38,12], Valdeni:[44,9], 'José':[36,8], Gilmar:[51,7],
    Matheus:[60,9], Geferson:[46,6], Joel:[40,3] };
  /* Mês anterior — FICTÍCIO: % da meta que cada um teria feito em outubro (e o total do mês) */
  var OUTUBRO={ total:52, por:{ Fernando:128, Vanderlei:96, Adelmo:81, Jean:47, Fabiano:70,
    Patrick:38, Jardel:42, Everson:30, Valdeni:35, 'José':15, Gilmar:29, Matheus:22, Geferson:11,
    Joel:9 } };

  function indice(){ for(var i=0;i<IDEIAS.length;i++){ if(IDEIAS[i].k===S.ideia) return i; } return 0; }

  /* ── Mês anterior: a variação contra outubro, em pontos percentuais ───────────────────────
     Compara % com %, porque a meta muda de um mês para o outro. A seta e a palavra vêm sempre
     juntas com a cor. */
  function variacao(agora, antes, comMes){
    var d=agora-antes;
    if(d===0) return '<span class="psv-x-d">= igual'+(comMes?' a outubro':'')+'</span>';
    var n=Math.abs(d);
    return '<span class="psv-x-d '+(d>0?'up':'down')+'">'+(d>0?'▲ ':'▼ ')+n+(n===1?' ponto':' pontos')
      +(comMes?' vs. outubro':'')+'</span>';
  }

  /* ── Ritmo: a tela como estaria no meio do mês ────────────────────────────────────────────
     O cartão do mês ganha o risco de "onde deveria estar" (a soma das metas das semanas já
     fechadas), a projeção no ritmo atual (vendido ÷ semanas fechadas × semanas do mês) e
     quanto precisa por semana para bater. As semanas que não começaram ficam sem número.
     ⚠️ A projeção é linear: erra com quem vende em pico (o Fabiano aparece com 9% em 15/11 e
        fechou novembro em 63%). */
  function cartoesRitmo(K, C){
    var P=K.Pcal||K.P, T=P.semanas.length, n=C.reps.length, lista=K.cartoesLista(P, C);
    var vend=K.soma(C.sem.slice(0, HOJE).map(function(s){ return s.vend; }));
    var esperado=K.soma(C.sem.slice(0, HOJE).map(function(s){ return s.meta; }));
    var meta=C.meta, proj=vend/HOJE*T, okP=proj>=meta;
    var pp=Math.round(proj/meta*100); if(pp>=100 && !okP) pp=99;
    var cxSem=Math.round(Math.max(0, meta-vend)/(T-HOJE)/P.kgPorCaixa);
    var noRitmo=C.reps.filter(function(r){ return r.meta>0 && K.soma(r.v.slice(0, HOJE))/HOJE*T>=r.meta; }).length;
    var ate=String(P.semanas[HOJE-1]).split(' a ')[1]||'';
    var dica=K.attr('Todos · até '+ate+'\nVendido: '+K.n2(vend)+' kg\nMeta do mês: '+K.n2(meta)+' kg'
      +'\nEsperado até hoje: '+K.n2(esperado)+' kg\nNo ritmo atual fecha em: '+K.n2(proj)+' kg');
    var h='<article class="psv-folha psv-sem mes" title="'+dica+'">'
      +'<div class="psv-rot">'+K.esc(lista[0].rot)+' · até '+K.esc(ate)+'</div>'
      +'<div class="psv-s-pct">'+K.pct(vend, meta)+'</div>'
      +'<span class="psv-m psv-x-m" aria-hidden="true"><i style="width:'+K.larg(vend, meta)+'"></i>'
        +'<b style="left:'+K.larg(esperado, meta)+'"></b></span>'
      +'<div class="psv-s-kg"><b>'+K.kg(vend)+'</b> de '+K.kg(meta)+'</div>'
      +'<div class="psv-s-bat psv-x-esp"><i aria-hidden="true"></i><span>deveria estar em '+K.kg(esperado)+'</span></div>'
      +'<div class="psv-s-dif '+(okP?'ok':'falta')+'">No ritmo fecha em '+pp+'%</div>'
      +'<div class="psv-s-bat">Para bater: '+K.n0(cxSem)+' caixas por semana</div>'
      +'<div class="psv-s-bat">'+noRitmo+' de '+n+' no ritmo da meta</div>'
      +'</article>';
    lista.slice(1).forEach(function(o, i){
      if(i<HOJE){ h+=K.cartaoHTML(o); return; }
      // as datas vêm em `o.datas` ("16 a 22/11"); `o.rot` agora é o nome da rota
      var p=String(o.datas||o.rot).split(' a '), ini=p[0]+'/'+String(p[1]||'').split('/')[1];
      h+='<article class="psv-folha psv-sem psv-x-fut">'
        +'<div class="psv-rot">'+K.esc(o.rot)+(o.datas ? '<span class="psv-rot-d">'+K.esc(o.datas)+'</span>' : '')+'</div>'
        +'<div class="psv-s-pct">—</div>'
        +'<span class="psv-m" aria-hidden="true"><i style="width:0"></i></span>'
        +'<div class="psv-s-kg">Meta: <b>'+K.kg(o.m)+'</b></div>'
        +'<div class="psv-s-bat">Começa em '+K.esc(ini)+'</div>'
        +'</article>';
    });
    return '<section class="psv-sems">'+h+'</section>';
  }
  /* a lista no meio do mês: a barra cheia é o vendido até hoje e a barra clara, por trás, até
     onde a pessoa chega se mantiver o ritmo. Ordem: da maior projeção para a menor. As marcas
     das semanas ficam de fora (duas ainda não aconteceram). */
  function rankRitmo(K, C){
    var P=K.Pcal||K.P, T=P.semanas.length, ate=String(P.semanas[HOJE-1]).split(' a ')[1]||'';
    var L=C.reps.map(function(r){
      var v=K.soma(r.v.slice(0, HOJE)), proj=v/HOJE*T;
      return { nome:r.nome, v:v, meta:r.meta, proj:proj, frac:r.meta>0 ? v/r.meta : 0, pf:r.meta>0 ? proj/r.meta : 0 };
    }).sort(function(a,b){ return (b.pf-a.pf)||(b.v-a.v); });
    var maior=Math.max.apply(null, L.map(function(x){ return x.pf; }).concat([0]));
    var escala=Math.max(1.5, Math.ceil(maior*4)/4), risco=(100/escala).toFixed(3)+'%';
    var wd=function(f){ return Math.max(0, Math.min(f/escala*100, 100)).toFixed(1)+'%'; };
    var h=K.cabListaHTML('<span class="psv-leg"><u class="psv-x-lg" aria-hidden="true"></u>projeção no ritmo atual</span>'+K.LEG_META);
    L.forEach(function(x){
      var ok=K.bateu(x.v, x.meta), okP=x.proj>=x.meta;
      var pp=Math.round(x.pf*100); if(pp>=100 && !okP) pp=99;
      var dica=K.attr(x.nome+' · até '+ate+'\nVendido: '+K.n2(x.v)+' kg\nMeta do mês: '+K.n2(x.meta)+' kg'
        +'\nNo ritmo atual fecha em: '+K.n2(x.proj)+' kg ('+pp+'%)');
      h+='<div class="psv-r'+(ok?' ok':'')+'" role="listitem" title="'+dica+'">'
        +K.nomeHTML(x.nome, '', '')
        +'<span class="psv-r-bar" aria-hidden="true"><u style="width:'+wd(x.pf)+'"></u><i style="width:'+wd(x.frac)+'"></i><b style="left:'+risco+'"></b></span>'
        +'<div class="psv-r-kg"><b>'+K.kg(x.v)+'</b> de '+K.kg(x.meta)+'</div>'
        +'<div class="psv-r-dif '+(okP?'ok':'falta')+'">No ritmo fecha em '+pp+'%</div>'
        +'<div class="psv-r-pct">'+K.pct(x.v, x.meta)+'</div>'
        +'<div class="psv-r-chk">'+(ok?K.CHECK('Já bateu a meta do mês'):'')+'</div>'
        +'</div>';
    });
    return h+'</div></section>';
  }

  /* ── o aviso flutuante: troca de ideia (uma por vez) e sai ──────────────────────────────── */
  function aviso(K){
    var I=IDEIAS[indice()];
    return '<div class="psv-sim" role="group" aria-label="Simulação">'
      +'<div class="psv-sim-l"><span class="psv-sim-t">Simulação</span>'
      +IDEIAS.map(function(i){
        var on=i.k===S.ideia;
        return '<button type="button" class="psv-sg'+(on?' on':'')+'" data-ideia="'+i.k+'" aria-pressed="'+(on?'true':'false')+'">'
          +K.esc(i.nome)+'</button>';
      }).join('')
      +'<button type="button" class="psv-sg sair" data-sair>Sair</button></div>'
      +'<div class="psv-sim-c">'+K.esc(I.nota)+'</div>'
      +'</div>';
  }
  function trocar(k){
    if(!IDEIAS.some(function(i){ return i.k===k; })) return;
    S.ideia=k;
    render(MAIN, KIT);
    var b=MAIN && MAIN.querySelector('.psv-sim .psv-sg.on');
    if(b) b.focus();
  }
  function passo(d){ trocar(IDEIAS[Math.max(0, Math.min(IDEIAS.length-1, indice()+d))].k); }
  /* chamado pelo `ligar()` da tela, depois de cada desenho */
  function ligar(main){
    var q=function(s){ return main.querySelectorAll(s); };
    q('[data-ideia]').forEach(function(b){ b.onclick=function(){ trocar(b.getAttribute('data-ideia')); }; });
    q('[data-sair]').forEach(function(b){ b.onclick=function(){ KIT.sair(); }; });
    // setas ← → no aviso passam de uma ideia para a outra
    q('.psv-sim').forEach(function(a){ a.onkeydown=function(e){
      if(e.key==='ArrowRight'){ e.preventDefault(); passo(1); }
      if(e.key==='ArrowLeft'){ e.preventDefault(); passo(-1); }
    }; });
  }

  function render(main, K){
    if(!main || !K) return;
    MAIN=main; KIT=K;
    var C=K.calc(K.P);
    var opt={ semSimular:true, classe:'psv-x-'+S.ideia, depois:aviso(K), ligar:ligar };
    if(S.ideia==='ritmo'){
      // o corpo inteiro é outro; a engrenagem some (a ordem ali é a da projeção).
      // O Ritmo conta o mês em ordem de CALENDÁRIO (`Pcal`), não de rota.
      var Cc=K.calc(K.Pcal||K.P);
      opt.corpo='<div class="psv-corpo">'+cartoesRitmo(K, Cc)+rankRitmo(K, Cc)+'</div>';
      opt.semEng=true;
    }
    if(S.ideia==='clientes'){
      var cart=0, pos=0;
      C.reps.forEach(function(r){ var x=CLIENTES[r.nome]||[0,0]; cart+=x[0]; pos+=x[1]; });
      opt.mesLinha='<div class="psv-s-bat psv-x-l"><b>'+K.n0(pos)+'</b> de '+K.n0(cart)+' clientes · '
        +(cart>0 ? Math.round(pos/cart*100) : 0)+'%</div>';
      opt.sub=function(r){
        var c=CLIENTES[r.nome]; if(!c) return '';
        return '<span class="psv-x-s">'+c[1]+' de '+c[0]+' clientes · '+(c[0]>0 ? Math.round(c[1]/c[0]*100) : 0)+'%</span>';
      };
    }
    if(S.ideia==='outubro'){
      opt.mesLinha='<div class="psv-s-bat psv-x-l">Outubro: '+OUTUBRO.total+'% · '
        +variacao(K.pctNum(C.vend, C.meta), OUTUBRO.total, false)+'</div>';
      opt.sub=function(r){
        if(OUTUBRO.por[r.nome]==null) return '';
        return '<span class="psv-x-s">'+variacao(K.pctNum(r.vend, r.meta), OUTUBRO.por[r.nome], true)+'</span>';
      };
    }
    K.desenhar(main, opt);
  }

  window.PSV_SIM={ render:render,
    ideia:function(k){ if(k && MAIN && MAIN.querySelector('.psv-sim')) trocar(k); return S.ideia; } };
})();
