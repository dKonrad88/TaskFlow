/* ══ Qualidade › Análise sensorial — SIMULAÇÃO da tela inicial ════════════════════════════════
   Só é baixado com `?simular=sensorial` no endereço (quem chama é o hub-sensorial3.js).

   O QUE É: 25 testes de MENTIRA — 5 esperando avaliação e 20 no histórico — para ver a tela
   inicial cheia, como no dia a dia. Pedido do Diego em 04/12/2026: "crie uma simulação, uns 20
   de histórico e uns 5 para fazer, para vermos como será. Não precisa ter o conteúdo interno
   de cada teste, somente a parte de fora".

   🚨 TUDO AQUI É INVENTADO: produto, título, código e nota. O repositório é público — nada de
      produto, cliente, fornecedor ou pessoa de verdade neste arquivo.
   🚨 Os testes vão para `SENS.simular(lista)` e ficam só na memória daquela tela. Não entram em
      `sensorialTestes`, não são gravados e não abrem (não têm o conteúdo de dentro).
   · As datas são contadas a partir de HOJE, para a simulação não envelhecer.
   · As notas saem de um sorteio com semente fixa: a tela é a mesma toda vez que se abre.
   ─────────────────────────────────────────────────────────────────────────────────────────── */
(function(){
  'use strict';
  if(!window.SENS || typeof window.SENS.simular!=='function') return;

  function p2(n){ return (n<10?'0':'')+n; }
  // ⚠️ data LOCAL, não `toISOString()`: à noite no Brasil o UTC já está no dia seguinte
  function isoLocal(d){ return d.getFullYear()+'-'+p2(d.getMonth()+1)+'-'+p2(d.getDate()); }
  var HOJE = (typeof today!=='undefined' && today) ? String(today).slice(0,10) : isoLocal(new Date());
  function dia(delta){ var d=new Date(HOJE+'T12:00:00'); d.setDate(d.getDate()+delta); return isoLocal(d); }
  function sorteio(semente){ var s=semente; return function(){ s=(s*1103515245+12345)&0x7fffffff; return s/0x7fffffff; }; }

  var EU = (typeof CURRENT_USER_ID!=='undefined') ? CURRENT_USER_ID : 'eu';
  // As opções da escala de aceitação como estão HOJE na biblioteca (dá para renomear lá): a nota
  // que a tela mostra é calculada a partir do TEXTO da opção.
  var OPS = (function(){
    try{ var e=_sensEsc({escala:'hedonica'}); if(e && e.tipo==='nota' && e.opcoes.length>1) return e.opcoes; }catch(x){}
    return ['Gostei muito','Gostei','Indiferente','Desgostei','Desgostei muito'];
  })();
  var ULT = OPS.length-1;
  var PERG = [['Aparência','hedonica'], ['Sabor','hedonica'], ['Aceitação da textura','hedonica'], ['Dulçor','jar_dulcor'],
    ['Descrição da textura','textura_desc'], ['Você compraria esse produto?','intencao_compra'], ['Deixe um comentário','comentario']];
  var IDENT = ['Fórmula atual','Fórmula nova','Fórmula nova B','Fórmula nova C'];

  // [título, produto, dias a partir de hoje, situação, amostras, perguntas, marcas]
  //   marcas: e = esta conta avaliou · r = identidade revelada · t = empate no topo
  //           v = encerrou sem nenhuma avaliação
  var LISTA = [
    // ── 5 esperando avaliação: uma sensorial de hoje com 4 produtos + 1 na semana que vem
    ['Recheio de chocolate com menos açúcar', 'Biscoito recheado',      0, 'aberto',    4, 6, ''],
    ['Casquinha mais fina',                   'Wafer',                  0, 'aberto',    3, 6, ''],
    ['Tempero de queijo novo',                'Salgadinho de milho',    0, 'aberto',    4, 5, ''],
    ['Cobertura com outro cacau',             'Rosquinha',              0, 'aberto',    2, 7, ''],
    ['Sal reduzido',                          'Cracker',                6, 'aberto',    3, 6, ''],
    // ── 20 no histórico: 3 ainda em andamento (já avaliados por esta conta) + 17 encerrados
    ['Aroma de baunilha',                     'Biscoito maisena',      -1, 'aberto',    3, 6, 'e'],
    ['Farinha de outro lote',                 'Cracker',               -2, 'aberto',    2, 5, 'e'],
    ['Ponto de forno mais alto',              'Amanteigado',           -6, 'aberto',    3, 6, 'e'],
    ['Recheio de morango mais cremoso',       'Wafer',                 -9, 'encerrado', 3, 6, 'er'],
    ['Gordura de outro tipo',                 'Biscoito recheado',    -13, 'encerrado', 2, 7, 'e'],
    ['Menos sódio',                           'Salgadinho de milho',  -16, 'encerrado', 3, 5, ''],
    ['A embalagem nova muda o sabor?',        'Rosquinha',            -23, 'encerrado', 2, 4, 'et'],
    ['Açúcar cristal ou refinado',            'Biscoito maisena',     -27, 'encerrado', 2, 6, 'er'],
    ['Tempo de forno reduzido',               'Cracker',              -34, 'encerrado', 3, 6, ''],
    ['Recheio de limão',                      'Biscoito recheado',    -41, 'encerrado', 4, 6, 'e'],
    ['Crocância depois de 60 dias',           'Wafer',                -44, 'encerrado', 2, 5, 'r'],
    ['Tempero de cebola e salsa',             'Salgadinho de trigo',  -51, 'encerrado', 3, 5, 'e'],
    ['Cobertura de coco',                     'Rosquinha',            -58, 'encerrado', 3, 6, 'v'],
    ['Massa com farinha integral',            'Cookie',               -65, 'encerrado', 2, 7, 'er'],
    ['Aroma natural de manteiga',             'Amanteigado',          -72, 'encerrado', 3, 6, ''],
    ['Recheio de doce de leite',              'Wafer',                -79, 'encerrado', 4, 6, 'e'],
    ['Formato menor',                         'Biscoito recheado',    -86, 'encerrado', 2, 5, 't'],
    ['Óleo de outro tipo na fritura',         'Salgadinho de milho',  -93, 'encerrado', 3, 6, 'er'],
    ['Cacau 50%',                             'Cookie',              -104, 'encerrado', 2, 6, 'e'],
    ['Validade estendida',                    'Cracker',             -118, 'encerrado', 3, 5, '']
  ];

  function monta(l, i){
    var r=sorteio(7919*(i+3)), marcas=l[6], id='sim'+i, data=dia(l[2]);
    var tem=function(m){ return marcas.indexOf(m)>=0; };
    var usados={}, amostras=[], a, cod;
    for(a=0; a<l[4]; a++){
      do{ cod=String(100+Math.floor(r()*900)); }while(usados[cod]);
      usados[cod]=1;
      amostras.push({ id:id+'a'+a, codigo:cod, identidadeReal:IDENT[a] });
    }
    var perguntas=PERG.slice(0, l[5]).map(function(p, k){ return { id:id+'p'+k, texto:p[0], escala:p[1], obrigatoria:true }; });
    // só as de aceitação recebem resposta: é delas que sai a nota que aparece do lado de fora
    var notas=perguntas.filter(function(p){ return p.escala==='hedonica'; });
    var respostas=[];
    function resposta(quem, escolhe){
      var valores={};
      amostras.forEach(function(am, j){
        valores[am.id]={};
        notas.forEach(function(p, k){ valores[am.id][p.id]=OPS[Math.max(0, Math.min(ULT, escolhe(j, k)))]; });
      });
      respostas.push({ id:id+'r'+respostas.length, avaliador:quem, createdAt:data+'T12:00:00', valores:valores });
    }
    if(!tem('v')){
      // o quanto cada amostra agrada: de "mais ou menos" (0,6) a "muito" (0,95)
      var forca=amostras.map(function(){ return 0.6+0.35*r(); });
      for(var q=0; q<7; q++){
        var linha=[];
        resposta('sim-avaliador-'+q, function(j, k){
          if(!linha[j]) linha[j]=[];
          // empate: a 2ª amostra recebe exatamente as respostas da 1ª
          linha[j][k]=(tem('t') && j===1) ? linha[0][k] : Math.round((1-forca[j])*ULT*1.15+(r()-0.5)*1.6);
          return linha[j][k];
        });
      }
      if(tem('e')){
        var fav=i%amostras.length;
        resposta(EU, function(j, k){
          if(tem('t')) return j<2 ? 0 : 2;          // não desfaz o empate das duas primeiras
          return j===fav ? 0 : 1+((j+k)%2);         // uma preferida clara
        });
      }
    }
    return { id:id, titulo:l[0], data:data, produtoBase:l[1], tipoTeste:'', status:l[3], revelado:tem('r'),
      amostras:amostras, perguntas:perguntas, respostas:respostas, criadoPor:'sim' };
  }

  var lista=LISTA.map(monta);

  // Espera o app terminar de subir (o boot é assíncrono e, no fim, restaura a última tela — abrir
  // antes disso seria desfeito). `_mcBoot` vira true na última linha do boot. Se em 8 segundos
  // não virar, abre assim mesmo.
  var voltas=0;
  (function abrir(){
    var subiu=(typeof _mcBoot!=='undefined' && _mcBoot) || voltas>=80;
    if(!(typeof setQualidadeView==='function' && document.getElementById('task-container') && subiu)){
      if(++voltas<200) setTimeout(abrir, 100);
      return;
    }
    window.SENS.simular(lista);
    try{
      if(typeof sensorialSubview!=='undefined') sensorialSubview='lista';
      setQualidadeView('sensorial');
    }catch(e){ console.warn('[sensorial] a simulação não abriu', e); }
  })();
})();
