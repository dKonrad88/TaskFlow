/* ══ 🎭 COMERCIAL › POSITIVAÇÃO — SIMULAÇÃO das seis ideias de melhoria (hub-positivacao-sim1) ══
   TEMPORÁRIO. Pedido do Diego (05/12/2026), depois de eu sugerir seis melhorias tiradas de como
   se acompanha meta de venda em outros lugares: "Faz uma simulação com essas novas ideias suas,
   para ver uma a uma como ficaria".

   Como liga: botão "Simular" no cabeçalho da Positivação (hub-positivacao7.js › simLigar). Este
   arquivo e o hub-positivacao-sim1.css só são baixados nesse clique. A partir daí quem desenha
   a tela é o `PSV_SIM.render(main, K)` daqui — `K` é o KIT do arquivo da tela (o dado de
   novembro e as mesmas funções de conta e de desenho; nada é recalculado de outro jeito).
   Um aviso flutuante embaixo troca de ideia (uma por vez) e tem o "Sair".

   AS SEIS IDEIAS (os números são os da minha resposta a ele):
     1 Ritmo .......... como estaria a tela em 15/11: risco de "onde deveria estar", projeção de
                        fechamento e quanto precisa por semana.        → inventa só a DATA de hoje
     2 Semanas ........ quatro marcas por representante (bateu / não bateu cada semana).  → dado real
     3 Clientes ....... quantos clientes compraram, do total da carteira.  → números INVENTADOS
     4 Ordenar ........ engrenagem com "ordenar por"; abre pelo que falta em kg.          → dado real
     5 Faixas ......... tira com quantos bateram / perto / no meio / abaixo de 40%.       → dado real
     6 Mês anterior ... variação em pontos contra outubro.                → outubro INVENTADO

   ⚠️ REPO PÚBLICO: o que é inventado (CLIENTES, OUTUBRO) é FICTÍCIO de propósito e fica só neste
      arquivo. Os nomes são os primeiros nomes que a tela já mostra (exceção do Diego para a
      Positivação). Não há cliente, razão social nem código aqui — só contagens inventadas.
   ⚠️ Nada é gravado (sem localStorage). Um F5 volta à tela normal.
   ⚠️ Isto NÃO é o código de produção de nenhuma ideia: a que ele aprovar é construída de
      verdade no arquivo da tela, com o cuidado de sempre (larguras, 23 temas). Aqui o desenho
      foi conferido no tema claro e no escuro, não medido tema a tema. */
(function(){
  'use strict';

  var IDEIAS=[
    { n:1, nome:'Ritmo',        nota:'Como se hoje fosse 15/11, fim da 2ª semana.' },
    { n:2, nome:'Semanas',      nota:'Dado real de novembro.' },
    { n:3, nome:'Clientes',     nota:'Os números de clientes são inventados.' },
    { n:4, nome:'Ordenar',      nota:'Dado real de novembro. A ordem troca na engrenagem, lá em cima.' },
    { n:5, nome:'Faixas',       nota:'Dado real de novembro.' },
    { n:6, nome:'Mês anterior', nota:'Outubro é inventado.' }
  ];
  /* estado só de memória: a ideia na tela, a ordem da lista (ideia 4) e a engrenagem aberta */
  var S={ ideia:1, ordem:'falta', eng:false };
  var MAIN=null, KIT=null;

  /* ideia 1 — quantas semanas já fecharam no "hoje" simulado (2 = até 15/11) */
  var HOJE=2;
  /* ideia 3 — FICTÍCIO: [clientes na carteira, clientes que compraram o produto no mês] */
  var CLIENTES={ Fernando:[64,41], Vanderlei:[58,22], Adelmo:[47,26], Jean:[52,19], Fabiano:[45,6],
    Patrick:[49,17], Jardel:[55,14], Everson:[38,12], Valdeni:[44,9], 'José':[36,8], Gilmar:[51,7],
    Matheus:[60,9], Geferson:[46,6], Joel:[40,3] };
  /* ideia 6 — FICTÍCIO: % da meta que cada um teria feito em outubro (e o total do mês) */
  var OUTUBRO={ total:52, por:{ Fernando:128, Vanderlei:96, Adelmo:81, Jean:47, Fabiano:70,
    Patrick:38, Jardel:42, Everson:30, Valdeni:35, 'José':15, Gilmar:29, Matheus:22, Geferson:11,
    Joel:9 } };

  function soma(a){ var s=0; for(var i=0;i<a.length;i++) s+=(+a[i]||0); return s; }
  function attr(K, t){ return K.esc(t).replace(/\n/g,'&#10;'); }
  /* o percentual inteiro que a tela mostra, como número */
  function pctNum(K, v, m){ var p=parseInt(K.pct(v, m), 10); return isNaN(p) ? 0 : p; }
  /* põe uma linha a mais no fim de um cartão já desenhado pela tela */
  function comLinha(cartao, linha){ return cartao.replace(/<\/article>$/, linha+'</article>'); }

  /* ── ideia 6: a variação contra outubro, em pontos percentuais ─────────────────────────────
     Compara % com %, porque a meta muda de um mês para o outro. A seta e a palavra vêm sempre
     juntas com a cor. */
  function variacao(agora, antes, comMes){
    var d=agora-antes, fim=comMes ? ' vs. outubro' : '';
    if(d===0) return '<span class="psv-x-d">= igual'+(comMes?' a outubro':'')+'</span>';
    var n=Math.abs(d);
    return '<span class="psv-x-d '+(d>0?'up':'down')+'">'+(d>0?'▲ ':'▼ ')+n+(n===1?' ponto':' pontos')+fim+'</span>';
  }

  /* ── os cartões ─────────────────────────────────────────────────────────────────────────── */
  function cartoes(K, C){
    var P=K.P, lista=K.cartoesLista(P, C);
    if(S.ideia===1) return cartoesRitmo(K, C, lista);
    return '<section class="psv-sems">'+lista.map(function(o){
      var c=K.cartaoHTML(o);
      if(o.mes && S.ideia===3){
        var cart=0, pos=0;
        C.reps.forEach(function(r){ var x=CLIENTES[r.nome]||[0,0]; cart+=x[0]; pos+=x[1]; });
        c=comLinha(c, '<div class="psv-s-bat psv-x-l"><b>'+K.n0(pos)+'</b> de '+K.n0(cart)+' clientes · '
          +(cart>0 ? Math.round(pos/cart*100) : 0)+'%</div>');
      }
      if(o.mes && S.ideia===6){
        c=comLinha(c, '<div class="psv-s-bat psv-x-l">Outubro: '+OUTUBRO.total+'% · '
          +variacao(pctNum(K, o.v, o.m), OUTUBRO.total, false)+'</div>');
      }
      return c;
    }).join('')+'</section>';
  }

  /* ideia 1 — a tela como estaria no meio do mês. O cartão do mês ganha o risco de "onde
     deveria estar" (a soma das metas das semanas já fechadas), a projeção no ritmo atual
     (vendido ÷ semanas fechadas × semanas do mês) e quanto precisa por semana para bater.
     As semanas que ainda não começaram aparecem sem número. */
  function cartoesRitmo(K, C, lista){
    var P=K.P, T=P.semanas.length, n=C.reps.length;
    var vend=soma(C.sem.slice(0, HOJE).map(function(s){ return s.vend; }));
    var esperado=soma(C.sem.slice(0, HOJE).map(function(s){ return s.meta; }));
    var meta=C.meta, proj=vend/HOJE*T, okP=proj>=meta;
    var pp=Math.round(proj/meta*100); if(pp>=100 && !okP) pp=99;
    var cxSem=Math.round(Math.max(0, meta-vend)/(T-HOJE)/P.kgPorCaixa);
    var noRitmo=C.reps.filter(function(r){ return r.meta>0 && soma(r.v.slice(0, HOJE))/HOJE*T>=r.meta; }).length;
    var ate=String(P.semanas[HOJE-1]).split(' a ')[1]||'';
    var dica=attr(K, 'Todos · até '+ate+'\nVendido: '+K.n2(vend)+' kg\nMeta do mês: '+K.n2(meta)+' kg'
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
      var p=String(o.rot).split(' a '), ini=p[0]+'/'+String(p[1]||'').split('/')[1];
      h+='<article class="psv-folha psv-sem psv-x-fut">'
        +'<div class="psv-rot">'+K.esc(o.rot)+'</div>'
        +'<div class="psv-s-pct">—</div>'
        +'<span class="psv-m" aria-hidden="true"><i style="width:0"></i></span>'
        +'<div class="psv-s-kg">Meta: <b>'+K.kg(o.m)+'</b></div>'
        +'<div class="psv-s-bat">Começa em '+K.esc(ini)+'</div>'
        +'</article>';
    });
    return '<section class="psv-sems">'+h+'</section>';
  }

  /* ── ideia 5: a tira das faixas ─────────────────────────────────────────────────────────────
     Cada pessoa cai na primeira faixa que serve, pelo percentual INTEIRO que a lista mostra
     (quem aparece com 70% está em "perto", sem depender de casa decimal). */
  function faixas(K, C){
    var F=[ { k:'b1', um:'bateu a meta', rot:'bateram a meta', t:function(r){ return K.bateu(r.vend, r.meta); } },
            { k:'b2', rot:'perto · 70 a 99%',   t:function(r, p){ return p>=70; } },
            { k:'b3', rot:'no meio · 40 a 69%', t:function(r, p){ return p>=40; } },
            { k:'b4', rot:'abaixo de 40%',      t:function(){ return true; } } ];
    F.forEach(function(f){ f.nomes=[]; });
    C.reps.slice().sort(function(a,b){ return (b.frac-a.frac)||(b.vend-a.vend); }).forEach(function(r){
      var p=pctNum(K, r.vend, r.meta);
      for(var i=0;i<F.length;i++){ if(F[i].t(r, p)){ F[i].nomes.push(r.nome); break; } }
    });
    var txt=function(f){ return f.nomes.length+' '+(f.nomes.length===1 && f.um ? f.um : f.rot); };
    return '<section class="psv-folha psv-x-fx">'
      +'<div class="psv-x-fxb" role="img" aria-label="'+attr(K, F.map(txt).join(', '))+'">'
        +F.map(function(f){ return f.nomes.length ? '<i class="'+f.k+'" style="flex-grow:'+f.nomes.length+'"></i>' : ''; }).join('')
      +'</div>'
      +'<div class="psv-x-fxl">'
        +F.map(function(f){ return '<span title="'+attr(K, f.nomes.join(', ')||'ninguém')+'"><i class="'+f.k+'" aria-hidden="true"></i>'
          +'<b>'+f.nomes.length+'</b> '+(f.nomes.length===1 && f.um ? f.um : f.rot)+'</span>'; }).join('')
      +'</div></section>';
  }

  /* ── a lista por representante ──────────────────────────────────────────────────────────── */
  var ORDENS=[ ['pct','% da meta'], ['falta','Kg que falta'], ['vend','Kg vendido'] ];
  var CMP={
    pct:  function(a,b){ return (b.frac-a.frac)||(b.vend-a.vend); },
    falta:function(a,b){ return ((b.meta-b.vend)-(a.meta-a.vend))||(a.frac-b.frac); },
    vend: function(a,b){ return (b.vend-a.vend)||(b.frac-a.frac); }
  };
  /* ideia 2 — as quatro semanas de uma pessoa: quadrado cheio com ✓ = bateu, vazado = não */
  function semanasHTML(K, r){
    var P=K.P;
    return '<span class="psv-x-ws" role="img" aria-label="Semanas batidas: '+r.batidas+' de '+P.semanas.length+'">'
      +r.m.map(function(m, i){
        var ok=K.bateu(r.v[i], m);
        return '<span class="psv-x-w'+(ok?' ok':'')+'" title="'+attr(K, P.semanas[i]+' · '+K.n0(r.v[i])+' de '+K.n0(m)+' kg · '+(ok?'bateu':'não bateu'))+'">'
          +(ok?'<i class="ti ti-check" aria-hidden="true"></i>':'')+'</span>';
      }).join('')+'</span>';
  }
  function cabLista(leg){
    return '<section class="psv-folha psv-rank"><div class="psv-r-cab"><h3 class="psv-tit">Por representante</h3>'
      +'<span class="psv-x-legs">'+leg+'</span></div><div role="list">';
  }
  var LEG_META='<span class="psv-leg"><i aria-hidden="true"></i>meta do mês</span>';

  function rank(K, C){
    var P=K.P;
    if(S.ideia===1) return rankRitmo(K, C);
    var maior=Math.max.apply(null, C.reps.map(function(r){ return r.frac; }).concat([0]));
    var escala=Math.max(1.5, Math.ceil(maior*4)/4), risco=(100/escala).toFixed(3)+'%';
    var ordem=(S.ideia===4 && CMP[S.ordem]) ? S.ordem : 'pct';
    var leg=LEG_META;
    if(S.ideia===2) leg='<span class="psv-leg"><span class="psv-x-w ok" aria-hidden="true"><i class="ti ti-check"></i></span>semana batida</span>'+leg;
    if(S.ideia===4){
      var nomeOrdem=ORDENS.filter(function(o){ return o[0]===ordem; })[0][1];
      leg='<span class="psv-leg">ordem: '+nomeOrdem.toLowerCase()+'</span>'+leg;
    }
    var h=cabLista(leg);
    C.reps.slice().sort(CMP[ordem]).forEach(function(r){
      var ok=K.bateu(r.vend, r.meta);
      var w=Math.max(0, Math.min(r.frac/escala*100, 100)).toFixed(1)+'%';
      var x='', lin=false;
      if(S.ideia===2){ x=semanasHTML(K, r); lin=true; }
      if(S.ideia===3){
        var c=CLIENTES[r.nome]||[0,0];
        x='<span class="psv-x-s">'+c[1]+' de '+c[0]+' clientes · '+(c[0]>0 ? Math.round(c[1]/c[0]*100) : 0)+'%</span>';
      }
      if(S.ideia===6 && OUTUBRO.por[r.nome]!=null){
        x='<span class="psv-x-s">'+variacao(pctNum(K, r.vend, r.meta), OUTUBRO.por[r.nome], true)+'</span>';
      }
      h+='<div class="psv-r'+(ok?' ok':'')+'" role="listitem" title="'
          +K.dica(r.nome+' · mês', r.vend, r.meta, ['Semanas batidas: '+r.batidas+' de '+P.semanas.length])+'">'
        +'<div class="psv-r-nome'+(x ? ' psv-x-nm'+(lin?' lin':'') : '')+'">'
          +(x ? '<span class="psv-x-n">'+K.esc(r.nome)+'</span>'+x : K.esc(r.nome))+'</div>'
        +'<span class="psv-r-bar" aria-hidden="true"><i style="width:'+w+'"></i><b style="left:'+risco+'"></b></span>'
        +'<div class="psv-r-kg"><b>'+K.kg(r.vend)+'</b> de '+K.kg(r.meta)+'</div>'
        +K.difHTML('psv-r-dif', r.vend, r.meta, P.kgPorCaixa)
        +'<div class="psv-r-pct">'+K.pct(r.vend, r.meta)+'</div>'
        +'<div class="psv-r-chk">'+(ok?K.CHECK('Bateu a meta do mês'):'')+'</div>'
        +'</div>';
    });
    return h+'</div></section>';
  }

  /* ideia 1 — a lista no meio do mês: a barra cheia é o vendido até hoje e a barra clara, por
     trás, até onde a pessoa chega se mantiver o ritmo. Ordem: da maior projeção para a menor. */
  function rankRitmo(K, C){
    var P=K.P, T=P.semanas.length, ate=String(P.semanas[HOJE-1]).split(' a ')[1]||'';
    var L=C.reps.map(function(r){
      var v=soma(r.v.slice(0, HOJE)), proj=v/HOJE*T;
      return { nome:r.nome, v:v, meta:r.meta, proj:proj, frac:r.meta>0 ? v/r.meta : 0, pf:r.meta>0 ? proj/r.meta : 0 };
    }).sort(function(a,b){ return (b.pf-a.pf)||(b.v-a.v); });
    var maior=Math.max.apply(null, L.map(function(x){ return x.pf; }).concat([0]));
    var escala=Math.max(1.5, Math.ceil(maior*4)/4), risco=(100/escala).toFixed(3)+'%';
    var wd=function(f){ return Math.max(0, Math.min(f/escala*100, 100)).toFixed(1)+'%'; };
    var h=cabLista('<span class="psv-leg"><u class="psv-x-lg" aria-hidden="true"></u>projeção no ritmo atual</span>'+LEG_META);
    L.forEach(function(x){
      var ok=K.bateu(x.v, x.meta), okP=x.proj>=x.meta;
      var pp=Math.round(x.pf*100); if(pp>=100 && !okP) pp=99;
      var dica=attr(K, x.nome+' · até '+ate+'\nVendido: '+K.n2(x.v)+' kg\nMeta do mês: '+K.n2(x.meta)+' kg'
        +'\nNo ritmo atual fecha em: '+K.n2(x.proj)+' kg ('+pp+'%)');
      h+='<div class="psv-r'+(ok?' ok':'')+'" role="listitem" title="'+dica+'">'
        +'<div class="psv-r-nome">'+K.esc(x.nome)+'</div>'
        +'<span class="psv-r-bar" aria-hidden="true"><u style="width:'+wd(x.pf)+'"></u><i style="width:'+wd(x.frac)+'"></i><b style="left:'+risco+'"></b></span>'
        +'<div class="psv-r-kg"><b>'+K.kg(x.v)+'</b> de '+K.kg(x.meta)+'</div>'
        +'<div class="psv-r-dif '+(okP?'ok':'falta')+'">No ritmo fecha em '+pp+'%</div>'
        +'<div class="psv-r-pct">'+K.pct(x.v, x.meta)+'</div>'
        +'<div class="psv-r-chk">'+(ok?K.CHECK('Já bateu a meta do mês'):'')+'</div>'
        +'</div>';
    });
    return h+'</div></section>';
  }

  /* ── cabeçalho: as etiquetas de sempre e, na ideia 4, a engrenagem com "ordenar por" ────── */
  function acao(K){
    var P=K.P, eng='';
    if(S.ideia===4){
      eng='<span class="psv-x-eng"><button type="button" class="psv-bt psv-x-engb" data-eng aria-haspopup="menu"'
        +' aria-expanded="'+(S.eng?'true':'false')+'" aria-label="Opções da lista" title="Opções da lista">'
        +'<i class="ti ti-settings" aria-hidden="true"></i></button>'
        +(S.eng ? '<div class="psv-x-menu" role="menu" aria-label="Ordenar por"><div class="psv-x-mt" aria-hidden="true">Ordenar por</div>'
            +ORDENS.map(function(o){
              var on=o[0]===S.ordem;
              return '<button type="button" role="menuitemradio" aria-checked="'+(on?'true':'false')+'" data-ordem="'+o[0]+'">'
                +'<span>'+o[1]+'</span>'+(on?'<i class="ti ti-check" aria-hidden="true"></i>':'')+'</button>';
            }).join('')+'</div>' : '')
        +'</span>';
    }
    return '<span class="psv-chip">'+K.esc(P.produto)+'</span><span class="psv-chip">'+K.esc(P.mes)+'</span>'+eng;
  }

  /* ── o aviso flutuante: troca de ideia (uma por vez) e sai ──────────────────────────────── */
  function aviso(K){
    var I=IDEIAS[S.ideia-1];
    return '<div class="psv-sim" role="group" aria-label="Simulação">'
      +'<div class="psv-sim-l"><span class="psv-sim-t">Simulação</span>'
      +IDEIAS.map(function(i){
        var on=i.n===S.ideia;
        return '<button type="button" class="psv-sg'+(on?' on':'')+'" data-ideia="'+i.n+'" aria-pressed="'+(on?'true':'false')+'">'
          +i.n+' · '+K.esc(i.nome)+'</button>';
      }).join('')
      +'<button type="button" class="psv-sg sair" data-sair>Sair</button></div>'
      +'<div class="psv-sim-c">'+K.esc(I.nota)+'</div>'
      +'</div>';
  }

  function trocar(n){
    n=Math.max(1, Math.min(IDEIAS.length, n));
    S.ideia=n; S.eng=false; S.ordem='falta';
    render(MAIN, KIT);
    var b=MAIN && MAIN.querySelector('.psv-sim .psv-sg.on');
    if(b) b.focus();
  }
  function ligar(main){
    var q=function(s){ return main.querySelectorAll(s); };
    q('[data-ideia]').forEach(function(b){ b.onclick=function(){ trocar(+b.getAttribute('data-ideia')); }; });
    q('[data-sair]').forEach(function(b){ b.onclick=function(){ S.eng=false; KIT.sair(); }; });
    q('[data-eng]').forEach(function(b){ b.onclick=function(){
      S.eng=!S.eng; render(MAIN, KIT);
      var f=MAIN.querySelector(S.eng ? '.psv-x-menu [aria-checked="true"]' : '[data-eng]');
      if(f) f.focus();
    }; });
    q('[data-ordem]').forEach(function(b){ b.onclick=function(){
      S.ordem=b.getAttribute('data-ordem'); S.eng=false; render(MAIN, KIT);
      var f=MAIN.querySelector('[data-eng]'); if(f) f.focus();
    }; });
    // setas ← → no aviso passam de uma ideia para a outra
    q('.psv-sim').forEach(function(a){ a.onkeydown=function(e){
      if(e.key==='ArrowRight'){ e.preventDefault(); trocar(S.ideia+1); }
      if(e.key==='ArrowLeft'){ e.preventDefault(); trocar(S.ideia-1); }
    }; });
  }

  function render(main, K){
    if(!main || !K) return;
    MAIN=main; KIT=K;
    var C=K.calc(K.P);
    var corpo='<div class="psv-corpo">'+cartoes(K, C)+(S.ideia===5 ? faixas(K, C) : '')+rank(K, C)+'</div>';
    var tela=(typeof _cpTela==='function')
      ? _cpTela('Positivação', '', corpo, null, acao(K))
      : '<div style="padding:20px 4px 60px"><h2 style="font-size:20px;margin:0 0 20px">Positivação</h2>'+corpo+'</div>';
    // `psv-xl` = lista com a coluna do nome mais larga (ideias que põem algo junto do nome)
    var larga=(S.ideia===2 || S.ideia===3 || S.ideia===6);
    main.innerHTML='<div class="psv psv-x'+S.ideia+(larga?' psv-xl':'')+'">'+tela+aviso(K)+'</div>';
    ligar(main);
  }

  /* a engrenagem fecha com clique fora ou Esc (só enquanto a simulação está na tela) */
  function naTela(){ return !!(MAIN && MAIN.querySelector('.psv-sim')); }
  document.addEventListener('click', function(e){
    if(!S.eng || !naTela()) return;
    if(e.target && e.target.closest && e.target.closest('.psv-x-eng')) return;
    S.eng=false; render(MAIN, KIT);
  });
  document.addEventListener('keydown', function(e){
    if(e.key!=='Escape' || !S.eng || !naTela()) return;
    S.eng=false; render(MAIN, KIT);
    var f=MAIN.querySelector('[data-eng]'); if(f) f.focus();
  });

  window.PSV_SIM={ render:render, ideia:function(n){ if(n && naTela()) trocar(+n); return S.ideia; } };
})();
