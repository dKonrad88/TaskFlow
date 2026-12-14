/* ══ Qualidade › Análise sensorial — TELA INICIAL ════════════════════════════════════════════
   Namespace SENS · prefixo .sn- · par do hub-sensorial10.css

   ⭐ (14/12/2026, par 10) O PAINEL VIROU DUAS ABAS COM LISTA: "Para avaliar" e "Encerrados", no jeito
      das abas do Financeiro, tabela no formato da Cobertura, agrupar e filtros dentro do funil
      e MOTIVO do teste. Ver o bloco "a lista em ABAS" (`inicio`). O par 9 (colunas) fica de
      histórico.

   ⭐ (14/12/2026, par 9) A LISTA VIROU PAINEL de duas colunas, "Para avaliar" e "Encerrados", igual
      ao painel de Projetos, e os filtros Todos/Para avaliar/Encerrados SAÍRAM. (O par 10 trocou o painel por abas com lista.)

   ⭐ (14/12/2026) "APRESENTAR" SAIU DE DENTRO DO TESTE E VEIO PARA CÁ. Pedido do Diego: "A Tamires
      […] vai criando já os testes […] nem todos são feitos no mesmo dia, com isso, no dia que
      tera sensorial, ela precisa ter a opcao, de selecionar quais ela vai apresentar naquele
      momento, e a ordem, e com isso, quando chegarmos no final, ou seja, no resultado,
      automaticamente, ela vai para o teste dois". Mockup aprovado ("Pode construir").
      · Botão "Apresentar" no cabeçalho (só quando há teste em andamento) → painel "Sensorial de
        hoje": a ordem é a ordem em que ela CLICA; dá para trocar com as setinhas ou arrastando.
        Os que ela não marcou ficam em "Fica para outro dia".
      · "Começar" chama `sensApresentarLista(testes)` do index.html, que passa de um teste para o
        outro sozinho e fecha com o "Resumo de hoje".
      · Na simulação também funciona: apresenta os testes de mentira (só na memória).

   O QUE É: a tela que abre ao entrar em Análise sensorial, vista por quem está LOGADO.
   UMA lista só, uma linha enxuta por teste, com três filtros: Todos · Encerrados · Para avaliar.

   ⭐ (04/12/2026) Decisão do Diego, olhando a simulação com 25 testes: "Vamos deixar somente
      essas informações [as da linha enxuta]. E daí teria Todos, Encerrados, Para avaliar (Em
      andamento estaria junto ali, ou seja, na hora que se deu o start, vira em andamento)".
      · Acabou a seção separada "Para você avaliar" (linhas grandes com botão "Avaliar") e acabou
        o "Histórico" de cinco colunas: os dois viraram esta lista.
      · A vida de um teste tem dois estados à vista: EM ANDAMENTO (do start até encerrar — é o
        que o filtro "Para avaliar" mostra) e ENCERRADO. Os filtros "Avaliei" e "Em andamento"
        saíram.
      · Quem ainda tem de avaliar se reconhece pela FALTA do ✓ num teste em andamento; esses
        vêm no topo da lista.
   ⚠️ Leitura minha do pedido, não confirmada: "Para avaliar" mostra TODOS os testes em andamento,
      inclusive os que esta conta já avaliou (com ✓) — foi o que ele disse com "Em andamento
      estaria junto ali".

   Histórico da tela: 03/12 nasceu com cartões grandes; 04/12 de manhã virou linhas por dia
   (hub-sensorial2) e ganhou a simulação (3) e a proposta enxuta (4, 5).

   ⚠️ TESTE CEGO: a linha de um teste EM ANDAMENTO não mostra resultado nenhum, nem parcial. Só
      o encerrado mostra quem venceu. Quem ainda vai provar não pode ver o ranking antes.
   ⚠️ O QUE ESTE ARQUIVO NÃO FAZ: responder, resultados, editor e modo apresentação continuam no
      index.html (bloco "ANÁLISE SENSORIAL"). Daqui só se chama `abrirSensorial`,
      `editarTesteSensorial` e `novoTesteSensorial`.
   ⚠️ DEPENDE do index.html: `sensorialTestes`, `CURRENT_USER_ID`, `today` (são `let`/`const` de
      topo: lê-se pelo identificador nu, com guarda de `typeof`), `_sensMediaGeral`, `hubHead`,
      `escapeHTML`, `escapeAttr`, `toast`, `setQualidadeView`.
   ─────────────────────────────────────────────────────────────────────────────────────────── */
(function(){
  'use strict';

  var MAIN = null;
  // filtro, busca e "ver todos": só na memória — a tela sempre abre mostrando tudo.
  // `filtro`: 'todos' | 'encerrados' | 'avaliar' | 'rascunhos'. `todos` desfaz o corte dos
  // encerrados nos `LIM` mais recentes.
  // (par 10) `aba` 'avaliar' | 'encerrados' · `agrupar` 'nenhum' | 'produto' | 'motivo' (Para avaliar)
  //   · filtros: `fProd` (nomes de produto), `fMot` (ids de motivo; '' = sem motivo), `fPer` ('AAAA-MM')
  //   · `fAb` caixinha do funil aberta · `ddAb` qual lista dela está aberta · `ab` grupos que a
  //     pessoa abriu/fechou (chave → true/false; sem chave = o padrão)
  var S = { aba:'avaliar', agrupar:'nenhum', busca:'', fProd:[], fMot:[], fPer:[], fAb:false, ddAb:'', ab:{} };
  var LIM = 8;   // quantos ENCERRADOS aparecem antes do "Ver todos" (em andamento aparece sempre)
  // 🎭 SIMULAÇÃO (04/12/2026): lista de testes FICTÍCIOS que substitui os de verdade só no
  //    desenho desta tela. Pedido do Diego: "crie uma simulação, uns 20 de histórico e uns 5 para
  //    fazer, para vermos como será (…) somente a parte de fora". Liga pelo botão "Simular" do
  //    cabeçalho ou com `?simular=sensorial` no endereço (ver `simLigar` e o fim do arquivo);
  //    os testes vêm do hub-sensorial-sim2.js.
  // 🚨 NUNCA entra em `sensorialTestes` nem é gravada: fica só nesta variável. Misturar teste
  //    de mentira com os de verdade e alguém salvar = dado falso no banco.
  var SIM = null;

  // ── leitura ───────────────────────────────────────────────────────────────────────────────
  function testes(){
    if(SIM) return SIM;
    return (typeof sensorialTestes!=='undefined' && Array.isArray(sensorialTestes)) ? sensorialTestes : [];
  }
  function eu(){ return (typeof CURRENT_USER_ID!=='undefined') ? CURRENT_USER_ID : ''; }
  function hoje(){ return (typeof today!=='undefined' && today) ? today : new Date().toISOString().slice(0,10); }
  function plural(n, um, varios){ return n+' '+(n===1?um:varios); }

  function jaAvaliei(t){ var u=eu(); return (t.respostas||[]).some(function(r){ return r.avaliador===u; }); }
  // teste sem `criadoPor` é dado antigo: o app inteiro o trata como "de quem está olhando"
  function ehMeu(t){ return !t.criadoPor || t.criadoPor===eu(); }
  function ehRascunho(t){ return t.status==='rascunho'; }
  function ehEncerrado(t){ return t.status==='encerrado'; }
  // ⚠️ "aberto" (= EM ANDAMENTO) é tudo o que não é rascunho nem encerrado — inclusive teste
  //    antigo sem status
  function ehAberto(t){ return !ehRascunho(t) && !ehEncerrado(t); }
  function paraMim(t){ return ehAberto(t) && !jaAvaliei(t); }

  // ── datas ─────────────────────────────────────────────────────────────────────────────────
  // ⚠️ A lista antiga mostrava a data crua do banco ("2026-06-25"). Aqui ela sai como gente fala.
  var MESES = ['jan','fev','mar','abr','mai','jun','jul','ago','set','out','nov','dez'];
  function partes(iso){ return /^(\d{4})-(\d{2})-(\d{2})/.exec(iso||''); }
  function dataCurta(iso){
    var m=partes(iso); if(!m) return '';
    return m[3]+' '+MESES[(+m[2])-1]+(m[1]!==hoje().slice(0,4) ? ' '+m[1] : '');
  }
  function diasAte(iso){
    if(!partes(iso)) return null;
    // meio-dia nos dois lados: com meia-noite, o horário de verão faria a conta errar um dia
    var a=new Date(hoje().slice(0,10)+'T12:00:00'), b=new Date(iso.slice(0,10)+'T12:00:00');
    if(isNaN(a.getTime()) || isNaN(b.getTime())) return null;
    return Math.round((b-a)/86400000);
  }
  // a data da linha: curta, e com palavra quando é hoje, ontem ou amanhã
  function dataLinha(iso){
    var d=diasAte(iso);
    if(d===0) return 'hoje';
    if(d===-1) return 'ontem';
    if(d===1) return 'amanhã';
    return dataCurta(iso);
  }

  // ── resultado ─────────────────────────────────────────────────────────────────────────────
  function media(t, amostraId){
    try{ var m=_sensMediaGeral(t, amostraId); return m ? m.media : 0; }catch(e){ return 0; }
  }
  function ranking(t){
    return (t.amostras||[]).map(function(a){ return { a:a, m:media(t, a.id) }; })
      .sort(function(x,y){ return y.m-x.m; });
  }
  function nota(v){ return v.toFixed(2).replace('.', ','); }
  // o que ainda falta num rascunho — as mesmas três exigências do "Salvar teste" do editor
  function falta(t){
    if(!String(t.titulo||'').trim()) return 'Falta o título';
    var sem=(t.amostras||[]).filter(function(a){ return !String(a.codigo||'').trim(); }).length;
    if(sem) return sem===1 ? 'Falta o código de 1 amostra' : 'Faltam os códigos de '+sem+' amostras';
    if(!(t.perguntas||[]).length) return 'Faltam as perguntas';
    if(!t.motivo) return 'Falta o motivo';
    return 'Pronto para abrir';
  }

  // busca sem acento. ⚠️ A faixa dos acentos é montada por código de caractere, NÃO escrita como
  //    escape na regex: a barra-u digitada num arquivo por ferramenta chega já convertida (ver o
  //    CLAUDE.md, 01/12) e a busca pararia de achar "Pão" digitando "pao", sem erro nenhum.
  var ACENTOS = new RegExp('['+String.fromCharCode(768)+'-'+String.fromCharCode(879)+']', 'g');
  function norm(s){ return String(s||'').normalize('NFD').replace(ACENTOS, '').trim().toLowerCase(); }

  // ── ordem da lista ────────────────────────────────────────────────────────────────────────
  // De cima para baixo: (0) em andamento que ESTA conta ainda não avaliou — o mais antigo
  // primeiro, é o que está esperando há mais tempo; (1) em andamento que ela já avaliou;
  // (2) rascunhos dela; (3) encerrados. De (1) em diante, o mais recente primeiro.
  // ⚠️ É esta ordem que substitui a antiga seção "Para você avaliar": o que a pessoa tem de
  //    fazer fica no topo sem precisar de bloco próprio.
  function porData(a, b){ return String(a.data||'').localeCompare(String(b.data||'')); }
  function ordem(t){ return ehRascunho(t) ? 2 : (ehEncerrado(t) ? 3 : (jaAvaliei(t) ? 1 : 0)); }
  function ordenar(a, b){
    var oa=ordem(a), ob=ordem(b);
    if(oa!==ob) return oa-ob;
    return oa===0 ? porData(a, b) : porData(b, a);
  }

  // ── desenho ───────────────────────────────────────────────────────────────────────────────
  // ⚠️ O subtítulo do `hubHead` cai direto sobre o "véu" da Aparência, em `--text3`: sobre o véu
  //    padrão ele quase some. Por isso a contagem vai numa pílula com fundo próprio — DISCRETA
  //    (cor de folha, não azul cheio). Sem nada pendente, texto comum.
  function cabHTML(n, nAbertos){
    var sub = n ? '<span class="sn-espera">'+plural(n,'teste esperando','testes esperando')+' sua avaliação</span>'
                : 'Nada esperando sua avaliação';
    // 🎭 "Simular" (04/12/2026, TEMPORÁRIO): liga a simulação daqui mesmo, sem depender do
    //    endereço. O Diego abriu a tela pelo menu e perguntou "cadê os vários testes que iria pôr
    //    aqui na tela pra mim?" — o link com `?simular=sensorial` não bastou. Fica enquanto ele
    //    estiver acertando o desenho com a lista cheia; depois sai. Na simulação ele some (lá o
    //    aviso tem o "Sair").
    var acao = (SIM ? '' : '<button class="sn-bt sn-simb" data-sim-liga title="Ver esta tela com 25 testes fictícios">Simular</button>')+
      // (14/12/2026) "Celular": a tela do teste dentro de um celular (sensVerCelular, no index.html),
      //    para ver como fica no aparelho e para o Guilherme usar de base. Some no celular de verdade.
      ((typeof window.sensVerCelular==='function' && !(window.matchMedia && window.matchMedia('(max-width:640px)').matches)) ? '<button class="sn-bt sn-simb" data-celular title="Ver a tela do teste como fica no celular"><i class="ti ti-device-mobile"></i>Celular</button>' : '')+
      (nAbertos ? '<button class="sn-bt sn-simb" data-apresentar title="Escolher os testes de hoje e a ordem"><i class="ti ti-presentation"></i>Apresentar</button>' : '')+
      '<button class="sn-bt pri" data-novo><i class="ti ti-plus"></i>Novo teste</button>';
    return (typeof hubHead==='function') ? hubHead('Análise sensorial', sub, acao)
                                         : '<h2>Análise sensorial</h2>'+acao;
  }
  // só quando não existe teste nenhum
  function vazioHTML(){
    return '<div class="sn-vazio"><i class="ti ti-circle-check"></i><div><b>Nenhum teste por aqui ainda</b>'+
      '<span>Quando um teste for criado, ele aparece aqui.</span></div></div>';
  }

  // ── a linha ───────────────────────────────────────────────────────────────────────────────
  // Uma linha de 40px por teste, e a linha inteira abre (é um <button>, sem botão dentro):
  //   ✓ (esta conta avaliou) · título + produto · situação OU resultado · data · seta
  // · a situação só aparece quando NÃO é "Encerrado": "Em andamento" ou "Rascunho";
  // · "Você avaliou" é o ✓ na frente; quem não avaliou fica sem ele;
  // · o resultado vai na mesma linha, sem "de 5" e sem "Sua preferida" (isso está no teste).
  // ⚠️ Dentro de <button> só cabe <span>/<b>/<i> — nada de <div>, <h3> ou <p>.
  function resultadoHTML(t){
    if(ehRascunho(t)) return '<span class="sn-chip rasc">Rascunho</span><span class="sn-ep">'+escapeHTML(falta(t))+'</span>';
    // 🚨 em andamento NÃO mostra parcial: é teste cego
    if(!ehEncerrado(t)) return '<span class="sn-chip and">Em andamento</span>';
    var r=ranking(t), top=r[0];
    if(!top || top.m<=0) return '<span class="sn-ep">Sem avaliações</span>';
    var seg=r[1];
    // empate técnico: a mesma folga de 0,05 que a aba Resultados usa
    if(seg && seg.m>0 && top.m-seg.m<0.05){
      return '<span><b>'+escapeHTML(top.a.codigo||'')+'</b> e <b>'+escapeHTML(seg.a.codigo||'')+
        '</b> empataram · '+nota(top.m)+'</span>';
    }
    return '<span><b>'+escapeHTML(top.a.codigo||'')+'</b> venceu · '+nota(top.m)+'</span>'+
      // o nome de verdade só depois de a identidade ser revelada no teste
      ((t.revelado && top.a.identidadeReal) ? '<span class="sn-ep">'+escapeHTML(top.a.identidadeReal)+'</span>' : '');
  }
  function linhaHTML(t){
    var rasc=ehRascunho(t), avaliei=jaAvaliei(t);
    return '<button type="button" class="sn-el" data-abrir="'+escapeAttr(t.id)+'" data-acao="'+(rasc?'editar':'abrir')+'">'+
      // o ✓ tem texto escondido junto: quem usa leitor de tela ouve "Você avaliou"
      '<span class="sn-e0">'+(avaliei ? '<i class="ti ti-check" title="Você avaliou" aria-hidden="true"></i>'+
        '<span class="sn-so">Você avaliou. </span>' : '')+'</span>'+
      // ⚠️ os espaços entre os <span> não aparecem (é grade), mas separam as palavras para o
      //    leitor de tela — sem eles o nome do botão sai "baunilhaBiscoito maisenaEm andamento"
      '<span class="sn-e1"><span class="sn-et">'+escapeHTML(t.titulo||'Teste sem nome')+'</span> '+
        (t.produtoBase ? '<span class="sn-ep">'+escapeHTML(t.produtoBase)+'</span>' : '')+'</span> '+
      '<span class="sn-e2">'+resultadoHTML(t).replace(/<\/span></g, '</span> <')+'</span> '+
      '<span class="sn-e3">'+escapeHTML(dataLinha(t.data))+'</span>'+
      '<i class="ti ti-chevron-right sn-e4" aria-hidden="true"></i></button>';
  }
  // ── a lista em ABAS (14/12/2026, par 10) ──────────────────────────────────────────────────
  // ⭐ Pedido do Diego, mockup aprovado ("Pode construir"): o painel de colunas (par 9) saiu.
  //    "Vamos criar duas listas, nesse formato de encerrados, uma Para avaliar e outra encerrados.
  //    E tiramos a opção de painel. E daí cria duas abas […] igual na print do financeiro".
  //    · Abas no jeito das do Financeiro (`.fin-abas4`); a lista é a tabela no formato da Cobertura.
  //    · PARA AVALIAR: tudo o que não foi encerrado (e os rascunhos desta conta). "Agrupar por"
  //      Nenhum / Produto / Motivo fica DENTRO do funil ("Agrupar, quero dentro do filtro"), junto
  //      com os filtros de Produto e Motivo. A coluna do que virou grupo some da tabela.
  //    · ENCERRADOS: agrupado por ANO e por MÊS, os dois recolhem ("com a opção de recolher, mas
  //      também recolher por ano"). Abertos: o ano e o mês mais recentes. Filtros Produto, Motivo e
  //      Período no jeito da Campanha: várias escolhas, "Todos…" no topo, funil azul escrevendo o
  //      que filtra e X para limpar.
  //    · MOTIVO do teste é obrigatório no editor (`SENS_MOTIVOS` no index.html). Teste antigo sem
  //      motivo aparece como "Sem motivo". Etiqueta SEM COR ("não quero isso colorido demais").
  //    · Filtrando ou buscando, os grupos vêm todos abertos (as escolhas de abrir/fechar zeram).
  function motivos(){ return (typeof SENS_MOTIVOS!=='undefined' && Array.isArray(SENS_MOTIVOS)) ? SENS_MOTIVOS : []; }
  function motDe(t){ var m=t.motivo||''; return motivos().some(function(x){ return x[0]===m; }) ? m : ''; }
  function motivoNome(id){ var m=motivos().filter(function(x){ return x[0]===id; })[0]; return m ? m[1] : 'Sem motivo'; }
  function prodDe(t){ return String(t.produtoBase||'').trim() || 'Sem produto'; }
  function mesDe(t){ var m=partes(t.data); return m ? m[1]+'-'+m[2] : ''; }
  var MESES_L = ['Janeiro','Fevereiro','Março','Abril','Maio','Junho','Julho','Agosto','Setembro','Outubro','Novembro','Dezembro'];
  function mesNome(ym){ var p=String(ym).split('-'); return (MESES_L[(+p[1])-1]||'')+' '+p[0]; }
  function tem(l, v){ return l.indexOf(v)>=0; }
  function unicos(l){ var o=[]; l.forEach(function(v){ if(!tem(o, v)) o.push(v); }); return o; }

  // Produto e Motivo valem nas duas abas; o Período só nos Encerrados (é o mês do teste).
  function passaFiltro(t, comPeriodo){
    if(S.fProd.length && !tem(S.fProd, prodDe(t))) return false;
    if(S.fMot.length && !tem(S.fMot, motDe(t))) return false;
    if(comPeriodo && S.fPer.length && !tem(S.fPer, mesDe(t))) return false;
    var q=norm(S.busca);
    return !q || norm((t.titulo||'')+' '+(t.produtoBase||'')+' '+motivoNome(motDe(t))).indexOf(q)>=0;
  }
  // o texto do funil (como na Campanha): 1 escolha → o nome; 2 → "A e B"; 3+ → "3 produtos"
  function rotLista(sel, nome, varios){
    if(!sel.length) return '';
    if(sel.length===1) return nome(sel[0]);
    if(sel.length===2) return nome(sel[0])+' e '+nome(sel[1]);
    return sel.length+' '+varios;
  }
  function rotPer(){
    var l=S.fPer.slice().sort();
    if(!l.length) return '';
    if(l.length>3) return l.length+' meses';
    var anos=unicos(l.map(function(m){ return m.slice(0,4); }));
    if(anos.length===1) return l.map(function(m){ return MESES_L[(+m.slice(5))-1].slice(0,3); }).join(' + ')+' '+anos[0];
    return l.map(function(m){ return MESES_L[(+m.slice(5))-1].slice(0,3)+'/'+m.slice(2,4); }).join(' + ');
  }
  function rotulo(){
    var a=[rotLista(S.fProd, function(x){ return x; }, 'produtos'), rotLista(S.fMot, motivoNome, 'motivos')];
    if(S.aba==='encerrados') a.push(rotPer());
    return a.filter(Boolean).join(' · ');
  }
  function filtrando(){ return !!(S.fProd.length || S.fMot.length || (S.aba==='encerrados' && S.fPer.length) || norm(S.busca)); }
  function aberto(chave, padrao){ return Object.prototype.hasOwnProperty.call(S.ab, chave) ? S.ab[chave] : padrao; }

  // ── funil + caixinha ──────────────────────────────────────────────────────────────────────
  function ddHTML(id, titulo, todosTxt, opcoes, sel){
    var nomeDe=function(v){ var o=opcoes.filter(function(x){ return x[0]===v; })[0]; return o ? o[1] : v; };
    var resumo=!sel.length ? todosTxt : (sel.length===1 ? nomeDe(sel[0]) : sel.length+' escolhidos');
    var ab=(S.ddAb===id);
    var op=function(v, nome, on, cl){
      return '<button type="button" class="sn-dd-o'+(on?' on':'')+(cl||'')+'" data-ddo="'+id+'" data-v="'+escapeAttr(v)+'" aria-pressed="'+(on?'true':'false')+'">'+
        '<span class="sn-dd-c">'+(on?'<i class="ti ti-check"></i>':'')+'</span><span>'+escapeHTML(nome)+'</span></button>';
    };
    return '<div class="sn-dd'+(ab?' ab':'')+'"><div class="sn-flb">'+titulo+'</div>'+
      '<button type="button" class="sn-dd-b" data-dd="'+id+'" aria-expanded="'+(ab?'true':'false')+'"><span>'+escapeHTML(resumo)+'</span><i class="ti ti-chevron-down" aria-hidden="true"></i></button>'+
      (ab ? '<div class="sn-dd-l" data-ddl>'+op('*', todosTxt, !sel.length)+'<div class="sn-dd-sep"></div>'+
        opcoes.map(function(o){ return op(o[0], o[1], tem(sel, o[0])); }).join('')+'</div>' : '')+
    '</div>';
  }
  function caixaHTML(todos){
    var prods=unicos(todos.map(prodDe)).sort(function(a,b){ return a.localeCompare(b, 'pt-BR'); })
      .map(function(p){ return [p, p]; });
    var semMot=todos.some(function(t){ return !motDe(t); });
    var mots=motivos().map(function(m){ return [m[0], m[1]]; }).concat(semMot ? [['', 'Sem motivo']] : []);
    var h='<div class="sn-fp" role="dialog" aria-label="Filtros">';
    if(S.aba==='avaliar'){
      h+='<div class="sn-flb">Agrupar por</div><div class="sn-seg" role="group" aria-label="Agrupar por">'+
        [['nenhum','Nenhum'],['produto','Produto'],['motivo','Motivo']].map(function(a){ var on=(S.agrupar===a[0]);
          return '<button type="button" class="sn-ag'+(on?' on':'')+'" data-agrupar="'+a[0]+'" aria-pressed="'+(on?'true':'false')+'">'+a[1]+'</button>'; }).join('')+
        '</div><div class="sn-dd-sep sn-fsep"></div>';
    }
    h+=ddHTML('prod', 'Produto', 'Todos os produtos', prods, S.fProd);
    h+=ddHTML('mot', 'Motivo', 'Todos os motivos', mots, S.fMot);
    if(S.aba==='encerrados'){
      var meses=unicos(todos.filter(ehEncerrado).map(mesDe).filter(Boolean)).sort().reverse()
        .map(function(m){ return [m, mesNome(m)]; });
      h+=ddHTML('per', 'Período', 'Todo o período', meses, S.fPer);
    }
    return h+'</div>';
  }
  function funilHTML(todos){
    var r=rotulo();
    return '<span class="sn-fw">'+
      '<button type="button" class="sn-fb'+(r?' on':'')+'" data-funil aria-expanded="'+(S.fAb?'true':'false')+'" title="'+
        (S.aba==='avaliar' ? 'Agrupar e filtrar' : 'Filtrar')+'"><i class="ti ti-filter" aria-hidden="true"></i>'+
        (r ? '<span>'+escapeHTML(r)+'</span>' : '<span class="sn-so">Filtros</span>')+'</button>'+
      (r ? '<button type="button" class="sn-fz" data-limpa aria-label="Limpar filtros" title="Limpar filtros"><i class="ti ti-x"></i></button>' : '')+
      (S.fAb ? caixaHTML(todos) : '')+
    '</span>';
  }

  // ── as linhas ─────────────────────────────────────────────────────────────────────────────
  function tagMot(t){ var m=motDe(t); return m ? '<span class="sn-tag">'+escapeHTML(motivoNome(m))+'</span>' : '<span class="sn-ep">Sem motivo</span>'; }
  // no celular as colunas `.m-o` somem e produto · motivo vão embaixo do título
  function subCel(t){ return '<span class="sn-tsub">'+escapeHTML(prodDe(t)+' · '+motivoNome(motDe(t)))+'</span>'; }
  function trAbre(t, rasc){
    return '<tr class="sn-tr" tabindex="0" data-abrir="'+escapeAttr(t.id)+'" data-acao="'+(rasc?'editar':'abrir')+'">';
  }
  function linhaAv(t, por){
    var rasc=ehRascunho(t);
    // 🚨 em andamento: só contagem, nunca parcial (teste cego)
    var voce = rasc ? '<span class="sn-chip rasc">Rascunho</span>'
      : (jaAvaliei(t) ? '<span class="sn-ok"><i class="ti ti-check" aria-hidden="true"></i>Avaliou</span>'
                      : '<span class="sn-vez"><i class="ti ti-hand-finger" aria-hidden="true"></i>Sua vez</span>');
    return trAbre(t, rasc)+
      '<td class="sn-tt"><b>'+escapeHTML(t.titulo||'Teste sem nome')+'</b>'+(rasc ? '<span class="sn-ep">'+escapeHTML(falta(t))+'</span>' : '')+subCel(t)+'</td>'+
      (por!=='produto' ? '<td class="m-o">'+(t.produtoBase ? escapeHTML(t.produtoBase) : '<span class="sn-ep">—</span>')+'</td>' : '')+
      (por!=='motivo' ? '<td class="m-o">'+tagMot(t)+'</td>' : '')+
      '<td class="num m-o">'+(t.amostras||[]).length+'</td><td class="num m-o">'+(t.respostas||[]).length+'</td>'+
      '<td class="m-o sn-dt">'+escapeHTML(dataLinha(t.data))+'</td><td>'+voce+'</td></tr>';
  }
  // resultado de um encerrado: {txt, nota, emp}
  function resultado(t){
    var r=ranking(t), top=r[0], seg=r[1];
    if(!top || top.m<=0) return { txt:'<span class="sn-ep">Sem avaliações</span>', nota:'—', vazio:true };
    if(seg && seg.m>0 && top.m-seg.m<0.05)   // empate técnico: a mesma folga da aba Resultados
      return { txt:'<b>'+escapeHTML(top.a.codigo||'')+'</b> e <b>'+escapeHTML(seg.a.codigo||'')+'</b> empataram', nota:nota(top.m), emp:true };
    return { txt:'<b>'+escapeHTML(top.a.codigo||'')+'</b> venceu'+
      // o nome de verdade só depois de a identidade ser revelada no teste
      ((t.revelado && top.a.identidadeReal) ? ' <span class="sn-ep">'+escapeHTML(top.a.identidadeReal)+'</span>' : ''), nota:nota(top.m) };
  }
  function linhaEnc(t){
    var r=resultado(t);
    return trAbre(t, false)+
      '<td class="sn-tt"><b>'+escapeHTML(t.titulo||'Teste sem nome')+'</b>'+subCel(t)+'</td>'+
      '<td class="m-o">'+(t.produtoBase ? escapeHTML(t.produtoBase) : '<span class="sn-ep">—</span>')+'</td>'+
      '<td class="m-o">'+tagMot(t)+'</td><td>'+r.txt+'</td><td class="num">'+r.nota+'</td>'+
      '<td class="m-o sn-dt">'+escapeHTML(dataLinha(t.data))+'</td></tr>';
  }
  function grupoTR(chave, nome, n, extra, ncol, nivel, ab){
    return '<tr class="sn-g n'+nivel+(ab?'':' fech')+'"><td colspan="'+ncol+'">'+
      '<button type="button" class="sn-gb" data-grp="'+escapeAttr(chave)+'" aria-expanded="'+(ab?'true':'false')+'">'+
      '<i class="ti ti-chevron-'+(ab?'down':'right')+'" aria-hidden="true"></i>'+escapeHTML(nome)+'<span class="sn-n">'+n+'</span>'+
      (extra ? '<span class="sn-gx">'+extra+'</span>' : '')+'</button></td></tr>';
  }
  function resumoEnc(l){
    var emp=0, venc=0;
    l.forEach(function(t){ var r=resultado(t); if(r.emp) emp++; else if(!r.vazio) venc++; });
    return [venc ? plural(venc,'com vencedor','com vencedor') : '', emp ? plural(emp,'empate','empates') : ''].filter(Boolean).join(' · ');
  }

  // ── as duas tabelas ───────────────────────────────────────────────────────────────────────
  function tabelaAv(lista){
    var por=S.agrupar, nc=7-(por!=='nenhum' ? 1 : 0);
    var th='<tr><th>Teste</th>'+(por!=='produto' ? '<th class="m-o">Produto</th>' : '')+(por!=='motivo' ? '<th class="m-o">Motivo</th>' : '')+
      '<th class="num m-o">Amostras</th><th class="num m-o">Avaliações</th><th class="m-o">Criado</th><th>Você</th></tr>';
    var corpo;
    if(por==='nenhum') corpo=lista.map(function(t){ return linhaAv(t, por); }).join('');
    else {
      var chaveDe = por==='produto' ? prodDe : motDe;
      var ks=unicos(lista.map(chaveDe));
      if(por==='produto') ks.sort(function(a,b){ return a.localeCompare(b, 'pt-BR'); });
      else ks.sort(function(a,b){ var o=motivos().map(function(m){ return m[0]; }), ia=o.indexOf(a), ib=o.indexOf(b);
        return (ia<0?99:ia)-(ib<0?99:ib); });
      corpo=ks.map(function(k){
        var s=lista.filter(function(t){ return chaveDe(t)===k; }), ch='av:'+por+':'+k, ab=aberto(ch, true);
        var esp=s.filter(paraMim).length;
        return grupoTR(ch, por==='produto' ? k : motivoNome(k), s.length, esp ? plural(esp,'esperando você','esperando você') : '', nc, 2, ab)+
          (ab ? s.map(function(t){ return linhaAv(t, por); }).join('') : '');
      }).join('');
    }
    return '<table class="sn-tb"><thead>'+th+'</thead><tbody>'+corpo+'</tbody></table>';
  }
  function tabelaEnc(lista){
    var th='<tr><th>Teste</th><th class="m-o">Produto</th><th class="m-o">Motivo</th><th>Resultado</th><th class="num">Nota</th><th class="m-o">Data</th></tr>';
    var fil=filtrando();
    // do mais recente para o mais antigo
    var l=lista.slice().sort(function(a,b){ return String(b.data||'').localeCompare(String(a.data||'')); });
    var meses=unicos(l.map(mesDe)), anos=unicos(meses.map(function(m){ return m.slice(0,4); }));
    var corpo=anos.map(function(y, iy){
      var doAno=l.filter(function(t){ return mesDe(t).slice(0,4)===y; });
      var chY='enc:'+(y||'sem'), abY=aberto(chY, fil || iy===0);
      var h=grupoTR(chY, y || 'Sem data', doAno.length, abY ? '' : resumoEnc(doAno), 6, 1, abY);
      if(!abY) return h;
      return h+unicos(doAno.map(mesDe)).map(function(m){
        var doMes=doAno.filter(function(t){ return mesDe(t)===m; });
        var chM='enc:'+(m||'sem'), abM=aberto(chM, fil || m===meses[0]);
        return grupoTR(chM, m ? MESES_L[(+m.slice(5))-1] : 'Sem data', doMes.length, abM ? '' : resumoEnc(doMes), 6, 2, abM)+
          (abM ? doMes.map(linhaEnc).join('') : '');
      }).join('');
    }).join('');
    return '<table class="sn-tb"><thead>'+th+'</thead><tbody>'+corpo+'</tbody></table>';
  }

  // ── a tela ────────────────────────────────────────────────────────────────────────────────
  function inicio(main){
    MAIN = main || document.getElementById('task-container');
    if(!MAIN) return;
    // ⚠️ rascunho de OUTRA pessoa não aparece para ninguém além dela: ainda não é um teste
    var todos=testes().filter(function(t){ return !(ehRascunho(t) && !ehMeu(t)); }).sort(ordenar);
    var nPend=todos.filter(paraMim).length;
    // "Para avaliar" = tudo o que não foi encerrado (na ordem de sempre: o que esta conta ainda
    // tem de avaliar no topo, o mais antigo primeiro; depois os avaliados; rascunhos no fim)
    var listaA=todos.filter(function(t){ return !ehEncerrado(t) && passaFiltro(t, false); });
    var listaE=todos.filter(function(t){ return ehEncerrado(t) && passaFiltro(t, true); });
    var naAv=(S.aba!=='encerrados'), lista=naAv ? listaA : listaE;
    var nada=norm(S.busca) || rotulo() ? 'Nada encontrado.' : (naAv ? 'Nenhum teste esperando avaliação.' : 'Nenhum teste encerrado ainda.');
    var aba=function(id, nome, n){ var on=(S.aba===id);
      return '<button type="button" class="sn-aba'+(on?' on':'')+'" role="tab" aria-selected="'+(on?'true':'false')+'" data-aba="'+id+'">'+nome+'<span class="sn-an">'+n+'</span></button>'; };

    MAIN.innerHTML = '<div class="sn" style="padding:20px 4px 40px; max-width:1180px">'+cabHTML(nPend, todos.filter(ehAberto).length)+
      // ⚠️ `.sn-sec` é como o `simular()` (e o clique fora do funil) sabe que esta tela está no ar
      '<section class="sn-sec">'+
        (todos.length
          ? '<div class="sn-topo"><div class="sn-abas" role="tablist">'+aba('avaliar','Para avaliar',listaA.length)+aba('encerrados','Encerrados',listaE.length)+'</div>'+
              '<div class="sn-ferr">'+funilHTML(todos)+
              '<input class="sn-busca" data-busca aria-label="Buscar teste ou produto" placeholder="Buscar teste ou produto" value="'+escapeAttr(S.busca)+'"></div></div>'+
            '<div class="sn-tw">'+(lista.length ? (naAv ? tabelaAv(lista) : tabelaEnc(lista)) : '<p class="sn-nada">'+nada+'</p>')+'</div>'
          : vazioHTML())+
      '</section>'+(S.painel ? painelHTML() : '')+
      // 🎭 o aviso da simulação flutua embaixo, FORA do fluxo: a tela fica igual à do dia a dia
      (SIM ? '<div class="sn-sim" role="group" aria-label="Simulação"><span>Simulação · dados fictícios</span>'+
        '<button type="button" class="sn-sg" data-sim-sair>Sair</button></div>' : '')+
    '</div>';
    ligar();
  }

  // ── "Sensorial de hoje" (14/12/2026) ──────────────────────────────────────────────────────
  // `S.painel` = { ids:[em ordem] } enquanto o painel está aberto. Só testes EM ANDAMENTO (nem
  // rascunho, nem encerrado). Os da lista da esquerda… não há esquerda: em cima os escolhidos,
  // numerados; embaixo "Fica para outro dia". Abre vazio: a ordem é a dos cliques.
  function abertos(){ return testes().filter(ehAberto).sort(porData); }
  function porId(id){ var a=testes(); for(var i=0;i<a.length;i++) if(String(a[i].id)===String(id)) return a[i]; return null; }
  function itemHTML(t, k){
    var nA=(t.amostras||[]).length, sub=plural(nA,'amostra','amostras')+' · '+escapeHTML(dataLinha(t.data))+(t.produtoBase?' · '+escapeHTML(t.produtoBase):'');
    var id=escapeAttr(t.id);
    if(k<0) return '<button type="button" class="sn-pi fora" data-pp-add="'+id+'" title="Pôr na sensorial de hoje">'+
      '<span class="sn-pn"></span><span class="sn-pt"><b>'+escapeHTML(t.titulo||'Teste sem nome')+'</b><span>'+sub+'</span></span>'+
      '<i class="ti ti-plus sn-pa" aria-hidden="true"></i></button>';
    var n=S.painel.ids.length;
    return '<div class="sn-pi" draggable="true" data-pp-id="'+id+'">'+
      '<span class="sn-pn">'+(k+1)+'</span><span class="sn-pt"><b>'+escapeHTML(t.titulo||'Teste sem nome')+'</b><span>'+sub+'</span></span>'+
      '<span class="sn-po">'+
        '<button type="button" data-pp-sobe="'+id+'" aria-label="Subir"'+(k===0?' disabled':'')+'><i class="ti ti-chevron-up"></i></button>'+
        '<button type="button" data-pp-desce="'+id+'" aria-label="Descer"'+(k===n-1?' disabled':'')+'><i class="ti ti-chevron-down"></i></button></span>'+
      '<button type="button" class="sn-px" data-pp-tira="'+id+'" aria-label="Tirar da sensorial de hoje" title="Tirar"><i class="ti ti-x"></i></button>'+
      '<i class="ti ti-grip-vertical sn-pg" aria-hidden="true"></i></div>';
  }
  function painelHTML(){
    var P=S.painel, esc=P.ids.map(porId).filter(Boolean), resto=abertos().filter(function(t){ return P.ids.indexOf(String(t.id))<0; });
    var nAm=esc.reduce(function(a,t){ return a+(t.amostras||[]).length; },0);
    return '<div class="sn-pv" data-pp-fecha></div>'+
      '<aside class="sn-pp" role="dialog" aria-label="Sensorial de hoje">'+
        '<div class="sn-ph"><b>Sensorial de hoje</b><span>Clique nos testes na ordem em que vão ser apresentados.</span></div>'+
        '<div class="sn-pc">'+
          (esc.length ? esc.map(itemHTML).join('') : '<p class="sn-pz">Nenhum escolhido ainda.</p>')+
          (resto.length ? '<div class="sn-ps">'+(esc.length?'Fica para outro dia':'Em andamento')+'</div>'+resto.map(function(t){ return itemHTML(t,-1); }).join('') : '')+
        '</div>'+
        '<div class="sn-pf"><span>'+(esc.length ? plural(esc.length,'teste','testes')+' · '+plural(nAm,'amostra','amostras') : '')+'</span>'+
          '<span class="sn-pb"><button type="button" class="sn-bt" data-pp-fecha>Cancelar</button>'+
          '<button type="button" class="sn-bt pri" data-pp-vai'+(esc.length?'':' disabled')+'><i class="ti ti-player-play-filled"></i>Começar</button></span></div>'+
      '</aside>';
  }
  function painelMexe(fn, foco){
    fn(S.painel.ids); inicio(MAIN);
    var n=foco && MAIN.querySelector(foco); if(n) n.focus();
  }
  function ligarPainel(q){
    var ids=function(){ return S.painel.ids; };
    q('[data-pp-fecha]').forEach(function(b){ b.onclick=function(){ S.painel=null; inicio(MAIN); }; });
    q('[data-pp-add]').forEach(function(b){ b.onclick=function(){ var id=b.getAttribute('data-pp-add');
      painelMexe(function(L){ L.push(id); }, '[data-pp-vai]'); }; });
    q('[data-pp-tira]').forEach(function(b){ b.onclick=function(){ var id=b.getAttribute('data-pp-tira');
      painelMexe(function(L){ L.splice(L.indexOf(id),1); }); }; });
    var move=function(id, d){ painelMexe(function(L){ var i=L.indexOf(id), j=i+d; if(i<0||j<0||j>=L.length) return; L.splice(i,1); L.splice(j,0,id); },
      '[data-pp-'+(d<0?'sobe':'desce')+'="'+id+'"]'); };
    q('[data-pp-sobe]').forEach(function(b){ b.onclick=function(){ move(b.getAttribute('data-pp-sobe'), -1); }; });
    q('[data-pp-desce]').forEach(function(b){ b.onclick=function(){ move(b.getAttribute('data-pp-desce'), 1); }; });
    // arrastar: solta EM CIMA de outro escolhido = fica no lugar dele
    var arrast=null;
    q('[data-pp-id]').forEach(function(el){
      el.ondragstart=function(e){ arrast=el.getAttribute('data-pp-id'); el.classList.add('arr'); try{ e.dataTransfer.setData('text/plain', arrast); e.dataTransfer.effectAllowed='move'; }catch(x){} };
      el.ondragend=function(){ el.classList.remove('arr'); };
      el.ondragover=function(e){ if(arrast){ e.preventDefault(); el.classList.add('alvo'); } };
      el.ondragleave=function(){ el.classList.remove('alvo'); };
      el.ondrop=function(e){ e.preventDefault(); var alvo=el.getAttribute('data-pp-id'), de=arrast; arrast=null;
        if(!de || de===alvo) { el.classList.remove('alvo'); return; }
        painelMexe(function(L){ var j=L.indexOf(alvo); L.splice(L.indexOf(de),1); L.splice(j,0,de); }); };
    });
    q('[data-pp-vai]').forEach(function(b){ b.onclick=function(){
      var lista=ids().map(porId).filter(Boolean); if(!lista.length) return;
      if(typeof sensApresentarLista!=='function'){ if(typeof toast==='function') toast('Apresentação indisponível'); return; }
      S.painel=null; inicio(MAIN); sensApresentarLista(lista); }; });
  }
  // Esc fecha o painel (só ele: com a apresentação aberta, o Esc é dela — e o painel já fechou)
  document.addEventListener('keydown', function(e){
    if(e.key==='Escape' && S.painel && MAIN && MAIN.querySelector('.sn-pp')){ S.painel=null; inicio(MAIN); }
  });

  // 🎭 liga (com uma lista) ou desliga (com null) a simulação. Ao desligar, tira o parâmetro do
  //    endereço — senão um F5 traria a simulação de volta.
  function simular(lista){
    SIM = (Array.isArray(lista) && lista.length) ? lista : null;
    S.busca=''; S.fProd=[]; S.fMot=[]; S.fPer=[]; S.fAb=false; S.ddAb=''; S.ab={}; S.painel=null;
    if(!SIM){ try{ history.replaceState(null, '', location.pathname+location.hash); }catch(e){} }
    // só redesenha se a tela inicial estiver no ar agora
    if(MAIN && MAIN.querySelector('.sn-sec')) inicio(MAIN);
  }
  // 🎭 Liga a simulação: baixa (uma vez só) o arquivo dos testes fictícios e entrega a lista ao
  //    `simular`. `depois` é opcional — o caminho do endereço usa para navegar até a tela.
  var simBaixando=false;
  function simLigar(depois){
    var pronto=function(){
      if(typeof window.SENS_SIM_LISTA!=='function') return false;
      simular(window.SENS_SIM_LISTA());
      if(typeof depois==='function') depois();
      return true;
    };
    if(pronto() || simBaixando) return;
    simBaixando=true;
    var sc=document.createElement('script');
    sc.src='hub-assets/hub-sensorial-sim5.js';
    sc.onload=function(){ simBaixando=false; pronto(); };
    sc.onerror=function(){ simBaixando=false; if(typeof toast==='function') toast('Não consegui carregar a simulação'); };
    document.body.appendChild(sc);
  }

  function ligar(){
    var q=function(s){ return MAIN.querySelectorAll(s); };
    q('[data-celular]').forEach(function(b){ b.onclick=function(){ window.sensVerCelular(); }; });
    q('[data-apresentar]').forEach(function(b){ b.onclick=function(){ S.painel={ ids:[] }; inicio(MAIN);
      var n=MAIN.querySelector('.sn-pp [data-pp-add]'); if(n) n.focus(); }; });
    if(S.painel) ligarPainel(q);
    if(SIM){
      // 🎭 os testes da simulação não existem no app: nada abre, e "Novo teste" também não —
      //    criar um teste de verdade no meio dos de mentira só confundiria
      q('[data-novo],[data-abrir]').forEach(function(b){ b.onclick=function(){
        if(typeof toast==='function') toast('Simulação: aqui os testes não abrem'); }; });
      q('[data-sim-sair]').forEach(function(b){ b.onclick=function(){ simular(null); }; });
    } else {
      q('[data-sim-liga]').forEach(function(b){ b.onclick=function(){ simLigar(); }; });
      q('[data-novo]').forEach(function(b){ b.onclick=function(){
        if(typeof novoTesteSensorial==='function') novoTesteSensorial(); }; });
      // ⚠️ `abrirSensorial` SEM o segundo argumento: ele mesmo abre em "Responder" se o teste
      //    está em andamento e esta conta ainda não avaliou, e em "Resultados" nos outros casos
      q('[data-abrir]').forEach(function(b){ b.onclick=function(){
        var id=b.getAttribute('data-abrir');
        if(b.getAttribute('data-acao')==='editar'){ if(typeof editarTesteSensorial==='function') editarTesteSensorial(id); }
        else if(typeof abrirSensorial==='function') abrirSensorial(id); }; });
    }
    // a tela é redesenhada a cada clique: `refaz` devolve o foco ao botão apertado e mantém a
    // rolagem da lista aberta da caixinha
    var refaz=function(sel){
      var l=MAIN.querySelector('.sn-dd-l'), st=l ? l.scrollTop : 0;
      inicio(MAIN);
      var l2=MAIN.querySelector('.sn-dd-l'); if(l2) l2.scrollTop=st;
      var n=sel ? MAIN.querySelector(sel) : null; if(n) n.focus();
    };
    var CAMPO={ prod:'fProd', mot:'fMot', per:'fPer' };
    q('[data-aba]').forEach(function(b){ b.onclick=function(){
      var v=b.getAttribute('data-aba'); S.aba=v; S.ddAb=''; refaz('[data-aba="'+v+'"]'); }; });
    q('[data-funil]').forEach(function(b){ b.onclick=function(){ S.fAb=!S.fAb; S.ddAb=''; refaz('[data-funil]'); }; });
    q('[data-limpa]').forEach(function(b){ b.onclick=function(){
      S.fProd=[]; S.fMot=[]; S.fPer=[]; S.ab={}; S.fAb=false; S.ddAb=''; refaz('[data-funil]'); }; });
    q('[data-agrupar]').forEach(function(b){ b.onclick=function(){
      var v=b.getAttribute('data-agrupar'); S.agrupar=v; S.ab={}; refaz('[data-agrupar="'+v+'"]'); }; });
    q('[data-dd]').forEach(function(b){ b.onclick=function(){
      var id=b.getAttribute('data-dd'); S.ddAb=(S.ddAb===id ? '' : id); refaz('[data-dd="'+id+'"]'); }; });
    q('[data-ddo]').forEach(function(b){ b.onclick=function(){
      var id=b.getAttribute('data-ddo'), v=b.getAttribute('data-v'), k=CAMPO[id];
      if(!k) return;
      if(v==='*') S[k]=[];
      else S[k]=tem(S[k], v) ? S[k].filter(function(x){ return x!==v; }) : S[k].concat([v]);
      S.ab={};
      refaz('[data-ddo="'+id+'"][data-v="'+(window.CSS && CSS.escape ? CSS.escape(v) : v)+'"]'); }; });
    q('[data-grp]').forEach(function(b){ b.onclick=function(){
      var k=b.getAttribute('data-grp');
      S.ab[k]=(b.getAttribute('aria-expanded')!=='true');
      refaz('[data-grp="'+(window.CSS && CSS.escape ? CSS.escape(k) : k)+'"]'); }; });
    // a linha da tabela abre com Enter também (o clique vem do `[data-abrir]` lá em cima)
    q('tr[data-abrir]').forEach(function(tr){ tr.onkeydown=function(e){
      if(e.key==='Enter' || e.key===' '){ e.preventDefault(); tr.click(); } }; });
    var bs=MAIN.querySelector('[data-busca]');
    if(bs) bs.oninput=function(){
      S.busca=bs.value; S.ab={}; var p=bs.selectionStart; inicio(MAIN);
      var n=MAIN.querySelector('[data-busca]'); if(n){ n.focus(); try{ n.setSelectionRange(p,p); }catch(e){} } };
  }

  // clique fora da caixinha do funil fecha; Esc também. ⚠️ Se o clique abriu um teste, a lista
  //    já não está no ar (sem `.sn-sec`): aí só zera o estado, NÃO redesenha por cima do teste.
  function fechaFunil(){
    if(!S.fAb) return;
    S.fAb=false; S.ddAb='';
    if(MAIN && MAIN.isConnected && MAIN.querySelector('.sn-sec')){ inicio(MAIN); var n=MAIN.querySelector('[data-funil]'); if(n) n.focus(); }
  }
  document.addEventListener('click', function(e){
    if(!S.fAb) return;
    if(e.target && e.target.closest && e.target.closest('.sn-fw')) return;
    // o botão clicado pode ter sido redesenhado (some do documento): era de dentro da caixinha
    if(e.target && !e.target.isConnected) return;
    fechaFunil();
  });
  document.addEventListener('keydown', function(e){ if(e.key==='Escape' && S.fAb) fechaFunil(); });

  window.SENS = { inicio:inicio, simular:simular, simLigar:simLigar, simulando:function(){ return !!SIM; },
    _estado:function(){ return S; } };

  // 🎭 `?simular=sensorial` no endereço: o app sobe e cai direto na tela, já simulando. (O outro
  //    jeito de ligar é o botão "Simular" da própria tela.) O arquivo dos testes fictícios só é
  //    baixado quando alguém liga — no uso normal não pesa nada.
  // ⚠️ O boot do app é assíncrono e, no fim, restaura a última tela: navegar antes disso seria
  //    desfeito. `_mcBoot` vira true na última linha do boot. Se em 8 segundos não virar, vai
  //    assim mesmo.
  try{
    if(/[?&]simular=sensorial(&|$)/.test(location.search)){
      var voltas=0;
      (function esperar(){
        var subiu=(typeof _mcBoot!=='undefined' && _mcBoot) || voltas>=80;
        if(!(typeof setQualidadeView==='function' && document.getElementById('task-container') && subiu)){
          if(++voltas<200) setTimeout(esperar, 100);
          return;
        }
        simLigar(function(){
          try{
            if(typeof sensorialSubview!=='undefined') sensorialSubview='lista';
            setQualidadeView('sensorial');
          }catch(e){ console.warn('[sensorial] a simulação não abriu', e); }
        });
      })();
    }
  }catch(e){}
})();
