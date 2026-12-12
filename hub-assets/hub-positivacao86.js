/* ══ COMERCIAL › CAMPANHA › FOCO (hub-positivacao86) — formato PLACAR, em ABAS ══
   (até o par 13 a tela se chamava "Positivação"; o arquivo e o `PSV` guardam o nome antigo)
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
            como essa etiqueta; se era só o seletor do 12, é devolver uma linha em acaoHTML().
   14 = OITO pedidos do Diego em 07/12/2026, um atrás do outro, com prints da tela:
          a · ROTAS — "Ali na semana, coloca Rota 1, Rota 2, até Rota 4". Cada semana passa a
              se chamar pela ROTA, e os cartões, os quadrados e as linhas da saúde ficam na
              ordem das rotas. ⚠️ O número NÃO é a posição no calendário: é o da planilha dele
              (lá era "Semana 1..4"), em que 09 a 15/11 é a 1 e 02 a 08/11 é a 4. Ver `rota`
              em POSITIVACOES e porRota(). A data continua no cartão, miúda, e na dica.
          b · SAIU "Por faixa da meta" ("nao vai ter mais") — da aba Resumo e da simulação.
          c · SAIU "Por mês" do Histórico ("vai ficar somente por produto"): foi embora o
              seletor "Por produto | Por mês" do 13 e a média dos produtos (unificar()).
          d · CAMPANHA — "o nome nao vai ser positivação, e sim, campanha, e dentro de
              campanha, teremos (Por atendimento, e Foco). Essa que estamos olhando é a
              foco". O menu e o título dizem "Campanha"; ao lado do título entrou a escolha
              "Por atendimento | Foco" (`S.camp`). "Por atendimento" ainda não tem nada: abre
              só o título. ⚠️ Pus a escolha DENTRO da tela (o menu lateral só tem dois
              níveis); se ele queria os dois nomes no menu, muda no index.html.
              As palavras da tela acompanharam: "Saúde da campanha", "em cada campanha".
          e · a aba "Resumo" virou "Resumo (mês atual)".
          f · ITEM na aba Representantes — "coloca tbm, o filtro, com o nome do item, para
              alterar entre todos, e os itens que tem". Na barra das abas, antes da
              engrenagem: "Todos | Batata" (`S.item`). "Todos" soma os kg dos itens do mês
              (juntar()). Hoje o mês só tem a Batata, então os dois mostram a mesma lista.
          g · GRÁFICOS no Histórico — "poderiamos trazer um gráfico desses 03 indicadores
              tbm. Ou seja, Acerto de metas, poderia vir com um gráfico, mes a mes". Os três
              números da saúde, um ponto por campanha (evolucaoHTML()). Só aparece com duas
              campanhas ou mais — hoje, com o exemplo ligado.
          h · TÍTULO DAS COLUNAS na lista de representantes ("Coloque um titulo para as
              colunas"): Representante · Rotas · Vendido × meta · Em kg · Diferença · % da
              meta (colsHTML()).
   15 = CINCO pedidos do Diego em 07/12/2026 (ele confirmou antes a numeração das rotas do 14:
        "Sim, está certo"):
          a · RESUMO MAIS LEVE — "Da uma ideia de como trazer essas informações aqui, de forma
              mais leve, tem muita informações. Traz alguns mockups". Viu 5 mockups e ficou
              com o 2: "Gostei dessa ideia. Porém pode acrescentar a informação de quantos kg
              foram vendidos, de quantos". O MÊS continua um cartão (maior, à esquerda) e as
              quatro ROTAS viraram LINHAS numa folha só, ao lado: nome + datas · medidor · % ·
              "797 kg de 1.550 kg" · "Faltou: 753 kg". Ver rotasHTML() e cartoesHTML().
              As CAIXAS de cada rota ficaram só na dica do mouse (no mockup que ele aprovou
              a linha não tinha caixas); no cartão do mês continuam escritas.
          b · SAIU "N de 14 bateram a meta" dos cartões — "Pode tirar esse fora, já diz na
              sauda da campanha em baixo". Saiu do mês e das rotas; ficou na dica do mouse.
              ⚠️ O das ROTAS está mesmo na Saúde (um quadrado por pessoa em cada rota). O do
              MÊS ("2 de 14 bateram a meta do mês") não está escrito em outro lugar do Resumo:
              vê-se na aba Representantes (as linhas verdes) e no Histórico.
          c · ABA "GRÁFICOS" — "Essa parte dos gráficos, traz em outra aba, ao lado de
              histórico". Os gráficos da saúde (item g do 14) saíram de cima da grade do
              Histórico e ganharam a quarta aba. O nome da aba é escolha minha.
          d · UM GRÁFICO POR VEZ — "nao quero que apareca os 03 gráficos de uma vez, coloca
              como filtros, novamente usando o mesmo formato ja existente em Histórico, com o
              nome dos 03 gráficos". Na barra das abas: "Acerto de metas | Metade da equipe |
              Dependência" (`S.graf`), o mesmo seletor do "Meta do mês | Semanas". O gráfico
              ocupa a folha inteira. Ver graficoHTML().
          e · O % EM CADA MÊS — "E cada mes, com o % junto, traz uma simulação no exemplo
              inventado". Todo ponto leva o número escrito (antes, só o último), e embaixo de
              cada um vão o mês e o produto. O "Ver exemplo" (🎭) também fica nesta aba: sem
              ele o gráfico tem um ponto só, o de novembro.
        A simulação ("Simular") acompanha o Resumo novo nas ideias Clientes e Mês anterior;
        o Ritmo continua com cinco cartões (desenha os dele — por isso `.psv-sems` e
        cartaoHTML() continuam aqui).
   16 = as CAIXAS de volta em cada rota. No 15 eu tinha deixado só na dica do mouse e
        perguntei; o Diego respondeu "Põe as caixas" (07/12/2026). Cada linha de rota termina
        em "Faltou: 753 kg · 443 caixas", como o cartão do mês (rotasHTML() passou a usar o
        difHTML()). Quando a folha das rotas é estreita, as caixas descem para baixo do kg,
        na mesma célula (ver o CSS). A dica do mouse perdeu a linha "Em caixas".
   17 = o tipo de campanha "Por atendimento" passou a se chamar só "ATENDIMENTO" — pedido do
        Diego (07/12/2026): "o nome não é Por atendimento e sim Atendimento". Só o rótulo
        mudou (CAMP); o id continua 'atend'. No CSS, conserto de tela estreita: o seletor dos
        três gráficos passava da largura do corpo (achado na revisão das telas). E a tela
        deixou de ser refeita pelo relógio de 60 s do app: `PSV.render` agora é o
        renderDeFora(), que não redesenha o que já está montado (ver lá embaixo). Mais
        dois consertos da revisão: a simulação que termina de baixar depois que a pessoa
        saiu da tela não desenha mais por cima da outra área (montada()), e a dica dos
        quadradinhos de rota mostra os kg com duas casas ("33,60 de 34,40", não "34 de 34").
   18 = NOVA CAMPANHA. Pedido do Diego (07/12/2026): "criar nova campanha ... alguém precisa
        criar essa campanha foco, falando quais produtos estarao na campanha". Botão "Nova
        campanha" no cabeçalho → formulário com o MÊS e os PRODUTOS → a campanha criada ganha
        uma folha própria e a etiqueta do mês vira seletor. Mora só na memória (demonstração).
        Tudo explicado no comentário de CRIADAS; o desenho está em formHTML() e criadaHTML().
   19 = o RESTO DA REVISÃO das telas (o Diego, sobre a lista: "Sim, corrige"). Só o que não
        dependia de decisão dele:
        · NOMES: Histórico e Saúde diziam "semanas / metas semanais"; passam a dizer "rotas /
          metas de rota", como o Resumo e os Representantes desde o par 14;
        · ROTA SEM META (meta 0) não é mais meta perdida: sai do "de quantas" no Acerto de
          metas, no Histórico e na lista, e o quadrado dela vira um tracinho ("sem meta"). Quem
          não tem meta nenhuma no mês fica fora da metade da equipe e do Histórico;
        · DOIS PRODUTOS COM ROTAS DIFERENTES: "Todos" soma a UNIÃO das rotas (ver juntar()) —
          antes a rota que o primeiro produto não tinha sumia sem aviso;
        · TENDÊNCIA: quem ficou fora de uma campanha não aparece mais como "caindo" — a conta
          compara só as campanhas de que a pessoa participou (ver historico());
        · gráfico sem dado ganhou uma linha dizendo isso (era uma folha só com o título) e o
          nome do produto, embaixo do gráfico, quebra em duas linhas em vez de ser cortado;
        · SAIU O BOTÃO "SIMULAR" — o Diego (09/12/2026, print do cabeçalho): "Pode tirar o
          botão simular ali". E SAIU A ENGRENAGEM da aba Representantes — "Pode tirar o icone
          ali, e vamos deixar como fixo a ordenação por % da meta": a lista é sempre do maior
          percentual para o menor (porPct()). A engrenagem saiu INTEIRA: o botão, o menu
          "Ordenar por", `S.ordem`, `S.eng`, o fecha-com-clique-fora e o `PSV.ordem`. Para
          trazer de volta, o código completo está no hub-positivacao18.js (engHTML, ORDENS).
          ⚠️ O CÓDIGO DA SIMULAÇÃO (🎭, mais abaixo) continua no arquivo, sem nenhum botão que
          chegue nele. Apagar de vez é decisão dele — são as três ideias que ele ainda não
          julgou (Ritmo, Clientes, Mês anterior). Para devolver o botão: a linha está
          comentada em acaoHTML();
        · saiu o que não era usado (`n` da saúde, `H=H||historico()`, `PSV.simulando`) e as
          receitas de "para tirar" do exemplo e da simulação ficaram completas;
        · `PSV._teste(lista)` — só para conferir pelo console: desenha a tela com outra lista
          de campanhas (ver fonte()). A tela nunca chama.
        FICOU DE FORA, esperando decisão dele: o mês em andamento (rota que ainda não acabou
        conta como meta perdida), o que só aparece na dica do mouse e a aba "Atendimento".
   20 = a DEPENDÊNCIA em CAIXAS. O Diego ia apresentar a tela ao Comercial e pediu (09/12/2026):
        "Eu gostei da ideia de dependência, porém queria trazer isso de uma forma mais intuitiva
        de entender, me de outros 03 formatos". Viu três mockups ao lado do de então (A "de
        cada 10 caixas", B "equipe × venda", C "sem os dois"), escolheu o A e emendou, com um
        print do de então e do A lado a lado: "Na vdd, junta essas duas, em uma ideia só".
        O que ficou de cada um:
          · do de ANTES — o número grande ("53%"), a frase "do que foi vendido veio de 2
            representantes" e a legenda com o % de cada um;
          · do A — a frase "5 de cada 10 caixas" (entrou no fim da frase de antes: ", ou 5 de
            cada 10 caixas") e as DEZ CAIXAS, que tomaram o lugar da barra de três pedaços:
            cheias as do 1º, só contorno azul as do 2º, cinza as dos outros.
        ⚠️ "Juntar" é leitura minha: a barra SAIU (as dez caixas são a barra, em dez pedaços) —
           manter as duas seria o mesmo desenho duas vezes. Se ele queria a barra também, ela
           está inteira no hub-positivacao19.js/.css (`.psv-dp`).
        A conta das caixas está em caixasDe(). O gráfico "Dependência" da aba Gráficos não
        mudou (continua o %).
   21 = a LINHA DA METADE EM VERMELHO. Depois das caixas o Diego perguntou dos outros dois
        blocos da Saúde: "Se pudesse mudar para melhorar esse visual desses dois indicadores
        tbm, o que faria? Para deixar mais intuitivo". Mostrei dois mockups — o Acerto de metas
        com dez alvos ("3 de cada 10") e a Metade da equipe em duas fileiras de 7 pessoas — e
        ele respondeu (09/12/2026): "Não quero mudar nada além de colocar a linha da metade, em
        vermelho, para destacar mais". Foi SÓ isso: a linha tracejada da metade, na régua dos
        pontos, passou de azul a vermelho (mudança no CSS; este .js é o 20 com o número novo).
        ⚠️ Os dois mockups foram RECUSADOS: o Acerto e a Metade ficam no formato que têm —
           não oferecer de novo.
   22 = o "i" DE CADA INDICADOR. Pedido do Diego (09/12/2026), com um print da Saúde: "Coloca
        o icone de informação, e quando passar o mouse por cima, de uma explicação, o que é
        cada indicador". Ao lado do nome de cada um dos três (Acerto de metas, Metade da
        equipe, Dependência) entrou um ícone de informação; a explicação aparece ao passar o
        mouse, ao parar nele com o Tab e ao tocar, e some ao sair, com Esc ou tocando de novo.
        Os textos estão em INFO e são escolha minha (ele pediu a explicação, não ditou as
        palavras): o que o número mede + como ler o desenho. Ver infoHTML().
        ⚠️ Só na tira da Saúde (aba Resumo), que é o que estava no print. Os três gráficos da
           aba Gráficos têm os mesmos nomes e NÃO ganharam o "i".
   23 = a MASSA entra em novembro e a tela ganha a aba SKUs. Pedido do Diego (09/12/2026), com
        prints da planilha (os SKUs da Batata e da Massa, e a meta da Massa por semana) e do
        Power BI (meta e atingido por representante, Batata e Massa lado a lado): "Gostaria de
        trazer tbm a analise, a nivel de SKU's tbm, e não só grupo batata como um todo.
        Aproveitando, ainda do mês de Novembro, vou trazer aqui, o grupo massa que tbm. Os
        números a nivel de SKU vou te trazer ainda, mas pode montar a tela".
          a · MASSA — a segunda entrada de POSITIVACOES, no mesmo mês da Batata. É a primeira
              vez que um mês tem DOIS GRUPOS de verdade ("grupo" é a palavra dele; no código
              continua `produto`).
          b · O GRUPO NA TELA — o Resumo deixou de somar os grupos: mostra UM por vez (abre na
              Batata, o primeiro), com "Batata | Massa" na barra das abas. ⚠️ Escolha minha:
              somados dariam 23% do mês, escondendo que a Batata fez 58% e a Massa 15% — e o
              "Acerto de metas" somado contaria metas que não existem (a meta é por grupo).
              "Todos" continua só na aba Representantes, onde ele pediu (par 14), e continua
              somando os kg. A escolha é UMA para as três abas (`S.item` / `S.grupo`): quem
              escolhe Massa no Resumo encontra a Massa em Representantes e em SKUs.
          c · ABA "SKUs" (skusHTML) — os SKUs do grupo que está na tela, em duas folhas:
              "Vendido por SKU" (uma linha por SKU: barra, kg, % do grupo e quantos
              representantes venderam) e "Quem vendeu cada SKU" (representante × SKU, em kg).
              ⚠️ O desenho é escolha minha — ele disse "pode montar a tela", sem mockup antes.
              ⚠️ SÓ VENDA: parti de que a META é do grupo (na planilha a meta da semana é uma
                 só para a Massa inteira, com os SKUs listados em cima). Se vier meta por SKU,
                 a aba muda.
              ⚠️ AINDA SEM NÚMERO: os nomes dos SKUs são os de verdade (vieram nos prints); a
                 venda por SKU ele ainda vai mandar. Até lá a aba lista os SKUs com "—", e o
                 botão "Ver exemplo" (🎭 TEMPORÁRIO) reparte a venda DE VERDADE de cada
                 representante entre os SKUs com pesos INVENTADOS — ver exSkuPesos(). Os
                 números de verdade entram no 5º elemento de cada linha de `reps`.
              ⚠️ REPO PÚBLICO: entraram os NOMES dos SKUs (é o que a aba mostra); os CÓDIGOS
                 do cadastro que vinham na planilha ficaram de fora.
          d · BATATA ATUALIZADA — o print novo traz o Vanderlei com 247,60 kg em 23 a 29/11
              (era 245,90: uma caixa a mais). O mês passou de 3.717 para 3.719 kg.
          e · BONIFICAÇÃO DA MASSA — a coluna veio cortada no print. A Massa fica SEM o dado
              (linha de `reps` com três elementos) e a dica do mouse, nesse grupo e em "Todos",
              não fala de bonificação — em vez de dizer "sem", que seria falso.
          f · dois consertos que o segundo grupo pediu: o "Ver exemplo" do Histórico continua
              (EX_OK passou a contar MESES, não campanhas — ainda só existe novembro) e a
              Tendência só aparece com dois meses ou mais (com Batata e Massa do mesmo mês ela
              compararia um grupo com o outro, como se fosse o tempo passando). Pelo mesmo
              motivo, nos Gráficos a linha não liga mais dois grupos do mesmo mês: hoje são
              dois pontos soltos em cima de "Nov" (no exemplo, a linha quebra em outubro e em
              novembro, que têm dois grupos cada).
   24 = na LISTA POR REPRESENTANTE a diferença sai SÓ EM CAIXAS. Pedido do Diego (09/12/2026),
        com um print da coluna "Diferença" da lista ("Faltou: 2.092 kg · 259 caixas"): "Tira
        essa informação de todos, da diferenca, ma s só dos kgs, caixas deixa". Ficou
        "Faltou: 259 caixas" (e "Passou: 12 caixas"). Ver difHTML(…, soCx).
          · Diferença de menos de meia caixa: "Faltou: menos de 1 caixa".
          · Os kg exatos da diferença continuam na dica do mouse da linha.
        ⚠️ Li "de todos" como "de todos os representantes" (o print era a lista). O cartão do
           mês e as rotas do Resumo continuam com kg e caixas — perguntei a ele.
        ⚠️ Em "Todos", quando os grupos têm caixas de pesos diferentes, não existe caixa para
           mostrar: ali a diferença continua em kg, como já era.
   25 = o mesmo no RESUMO. Respondendo à pergunta do par 24, com um print das rotas ("Faltou:
        753 kg · 4…"), o Diego (09/12/2026): "Tbm pode tirar os kgs, no resumo". O cartão do
        mês e as quatro rotas passam a dizer "Faltou: 3.106 caixas" — as outras duas chamadas
        de difHTML() ganharam o `soCx`. Os kg exatos continuam na dica do mouse. O "vendido de
        meta" ("4.579 kg de 29.671 kg"), ao lado, não mudou: ele falou da diferença.
        (A simulação do Ritmo usa o mesmo cartão e muda junto.)
   26 = a VENDA POR SKU DE VERDADE. Pedido do Diego (10/12/2026), com dois relatórios do
        Salescope BI ("demonstrativo batata.xlsx" e "demonstrativo massa.xlsx", novembro):
        "Para aquela parte que falamos do SKU's detalhado, tenho em anexo a batata e massa de
        Novembro, consegue colocar essas informações".
          · Os relatórios trazem SÓ O TOTAL DO MÊS POR SKU, em kg inteiros (e a classe ABC) —
            não por representante nem por semana. Entraram em `skuKg` (novo, um número por SKU
            na ordem de `skus`). A folha "Vendido por SKU" mostra os números de verdade, sem a
            coluna "Representantes"; a folha "Quem vendeu cada SKU" só aparece quando vier a
            venda por representante (o quinto elemento de `reps`, que continua valendo).
          · O "Ver exemplo" da aba SKUs some sozinho (o grupo tem venda). O código do 🎭 ficou,
            sem uso hoje: serve de novo se um grupo novo chegar só com os nomes.
          · ⚠️ OS TOTAIS NÃO BATEM com o Power BI: Batata 3.445 kg nos SKUs × 3.719 no Resumo
            (274 a menos); Massa 4.354 × 4.579 (225 a menos). Os % de cada SKU são da soma dos
            SKUs. A dica do mouse do total diz isso; perguntei a ele de onde vem a diferença.
   27 = CORES. Pedido do Diego (11/12/2026), com prints da Tendência e do Histórico: "A flecha,
        pode deixar ela colorida, ou seja, caindo vermelho, subindo verde e estavel mantem a cor.
        E o check, deixa numa cor azul". Só a SETA ganha cor (a palavra fica na cor do texto) e
        todo check de meta batida (rotas na lista, Histórico e as legendas) virou azul.
        O .js só mudou no TEND (a classe da seta); o resto é o .css.
   28 = CAIXAS na aba SKUs. Pedido do Diego (11/12/2026): "Em Sku's, traga em caixas tbm, o vendido".
        O relatório por SKU só traz kg: as caixas usam a conversão do GRUPO (`kgPorCaixa`, a mesma
        do Resumo), arredondadas por linha; o total do cabeçalho é a soma das linhas. ⚠️ SKUs de
        outro tamanho (40g, Palha 80g) podem ter caixa de outro peso — a dica do mouse diz qual
        conversão foi usada. Se vier o peso da caixa de cada SKU, é aqui que muda.
   29 = a COR DO CHECK escolhida por cada pessoa: botão de paleta (Representantes e Histórico)
        com verde, azul, rosa, laranja e cinza. Guardada no navegador (ver CORES_CK).
   30 = o PRÊMIO: R$ 1.000 por rota batida, por produto. Faixa "Prêmio da campanha" no Resumo
        e as colunas "Ganhou" / "Deixou de ganhar" na lista (ver PREMIO, mais abaixo).
   31 = a lista de Representantes em dois modos, "Volume | Valores": o prêmio saiu da lista
        de volume e ganhou a lista dele (ver MODOS / valoresHTML).
   32 = só CSS: a tela inteira 10% menor (`zoom:.9` na raiz `.psv`).
   33 = a Saúde em "Todos" medida por produto (ver saudeTodos()).
   34 = os Gráficos são gerais: um ponto por mês, juntando os produtos (ver geralDe()).
   35 = SKUs com a coluna "Acumulado" e a frase de concentração; "Prêmio da campanha" do
        Resumo numa linha só (4 quadros).
   36 = "Prêmio da campanha": um card com os três valores e, ao lado, as barras por rota de
        cada produto (opção 6 dos mockups).
   37 = o prêmio sem contorno nos quadros, só a divisória entre eles; "Acerto de metas" em
        barras por rota no lugar dos quadradinhos.
   38 = "Dependência" em duas barras (os 2 que mais venderam · os outros), sem os nomes.)
   39 = META DA CAMPANHA (`alvo`, em % da meta do mês): abaixo dela o cartão do mês e os medidores
        das rotas ficam VERMELHOS, a partir dela VERDES (saiu o azul). Nasce no "Nova campanha"
        (um % por produto); Batata e Massa de novembro: 51%. No card do prêmio saiu o fio
        entre "Estava em jogo" e os dois valores de baixo.
   40 = Histórico: a TENDÊNCIA numa etiqueta de fundo suave — "caindo" vermelha, "subindo" verde,
        "estável" sem fundo (versão B do mockup). A coluna Tendência vale também em "Meta do mês".
   41 = CAMPANHA DE ATENDIMENTO (`ATEND`): a mesma tela do Foco com outra lista — atendimentos
        válidos × meta por rota, prêmio de R$ 750 ou R$ 1.500 conforme a meta. Ver ATEND, AT(),
        premioDe(). O prêmio passou a ser somado em calc() (`ganho` / `jogo`).
   42 = a meta da campanha de Atendimento passou de 100 para 65% ("Coloca a meta de 65% no
        atendimento", o Diego, 11/12/2026).
   43 = saiu a linha "Equipe" do fim da lista de Valores (Foco e Atendimento).
   44 = OUTUBRO no Atendimento (segunda entrada de ATEND): o Histórico e os Gráficos de lá
        passam a ter dois meses de verdade.
   45 = SETEMBRO no Atendimento (nova primeira entrada de ATEND): três meses de verdade.
   46 = AGOSTO no Atendimento (cinco rotas, a Rota 3 duas vezes).
   47 = FICHA DO REPRESENTANTE: seletor de nome no cabeçalho da aba Representantes; com um nome,
        a aba vira a ficha dele (mês, rotas, mês a mês, período e equipe) — ver fichaHTML().
   48 = FOCO DE VERDADE de julho a outubro (Alfajor, Pipoca · Massa, Paçoca · Batata, Diversos ·
        Extrusados, Food Varejo); o mês
        do cabeçalho vira o FILTRO DE PERÍODO (`S.per`); prêmio de R$ 500 por pessoa (`meio`); saíram
        os "Ver exemplo" (Histórico, Gráficos e SKUs); aba SKUs só no mês que tem SKU.
   49 = JUNHO no Atendimento (cinco rotas, a Rota 2 duas vezes).
   50 = JULHO no Atendimento (confirma o `meio` do Foco de julho).
   51 = a tela usa TODA a largura (até perto do botão K, no .css) e o seletor de representante
        aparece em TODAS as abas: escolher um nome abre a ficha (aba Representantes).
   52 = o representante escolhido FILTRA todas as abas (fonte()); "Todo o período" no seletor de
        período (periodo()); na tela larga as rotas ganham colunas mais largas e o prêmio de um
        grupo só vira duas colunas; no Histórico os meses se alternam com um fundo leve.
   53 = o "Mês a mês" da ficha virou LINHA, no desenho da aba Gráficos (era barra); os filtros
        de representante e de período valem nas duas campanhas: quem não está numa delas fica
        guardado (repAtivo()) e volta a filtrar ao voltar para a outra.
   54 = o PRÊMIO volta aos três cartões coloridos (o desenho do par 30–34), agora na ordem
        em jogo · ganharam · deixaram de ganhar; as rotas de cada grupo ficam embaixo.
   55 = o botão HOJE no cabeçalho: volta ao mês mais recente, sem representante e sem período.
   56 = a terceira opção, GERAL: Foco e Atendimento juntos, mês a mês, lado a lado (geralHTML()).
   57 = só o .css: na tela larga o Resumo fica mais junto (prêmio numa linha, rotas, saúde).
   58 = o Mês a mês do GERAL em COLUNAS (um mês por coluna, duas barras; os valores embaixo).
   59 = os FILTROS (representante, período, Hoje) dentro de um ícone (`S.fAb`); "Nova campanha"
        só no Geral e, por enquanto, parado (a tela dela ainda vai ser desenhada).
   60 = só o .css: o prêmio sem cartão (só texto, valor verde/vermelho, traço antes das rotas) e
        as rotas do Resumo mais leves (trilho cinza, barra fina).
   61 = só o .css: o prêmio do GERAL menor (valores de 22px, blocos de 240px) e com traço entre os três.
   62 = o botão dos filtros escreve o MÊS À VISTA também sem filtro ("Novembro 2026"); azul só com filtro.
   63 = ordem GERAL · Atendimento · Foco; o prêmio do Geral em três CARTÕES SOLTOS (`.psv-pr-ge`),
        sem a folha atrás e sem título.
   64 = aba Gráficos: os TRÊS gráficos lado a lado (`.psv-evs`), sem o seletor (`S.graf` fica sem uso).
   65 = Geral › Mês a mês: linha final "Em jogo" (ganharam + deixaram); a linha Ganharam troca a
        classe `g` por `vg` (herdava o alinhamento da linha das barras).
   66 = só o .css: checks do Histórico em pixel inteiro (o zoom .9 deixava caixa e linha em medida quebrada).
   67 = gráficos com mais vida: número do último mês em destaque + variação, área em degradê sob a
        linha, pontos com anel e o último realçado.
   68 = Histórico só por ROTAS: saiu o seletor "Meta do mês | Rotas" (`S.hist` nasce e fica em 'sem').
   69 = Resumo mais enxuto: saem da Saúde "Metade da equipe" e "Dependência" (ficam nos Gráficos) e,
        do Prêmio, as rotas de cada produto (`.psv-pgs`).
   70 = sem a META DA CAMPANHA (o 51%): alvoCls() devolve sempre '' — o cartão do mês fica azul fraco
        fixo, sem "meta 51%" nem risco no medidor; as rotas perdem o verde/vermelho da meta.
   71 = Resumo redistribuído: à esquerda Prêmio em cima da Saúde (Acerto de metas, número + barras),
        à direita o GRÁFICO do Acerto de metas mês a mês. A aba Gráficos saiu (com os outros dois).
        No Geral, a barra (e a linha) do Atendimento vem antes da do Foco.
   72 = no Atendimento o botão "Volume" da lista de Representantes se chama "Atendimento".
   73 = Saúde › Acerto de metas: cada barra diz "4 de 15 representantes".
   74 = Atendimento de novembro: prêmio "até 60" (era 50); a regra do prêmio vai para um ícone (i) ao
        lado do título "Prêmio da campanha"; a lista de Representantes ganha a linha "Total".
   75 = (i) no cartão do mês: de onde vem o número, como funciona, para que serve e como ler.
   76 = (i) explicativo em TODOS os cartões do Resumo (rotas, prêmio, saúde, gráfico): infoBoxHTML().
   77 = representante escolhido: a aba Representantes volta a ser a lista (só ele), sem a ficha; o Mês a mês da ficha vai para o Resumo; sem o fio em cima da Rota 1; cartão do mês redistribuído.
   78 = o cartão do mês sem a dica do navegador (title); as dicas do (i) em BRANCO, título de cada parte em azul; textos encurtados para 3 tópicos de uma linha (De onde vem · Para que serve · Como ler).
   79 = sai o tópico "Como ler" das dicas do (i): ficam De onde vem e Para que serve.
   80 = (i) em todos os cartões da campanha: Geral (3 cartões e Mês a mês), Representantes (as duas listas), Histórico e o Mês a mês do representante; Prêmio por representante sem a legenda (✓ e regra do prêmio).
   81 = Saúde: as barras voltam a "4 de 15", sem a palavra "representantes" (o Diego: "Tira representante").
   82 = Saúde só com o % do Acerto (sem as barras das rotas), (i) ao lado do título; Resumo reorganizado: Saúde + Prêmio numa linha, o gráfico do Acerto embaixo, largura toda; bolinhas do gráfico do Acerto: verde subiu, vermelho caiu, azul manteve; o Hoje sai da caixinha do filtro e vira um X na ponta do botão.
   83 = Resumo em DUAS linhas: mês · Saúde · rotas em cima; Prêmio · gráfico do Acerto embaixo; os seletores do filtro (representante, período) viram uma lista própria (ddHTML), no lugar do <select>; em Todo o período, os produtos do mês cortam com "…" em vez de passar por baixo da barra.
   84 = título no cartão do mês ("Meta de venda / de atendimento da equipe"); filtro com VÁRIOS representantes e VÁRIOS meses (S.rep e S.per aceitam lista).
   85 = Resumo: linha 1 = mês · Saúde · Prêmio; linha 2 = rotas (com título) · gráfico do Acerto; mês e Saúde no mesmo desenho; a Saúde passa a se chamar "Acerto de metas".
   86 = Prêmio do Resumo: as três colunas ocupam o cartão inteiro (sem o vazio à direita); em 1280 o valor não quebra e as rotas viram três linhas por rota.
   Campanha de foco (era "positivação") = um ou mais grupos de produto em que o Comercial põe
   foco de venda. A tela responde, em cinco abas: RESUMO — o mês e cada rota (quanto foi vendido
   da meta e quanto falta) e a saúde —, REPRESENTANTES — quem vendeu quanto —, SKUs — o que foi
   vendido de cada item do grupo, e por quem —, HISTÓRICO — como cada um vem se saindo de uma
   campanha para a outra — e GRÁFICOS — a saúde da equipe, campanha a campanha.

   HISTÓRICO DO FORMATO: o Diego escolheu entre 7 mockups (04/12/2026) escrevendo "modelo 01,
   que é o grade". No quadro o 01 é o PLACAR e o Grade é o 02; fui pelo nome e publiquei a Grade
   (hub-positivacao1, que fica no repo). Em 05/12 ele corrigiu: "era o formato PLACAR e não
   grade". Este arquivo é o Placar. A Grade saiu do ar — não há botão para alternar.

   NOMES DA TELA (trocados de propósito — os da planilha e do Power BI confundiam):
     Meta (era "Total") · Vendido (era "Execução"/"Atingido") · Falta (era "Diferença") ·
     Bonificação. Até o par 13 as semanas apareciam pela DATA, em ordem de calendário; desde
     o 14 aparecem pela ROTA ("Rota 1..4"), que é o "Semana 1..4" da planilha — o número do
     ciclo de rota, que não segue o calendário (a Rota 4 é a primeira semana de novembro).

   ⚠️ DADO REAL — EXCEÇÃO dada pelo Diego só para ESTA tela (04/12/2026): pode usar o nome real
      das pessoas, SÓ o primeiro nome (sem sobrenome), e os valores reais. Não vale para as
      outras telas, e não inclui cliente, razão social, código do representante nem cidade.
      Os números vieram das telas do Power BI que ele mandou (meta e atingido por representante
      e por semana). A planilha do PCP dá um total de "Execução" 238,50 kg maior que a soma dos
      representantes — ver o log no CLAUDE.md; aqui tudo soma a partir dos representantes.
      (par 23) Os NOMES dos SKUs de cada grupo também são os de verdade — ele mandou a lista
      para esta tela. Os códigos do cadastro, não.

   Entrada: renderComercial() chama PSV.render(main) quando comercialView==='positivacao'.
   CSS: hub-positivacao86.css (prefixo .psv-). Sem localStorage: a campanha e a aba abertas, o
   grupo escolhido, o modo do histórico e o gráfico escolhido vivem só na memória (`S`) e
   voltam ao padrão (Foco, Resumo, o primeiro grupo do mês, "Meta do mês", "Acerto de metas",
   sem exemplo) ao recarregar a página. */
(function(){
  'use strict';

  /* Uma entrada por GRUPO de uma campanha COM DADO (meta e venda): `produto` é o nome do grupo
     ("Batata", "Massa") e `mes`, o mês da campanha. Hoje existe novembro/2026, com dois grupos;
     a tela sempre mostra o mês mais recente daqui. As campanhas criadas pelo botão "Nova
     campanha" ficam em outra lista (CRIADAS) — são elas que fazem a etiqueta do mês virar
     seletor (mesHTML()).
     kgPorCaixa: conversão usada nas caixas da diferença (na planilha, Batata: 6.401,89 kg =
     3.766 cx; Massa: 29.734,40 kg = 3.680 cx).
     reps: [primeiro nome, meta em kg por semana, vendido em kg por semana, bonificação em R$
     por semana] — as semanas na MESMA ordem de `semanas`. A bonificação é a que veio no dado:
     a regra de quanto se paga não é calculada aqui. Linha SEM o quarto elemento = a
     bonificação não veio (a da Massa ficou cortada no print): a tela então não fala dela.
     skus (par 23): os nomes dos SKUs do grupo, como estão na planilha da campanha (sem o
     código do cadastro). A VENDA POR SKU entra como QUINTO elemento de cada linha de `reps`:
     uma entrada por SKU, na ordem de `skus` — os kg de cada semana (na ordem de `semanas`) ou
     um número só (o mês). Enquanto nenhuma linha tiver o quinto elemento, a aba SKUs mostra
     só os nomes (ver skusDe()). ⚠️ A meta é do GRUPO: não existe meta por SKU aqui.
     skuKg (par 26): o total do MÊS de cada SKU, em kg, na ordem de `skus` — é o que vem no
     relatório do Salescope BI quando não há a divisão por representante. Com ele a aba SKUs
     mostra a folha "Vendido por SKU" sem a coluna "Representantes". Se as linhas de `reps`
     tiverem o quinto elemento, ele vale mais que o `skuKg`.
     ⭐ `semanas` e `reps` ficam escritos em ordem de CALENDÁRIO, como foram lidos dos prints.
        `rota` diz o número da ROTA de cada semana, na mesma ordem: 02 a 08/11 é a Rota 4,
        09 a 15/11 a Rota 1, e assim por diante — é o "Semana 1..4" da planilha dele. Logo
        abaixo, porRota() põe tudo em ordem de rota, e é assim que a tela inteira trabalha.
        ⚠️ Se a numeração for outra, muda SÓ esta linha (`rota:[1,2,3,4]` = ordem de calendário). */
  var POSITIVACOES=[{
    produto:'Batata', mes:'Novembro 2026', kgPorCaixa:1.7, alvo:51,
    meio:['Everson', 'José'],   // (par 48) prêmio de R$ 500 — ver a nota de setembro, abaixo
    semanas:['02 a 08/11','09 a 15/11','16 a 22/11','23 a 29/11'],
    rota:[4, 1, 2, 3],
    skus:['Batata Original 85g', 'Batata Churrasco 85g', 'Batata Cebola e Salsa 85g',
          'Batata Original 40g', 'Batata Churrasco 40g', 'Batata Palha 80g'],
    // (par 26) Salescope BI, novembro — kg do mês por SKU, na ordem de `skus` (soma 3.445)
    skuKg:[955, 828, 843, 292, 177, 350],
    reps:[
      ['Fernando', [201.76, 301.37, 135.61, 187.15], [378.38, 329.28, 225.00, 260.98], [1000, 1000, 1000, 1000]],
      ['Jean',     [121.95, 173.81,  65.65,  46.59], [ 54.53,  28.05,  85.58, 108.95], [0, 0, 1000, 1000]],
      ['Matheus',  [244.09,  66.02,  47.60, 118.29], [ 37.13,  14.00,   5.53,  13.85], [0, 0, 0, 0]],
      ['José',     [ 34.00,  34.00, 111.45, 160.55], [  9.65,   5.95,  34.83,  20.50], [0, 0, 0, 0]],
      // (par 23) 23 a 29/11: 247,60 no print de 09/12/2026 — era 245,90 (uma caixa a mais)
      ['Vanderlei',[145.42, 174.05, 205.29, 155.24], [113.15, 199.23, 209.15, 247.60], [0, 1000, 1000, 1000]],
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
  },{
    /* MASSA (par 23) — o segundo grupo de novembro. Mesmas semanas e rotas da Batata; meta e
       vendido lidos do Power BI (print de 09/12/2026). Linhas com TRÊS elementos: a coluna da
       bonificação ficou cortada no print (só se vê o começo do "R$" em duas linhas, as duas
       metas batidas: Geferson em 09 a 15/11 e Valdeni em 23 a 29/11).
       ⚠️ A planilha dá 6.287,16 kg de meta em 23 a 29/11; a soma dos representantes no Power
          BI dá 6.224,17 (62,99 a menos). As outras três semanas fecham no centavo. Aqui vale
          a soma dos representantes, como na Batata: o mês fica com 29.671,41 kg de meta, e não
          os 29.734,40 da planilha. */
    produto:'Massa', mes:'Novembro 2026', kgPorCaixa:8.08, alvo:51,
    meio:['Everson', 'José'],
    semanas:['02 a 08/11','09 a 15/11','16 a 22/11','23 a 29/11'],
    rota:[4, 1, 2, 3],
    skus:['Massa Caseira 1', 'Massa Caseira 2', 'Massa Caseira 3', 'Massa Caseira 4',
          'Massa Ninho 1', 'Massa Ninho 2', 'Massa Ninho 3', 'Massa Ninho 4'],
    // (par 26) Salescope BI, novembro — kg do mês por SKU, na ordem de `skus` (soma 4.354).
    // No relatório: Caseira = "Massa Tipo Caseira Bandeja 400g - N1..N4"; Ninho = "… Ninho 400g".
    skuKg:[340, 1786, 1204, 272, 158, 282, 228, 84],
    reps:[
      ['Fernando', [ 951.82, 1373.92,  583.05,  323.20], [100.00, 596.00,  24.00, 104.00]],
      ['Jean',     [ 193.92, 1031.27,  249.19,  464.83], [ 12.00,  80.00, 188.00,  18.00]],
      ['Matheus',  [1428.71,  226.24,  226.24,  381.21], [ 26.00,   8.00,  10.00,   2.00]],
      ['José',     [ 494.50,  161.60,  458.94,  500.96], [ 58.00,   0.00,  14.00,   8.00]],
      ['Vanderlei',[ 688.74, 1087.57,  667.73,  787.96], [188.00, 566.00, 156.00, 230.00]],
      ['Adelmo',   [ 647.26,  403.14,  525.20,  525.20], [ 58.00,  71.20,  70.00, 126.00]],
      ['Geferson', [1190.47,  193.92,  193.92,  360.89], [140.00, 194.00,  40.00,  34.00]],
      ['Everson',  [ 167.90,  161.60,  640.10,  646.40], [ 24.00,  30.00,   4.00, 248.00]],
      ['Gilmar',   [1214.71,  336.65,  193.92,  193.92], [  0.00,  20.00,   4.00,  56.00]],
      ['Fabiano',  [ 261.60,  501.09,  806.13,  370.39], [ 49.20,  22.00,  16.00,   0.00]],
      ['Joel',     [ 193.92, 1047.17,  504.19,  193.92], [  8.00,  24.00,   4.00,  30.00]],
      ['Jardel',   [ 279.41,  657.76,  511.75,  651.88], [124.00, 208.00, 148.00, 122.00]],
      ['Patrick',  [ 369.42,  277.11,  600.18,  629.49], [  2.00,  48.00,  12.40,  32.00]],
      ['Valdeni',  [ 193.92,  581.76,  969.60,  193.92], [  6.00,   8.00,  10.00, 198.00]]
    ]
  },{
    /* (par 48) JULHO A OUTUBRO DE VERDADE — o Diego (11/12/2026), prints do Power BI: "Agora
       vou trazer aqui, informações da campanha foco [...] vamos trazer de forma real". Setembro =
       Batata e Diversos; outubro = Extrusados e Food Varejo (julho e agosto, mais abaixo). "Set. Sem 1 (4)" = a 4ª rota, como
       em novembro (`rota:[4, 1, 2, 3]`); o mês é o que tem mais dias na semana ("o mes que
       tiver mais data dentro").
       ⚠️ PRÊMIO DE R$ 500: a coluna "Bonificação" paga R$ 500 (e não R$ 1.000) a algumas
          pessoas — exatamente as que têm meta de ATENDIMENTO até 55 naquele mês. `meio` = essas
          pessoas (premioDe). Confirmadas no print (ganharam R$ 500): set — Jean, Everson, Gilmar,
          Fabiano, Patrick; out — José, Everson, Gilmar, Fabiano, Patrick; nov — Everson.
          DEDUZIDAS pela meta de atendimento (não ganharam nada, o print não mostra): set — José,
          Joel, Valdeni; out — Joel, Valdeni; nov — José.
       · Sem `kgPorCaixa` em Extrusados, Food Varejo e Diversos: a diferença fica em kg.
       · Sem `skus`: a aba SKUs some nesses meses. */
    produto:'Batata', mes:'Setembro 2026', kgPorCaixa:1.7, alvo:51,
    semanas:['07 a 13/09','14 a 20/09','21 a 27/09','28/09 a 04/10'],
    rota:[4, 1, 2, 3],
    meio:['Jean', 'Everson', 'Gilmar', 'Fabiano', 'Patrick', 'José', 'Joel', 'Valdeni'],
    reps:[
      ['Fernando', [ 87.72, 255.48, 201.28, 135.52], [116.05, 307.53, 214.98, 148.05]],
      ['Jean',     [102.29, 196.91,  37.40,  37.40], [ 41.43,  58.80,  46.05,  40.18]],
      ['Matheus',  [ 44.20, 243.23, 106.57,  48.00], [ 70.43,   3.40,   8.30,  56.85]],
      ['José',     [ 37.40,  37.40, 124.73, 174.47], [  0.00,   0.00,   2.33,   5.93]],
      ['Vanderlei',[140.49, 126.07, 235.01, 178.43], [141.05, 146.60, 151.93, 103.33]],
      ['Adelmo',   [ 83.88,  41.29, 156.96, 125.87], [ 94.75,  33.58,  36.23,  41.95]],
      ['Geferson', [112.36,  72.54,  74.30, 148.80], [ 22.13,   5.45,  19.88,   8.83]],
      ['Everson',  [ 65.85,  30.60,  30.60, 178.95], [  4.23,   1.83,   1.00,  12.38]],
      ['Gilmar',   [178.51,  70.54,  37.40,  87.55], [  6.05,   1.80,   4.85,   5.60]],
      ['Fabiano',  [112.87,  80.75,  40.21, 140.18], [  5.93,   4.40,  53.80,   2.88]],
      ['Joel',     [ 37.40, 149.60, 149.60,  37.40], [  0.00,   9.23,  11.23,   0.00]],
      ['Jardel',   [194.90,  42.11,  54.30, 116.69], [ 25.18,  49.10,  55.65,  28.70]],
      ['Patrick',  [ 75.17, 208.39,  53.03,  37.40], [ 83.68,   9.28,  58.63,  39.40]],
      ['Valdeni',  [ 93.50,  93.50,  93.50,  93.50], [  0.40,  19.85,   9.25,  11.15]]
    ]
  },{
    produto:'Diversos', mes:'Setembro 2026', alvo:51,
    semanas:['07 a 13/09','14 a 20/09','21 a 27/09','28/09 a 04/10'],
    rota:[4, 1, 2, 3],
    meio:['Jean', 'Everson', 'Gilmar', 'Fabiano', 'Patrick', 'José', 'Joel', 'Valdeni'],
    reps:[
      ['Fernando', [ 92.08, 101.92,  69.28, 136.72], [ 13.25,  27.75,  32.00,   8.00]],
      ['Jean',     [ 30.01,  54.16,  92.91,  42.92], [ 20.00,  16.25,  26.75,   8.50]],
      ['Matheus',  [ 62.14,  91.10,  33.93,  72.83], [ 20.00,  13.25,  44.25,  19.25]],
      ['José',     [ 58.45,  22.13,  78.06,  61.36], [  2.50,   0.00,  23.00,   4.25]],
      ['Vanderlei',[122.20,  40.00, 118.48, 119.32], [ 32.75,  40.75,  53.00,  52.75]],
      ['Adelmo',   [ 46.68,  93.86,  29.06,  70.39], [ 12.75,  21.75,  29.50,  14.25]],
      ['Geferson', [ 60.00,  33.96,  69.84,  76.20], [ 66.00,  34.25,  58.75,  38.00]],
      ['Everson',  [ 20.84,  19.13,  76.90,  63.13], [ 24.25,   5.00,   3.75,  13.00]],
      ['Gilmar',   [ 44.40,  53.46,  83.60,  38.54], [ 45.75,  29.50,  17.25,  44.00]],
      ['Fabiano',  [ 36.19,  55.00,  53.55,  75.26], [  3.50,   1.75,  63.75,  77.50]],
      ['Joel',     [ 32.41,  41.69,  78.74,  67.17], [  1.25,   0.50,   5.50,   1.25]],
      ['Jardel',   [ 34.68, 107.50,  68.45,  29.38], [ 36.25,  17.25,  10.25,  40.00]],
      ['Patrick',  [ 72.73,  53.22,  72.05,  22.00], [  1.00,   7.00,   5.75,  23.00]],
      ['Valdeni',  [ 55.00,  55.00,  55.00,  55.00], [  0.00,   7.50,   3.50,   0.50]]
    ]
  },{
    produto:'Extrusados', mes:'Outubro 2026', alvo:51,
    semanas:['05 a 11/10','12 a 18/10','19 a 25/10','26/10 a 01/11'],
    rota:[4, 1, 2, 3],
    meio:['José', 'Everson', 'Gilmar', 'Fabiano', 'Patrick', 'Joel', 'Valdeni'],
    reps:[
      ['Fernando', [283.45, 298.62, 173.57, 106.18], [323.42, 316.18, 182.37, 158.17]],
      ['Jean',     [ 76.04, 118.18, 140.60,  68.38], [ 83.02,  71.01, 152.81,  92.04]],
      ['Matheus',  [291.20,  92.25,  77.52,  78.49], [371.45, 106.29, 113.21,  93.15]],
      ['José',     [138.26,  33.60,  37.80, 126.34], [ 11.49,   0.00,  45.45,  12.81]],
      ['Vanderlei',[159.29, 231.18, 194.01, 180.27], [194.84, 285.35, 213.25, 181.59]],
      ['Adelmo',   [127.94,  89.28,  94.52, 123.38], [ 46.48,  34.22,  97.98, 137.86]],
      ['Geferson', [176.95,  53.06,  48.34, 124.83], [104.23,  53.75,  68.90,  58.50]],
      ['Everson',  [135.26,  30.24,  87.67,  49.23], [  7.47, 146.26, 122.50,  12.96]],
      ['Gilmar',   [258.72,  36.96,  36.96,  36.96], [ 12.95,  76.80,   1.87,   6.01]],
      ['Fabiano',  [ 36.96,  90.92, 204.76,  36.96], [130.89, 156.00,  26.10,  37.26]],
      ['Joel',     [145.25,  91.62,  88.41,  44.32], [ 10.50,   7.44,   3.70,   3.75]],
      ['Jardel',   [175.64,  64.54, 128.94, 119.46], [100.93,  86.46, 129.73,  66.72]],
      ['Patrick',  [174.60,  40.84,  67.75,  86.41], [ 15.72,  46.02, 101.70,  87.03]],
      ['Valdeni',  [ 36.96, 227.90,  36.96,  67.78], [  1.98,   0.00,  15.52,  28.14]]
    ]
  },{
    produto:'Food Varejo', mes:'Outubro 2026', alvo:51,
    semanas:['05 a 11/10','12 a 18/10','19 a 25/10','26/10 a 01/11'],
    rota:[4, 1, 2, 3],
    meio:['José', 'Everson', 'Gilmar', 'Fabiano', 'Patrick', 'Joel', 'Valdeni'],
    reps:[
      ['Fernando', [ 731.34, 1736.24,  678.66,  486.83], [ 753.46, 1745.28,  779.72,  601.96]],
      ['Jean',     [ 362.90, 1176.13,  685.19,  362.38], [ 404.00,  363.60, 1088.78,  523.18]],
      ['Matheus',  [ 611.66,  684.91,  579.61,  667.10], [ 323.20,  155.54,  155.54,  450.46]],
      ['José',     [ 583.21,  161.60,  161.60,  709.59], [  82.82,    0.00,    4.04,  359.56]],
      ['Vanderlei',[ 706.52,  323.20, 1293.45,  908.84], [ 232.30,   68.68,  179.78,  278.76]],
      ['Adelmo',   [ 969.31,  210.08,  214.07,  707.34], [ 175.74,   14.14,  254.52,  723.16]],
      ['Geferson', [ 424.88,  832.30,  445.05,  236.97], [  96.96,  137.36,   46.46,   28.28]],
      ['Everson',  [ 581.76,  145.44,  581.76,  145.44], [ 206.04,    8.08,  109.08,   40.40]],
      ['Gilmar',   [ 384.49,  281.04,  263.80,  848.27], [ 161.60,  282.80,  159.58,  278.76]],
      ['Fabiano',  [ 240.69,  648.11,  711.04,  177.76], [  44.44,   58.58,   38.38,    0.00]],
      ['Joel',     [ 675.49,  177.76,  746.59,  177.76], [ 113.12,    0.00,   84.84,    4.04]],
      ['Jardel',   [ 210.08,  995.36,  377.93,  517.43], [   8.08,  531.26,  161.60,  131.30]],
      ['Patrick',  [ 344.85, 1076.51,  177.76,  178.47], [  92.92,   10.10,   48.48,   48.48]],
      ['Valdeni',  [ 177.76,  746.41,  177.76,  675.67], [ 107.06,   40.40,   52.52,   74.74]]
    ]
  },{
    /* (par 48) AGOSTO (Massa, Paçoca) e JULHO (Alfajor, Pipoca) — mais prints do mesmo dia.
       Agosto tem CINCO rotas, a Rota 3 duas vezes (como no Atendimento): `rota:[3, 4, 1, 2, 3]`.
       Julho: "Jul. Sem 1 (3)" = Rota 3 → `rota:[3, 4, 1, 2]`.
       ⚠️ Agosto: o Regional NÃO aparece nos prints (a troca de print pulou do 571 para o 661) —
          ficou de fora. Em julho ele está.
       `meio` (R$ 500) confirmado no print: ago — Geferson, Fabiano, Patrick; jul — Geferson,
       Everson, Gilmar, Fabiano, Patrick. Deduzido pela meta de atendimento de AGOSTO (≤ 55):
       ago — Jean, José, Everson, Gilmar, Joel, Valdeni; jul — José, Regional, Joel, Valdeni
       (par 50: CONFIRMADO pelo atendimento de julho — o Jean tinha meta 60 lá). */
    produto:'Massa', mes:'Agosto 2026', kgPorCaixa:8.08, alvo:51,
    semanas:['03 a 09/08','10 a 16/08','17 a 23/08','24 a 30/08','31/08 a 06/09'],
    rota:[3, 4, 1, 2, 3],
    meio:['Geferson', 'Fabiano', 'Patrick', 'Jean', 'José', 'Everson', 'Gilmar', 'Joel', 'Valdeni'],
    reps:[
      ['Fernando', [ 304.00,  716.83, 2171.17,  304.00,  304.00], [204.00, 726.00, 868.00, 486.00,  60.00]],
      ['Jean',     [ 176.00,  176.00, 1490.37,  181.63,  176.00], [  4.00,   0.00,  20.00,  18.00,   4.00]],
      ['Matheus',  [ 587.71,  450.62,  438.91,  335.04,  587.71], [  8.00, 346.00,  32.00,  18.00,  36.00]],
      ['José',     [ 695.84,  160.00,  160.00,  288.32,  695.84], [ 10.00,  24.00,   0.00,   8.00,   2.00]],
      ['Vanderlei',[ 724.96, 1170.88,  979.52,  399.68,  724.96], [730.00, 140.00, 274.00, 424.00,  82.00]],
      ['Adelmo',   [ 486.91,  222.14,  646.08,  557.95,  486.91], [ 90.00,  28.00,  40.00,  74.00,  58.00]],
      ['Geferson', [ 345.38,  789.26,  170.64,  149.33,  345.38], [  6.00, 104.00,  10.00,  12.00,  32.00]],
      ['Everson',  [ 269.12,  128.00,  546.56,  387.20,  269.12], [ 72.00,  30.00,   0.00,  74.00,  56.00]],
      ['Gilmar',   [ 396.72,  886.56,  160.00,  160.00,  396.72], [ 34.00,   0.00,   0.00,   0.00,  36.00]],
      ['Fabiano',  [ 336.56,  275.36,  687.36,  364.16,  336.56], [ 16.00,   2.00,   0.00,  46.00,  16.00]],
      ['Joel',     [ 307.20,  160.00,  919.20,  306.40,  307.20], [  4.00,   0.00,   8.00,   8.00,   0.00]],
      ['Jardel',   [ 588.86,  475.01,  304.32,  442.94,  588.86], [336.00,  46.00, 290.00, 260.00,  86.00]],
      ['Patrick',  [ 490.08,  414.56,  186.56,  418.72,  490.08], [ 12.00,   0.00,  24.00,   6.00,  12.00]],
      ['Valdeni',  [ 400.00,  400.00,  400.00,  400.00,  400.00], [  6.00,   6.00,   4.00,   6.00,   4.00]]
    ]
  },{
    produto:'Paçoca', mes:'Agosto 2026', alvo:51,
    semanas:['03 a 09/08','10 a 16/08','17 a 23/08','24 a 30/08','31/08 a 06/09'],
    rota:[3, 4, 1, 2, 3],
    meio:['Geferson', 'Fabiano', 'Patrick', 'Jean', 'José', 'Everson', 'Gilmar', 'Joel', 'Valdeni'],
    reps:[
      ['Fernando', [65.87, 63.37, 37.20, 33.69, 65.87], [14.90, 12.94, 14.36, 12.15,  7.06]],
      ['Jean',     [21.05, 33.47, 33.78, 44.64, 21.05], [ 1.18,  1.68,  5.15,  5.80, 11.87]],
      ['Matheus',  [35.18, 13.44, 26.58, 57.62, 35.18], [ 0.00, 21.14,  0.98,  0.00,  0.56]],
      ['José',     [53.20, 11.20, 11.20, 11.20, 53.20], [ 4.54,  0.00,  0.00,  0.00,  0.56]],
      ['Vanderlei',[48.19, 58.20, 76.45, 48.97, 48.19], [50.32, 59.08, 77.17, 13.30, 24.89]],
      ['Adelmo',   [38.86, 38.59, 21.81, 29.88, 38.86], [41.30, 42.42, 24.75, 33.63, 40.57]],
      ['Geferson', [28.21, 22.71, 10.08, 36.79, 28.21], [14.67, 15.43, 11.20,  9.27, 12.63]],
      ['Everson',  [33.80,  8.96,  8.96, 26.49, 33.80], [ 3.44,  6.27,  1.12,  2.66,  1.12]],
      ['Gilmar',   [52.25, 11.20, 13.10, 11.20, 52.25], [ 6.58,  1.12,  0.56,  1.88,  4.48]],
      ['Fabiano',  [27.59, 11.20, 43.80, 29.81, 27.59], [ 4.42, 11.76,  0.00,  8.40,  8.34]],
      ['Joel',     [26.38, 44.30, 11.20, 31.75, 26.38], [ 0.56,  0.00,  0.98,  0.20,  1.12]],
      ['Jardel',   [29.64, 45.78, 30.83, 32.12, 29.64], [ 8.96, 17.95,  7.34,  4.12,  8.96]],
      ['Patrick',  [20.14, 51.71, 11.20, 36.80, 20.14], [24.08,  0.00, 11.20, 40.88, 24.64]],
      ['Valdeni',  [28.00, 28.00, 28.00, 28.00, 28.00], [ 3.86,  1.12,  1.68,  0.00,  0.00]]
    ]
  },{
    produto:'Alfajor', mes:'Julho 2026', alvo:51,
    semanas:['06 a 12/07','13 a 19/07','20 a 26/07','27/07 a 02/08'],
    rota:[3, 4, 1, 2],
    meio:['Geferson', 'Everson', 'Gilmar', 'Fabiano', 'Patrick', 'José', 'Regional', 'Joel', 'Valdeni'],
    reps:[
      ['Fernando', [54.90, 58.29, 87.15, 30.71], [64.45, 56.54, 87.55, 32.22]],
      ['Jean',     [55.77, 16.17, 58.28, 15.70], [ 1.22,  3.65,  1.82, 18.24]],
      ['Matheus',  [16.82, 45.07, 46.77, 37.25], [11.55,  8.51,  4.26, 10.34]],
      ['José',     [17.67, 54.81, 12.16, 36.97], [ 0.00,  0.61,  0.61,  0.61]],
      ['Vanderlei',[63.60, 25.85, 54.04, 99.71], [65.66, 27.36, 54.72, 21.89]],
      ['Regional', [29.02, 45.42, 13.26, 10.54], [14.59,  1.82,  0.00,  0.00]],
      ['Adelmo',   [36.23, 29.62, 24.38, 55.68], [13.38, 10.34,  5.47,  5.47]],
      ['Geferson', [26.65, 20.15, 12.84, 49.81], [13.38, 15.81, 13.98, 12.16]],
      ['Everson',  [10.77, 41.91, 22.04, 22.56], [ 6.69,  7.90,  1.22,  1.82]],
      ['Gilmar',   [36.03, 35.15, 33.61, 16.81], [ 4.26,  3.04,  0.61,  3.65]],
      ['Fabiano',  [22.65, 39.65, 28.32, 30.97], [25.54,  4.26,  0.00, 31.01]],
      ['Joel',     [31.74, 21.85, 45.34, 22.67], [ 1.82,  1.82,  4.26,  1.22]],
      ['Jardel',   [23.33, 37.79, 36.71, 48.08], [27.97, 13.38,  8.51, 12.77]],
      ['Patrick',  [13.14, 44.68, 33.43, 30.35], [18.85,  7.30, 14.59,  1.82]],
      ['Valdeni',  [30.40, 30.40, 30.40, 30.40], [10.94, 13.98, 14.59,  5.47]]
    ]
  },{
    produto:'Pipoca', mes:'Julho 2026', alvo:51,
    semanas:['06 a 12/07','13 a 19/07','20 a 26/07','27/07 a 02/08'],
    rota:[3, 4, 1, 2],
    meio:['Geferson', 'Everson', 'Gilmar', 'Fabiano', 'Patrick', 'José', 'Regional', 'Joel', 'Valdeni'],
    reps:[
      ['Fernando', [ 71.90,  45.98, 197.45,  64.68], [ 98.00,  58.00, 216.00,  78.00]],
      ['Jean',     [ 26.69,  47.64,  54.05, 111.62], [ 37.00,  65.00,  58.00,  44.00]],
      ['Matheus',  [ 57.74, 137.88,  63.17,  60.74], [ 73.00, 150.00,  13.00,  66.00]],
      ['José',     [ 29.90,  53.02,  21.70,  95.38], [ 11.00,  28.00,   2.00,  45.00]],
      ['Vanderlei',[ 95.53, 126.68,  82.25, 139.88], [ 99.00, 130.00,  99.00, 147.00]],
      ['Regional', [ 51.34,  57.60,  55.03, 101.23], [ 21.00,   7.00,   0.00,   0.00]],
      ['Adelmo',   [ 66.00,  39.42,  66.57,  85.83], [ 76.00,  66.00,  67.00,  79.00]],
      ['Geferson', [ 74.72,  24.25,  25.29,  55.75], [ 77.00,  28.00,  41.00,  60.00]],
      ['Everson',  [ 40.75,  49.82,  18.64,  50.78], [ 44.00,  32.00,  22.00,  18.00]],
      ['Gilmar',   [112.30,  32.56,  33.46,  21.68], [ 48.00,  37.00,  34.00,  28.00]],
      ['Fabiano',  [ 53.20,  37.70,  56.92,  52.18], [ 53.00,  38.00,   4.00,  55.00]],
      ['Joel',     [ 48.26,  59.52,  62.72,  29.50], [  8.00,   5.00,   6.00,   1.00]],
      ['Jardel',   [ 46.12, 150.53,  47.07,  72.18], [ 77.00, 147.00,  54.00,  91.00]],
      ['Patrick',  [ 21.16,  53.18,  44.76,  80.90], [ 33.00,  14.00,  48.00,   6.00]],
      ['Valdeni',  [ 50.00,  50.00,  50.00,  50.00], [ 15.00,  29.00,  10.00,  12.00]]
    ]
  }];
  /* ROTAS (par 14). Cada semana tem dois nomes: a ROTA ("Rota 1", o que a tela mostra) e as
     DATAS ("09 a 15/11", que ficam miúdas no cartão, na dica do mouse e decidem o "Faltou").
       · rotulos(P) → o nome da rota de cada semana, na ordem em que o dado está escrito;
       · porRota(P) → a mesma positivação com semanas, rotas e números em ORDEM DE ROTA.
     `CAL` guarda a versão em ordem de calendário, com os nomes das rotas: só a simulação do
     Ritmo usa (ela precisa do tempo correndo). Daqui para baixo, POSITIVACOES é por rota. */
  function rotulos(P){
    return P.semanas.map(function(s, i){ return 'Rota '+((P.rota && P.rota[i]) || (i+1)); });
  }
  function porRota(P){
    var ord=P.semanas.map(function(s, i){ return i; });
    if(P.rota) ord.sort(function(a, b){ return (P.rota[a]-P.rota[b]) || (a-b); });
    var pega=function(a){ return ord.map(function(i){ return a[i]; }); };
    // d[3] (bonificação) e d[4] (venda por SKU) podem não existir — ver POSITIVACOES
    return { produto:P.produto, mes:P.mes, kgPorCaixa:P.kgPorCaixa, alvo:P.alvo, atend:P.atend, premio:P.premio, meio:P.meio||null,
      semanas:pega(P.semanas), rotas:pega(rotulos(P)), skus:P.skus||null, skuKg:P.skuKg||null,
      reps:P.reps.map(function(d){
        return [d[0], pega(d[1]), pega(d[2]), d[3] ? pega(d[3]) : null,
          d[4] ? d[4].map(function(a){ return Array.isArray(a) ? pega(a) : a; }) : null];
      }) };
  }
  var CAL=POSITIVACOES.map(function(P){
    return { produto:P.produto, mes:P.mes, kgPorCaixa:P.kgPorCaixa, semanas:P.semanas,
      rotas:rotulos(P), reps:P.reps };
  });
  POSITIVACOES=POSITIVACOES.map(porRota);

  /* ── (par 41) CAMPANHA DE ATENDIMENTO ─────────────────────────────────────────────────────
     O Diego (11/12/2026): "Temos então a outra campanha, que é de atendimento, onde quero
     seguir a mesma ideia do FOCO, olhar item a item [...] em vez de ser por produto, a ideia é
     que o representante tenha um numero X de atendimentos [...] por rota, se ele atingir, ele
     ganha. quando a meta dele é até 50 e ele atinge, ele ganha 750 reais por rota, quando a
     meta dele fica entre 50 a 100, e ele passa, a meta é 1.500 por rota."
     MESMO FORMATO de POSITIVACOES, e a tela é a MESMA (fonte() troca a lista pelo `S.camp`):
       · `atend:true` — a unidade é ATENDIMENTO, não kg (ver AT(), kg(), dif(), dica());
       · `premio` — o prêmio da rota depende da META da pessoa nela (ver premioDe());
       · `alvo:65` — a meta da campanha, como no Foco: abaixo de 65% vermelho, a partir daí verde
         (era 100 no par 41, decisão minha; o Diego pediu 65 no par 42);
       · sem `kgPorCaixa` e sem `skus`: não há caixas nem aba SKUs.
     O "vendido" (3º elemento) são os atendimentos VÁLIDOS — é com eles que o Power BI paga
     (conferido linha a linha no print: válidos ≥ meta ⇒ prêmio). A coluna "Atendimentos"
     (todos, válidos ou não) não entrou. Dado de novembro/2026, lido do print do Power BI em
     11/12/2026. Mesma regra do Foco para o repo público: só o PRIMEIRO NOME, sem código de
     representante e sem cidade ("Regional" é como a linha 651 aparece no relatório). */
  var ATEND=[{
    /* JULHO (par 50) — "Julho" (o Diego, 11/12/2026), 3 prints. `rota:[3, 4, 1, 2]` ("Jul. Sem 1 (3)").
       Regional sem válidos em 27/07 a 02/08 → 0. Com este mês, a lista `meio` do Foco de julho
       (deduzida pela meta de atendimento de agosto) ficou CONFIRMADA: quem tem meta ≤ 55 aqui é
       exatamente quem está nela. */
    produto:'Atendimento', mes:'Julho 2026', atend:true, alvo:65,
    premio:{ ate:55, menor:750, maior:1500 },
    semanas:['06 a 12/07','13 a 19/07','20 a 26/07','27/07 a 02/08'],
    rota:[3, 4, 1, 2],
    reps:[
      ['Fernando',  [ 95, 95, 95, 95], [ 85, 97, 95, 69]],
      ['Jean',      [ 60, 60, 60, 60], [ 35, 35, 42, 42]],
      ['Matheus',   [ 60, 60, 60, 60], [ 40, 65, 28, 40]],
      ['José',      [ 50, 50, 50, 50], [ 21, 20,  5, 34]],
      ['Vanderlei', [100,100,100,100], [ 77,114,100,107]],
      ['Regional',  [ 40, 40, 40, 40], [ 40, 24,  1,  0]],
      ['Adelmo',    [ 60, 60, 60, 60], [ 62, 62, 62, 61]],
      ['Geferson',  [ 45, 45, 45, 45], [ 48, 43, 34, 48]],
      ['Everson',   [ 40, 40, 40, 40], [ 41, 28, 15, 24]],
      ['Gilmar',    [ 50, 50, 50, 50], [ 34, 24, 23, 28]],
      ['Fabiano',   [ 50, 50, 50, 50], [ 49, 22, 10, 51]],
      ['Joel',      [ 50, 50, 50, 50], [ 16, 10, 24, 15]],
      ['Jardel',    [ 60, 60, 60, 60], [ 66, 62, 61, 62]],
      ['Patrick',   [ 50, 50, 50, 50], [ 54, 22, 53, 15]],
      ['Valdeni',   [ 50, 50, 50, 50], [ 31, 32, 21, 17]]
    ]
  }, {
    /* JUNHO (par 49) — "Atendimento - Junho" (o Diego, 11/12/2026), 4 prints do Power BI.
       Cinco rotas, a Rota 2 duas vezes ("Jun. Sem 1 (2)" 01 a 07/06 e "Jun. Sem 5 (2)" 29/06 a
       05/07): `rota:[2, 3, 4, 1, 2]`.
       · Regional e Everson só têm as três últimas rotas no relatório → meta 0 nas duas primeiras.
       · A linha 31 (uma rota, sem meta nem válidos) ficou de fora, como nos outros meses.
       · Corte do prêmio CONFIRMADO aqui: Matheus, meta 55, ganhou R$ 750 → `ate:55`. */
    produto:'Atendimento', mes:'Junho 2026', atend:true, alvo:65,
    premio:{ ate:55, menor:750, maior:1500 },
    semanas:['01 a 07/06','08 a 14/06','15 a 21/06','22 a 28/06','29/06 a 05/07'],
    rota:[2, 3, 4, 1, 2],
    reps:[
      ['Fernando',  [ 90, 90, 90, 90, 90], [ 62, 71, 98,101, 66]],
      ['Jean',      [ 50, 50, 50, 50, 50], [ 49, 39, 31, 44, 49]],
      ['Matheus',   [ 55, 55, 55, 55, 55], [ 39, 44, 56, 36, 35]],
      ['José',      [ 45, 45, 45, 45, 45], [ 31, 28, 19,  4, 26]],
      ['Vanderlei', [100,100,100,100,100], [111, 74,115, 85,103]],
      ['Regional',  [  0,  0, 40, 40, 40], [  0,  0,  1, 41, 39]],
      ['Adelmo',    [ 50, 50, 50, 50, 50], [ 55, 54, 54, 55, 55]],
      ['Geferson',  [ 40, 40, 40, 40, 40], [ 40, 40, 40, 31, 43]],
      ['Everson',   [  0,  0, 40, 40, 40], [  0,  0,  7, 19, 25]],
      ['Gilmar',    [ 45, 45, 45, 45, 45], [ 26, 33, 22, 25, 31]],
      ['Fabiano',   [ 45, 45, 45, 45, 45], [ 14, 47, 23, 46, 23]],
      ['Joel',      [ 45, 45, 45, 45, 45], [ 23, 13, 15, 13, 12]],
      ['Jardel',    [ 50, 50, 50, 50, 50], [ 64, 54, 57, 55, 56]],
      ['Patrick',   [ 45, 45, 45, 45, 45], [ 21, 50, 18, 49, 20]],
      ['Valdeni',   [ 45, 45, 45, 45, 45], [ 21, 20, 23, 18, 33]]
    ]
  }, {
    /* AGOSTO (par 46) — "Agosto" (o Diego, 11/12/2026), 4 prints do Power BI.
       ⚠️ CINCO rotas no mês, e a Rota 3 aparece DUAS vezes ("Ago. Sem 1 (3)" e "Ago. Sem 5 (3)",
          03 a 09/08 e 31/08 a 06/09). Ficaram as duas, cada uma com a sua data; na tela são duas
          linhas "Rota 3" seguidas (porRota ordena pelo número da rota).
       · A linha 31 do relatório (uma semana, sem meta nem válidos) ficou de fora, como em outubro.
       · Regional sem válidos em 24 a 30/08 → 0. */
    produto:'Atendimento', mes:'Agosto 2026', atend:true, alvo:65,
    premio:{ ate:55, menor:750, maior:1500 },
    semanas:['03 a 09/08','10 a 16/08','17 a 23/08','24 a 30/08','31/08 a 06/09'],
    rota:[3, 4, 1, 2, 3],
    reps:[
      ['Fernando',  [ 95, 95, 95, 95, 95], [ 66,101, 98, 76, 76]],
      ['Jean',      [ 55, 55, 55, 55, 55], [ 35, 35, 34, 48, 35]],
      ['Matheus',   [ 60, 60, 60, 60, 60], [ 39, 51, 23, 41, 40]],
      ['José',      [ 50, 50, 50, 50, 50], [ 23, 17,  1, 11, 20]],
      ['Vanderlei', [100,100,100,100,100], [ 75,111, 85,103, 75]],
      ['Regional',  [ 40, 40, 40, 40, 40], [  4,  1,  1,  0,  7]],
      ['Adelmo',    [ 60, 60, 60, 60, 60], [ 66, 60, 43, 62, 68]],
      ['Geferson',  [ 45, 45, 45, 45, 45], [ 47, 49, 33, 52, 45]],
      ['Everson',   [ 40, 40, 40, 40, 40], [ 34, 43, 13, 24, 41]],
      ['Gilmar',    [ 50, 50, 50, 50, 50], [ 34, 21, 10, 23, 36]],
      ['Fabiano',   [ 50, 50, 50, 50, 50], [ 49, 16, 13, 51, 51]],
      ['Joel',      [ 50, 50, 50, 50, 50], [  7,  9, 13, 14, 16]],
      ['Jardel',    [ 60, 60, 60, 60, 60], [ 49, 60, 60, 66, 61]],
      ['Patrick',   [ 50, 50, 50, 50, 50], [ 51, 10, 53, 22, 54]],
      ['Valdeni',   [ 50, 50, 50, 50, 50], [ 29, 29, 22, 20, 28]]
    ]
  }, {
    /* SETEMBRO (par 45) — "Setembro. Onde diz semana, é rota" (o Diego, 11/12/2026), 3 prints do
       Power BI. "Set. Sem 1 (4)" = a 4ª rota, como em outubro e novembro (`rota:[4, 1, 2, 3]`).
       · Regional: válidos 4, (vazio), 36 e 23 com 50, 11, 57 e 52 atendimentos — está assim no
         relatório; vazio = 0.
       · Corte do prêmio como em outubro: meta 55 pagou R$ 750, meta 60 pagou R$ 1.500. */
    produto:'Atendimento', mes:'Setembro 2026', atend:true, alvo:65,
    premio:{ ate:55, menor:750, maior:1500 },
    semanas:['07 a 13/09','14 a 20/09','21 a 27/09','28/09 a 04/10'],
    rota:[4, 1, 2, 3],
    reps:[
      ['Fernando',  [100,100,100,100], [ 90, 99, 73, 73]],
      ['Jean',      [ 55, 55, 55, 55], [ 33, 47, 44, 34]],
      ['Matheus',   [ 65, 65, 65, 65], [ 44, 26, 47, 46]],
      ['José',      [ 55, 55, 55, 55], [  4,  3, 27, 22]],
      ['Vanderlei', [100,100,100,100], [116,104,104, 68]],
      ['Regional',  [ 45, 45, 45, 45], [  4,  0, 36, 23]],
      ['Adelmo',    [ 60, 60, 60, 60], [ 64, 62, 60, 64]],
      ['Geferson',  [ 60, 60, 60, 60], [ 60, 46, 62, 36]],
      ['Everson',   [ 45, 45, 45, 45], [ 29, 17, 22, 45]],
      ['Gilmar',    [ 55, 55, 55, 55], [ 25, 32, 32, 43]],
      ['Fabiano',   [ 55, 55, 55, 55], [ 14, 20, 55, 16]],
      ['Joel',      [ 55, 55, 55, 55], [ 13, 24, 23,  6]],
      ['Jardel',    [ 60, 60, 60, 60], [ 63, 63, 67, 60]],
      ['Patrick',   [ 55, 55, 55, 55], [ 16, 45, 59, 20]],
      ['Valdeni',   [ 55, 55, 55, 55], [ 27, 25, 24, 31]]
    ]
  }, {
    /* OUTUBRO (par 44) — "Agora de outubro, pode acrescentar la" (o Diego, 11/12/2026), 3 prints
       do Power BI. Só aparece no Histórico e nos Gráficos (o Resumo é sempre o mês mais recente).
       · José não tem linha na semana de 12 a 18/10: meta 0 = rota sem meta (não conta).
       · A linha 31 do relatório (uma semana só, sem meta e sem válidos) ficou de fora.
       ⚠️ `ate:55`: em outubro, meta de 55 pagou R$ 750 (Fabiano, Patrick, Valdeni) e meta de 60
          pagou R$ 1.500 (Geferson). O Diego descreveu o corte como "até 50"; novembro não tem
          meta entre 51 e 59, então lá os dois cortes dão o mesmo resultado. Avisado a ele. */
    produto:'Atendimento', mes:'Outubro 2026', atend:true, alvo:65,
    premio:{ ate:55, menor:750, maior:1500 },
    semanas:['05 a 11/10','12 a 18/10','19 a 25/10','26/10 a 01/11'],
    rota:[4, 1, 2, 3],
    reps:[
      ['Fernando',  [100,100,100,100], [ 83,107, 80, 78]],
      ['Jean',      [ 60, 60, 60, 60], [ 34, 42, 43, 36]],
      ['Matheus',   [ 65, 65, 65, 65], [ 57, 39, 42, 43]],
      ['José',      [ 50,  0, 50, 50], [ 17,  0, 45, 31]],
      ['Vanderlei', [100,100,100,100], [113,102,113, 78]],
      ['Regional',  [ 45, 45, 45, 45], [ 52, 42, 44, 47]],
      ['Adelmo',    [ 65, 65, 65, 65], [ 65, 68, 71, 67]],
      ['Geferson',  [ 60, 60, 60, 60], [ 62, 29, 60, 60]],
      ['Everson',   [ 45, 45, 45, 45], [ 35, 21, 36, 40]],
      ['Gilmar',    [ 55, 55, 55, 55], [ 24, 28, 24, 27]],
      ['Fabiano',   [ 55, 55, 55, 55], [ 57, 12, 56, 16]],
      ['Joel',      [ 55, 55, 55, 55], [ 16, 20, 22, 14]],
      ['Jardel',    [ 65, 65, 65, 65], [ 48, 65, 68, 65]],
      ['Patrick',   [ 55, 55, 55, 55], [ 57, 15, 58, 18]],
      ['Valdeni',   [ 55, 55, 55, 55], [ 24, 18, 25, 57]]
    ]
  }, {
    produto:'Atendimento', mes:'Novembro 2026', atend:true, alvo:65,
    // (par 74) o Diego (12/12/2026): "Aqui a meta não é até 50 e sim 60"
    premio:{ ate:60, menor:750, maior:1500 },
    semanas:['02 a 08/11','09 a 15/11','16 a 22/11','23 a 29/11'],
    rota:[4, 1, 2, 3],
    reps:[
      ['Fernando',  [100,100,100,100], [104,100, 61, 86]],
      ['Jean',      [ 60, 60, 60, 60], [ 34, 45, 45, 40]],
      ['Matheus',   [ 70, 70, 70, 70], [ 56, 34, 35, 39]],
      ['José',      [ 50, 50, 50, 50], [ 29, 12, 25, 41]],
      ['Vanderlei', [100,100,100,100], [120,101,100, 78]],
      ['Regional',  [ 50, 50, 50, 50], [ 62, 45, 50, 60]],
      ['Adelmo',    [ 65, 65, 65, 65], [ 66, 68, 67, 71]],
      ['Geferson',  [ 60, 60, 60, 60], [ 52, 36, 62, 60]],
      ['Everson',   [ 50, 50, 50, 50], [ 38, 18, 22, 51]],
      ['Gilmar',    [ 60, 60, 60, 60], [ 21, 29, 26, 36]],
      ['Fabiano',   [ 60, 60, 60, 60], [ 61, 12, 60,  7]],
      ['Joel',      [ 60, 60, 60, 60], [  8, 17, 15,  8]],
      ['Jardel',    [ 65, 65, 65, 65], [ 67, 68, 66, 65]],
      ['Patrick',   [ 60, 60, 60, 60], [ 60, 20, 21, 60]],
      ['Valdeni',   [ 60, 60, 60, 60], [ 17, 20, 22, 26]]
    ]
  }].map(porRota);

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
     PARA TIRAR quando houver histórico de verdade (lista completa): este bloco (EX_POS,
     EX_REPS, EX_PESO, EX_OK) · `S.ex` · exBtHTML() e as duas chamadas dele (ctlHistHTML e
     ctlGrafHTML) · exemploLigado() e o que usa o resultado dele: o `if` em historico(), a
     legenda "dado real / exemplo" em graficoHTML() e, em histHTML(), o <em> do cabeçalho e a
     nota "Exemplo:" · `PSV.exemplo` · no CSS, `.psv-ev-p.ex`, `.psv-h-nota` e o `em` de
     `.psv-h-col`. O botão já some sozinho quando houver duas ou mais campanhas (ver EX_OK). */
  /* (par 12) os produtos se REPETEM de propósito — Wafer em julho e outubro, Recheado em
     setembro e outubro, e uma Batata inventada em agosto ao lado da de verdade, de novembro.
     (par 14) EX_PESO: a meta do mês de cada pessoa, em kg, INVENTADA e igual em todos os meses
     do exemplo. Só serve para o gráfico da Dependência ter o que somar (kg vendido = peso ×
     % do mês); não aparece escrita em lugar nenhum. */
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
  var EX_PESO={ Fernando:700, Jean:450, Matheus:500, 'José':350, Vanderlei:650, Adelmo:450,
    Geferson:400, Everson:350, Gilmar:400, Fabiano:450, Joel:400, Jardel:450, Patrick:400,
    Valdeni:400 };
  /* (par 23) o exemplo serve enquanto só existe UM MÊS de verdade. Até o par 22 a conta era
     `POSITIVACOES.length<2`; com a Massa são duas entradas, mas o mês continua um só. */
  var EX_OK=(function(){
    var m={};
    POSITIVACOES.forEach(function(P){ m[P.mes]=1; });
    return Object.keys(m).length<2;
  })();

  /* estado só de memória: a campanha ('foco' · 'atend' = atendimento), a aba aberta, o grupo
     na tela, o modo do histórico ('mes' = meta do mês · 'sem' = metas de cada rota), o gráfico
     aberto e os dois exemplos ligados (`ex` = meses inventados no Histórico e nos Gráficos ·
     `exs` = divisão por SKU inventada, na aba SKUs).
     O GRUPO (par 23) são dois campos: `item` = '' (o padrão: o primeiro grupo do mês), o nome
     de um grupo, ou 'todos' (que só a aba Representantes mostra) · `grupo` = o último grupo
     escolhido — é o que o Resumo e a aba SKUs mostram quando `item` é 'todos'. Quem arruma os
     dois é o desenhar(). */
  var S={ camp:'foco', aba:'resumo', item:'', grupo:null, hist:'sem', graf:'a', ex:false,
          exs:false, nova:null, ver:null, exc:false, modo:'vol', rep:null, per:null };
  /* (par 29) a COR DO CHECK, escolhida por cada pessoa — pedido do Diego (11/12/2026): "Quero
     deixar um icone, com uma grade de cores ja pré selecionadas, que seria, o verde, azul, rosa,
     laranja, cinza. Onde a pessoa pudesse personalizar, qual cor, ela prefere ver os check".
     O botão da paleta fica nas abas onde há check (Representantes e Histórico). A cor vira a
     classe `ckc-<cor>` na raiz `.psv`, que troca `--psv-ck`/`--psv-ck-tx` (ver o .css).
     ⚠️ ÚNICA coisa desta tela guardada no navegador (`localStorage['psv_cor_check']`): é gosto
        de cada pessoa, e voltar ao azul a cada F5 seria pior. Fica só no aparelho dela. */
  var CORES_CK=[['verde','Verde'],['azul','Azul'],['rosa','Rosa'],['laranja','Laranja'],['cinza','Cinza']];
  var CK_KEY='psv_cor_check';
  function ckValida(v){ return CORES_CK.some(function(c){ return c[0]===v; }); }
  function ckLer(){ try{ var v=localStorage.getItem(CK_KEY); if(ckValida(v)) return v; }catch(e){} return 'azul'; }
  function ckGravar(v){ try{ localStorage.setItem(CK_KEY, v); }catch(e){} }
  S.ck=ckLer(); S.ckAb=false;
  function ckBtHTML(){
    var h='<div class="psv-ckw"><button type="button" class="psv-bt psv-engb psv-ckb" data-ck-ab aria-haspopup="true"'
      +' aria-expanded="'+(S.ckAb?'true':'false')+'" title="Cor do check" aria-label="Cor do check">'
      +'<i class="ti ti-palette" aria-hidden="true"></i></button>';
    if(S.ckAb) h+='<div class="psv-ckp" role="group" aria-label="Cor do check"><span class="psv-ckp-t">Cor do check</span>'
      +'<div class="psv-ckp-g">'+CORES_CK.map(function(c){
        return '<button type="button" class="psv-ckc ckc-'+c[0]+'" data-ck="'+c[0]+'" aria-pressed="'+(c[0]===S.ck?'true':'false')+'"'
          +' title="'+c[1]+'" aria-label="'+c[1]+'"><i class="ti ti-check" aria-hidden="true"></i></button>';
      }).join('')+'</div></div>';
    return h+'</div>';
  }
  /* CAMPANHAS CRIADAS NA TELA (par 18) — pedido do Diego (07/12/2026): "criar nova campanha, ou
     seja, tipo Janeiro teremos 02 novos produtos, com isso, alguém precisa criar essa campanha
     foco, falando quais produtos estarao na campanha".
       · o botão "Nova campanha" (cabeçalho) abre um formulário de DOIS campos: o mês e os
         produtos. Foi o que ele descreveu; meta, kg por caixa e rota NÃO entram (decisão minha:
         não inventar campo que ele não pediu — a meta vem depois, de onde vier o dado);
       · a campanha criada NÃO entra em POSITIVACOES: ela não tem meta nem venda, e tudo que a
         tela calcula (Resumo, Histórico, Gráficos) parte de quem tem. Fica em CRIADAS e ganha
         uma folha própria (criadaHTML): o mês, os produtos, "Editar" e "Excluir";
       · com pelo menos uma criada, a etiqueta do mês vira SELETOR (mesHTML) — é por ele que se
         volta para novembro;
       · um mês só pode ter uma campanha de foco, e só meses DEPOIS do último mês com dado.
     ⚠️ DEMONSTRAÇÃO: mora só na memória, como o resto do estado desta tela (sem localStorage,
        sem nuvem) — recarregar a página apaga. O aviso de "criada" diz isso. Onde guardar de
        verdade é decisão que ainda falta.
     `S.nova` = o rascunho do formulário aberto ({ id, mes, prods:[nomes], erro }) · `S.ver` = o
     id da campanha criada que está na tela (null = o mês com dado) · `S.exc` = "Excluir" foi
     clicado e a folha está pedindo a confirmação. */
  var CRIADAS=[], SEQ=0;
  /* CAMPANHA: dois tipos. "Foco" é esta tela; "Atendimento" (até o par 16, "Por atendimento")
     ainda não existe (abre só o título, sem selo de "em construção" — regra da casa). */
  // (par 63) o Diego (11/12/2026): "Coloca geral primeiro, dai atendimento e dai foco" — só a ORDEM dos botões
  var CAMP=[ ['geral','Geral'], ['atend','Atendimento'], ['foco','Foco'] ];   // (par 56) Geral = as duas juntas
  var ABAS=[ ['resumo','Resumo'], ['reps','Representantes'], ['skus','SKUs'], ['hist','Histórico'] ];   // (par 71) a aba Gráficos saiu: o Acerto de metas foi para o Resumo
  /* (a chave continua 'sem', de quando a rota se chamava semana — só o nome na tela mudou) */
  /* (par 68) o Diego (12/12/2026): "Pode tirar o Meta do mes, e deixa somente Rotas, tanto foco como
     atendimento". O Histórico conta só por rotas: o seletor saiu de ctlHistHTML() e `S.hist` fica em
     'sem'. O desenho por meta do mês continua em histHTML(), sem botão que leve até ele. */
  var HIST=[ ['sem','Rotas'] ];
  /* 🔧 SÓ PARA CONFERIR PELO CONSOLE: `PSV._teste(lista)` troca, na memória, a lista de
     campanhas que a tela desenha (mesmo formato de POSITIVACOES, em ordem de calendário);
     `PSV._teste(null)` volta ao dado de verdade. É por aqui que se vê na tela um caso que o
     dado de hoje não tem (rota sem meta, dois produtos com rotas diferentes, mês em
     andamento). A tela nunca chama; a simulação (KIT) e o exemplo não passam por aqui. */
  var TESTE=null;
  // (par 41) AT() = a campanha na tela é a de ATENDIMENTO: outra lista e outra unidade
  function AT(){ return S.camp==='atend'; }
  function GE(){ return S.camp==='geral'; }   // (par 56)
  function fonteToda(){ return TESTE || (AT() ? ATEND : POSITIVACOES); }
  /* (par 52) o REPRESENTANTE escolhido no cabeçalho filtra TODAS as abas — o Diego (11/12/2026):
     "o filtro representante, precisa pegar todas as abas, resumo, tbm". Fora da aba
     Representantes (onde ele abre a ficha, que compara com a equipe e por isso usa a lista
     inteira) cada campanha fica só com a linha dele; campanha em que ele não estava, sai.
     `fonteToda()` = a lista sem filtro (o seletor de pessoas e o de período usam). */
  /* (par 53) o representante que vale NESTA campanha: o escolhido, se ele está nela. Quem não está
     (o Clairton, num exemplo) não é esquecido: a escolha fica em `S.rep` e volta a filtrar quando
     a tela volta para a campanha em que ele está — o Diego: "precisa ser um filtro, que quando
     escolhido, Eu navego por foco e atendimento com ele aplicado, e tbm pelas abas". */
  /* (par 84) o Diego (12/12/2026): "No filtro tanto periodo como representante, quero poder ter a opcao
     de escolher mais que um tbm". `S.rep` = null | nome | [nomes]. repsAtivos() = os escolhidos que
     existem (ou null); repAtivo() = o nome só quando há UM (o Mês a mês dele e os textos no singular). */
  function repsAtivos(){
    var a=Array.isArray(S.rep) ? S.rep : (S.rep ? [S.rep] : []), t=repsTodos();
    a=a.filter(function(n){ return t.indexOf(n)>=0; });
    return a.length ? a : null;
  }
  function repAtivo(){ var a=repsAtivos(); return a && a.length===1 ? a[0] : null; }
  function repsRot(a){ return a.length<=2 ? a.join(' e ') : a.length+' representantes'; }
  function fonte(){
    var L=fonteToda(), rp=repsAtivos();
    if(!rp) return L;   // (par 77) a aba Representantes também filtra: é a lista, só com eles
    return L.map(function(P){
      var r=P.reps.filter(function(d){ return rp.indexOf(d[0])>=0; });
      return r.length ? Object.assign({}, P, { reps:r }) : null;
    }).filter(Boolean);
  }

  function esc(s){ return String(s==null?'':s).replace(/[&<>"']/g,function(c){ return ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]; }); }
  function soma(a){ var s=0; for(var i=0;i<a.length;i++) s+=(+a[i]||0); return s; }
  function n0(v){ return Math.round(v).toLocaleString('pt-BR'); }
  function n2(v){ return (+v||0).toLocaleString('pt-BR',{minimumFractionDigits:2, maximumFractionDigits:2}); }
  function kg(v){ return n0(v)+(AT() ? '' : ' kg'); }
  // o que vai depois da META nos cartões ("858 de 920 atendimentos"); no Foco o kg já diz
  function suf(){ return AT() ? ' atendimentos' : ''; }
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
     Uma semana encerra quando acaba o último dia das datas dela ("02 a 08/11" → fim de 08/11).
     O MÊS (cartão do mês e lista por representante) encerra quando TODAS as semanas encerraram
     (até o par 13 bastava olhar a última; em ordem de rota a última da lista pode ser a
     primeira do calendário).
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
  function encerrou(P, i){ if(P._fim) return !!P._fim[i];   // (par 52) Todo o período: o mês
    var f=fimDaSemana(P, i); return !!f && Date.now()>f.getTime(); }
  function encerrouMes(P){
    return P.semanas.length>0 && P.semanas.every(function(s, i){ return encerrou(P, i); });
  }
  function falta(fim){ return fim ? 'Faltou' : 'Falta'; }
  /* dica do mouse: os kg exatos e quanto falta (ou faltou) ou passou (+ linhas extras).
     `fim` = o período já encerrou. */
  function dica(titulo, v, m, extra, fim){
    var dif=v-m;
    var at=AT(), q=at ? n0 : n2, u=at ? '' : ' kg';
    return attr(titulo+'\n'+(at ? 'Atendimentos válidos' : 'Vendido')+': '+q(v)+u+'\nMeta: '+q(m)+u
      +(dif>0 ? '\nPassou: '+q(dif)+u : (dif<0 ? '\n'+falta(fim)+': '+q(-dif)+u : ''))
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
    var rot=ok?'Passou':falta(fim);
    return { cls: ok?'ok':'falta', rot:rot,
      kg:rot+': '+(d>0 ? n0(d)+(AT() ? ' atend.' : ' kg') : 'menos de 1 kg'),
      cx: n>=1 ? n0(n)+(n===1?' caixa':' caixas') : '' };
  }
  /* `base` = psv-s-dif (cartão) ou psv-r-dif (lista). O separador fica num <span> próprio para
     o CSS poder escondê-lo quando as caixas descem para a linha de baixo (cartão estreito).
     `soCx` = a diferença SÓ EM CAIXAS: "Faltou: 259 caixas", sem os kg (par 24 na lista por
     representante; par 25 também no cartão do mês e nas rotas — hoje os três lugares chamam
     com `true`). Menos de meia caixa vira "menos de 1 caixa". Sem peso de caixa (em "Todos",
     com grupos de caixas diferentes) não há caixa para mostrar e continua em kg. */
  function difHTML(base, v, m, kgCx, fim, soCx){
    var D=dif(v, m, kgCx, fim);
    if(soCx && kgCx>0 && D.rot){
      return '<div class="'+base+' '+D.cls+'"><span class="psv-d-cx">'+D.rot+': '
        +(D.cx || 'menos de 1 caixa')+'</span></div>';
    }
    return '<div class="'+base+(D.cls?' '+D.cls:'')+'">'
      +(D.kg ? '<span class="psv-d-kg">'+D.kg+'</span>' : '')
      +(D.cx ? '<span class="psv-d-sep"> · </span><span class="psv-d-cx">'+D.cx+'</span>' : '')
      +'</div>';
  }

  /* Tudo o que a tela mostra sai daqui: nada é digitado duas vezes.
     META ZERO = SEM META (par 19). Rota em que a pessoa não tem meta não é meta perdida: não
     entra no "de quantas". Por isso, ao lado de cada contagem de quem bateu vai a de quem
     TINHA meta: `metas` (rotas com meta, da pessoa), `comMeta` (pessoas com meta, na rota e
     no mês). Até o par 18 a conta era pessoas × rotas, e a meta zero entrava como perdida. */
  function temMeta(m){ return m>0; }
  /* (par 23) `bon` = null quando a bonificação não veio no dado (falta em alguma linha do
     grupo): a dica do mouse então não fala dela. */
  function calc(P){
    var X=P._x || null;   // (par 52) Todo o período: o que é de rota vem pronto (periodo())
    var temBon=P.reps.every(function(d){ return !!d[3]; });
    var reps=P.reps.map(function(d){
      var meta=soma(d[1]), vend=soma(d[2]);
      return { nome:d[0], m:d[1], v:d[2], meta:meta, vend:vend, bon:temBon ? soma(d[3]) : null,
        frac: meta>0 ? vend/meta : 0,
        metas: X ? soma(X[d[0]].met) : d[1].filter(temMeta).length,
        ganho: X ? soma(X[d[0]].gan) : soma(d[1].map(function(m,i){ return bateu(d[2][i], m) ? premioDe(P, m, d[0]) : 0; })),
        jogo: X ? soma(X[d[0]].jog) : soma(d[1].map(function(m){ return temMeta(m) ? premioDe(P, m, d[0]) : 0; })),
        batidas: X ? soma(X[d[0]].bat) : d[1].filter(function(m,i){ return bateu(d[2][i], m); }).length };
    });
    // `rot` = o nome que a tela mostra ("Rota 1") · `datas` = "09 a 15/11"
    var sem=P.semanas.map(function(datas,i){
      return { rot:(P.rotas && P.rotas[i]) || datas, datas:datas,
        meta:soma(reps.map(function(r){ return r.m[i]; })),
        vend:soma(reps.map(function(r){ return r.v[i]; })),
        bon:temBon ? soma(P.reps.map(function(d){ return d[3][i]; })) : null,
        comMeta:X ? soma(reps.map(function(r){ return X[r.nome].met[i]; })) : reps.filter(function(r){ return temMeta(r.m[i]); }).length,
        ganho:X ? soma(reps.map(function(r){ return X[r.nome].gan[i]; })) : soma(reps.map(function(r){ return bateu(r.v[i], r.m[i]) ? premioDe(P, r.m[i], r.nome) : 0; })),
        jogo:X ? soma(reps.map(function(r){ return X[r.nome].jog[i]; })) : soma(reps.map(function(r){ return temMeta(r.m[i]) ? premioDe(P, r.m[i], r.nome) : 0; })),
        bateram:X ? soma(reps.map(function(r){ return X[r.nome].bat[i]; })) : reps.filter(function(r){ return bateu(r.v[i], r.m[i]); }).length };
    });
    return { reps:reps, sem:sem,
      meta:soma(sem.map(function(s){ return s.meta; })),
      vend:soma(sem.map(function(s){ return s.vend; })),
      bon:temBon ? soma(reps.map(function(r){ return r.bon; })) : null,
      comMeta:reps.filter(function(r){ return temMeta(r.meta); }).length,
      noMes:reps.filter(function(r){ return bateu(r.vend, r.meta); }).length };
  }

  /* 1 · o RESUMO do mês (par 15): o MÊS é um cartão (cartaoHTML) e cada ROTA é uma linha
     (rotasHTML) — ver cartoesHTML().
     O CARTÃO: o nome, percentual, medidor, "vendido de meta" e a diferença (só em caixas
     desde o par 25; antes, kg e caixas).
     Leva a classe `mes` (a cor própria). Sem a classe é o cartão de uma rota — a tela não
     desenha mais, mas o Ritmo da simulação sim (cinco cartões, com as rotas que ainda não
     começaram).
     Fora da tela, só na dica do mouse: a bonificação (o Diego tirou em 05/12) e "N de 14
     bateram a meta" (tirou no par 15: "já diz na sauda da campanha em baixo").
     `linha` (opcional) = HTML de uma linha a mais no fim do cartão — só a simulação usa. */
  function dicaCartao(o){
    return dica(o.titulo, o.v, o.m,
      ['Bateram a meta: '+o.bateram+' de '+o.total]
        .concat(o.bon!=null ? ['Bonificação: R$ '+n0(o.bon)] : []), o.fim);
  }
  /* (par 39) META DA CAMPANHA — o Diego (11/12/2026): "Essa cor azul, esta muito feia. [...]
     criar uma meta, e enquanto esta abaixo fica em vermelho, e passou, verde. [...] A meta,
     será criada no Nova campanha. Mas nessa que já está criada, vamos por, tanto batata quando
     massa, como 51% como meta". `o.alvo` = esse % (da meta em kg do mês); sem ele, tudo como
     antes (azul). alvoCls() devolve ' al v' (chegou) ou ' al r' (abaixo). No cartão do mês:
     fundo, número e medidor na cor, um risco no medidor no ponto da meta e "meta 51%" ao lado
     do número. Nas rotas (decisão minha): só o medidor muda de cor, pela mesma meta. */
  /* (par 70) o Diego (12/12/2026): "Meta tbm não terei mais, e nao iremos mais ter a funcao de ficar
     verde ou vermelho o card. Deixa em um azul fraco". alvoCls() devolve sempre '' — some o "meta 51%",
     o risco no medidor e o verde/vermelho do cartão e das rotas. As linhas de baixo ficam guardadas. */
  function alvoCls(o){
    return '';
    if(!(o.alvo>0) || !(o.m>0)) return '';
    return o.v/o.m*100>=o.alvo ? ' al v' : ' al r';
  }
  /* (par 75) o Diego (12/12/2026), no cartão do mês: "Quero que coloque um icone de informação, e
     explique, que os 3.880 é a soma de todos os atendimentos dos representantes, e na frente o que de
     fato fizeram, ou seja, explique um pouco de onde vem e como funciona e para que serve esse
     indicador." + "E explique como fazer uma leitura dele". infoMesHTML(o) = o (i) com a dica em
     quatro partes, com os números do próprio cartão. */
  /* (par 76) o Diego (12/12/2026): "Quero que coloque em todos os cards, um icone de informação,
     explicando, de onde vem os numeros, para que serve, como ler eles, e assim por diante. Isso no
     Atendimento e foco". infoBoxHTML(id, partes) = o (i) + a dica em parágrafos com título
     ([['De onde vem.', html], ...]); os textos usam os números do próprio cartão. */
  function infoBoxHTML(id, partes, rot){
    var corpo=partes.map(function(x){ return '<span class="psv-dica-p"><b>'+x[0]+'</b> '+x[1]+'</span>'; }).join('');
    return '<button type="button" class="psv-inf" data-inf aria-label="'+attr(rot||'Como ler este quadro')+'" aria-describedby="psv-inf-'+id+'"><i class="ti ti-info-circle" aria-hidden="true"></i></button>'
      +'<span class="psv-dica psv-dica-x" id="psv-inf-'+id+'" role="tooltip"><span class="psv-dica-b">'+corpo+'</span></span>';
  }
  function infoMesHTML(o){
    var at=AT(), un=at ? ' atendimentos' : '', meta=kg(o.m)+un;
    var p=function(t, x){ return '<span class="psv-dica-p"><b>'+t+'</b> '+x+'</span>'; };
    var corpo=p('De onde vem', esc(kg(o.m))+' é a meta somada de todos os representantes; '+esc(kg(o.v))+' é o que '+(at ? 'fizeram' : 'venderam')+'.')
      +p('Para que serve', 'Ver se a equipe, junta, bateu a meta do mês.');
    return '<button type="button" class="psv-inf" data-inf aria-label="O que é este número" aria-describedby="psv-inf-mes"><i class="ti ti-info-circle" aria-hidden="true"></i></button>'
      +'<span class="psv-dica psv-dica-mes" id="psv-inf-mes" role="tooltip"><span class="psv-dica-b">'+corpo+'</span></span>';
  }
  function cartaoHTML(o, linha){
    var ok=bateu(o.v, o.m), al=alvoCls(o);
    /* (par 78) o Diego: "Quando aperto no i, aparece as informações do indicador, pode tirar fora" —
       o cartão do mês tem o (i); a dica do navegador (title) por cima dele sai. */
    return '<article class="psv-folha psv-sem'+(o.mes?' mes':'')+al+'"'+(o.mes ? '' : ' title="'+dicaCartao(o)+(al && o.alvo<100 ? attr('\nMeta da campanha: '+o.alvo+'%') : '')+'"')+'>'
      /* (par 84) "Coloca um titulo aqui, porém um titulo intuitivo, que a pessoa lendo, ja saiba a que se
         refere esse indicador" → em cima, o que é (com o (i)); embaixo, o período e o grupo. */
      +(o.mes ? '<div class="psv-sem-t psv-rot-i">'+(AT() ? 'Meta de atendimento da equipe' : 'Meta de venda da equipe')+(o.m>0 ? infoMesHTML(o) : '')+'</div>' : '')
      +'<div class="psv-rot">'+esc(o.rot)+(o.datas ? '<span class="psv-rot-d">'+esc(o.datas)+'</span>' : '')+'</div>'
      +'<div class="psv-s-pct">'+pct(o.v, o.m)+(ok?CHECK(o.mes?'Bateu a meta do mês':'Bateu a meta da rota'):'')
        +(al && o.alvo<100 ? '<span class="psv-s-al">meta '+o.alvo+'%</span>' : '')+'</div>'
      +'<span class="psv-ma"><span class="psv-m'+(ok?' ok':'')+'" aria-hidden="true"><i style="width:'+larg(o.v, o.m)+'"></i></span>'
        +(al && o.alvo<100 ? '<i class="psv-ma-t" style="left:'+Math.min(o.alvo, 100)+'%" aria-hidden="true"></i>' : '')+'</span>'
      +'<div class="psv-s-kg"><b>'+kg(o.v)+'</b> de '+kg(o.m)+suf()+'</div>'
      +difHTML('psv-s-dif', o.v, o.m, o.kgCx, o.fim, true)
      +(linha||'')
      +'</article>';
  }
  /* as ROTAS, uma por linha, numa folha só ao lado do cartão do mês: nome + datas · medidor ·
     % · "vendido de meta" · a diferença (em caixas; até o par 24, kg e caixas). É o mockup 2 dos "cartões mais
     leves", que o Diego escolheu pedindo para acrescentar "quantos kg foram vendidos, de
     quantos"; as caixas entraram no par 16 ("Põe as caixas").
     "Bateram a meta" e a bonificação ficam só na dica do mouse (dicaCartao).
     Bater a meta: medidor verde E o ✓ ao lado do %. */
  /* (par 85) "E colcoa titulo nas rotas. Tudo precisa titulo" → o (i) das rotas sai do canto e vai
     ao lado do título (`.psv-rts-cab`): "Venda por rota" / "Atendimentos por rota"; em período,
     cada linha é um mês: "Venda por mês" / "Atendimentos por mês". */
  function rotasInfo(L){
    var at=AT(), o=L[0]||{ v:0, m:0 }, un=at ? ' atendimentos' : '';
    var mes=L.length && /^(Janeiro|Fevereiro|Março|Abril|Maio|Junho|Julho|Agosto|Setembro|Outubro|Novembro|Dezembro)$/.test(String(L[0].rot));
    return '<div class="psv-rts-cab"><h3 class="psv-tit psv-rot-i">'+(at ? 'Atendimentos' : 'Venda')+' por '+(mes ? 'mês' : 'rota')+infoBoxHTML('rts', [
      ['De onde vem', 'Cada rota é uma semana. A meta é a soma da equipe naquela semana.'],
      ['Para que serve', 'Ver o ritmo da equipe ao longo do mês.']
    ], 'Como ler as rotas')+'</h3></div>';
  }
  function rotasHTML(L){
    return '<div class="psv-folha psv-rotas">'+rotasInfo(L)+L.map(function(o){
      var ok=bateu(o.v, o.m);
      return '<div class="psv-rt'+alvoCls(o)+'" title="'+dicaCartao(o)+'">'
        +'<div class="psv-rt-n"><b>'+esc(o.rot)+'</b>'
          +((o.datas && o.datas!==o.rot) ? '<span class="psv-rot-d" title="'+attr(o.datas)+'">'+esc(o.datas)+'</span>' : '')+'</div>'
        +'<span class="psv-m'+(ok?' ok':'')+'" aria-hidden="true"><i style="width:'+larg(o.v, o.m)+'"></i></span>'
        +'<div class="psv-rt-pct">'+pct(o.v, o.m)+(ok?CHECK('Bateu a meta da rota'):'')+'</div>'
        +'<div class="psv-rt-kg"><b>'+kg(o.v)+'</b> de '+kg(o.m)+suf()+'</div>'
        +difHTML('psv-rt-dif', o.v, o.m, o.kgCx, o.fim, true)
        +'</div>';
    }).join('')+'</div>';
  }
  /* os cinco cartões como dados (a simulação usa a mesma lista para desenhar variações).
     `fim` = o período do cartão já encerrou (ver o TEMPO DO VERBO, lá em cima).
     `grupo` (par 23, opcional) = o nome do grupo, quando o mês tem mais de um: vai escrito no
     cartão do mês, à direita do nome do mês (onde a rota leva as datas), e abre o título da
     dica do mouse. "Todos", nesse título, são todos os REPRESENTANTES. */
  function cartoesLista(P, C, grupo){
    var kgCx=P.kgPorCaixa, g=grupo ? grupo+' · ' : '';
    // `total` = quem TINHA meta (no mês, ou naquela rota): é o "de quantos" de "bateram a meta"
    return [{ rot:P.periodo ? P.mes : String(P.mes).split(' ')[0], datas:P.periodo ? '' : grupo||'', titulo:g+'Todos · mês', v:C.vend, m:C.meta,
              bateram:C.noMes, total:C.comMeta, bon:C.bon, kgCx:kgCx, mes:true, fim:encerrouMes(P), alvo:P.alvo }]
      .concat(C.sem.map(function(s, i){
        return { rot:s.rot, datas:s.datas, titulo:g+'Todos · '+s.rot+' · '+s.datas, v:s.vend, m:s.meta,
                 bateram:s.bateram, total:s.comMeta, bon:s.bon, kgCx:kgCx, mes:false, fim:encerrou(P, i), alvo:P.alvo };
      }));
  }
  // (par 83) `meio` (opcional) = o que vai entre o cartão do mês e as rotas (o Resumo põe a Saúde)
  function cartoesHTML(P, C, opt, grupo, meio){
    var L=cartoesLista(P, C, grupo);
    return '<section class="psv-res">'+cartaoHTML(L[0], opt.mesLinha)+(meio||'')+rotasHTML(L.slice(1))+'</section>';
  }
  /* (2 · as FAIXAS — "Por faixa da meta" — saíram no par 14: "Pode tirar aquela, por faixa de
     meta, nao vai ter mais". O desenho antigo está no hub-positivacao13.js, faixasHTML().) */

  /* SAÚDE DA CAMPANHA (aba Resumo): três leituras que o total do mês esconde. O Diego pediu
     "alguma informação, de saúde ou eficiencia" que desse para analisar "e não só por estar
     la"; preferi três números simples, lado a lado, a uma nota única misturada.
       a · ACERTO DE METAS — das metas de rota dadas (uma por pessoa em cada rota em que ela
           tem meta), quantas foram batidas. É o número que acompanha a bonificação. Embaixo,
           uma linha por rota com um quadrado por pessoa com meta (cheio = bateu).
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
  /* Os três números, em % inteiro, de uma lista de pessoas [{ frac, vend, hits, metas }] (frac
     = vendido ÷ meta do mês · hits = metas de rota batidas · metas = em quantas rotas a pessoa
     TINHA meta). É daqui que saem a tira do Resumo E os gráficos: a mesma conta, para os
     números nunca divergirem.
     `a` acerto de metas (batidas ÷ dadas) · `m` metade da equipe (a mediana, só de quem tem
     meta no mês) · `d` dependência (null com menos de 3 pessoas ou sem venda). */
  function saudeNums(L){
    var n=L.length, bat=soma(L.map(function(r){ return r.hits; })), tot=soma(L.map(function(r){ return r.metas; }));
    var vend=soma(L.map(function(r){ return r.vend; }));
    var top=L.slice().sort(function(x, y){ return y.vend-x.vend; });
    var comMeta=L.filter(function(r){ return r.metas>0; });
    return { bat:bat, tot:tot,
      a:tot>0 ? Math.round(bat/tot*100) : 0,
      m:Math.round(mediana(comMeta.map(function(r){ return r.frac; }))*100),
      d:(n>=3 && vend>0) ? Math.round((top[0].vend+top[1].vend)/vend*100) : null };
  }
  function saudeDe(C){
    return saudeNums(C.reps.map(function(r){ return { frac:r.frac, vend:r.vend, hits:r.batidas, metas:r.metas }; }));
  }
  /* A Dependência em DEZ CAIXAS (par 20): de cada 10 vendidas, quantas são do 1º (`a`), do 2º
     (`b`) e, o que sobra, dos outros. `k` = as dos dois juntos = o % arredondado para a dezena
     (53% → 5). É arredondamento DE PROPÓSITO: é a frase do dia a dia, e o número exato continua
     escrito em cima e na legenda. Duas travas para o desenho não dizer o que não é:
       · se os outros venderam alguma coisa, pelo menos 1 caixa é deles (96% → 9, não 10);
       · se o 2º vendeu alguma coisa e há 2 caixas ou mais para os dois, pelo menos 1 é dele.
     ⚠️ A conta é por KG, como todo o resto da tela. Com um produto só (o caso de hoje) kg e
        caixa dão a mesma proporção; em "Todos" com produtos de peso por caixa diferente, as
        "caixas" são uma figura da fatia em kg, não a contagem das caixas de verdade. */
  function caixasDe(pd, v1, v2){
    var k=Math.round(pd/10);
    if(pd<100) k=Math.min(k, 9);
    var a=(v1+v2)>0 ? Math.round(k*v1/(v1+v2)) : 0;
    if(k>=2 && v2>0) a=Math.min(a, k-1);
    if(k>=1) a=Math.max(a, 1);
    return { k:k, a:a, b:k-a };
  }
  /* O "i" de cada indicador da Saúde (par 22): [nome, o que é]. O texto aparece ao passar o
     mouse no ícone, ao parar nele com o Tab e ao tocar (ver infoHTML() e `.psv-dica` no CSS).
     Cada um tem duas frases: o que o número mede e como ler o desenho de baixo. É texto de
     ajuda, sem número nenhum — o que muda de mês para mês continua escrito na tela. */
  var INFO={
    a:['Acerto de metas', 'De todas as metas de rota do mês (uma para cada representante em cada rota), quantas foram batidas. Cada quadrado é um representante: cheio, bateu a meta daquela rota.'],
    m:['Metade da equipe', 'O resultado de quem está bem no meio da equipe: metade dos representantes atingiu menos que isso da meta do mês, e a outra metade, mais. Cada ponto é um representante; em verde, quem bateu a meta.'],
    d:['Dependência', 'Quanto da venda do mês veio dos dois representantes que mais venderam. Quanto maior, mais a campanha depende de poucas pessoas. Nas barras: a parte dos dois e a parte dos outros.']
  };
  /* o botão e, logo depois dele, a dica (o CSS mostra a dica pelo `:hover` / `:focus` do botão,
     por isso os dois têm de ser vizinhos). Vai DENTRO do rótulo do indicador (`.psv-rot-i`). */
  function infoHTML(k){
    var e=INFO[k];
    return '<button type="button" class="psv-inf" data-inf aria-label="'+attr('O que é: '+e[0])+'" aria-describedby="psv-inf-'+k+'">'
        +'<i class="ti ti-info-circle" aria-hidden="true"></i></button>'
      +'<span class="psv-dica" id="psv-inf-'+k+'" role="tooltip"><span class="psv-dica-b">'+esc(e[1])+'</span></span>';
  }
  /* (par 33) a Saúde em "TODOS" — o Diego (11/12/2026), vendo "0 de 56": "Estou em TODOS e não
     trouxe a informação correta nos indicadoeres da saude da campanha". Somar os kg de produtos
     diferentes e comparar com a soma das metas não é a meta de ninguém. Em "Todos" (`L` = os
     grupos do mês) cada indicador passa a ser medido POR PRODUTO e depois juntado:
       · Acerto de metas — as metas de rota de todos os produtos (21 de 112), como no prêmio;
       · Metade da equipe — o % de cada pessoa é a MÉDIA dos % dela em cada produto (kg de
         massa não pesa mais que kg de batata); ponto verde = bateu a meta em todos;
       · Dependência — em CAIXAS de verdade (kg ÷ peso da caixa de cada produto), que é o que
         a frase "de cada 10 caixas" diz. Sem peso de caixa em algum grupo, volta para kg.
     Devolve um "C" no formato que saudeHTML() já lê (ver calc()). */
  function saudeTodos(P, L){
    var Cs=L.map(calc), idx={}, reps=[];
    var emCx=L.every(function(G){ return (+G.kgPorCaixa||0)>0; });
    L.forEach(function(G, gi){
      Cs[gi].reps.forEach(function(r){
        var o=idx[r.nome];
        if(!o){ o=idx[r.nome]={ nome:r.nome, vend:0, batidas:0, metas:0, fr:[], ok:true, det:[] }; reps.push(o); }
        o.vend+=emCx ? r.vend/G.kgPorCaixa : r.vend;
        o.batidas+=r.batidas; o.metas+=r.metas;
        if(temMeta(r.meta)){
          o.fr.push(r.frac); o.det.push(G.produto+' '+pct(r.vend, r.meta));
          if(!bateu(r.vend, r.meta)) o.ok=false;
        }
      });
    });
    reps.forEach(function(o){
      o.meta=o.fr.length ? 1 : 0;
      o.frac=o.fr.length ? soma(o.fr)/o.fr.length : 0;
      o.okMes=o.fr.length>0 && o.ok;
      o.dicaP=Math.round(o.frac*100)+'% na média ('+o.det.join(' · ')+')';
    });
    var sem=P.semanas.map(function(datas, i){
      var rot=(P.rotas && P.rotas[i]) || datas, s={ rot:rot, datas:datas, bateram:0, comMeta:0 };
      L.forEach(function(G, gi){
        var k=(G.rotas||[]).indexOf(rot);
        if(k<0) return;
        s.bateram+=Cs[gi].sem[k].bateram; s.comMeta+=Cs[gi].sem[k].comMeta;
      });
      return s;
    });
    return { reps:reps, sem:sem, vend:soma(reps.map(function(r){ return r.vend; })), todos:true, emCx:emCx,
      nq:Math.max.apply(null, sem.map(function(s){ return s.comMeta; }).concat([1])) };
  }
  function saudeHTML(P, C, L){
    if(L && L.length>1) C=saudeTodos(P, L);
    var n=C.reps.length, T=P.semanas.length, fim=encerrouMes(P);
    if(!n || !T) return '';
    var N=saudeDe(C);
    // quem tem meta no mês: é deles a metade da equipe e o gráfico de pontos
    var comMeta=C.reps.filter(function(r){ return temMeta(r.meta); });
    if(!comMeta.length) return '';   // ninguém tem meta: não há saúde para medir
    // a · acerto de metas
    var bat=N.bat, tot=N.tot;
    /* (par 82) o Diego (12/12/2026): "Tira essa parte do indicador [as barras das rotas], e vamos deixar só
       essa parte do % que tem ali. E o i de informação, deveria estar igual como os demais, ao lado do
       titulo". `infSd` vai no título "Saúde da campanha"; o Acerto fica só com o número. */
    var infSd=infoBoxHTML('sd', [
        ['De onde vem', tot+' metas de rota no mês ('+n+' representantes × '+T+' rotas); '+bat+' foram batidas.'],
        ['Para que serve', 'Ver se o resultado está espalhado pela equipe.']
      ], 'Como ler a saúde da campanha');
    // (par 85) "Em saude da campanha, tira esse titulo, e deixa o titulo acerto de metas": o título é o
    // Acerto; a linha cinza embaixo dele é o período, como no cartão do mês
    var a='<div class="psv-sd-c"><div class="psv-rot">'+esc(P.periodo ? P.mes : String(P.mes).split(' ')[0])+'</div>'
      +'<div class="psv-sd-v">'+N.a+'%</div>'
      +'<div class="psv-sd-s"><b>'+bat+' de '+tot+'</b> metas de rota batidas</div></div>';
    // b · metade da equipe (a mediana)
    var escala=escalaDe(C), med=mediana(comMeta.map(function(r){ return r.frac; })), medP=N.m;
    var x=function(f){ return Math.max(0, Math.min(f/escala*100, 100)).toFixed(2)+'%'; };
    var xm=med/escala;
    var b='<div class="psv-sd-c"><div class="psv-rot psv-rot-i">Metade da equipe '+(fim?'ficou':'está')+' abaixo de'+infoHTML('m')+'</div>'
      +'<div class="psv-sd-v">'+medP+'%</div>'
      +'<div class="psv-sd-s">da meta do mês'+(C.todos ? ', na média dos produtos' : '')+'</div>'
      +'<div class="psv-tp" role="img" aria-label="'+attr('Um ponto por representante, de 0 a '+Math.round(escala*100)+'% da meta do mês. Metade '+(fim?'ficou':'está')+' abaixo de '+medP+'%.')+'">'
        +'<span class="psv-tp-e"></span>'
        +'<span class="psv-tp-m" style="left:'+x(1)+'"></span><span class="psv-tp-mr" style="left:'+x(1)+'">meta</span>'
        +'<span class="psv-tp-d" style="left:'+x(med)+'"></span><span class="psv-tp-dr" style="left:'+x(med)+'">metade</span>'
        +comMeta.slice().sort(function(p, q){ return p.frac-q.frac; }).map(function(r){
          return '<i class="psv-tp-p'+((r.okMes!=null ? r.okMes : bateu(r.vend, r.meta))?' ok':'')+'" style="left:'+x(r.frac)+'" title="'+attr(r.nome+' · '+(r.dicaP || pct(r.vend, r.meta))+' da meta')+'"></i>';
        }).join('')
        // as pontas da escala somem quando a marca da metade cairia em cima delas
        +(xm>=0.14 ? '<span class="psv-tp-0">0%</span>' : '')
        +(xm<=0.84 ? '<span class="psv-tp-1">'+Math.round(escala*100)+'%</span>' : '')
      +'</div></div>';
    // c · dependência (os dois que mais venderam): o número e a frase de sempre, e no lugar da
    //     barra DEZ CAIXAS — as do 1º, as do 2º e as dos outros (par 20, ver caixasDe())
    var c='';
    if(N.d!=null){
      var top=C.reps.slice().sort(function(a, b){ return (b.vend-a.vend)||(b.frac-a.frac); });
      var pd=N.d, p1=Math.round(top[0].vend/C.vend*100), p2=pd-p1, p3=100-pd;
      var cx=caixasDe(pd, top[0].vend, top[1].vend), rs=10-cx.k;
      var resto=(n-2===1) ? '1 outro' : 'outros '+(n-2);
      // `pr` = a primeira caixa de cada grupo (é ela que abre o espaço entre os grupos)
      var cxs=function(cls, q){
        var h='';
        for(var i=0;i<q;i++) h+='<span class="psv-cx-q '+cls+(i ? '' : ' pr')+'"><i class="ti ti-box" aria-hidden="true"></i></span>';
        return h;
      };
      /* (par 38) BARRAS no lugar das dez caixas, e SEM OS NOMES — o Diego (11/12/2026): "Traga
         em formato de barra lateral tbm, e nao precisa trazer os representantes detalhados".
         Duas linhas, no desenho do Acerto de metas: os 2 que mais venderam · os outros.
         Os nomes ficam só na dica do mouse. caixasDe(), `.psv-cx*` e `.psv-dp-l` sem uso. */
      var ln=function(cls, rot, p, dica){
        return '<div class="psv-wf-l" title="'+attr(dica)+'"><span class="psv-wf-r">'+rot+'</span>'
          +'<span class="psv-wf-b '+cls+'" aria-hidden="true">'+(p>0 ? '<i style="width:'+p+'%"></i>' : '')+'</span><b>'+p+'%</b></div>';
      };
      c='<div class="psv-sd-c"><div class="psv-rot psv-rot-i">Dependência'+infoHTML('d')+'</div>'
        +'<div class="psv-sd-v">'+pd+'%</div>'
        +'<div class="psv-sd-s">'+(AT() ? 'dos atendimentos válidos vieram' : (C.todos && C.emCx ? 'das caixas vendidas vieram' : 'do que foi vendido veio'))+' de <b>2 representantes</b>, '
          +'<span class="nq">ou <b>'+(cx.k ? cx.k : 'menos de 1')+' de cada 10'+(AT() ? '' : ' caixas')+'</b></span></div>'
        +'<div class="psv-wf psv-dp" role="img" aria-label="'+attr((AT() ? 'Os 2 que mais atenderam: ' : 'Os 2 que mais venderam: ')+pd+'%. '+(n-2===1 ? 'O outro' : 'Os outros '+(n-2))+': '+p3+'%.')+'">'
          +ln('d1', AT() ? 'Os 2 que mais atenderam' : 'Os 2 que mais venderam', pd, top[0].nome+' '+p1+'% · '+top[1].nome+' '+p2+'%')
          +ln('d3', (n-2===1 ? 'O outro' : 'Os outros '+(n-2)), p3, (n-2===1 ? 'O outro representante' : 'Os outros '+(n-2)+' representantes')+': '+p3+'%')
        +'</div></div>';
    }
    /* (par 69) o Diego (12/12/2026), apontando "Metade da equipe" e "Dependência": "Tira fora da tela de
       resumo". A Saúde fica só com o Acerto de metas (`.psv-sd-g.so`); os outros dois seguem na aba
       Gráficos. `b` e `c` continuam montados aqui, sem uso. */
    void b; void c;
    return '<section class="psv-folha psv-sd"><h3 class="psv-tit psv-rot-i">Acerto de metas'+infSd+'</h3>'
      +'<div class="psv-sd-g so">'+a+'</div></section>';
  }

  /* 3 · por representante. A barra usa UMA escala para todos (0 até `escala` × a meta), com o
     risco da meta sempre no mesmo lugar: assim dá para comparar o comprimento entre as linhas.
     A escala começa em 150% e cresce de 25 em 25 se alguém passar disso (ver escalaDe()). */
  /* A ORDEM É FIXA: o maior percentual do mês primeiro; no empate, quem vendeu mais kg. Até o
     par 18 uma engrenagem deixava trocar por "Kg que falta" e "Kg vendido"; o Diego
     (09/12/2026): "Pode tirar o icone ali, e vamos deixar como fixo a ordenação por % da meta". */
  function porPct(a, b){ return (b.frac-a.frac)||(b.vend-a.vend); }
  /* ROTAS (eram "semanas"): as quatro rotas de uma pessoa, da Rota 1 à Rota 4 — quadrado cheio
     com ✓ = bateu a meta da rota · vazado = não bateu · tracejado com um tracinho = a pessoa
     não tinha meta naquela rota (não conta). A dica do mouse de cada um diz a rota, as datas
     e os kg. wHTML() é o quadrado — a lista e o Histórico desenham o mesmo. */
  function wHTML(ok, dica){
    var t=dica ? ' title="'+attr(dica)+'"' : '';
    if(ok==null) return '<span class="psv-w sm"'+t+'><i aria-hidden="true">–</i></span>';
    return '<span class="psv-w'+(ok?' ok':'')+'"'+t+'>'+(ok?'<i class="ti ti-check" aria-hidden="true"></i>':'')+'</span>';
  }
  function semanasHTML(P, r){
    return '<span class="psv-ws" role="img" aria-label="Rotas batidas: '+r.batidas+' de '+r.metas+'">'
      +r.m.map(function(m, i){
        var onde=((P.rotas && P.rotas[i]) ? P.rotas[i]+' · ' : '')+P.semanas[i]+' · ';
        if(!temMeta(m)) return wHTML(null, onde+'sem meta'+(r.v[i]>0 ? ' · vendeu '+n2(r.v[i])+' kg' : ''));
        var ok=bateu(r.v[i], m);
        return wHTML(ok, onde+n2(r.v[i])+' de '+n2(m)+' kg · '+(ok?'bateu':'não bateu'));
      }).join('')+'</span>';
  }
  /* a célula do nome: nome + as marcas das semanas na mesma linha; `sub` (opcional, HTML) é
     uma linha miúda embaixo — só a simulação usa */
  /* ── (par 30) o PRÊMIO da campanha — pedido do Diego (11/12/2026): "cada representante,
     ganha 1.000 reais por rota por produto, ou seja, massa e batata, cada rota que ele atingiu,
     ele ganha 1.000 reais. Quero trazer essa informação, do que ele atingiu, e o valor que ele
     deixou de ganhar tbm". De 5 mockups (claude.ai/artifact/HV9UnQHdWuLiR2WGvcMcsA) ele
     escolheu o 1 (a faixa no Resumo, `premioHTML`) e o 2 (duas colunas na lista de
     Representantes, `premioMapa` + rankHTML).
     A CONTA: ganhou = rotas batidas × PREMIO · deixou de ganhar = rotas COM META não batidas
     × PREMIO. ⚠️ Rota sem meta não conta para nenhum dos dois (decisão minha; perguntei).
     Com o mês ainda aberto, "deixou de ganhar" vira "ainda em jogo".
     O Resumo mostra sempre TODOS os grupos do mês; a lista, o grupo na tela (ou a soma, em
     "Todos"). */
  var PREMIO=1000;
  function rs0(v){ return 'R$ '+n0(v); }
  /* (par 41) o prêmio de UMA rota batida: fixo (PREMIO) no Foco; no Atendimento depende da META
     da pessoa naquela rota (`P.premio`: até `ate` → `menor`; acima → `maior`). calc() soma por
     pessoa e por rota (`ganho` / `jogo`), e é desses valores que a tela vive — nada mais
     multiplica "rotas × PREMIO". */
  // (par 48) `nome`: no Foco, quem está em `P.meio` ganha a metade (R$ 500)
  function premioDe(P, m, nome){
    var X=P && P.premio;
    if(X) return m<=X.ate ? X.menor : X.maior;
    return (P && P.meio && nome && P.meio.indexOf(nome)>=0) ? PREMIO/2 : PREMIO;
  }
  function premioTxt(L, curto){
    var X=L[0] && L[0].premio;
    var meio=L.some(function(P){ return P.meio && P.meio.length; });
    if(!X) return rs0(PREMIO)+(meio ? ' ou '+rs0(PREMIO/2) : '')+(curto ? ' por rota batida' : ' por rota batida, em cada produto');
    return curto ? rs0(X.menor)+' ou '+rs0(X.maior)+' por rota batida'
      : 'Por rota batida: '+rs0(X.menor)+' com meta até '+X.ate+' · '+rs0(X.maior)+' com meta acima de '+X.ate;
  }
  /* nome → { bat, met, gan, jog, por:[{ produto, bat, met, gan }] } somando os grupos de `L` */
  function premioMapa(L){
    var M={};
    L.forEach(function(P){
      calc(P).reps.forEach(function(r){
        var o=M[r.nome] || (M[r.nome]={ bat:0, met:0, gan:0, jog:0, por:[] });
        o.bat+=r.batidas; o.met+=r.metas; o.gan+=r.ganho; o.jog+=r.jogo;
        o.por.push({ produto:P.produto, bat:r.batidas, met:r.metas, gan:r.ganho });
      });
    });
    return M;
  }
  /* "Prêmio da campanha" (Resumo): à esquerda UM card (`.psv-pu`) — em jogo em cima, com a barra
     do que foi ganho; embaixo ganharam e deixaram de ganhar. À direita um quadro por grupo
     (`.psv-pg`) com uma linha por rota: barra · "5 de 14" · R$. (Desenho do par 36/37.) */
  function premioHTML(L){
    var fim=L.every(encerrouMes);
    var GS=L.map(function(P){
      var C=calc(P), sg=function(k){ return soma(C.sem.map(function(s){ return s[k]; })); };
      return { produto:P.produto, sem:C.sem, bat:sg('bateram'), met:sg('comMeta'), gan:sg('ganho'), jog:sg('jogo') };
    });
    var st=function(k){ return soma(GS.map(function(g){ return g[k]; })); };
    var bat=st('bat'), met=st('met'), gan=st('gan'), jog=st('jog');
    if(!(met>0) || !(jog>0)) return '';
    var M=premioMapa(L), nomes=Object.keys(M);
    var ganharam=nomes.filter(function(k){ return M[k].bat>0; }).length;
    var pc=Math.round(gan/jog*100);
    var perdT=fim ? 'Deixaram de ganhar' : 'Ainda em jogo', perdC=fim ? 'deixou' : 'em jogo';
    /* (par 74) "E coloca esse texto dentro de um icone do lado do titulo premio da campanha": a regra
       do prêmio sai da direita do cabeçalho e vira a dica do (i), no mesmo desenho dos da Saúde. */
    var h='<section class="psv-folha psv-pr"><div class="psv-r-cab"><h3 class="psv-tit psv-rot-i">Prêmio da campanha'
        +infoBoxHTML('pr', [
          ['De onde vem', esc(premioTxt(L))+'.'],
          ['Para que serve', 'Ver quanto do prêmio a equipe conquistou.']
        ], 'Como ler o prêmio')+'</h3></div>'
      /* (par 54) os TRÊS CARTÕES de cor de volta (o desenho do par 30–34) — o Diego (11/12/2026):
         "poderiamos voltar aquele primeiro formato que voce criou, onde tinha os card com cor. Porém
         primeiro coloca o que estava em jogo e depois ganharam e deixaram de ganhar". Embaixo, as
         rotas de cada grupo (.psv-pgs), como no par 36. */
      +'<div class="psv-pr-cs c3">'
        +'<div class="psv-pr-c"><span class="psv-pr-l">'+(fim ? 'Estava em jogo' : 'Total em jogo')+'</span><span class="psv-pr-v">'+rs0(jog)+'</span>'
          +'<span class="psv-pr-m" role="img" aria-label="'+pc+'% do prêmio possível foi ganho"><i style="width:'+(gan/jog*100).toFixed(1)+'%"></i></span>'
          +'<span class="psv-pr-s"><b>'+pc+'%</b> do prêmio possível foi ganho</span></div>'
        +'<div class="psv-pr-c g"><span class="psv-pr-l">Ganharam</span><span class="psv-pr-v">'+rs0(gan)+'</span>'
          +'<span class="psv-pr-s"><b>'+bat+'</b> de '+met+' rotas batidas · '+ganharam+' de '+nomes.length+' representantes ganharam algo</span></div>'
        +'<div class="psv-pr-c p"><span class="psv-pr-l">'+perdT+'</span><span class="psv-pr-v">'+rs0(jog-gan)+'</span>'
          +'<span class="psv-pr-s"><b>'+(met-bat)+'</b> '+(fim ? 'rotas com meta não batida' : 'rotas ainda sem a meta batida')+'</span></div>'
      +'</div>'
        /* (par 69) "Tira fora da tela de resumo" — as rotas de cada produto embaixo do prêmio saíram;
           o bloco abaixo fica guardado num `if(false)` para voltar fácil. */
        +(false ? '<div class="psv-pgs'+(GS.length===1 ? ' um' : '')+'" style="--psv-pgn:'+Math.ceil((GS[0] ? GS[0].sem.length : 1)/2)+'">'   // (par 52) .um: ver o .css
        +GS.map(function(g){
          return '<div class="psv-pg"><div class="psv-pg-c"><b>'+(g.periodo ? 'Mês a mês' : AT() ? 'Por rota' : esc(g.produto))+'</b>'
            +'<span>ganho <b class="g">'+rs0(g.gan)+'</b> · '+perdC+' <b class="p">'+rs0(g.jog-g.gan)+'</b></span></div>'
            +g.sem.map(function(s){
              return '<div class="psv-pg-r" title="'+attr(g.produto+' · '+s.rot+(s.datas && s.datas!==s.rot ? ' ('+s.datas+')' : '')
                  +'\nBateram: '+s.bateram+' de '+s.comMeta+'\nGanho: '+rs0(s.ganho)
                  +'\n'+(fim ? 'Deixaram de ganhar' : 'Ainda em jogo')+': '+rs0(s.jogo-s.ganho))+'">'
                +'<span class="psv-pg-n">'+esc(s.rot)+'</span>'
                +'<span class="psv-pg-b" aria-hidden="true">'+(s.bateram>0 && s.comMeta>0 ? '<i style="width:'+(s.bateram/s.comMeta*100).toFixed(1)+'%"></i>' : '')+'</span>'
                +'<span class="psv-pg-q"><b>'+s.bateram+' de '+s.comMeta+'</b> · <b class="'+(s.ganho>0 ? 'g' : 'z')+'">'+rs0(s.ganho)+'</b></span></div>';
            }).join('')+'</div>';
        }).join('')
        +'</div>' : '')+'</section>';
    return h;
  }
  /* ── (par 31) a lista em dois MODOS — pedido do Diego (11/12/2026), vendo a lista do par 30
     com as duas colunas do prêmio: "Pra não ficar algo tão poluido, e com tanta informação,
     traz um formato de ver, volumes e outro para ver valores".
     `S.modo`: 'vol' = a lista de sempre (kg, diferença, % — SEM as colunas do prêmio; o `pm`
     do rankHTML ficou no arquivo, sem uso) · 'val' = esta lista, só do prêmio: as rotas de
     cada produto, a barra do que ganhou sobre o que podia, "N de M", Ganhou e Deixou de ganhar.
     O seletor "Volume | Valores" fica na barra da aba (modoHTML). `L` = os grupos na lista. */
  var MODOS=[['vol','Volume'],['val','Valores']];
  function modoHTML(){
    return '<div class="psv-seg" role="group" aria-label="Ver a lista em">'
      +MODOS.map(function(x){
        // (par 72) "Aqui em atendimento, o nome não é volume e sim atendimento"
        var rot=(x[0]==='vol' && AT()) ? 'Atendimento' : x[1];
        return '<button type="button" class="psv-seg-b" data-modo="'+x[0]+'" aria-pressed="'+(x[0]===S.modo?'true':'false')+'">'+rot+'</button>';
      }).join('')+'</div>';
  }
  function valoresHTML(L){
    var fim=L.every(encerrouMes), M={}, ordem=[];
    L.forEach(function(P, gi){
      calc(P).reps.forEach(function(r){
        var o=M[r.nome];
        if(!o){ o=M[r.nome]={ nome:r.nome, bat:0, met:0, gan:0, jog:0, g:[] }; ordem.push(o); }
        o.bat+=r.batidas; o.met+=r.metas; o.gan+=r.ganho; o.jog+=r.jogo; o.g[gi]=r;
      });
    });
    ordem.sort(function(a, b){ return (b.gan-a.gan)||(b.bat-a.bat)||(a.met-b.met); });
    var perd=fim ? 'Deixou de ganhar' : 'Ainda em jogo';
    var cols='--psv-vg:'+L.length;
    var wq=function(P){ var T=P.semanas.length; return (T*16+Math.max(0, T-1)*4)+'px'; };
    /* (par 80) o Diego: "esse 750 e 1500 [...] sai por vai estar nas informações, e o check de bateu a
       meta, tbm pode tirar" — a legenda à direita saiu; a regra do prêmio vai na dica do (i). */
    var h='<section class="psv-folha psv-rank"><div class="psv-r-cab"><h3 class="psv-tit psv-rot-i">Prêmio por representante'+infoBoxHTML('rkv', [
        ['De onde vem', esc(premioTxt(L))+'. Aqui, o que cada representante ganhou e o que deixou de ganhar.'],
        ['Para que serve', 'Ver o prêmio de cada um.']])+'</h3></div>'
      +'<div class="psv-v psv-v-th" style="'+cols+'" aria-hidden="true"><div>Representante</div>'
      +L.map(function(P){ return '<div class="c" style="width:'+wq(P)+'" title="'+attr((P.rotas||[]).join(' · '))+'">'+(AT() ? 'Rotas' : esc(P.produto))+'</div>'; }).join('')
      +'<div>Ganhou × podia ganhar</div><div class="r">Rotas</div><div class="r">Ganhou</div><div class="r">'+perd+'</div></div>'
      +'<div role="list">';
    var tb=0, tm=0, tg=0, tj=0;
    ordem.forEach(function(o){
      tb+=o.bat; tm+=o.met; tg+=o.gan; tj+=o.jog;
      var w=o.jog>0 ? (o.gan/o.jog*100).toFixed(1)+'%' : '0%';
      h+='<div class="psv-v" style="'+cols+'" role="listitem" title="'+attr(o.nome+'\nGanhou: '+rs0(o.gan)+' ('+o.bat+' de '+o.met+' rotas)'
          +(L.length>1 ? '\n'+L.map(function(P, gi){ var r=o.g[gi]; return P.produto+': '+(r ? rs0(r.ganho) : 'fora'); }).join(' · ') : '')
          +'\n'+perd+': '+rs0(o.jog-o.gan))+'">'
        +'<div class="psv-v-n">'+esc(o.nome)+'</div>'
        +L.map(function(P, gi){
          var r=o.g[gi];
          return '<div class="psv-v-q"><span class="psv-v-ql">'+esc(P.produto)+'</span>'+(r ? semanasHTML(P, r) : '<span class="psv-ws" style="width:'+wq(P)+'"></span>')+'</div>';
        }).join('')
        +'<span class="psv-v-bar" aria-hidden="true">'+(o.bat>0 ? '<i style="width:'+w+'"></i>' : '')+'</span>'
        +'<div class="psv-v-r"><b>'+o.bat+'</b> de '+o.met+'</div>'
        +'<div class="psv-r-pg'+(o.bat>0 ? '' : ' z')+'"><span class="psv-r-pl">Ganhou </span>'+rs0(o.gan)+'</div>'
        +'<div class="psv-r-pp'+(o.met>o.bat ? '' : ' z')+'"><span class="psv-r-pl">'+perd+' </span>'+rs0(o.jog-o.gan)+'</div>'
        +'</div>';
    });
    /* (par 43) a linha "Equipe" (total) SAIU — o Diego (11/12/2026): "onde tem la no final,
       equipe, essa linha pode tirar fora. Tanto em Atendimento como foco". O total continua no
       card do prêmio, no Resumo. `tb`, `tm`, `tg`, `tj` e `.psv-v-tot` ficaram sem uso. */
    return h+'</div></section>';
  }
  function nomeHTML(nome, marcas, sub){
    return '<div class="psv-r-nome"><span class="psv-r-nl"><span class="psv-r-n">'+esc(nome)+'</span>'+(marcas||'')+'</span>'+(sub||'')+'</div>';
  }
  var LEG_META='<span class="psv-leg"><i aria-hidden="true"></i>meta do mês</span>';
  /* `cols` (opcional) = a linha com o título das colunas, entre o cabeçalho e a lista. A
     simulação do Ritmo chama sem ele (as colunas dela são outras). */
  function cabListaHTML(leg, cols){
    return '<section class="psv-folha psv-rank"><div class="psv-r-cab"><h3 class="psv-tit psv-rot-i">Por representante'+infoBoxHTML('rk', [
        ['De onde vem', 'O que cada representante '+(AT() ? 'fez de atendimentos' : 'vendeu')+' no mês, contra a sua meta.'],
        ['Para que serve', 'Ver quem puxou o resultado e quem ficou para trás.']])+'</h3>'
      +'<span class="psv-legs">'+leg+'</span></div>'+(cols||'')+'<div role="list">';
  }
  /* TÍTULO DAS COLUNAS da lista ("Coloque um titulo para as colunas", 07/12/2026). Usa a mesma
     grade das linhas (`.psv-r`), então cada título cai em cima da coluna dele. "Rotas" fica
     em cima dos quadrados (a largura dele é a dos quadrados: 16px cada + 4 de vão). Em corpo
     estreito, quando cada pessoa vira três linhas, o título some (ver o CSS).
     Os nomes são escolha minha: Representante · Rotas · Vendido × meta (a barra) · Em kg ·
     Diferença · % da meta. */
  function colsHTML(P, pm, fim){
    var T=P.semanas.length;
    return '<div class="psv-r psv-r-th'+(pm ? ' pm' : '')+'" aria-hidden="true">'
      +'<div class="psv-r-nl"><span>Representante</span>'
        +'<span class="c" style="width:'+(T*16+Math.max(0, T-1)*4)+'px" title="'+attr((P.rotas||[]).join(' · '))+'">Rotas</span></div>'
      +'<div>'+(AT() ? 'Válidos × meta' : 'Vendido × meta')+'</div><div class="r">'+(AT() ? 'Atendimentos' : 'Em kg')+'</div><div class="r">Diferença</div>'
      +'<div class="r u">% da meta</div>'
      +(pm ? '<div class="r">Ganhou</div><div class="r">'+(fim ? 'Deixou de ganhar' : 'Ainda em jogo')+'</div>' : '')+'</div>';
  }
  /* pm (par 30, opcional) = o mapa do prêmio (premioMapa): com ele a lista ganha as colunas
     "Ganhou" e "Deixou de ganhar". A simulação chama sem. */
  function rankHTML(P, C, opt, pm){
    var escala=escalaDe(C);
    var risco=(100/escala).toFixed(3)+'%';
    var fim=encerrouMes(P);
    var leg='<span class="psv-leg"><span class="psv-w ok" aria-hidden="true"><i class="ti ti-check"></i></span>bateu a meta da rota</span>'
      // a marca de "sem meta" só entra na legenda quando existe na lista
      +(C.reps.some(function(r){ return r.metas<r.m.length; })
        ? '<span class="psv-leg">'+wHTML(null).replace('<span ', '<span aria-hidden="true" ')+'rota sem meta</span>' : '')
      +LEG_META;
    var h=cabListaHTML(leg, colsHTML(P, pm, fim));
    C.reps.slice().sort(porPct).forEach(function(r){
      var ok=bateu(r.vend, r.meta);
      var w=Math.max(0, Math.min(r.frac/escala*100, 100)).toFixed(1)+'%';
      var extra=['Rotas batidas: '+r.batidas+' de '+r.metas]
        .concat(r.bon!=null ? ['Bonificação: '+(r.bon>0 ? 'R$ '+n0(r.bon) : 'sem')] : []);
      var o=pm && pm[r.nome];
      if(o){
        extra=extra.concat(['Prêmio: '+rs0(o.gan)+' ('+o.bat+' de '+o.met+' rotas)'
          +(o.por.length>1 ? ' — '+o.por.map(function(x){ return x.produto+' '+rs0(x.gan); }).join(', ') : ''),
          (fim ? 'Deixou de ganhar: ' : 'Ainda em jogo: ')+rs0(o.jog-o.gan)]);
      }
      h+='<div class="psv-r'+(ok?' ok':'')+(pm?' pm':'')+'" role="listitem" title="'+dica(r.nome+' · mês', r.vend, r.meta, extra, fim)+'">'
        +nomeHTML(r.nome, semanasHTML(P, r), typeof opt.sub==='function' ? opt.sub(r) : '')
        +'<span class="psv-r-bar" aria-hidden="true"><i style="width:'+w+'"></i><b style="left:'+risco+'"></b></span>'
        +'<div class="psv-r-kg"><b>'+kg(r.vend)+'</b> de '+kg(r.meta)+'</div>'
        +difHTML('psv-r-dif', r.vend, r.meta, P.kgPorCaixa, fim, true)
        +'<div class="psv-r-pct">'+pct(r.vend, r.meta)+'</div>'
        +'<div class="psv-r-chk">'+(ok?CHECK('Bateu a meta do mês'):'')+'</div>'
        +(pm ? '<div class="psv-r-pg'+(o && o.bat>0 ? '' : ' z')+'"><span class="psv-r-pl">Ganhou </span>'+(o ? rs0(o.gan) : '—')+'</div>'
             +'<div class="psv-r-pp'+(o && o.met>o.bat ? '' : ' z')+'"><span class="psv-r-pl">'+(fim ? 'Deixou de ganhar ' : 'Em jogo ')+'</span>'+(o ? rs0(o.jog-o.gan) : '—')+'</div>' : '')
        +'</div>';
    });
    /* (par 74) o Diego (12/12/2026), marcando a coluna "vendido de meta" (no Atendimento, "Atendimentos"):
       "Coloque um totalizador nessa coluna". Linha "Total" no fim, só com essa coluna. */
    var tv=0, tm=0;
    C.reps.forEach(function(r){ tv+=r.vend||0; tm+=r.meta||0; });
    if(C.reps.length>1) h+='<div class="psv-r tot'+(pm?' pm':'')+'" role="listitem">'
      +'<div class="psv-r-nome"><span class="psv-r-nl"><span class="psv-r-n">Total</span></span></div>'
      +'<span aria-hidden="true"></span>'
      +'<div class="psv-r-kg"><b>'+kg(tv)+'</b> de '+kg(tm)+'</div>'
      +'<div></div><div></div><div></div>'+(pm ? '<div></div><div></div>' : '')+'</div>';
    return h+'</div></section>';
  }

  /* cabeçalho: [Nova campanha] · a etiqueta do MÊS (texto parado; vira seletor quando existe
     campanha criada na tela — mesHTML()). A etiqueta do PRODUTO saiu no par 13 ("La em cima,
     pode tirar aquele filtro batata"); para devolver, é pôr de volta, antes da do mês,
     '<span class="psv-chip">'+esc(P.produto)+'</span>'. */
  function acaoHTML(P, opt){
    var naSim=!!opt.semSimular;
    /* O botão "Simular" SAIU no par 19 ("Pode tirar o botão simular ali"). Era esta linha,
       entre o "Nova campanha" e o mês (sumia quando a tela mostrava uma campanha criada):
         (naSim || criada()) ? '' : '<button type="button" class="psv-bt" data-psv-sim>Simular</button>'
       O resto da simulação continua no arquivo — ver o bloco 🎭, mais abaixo. */
    var nova=naSim ? '' : '<button type="button" class="psv-bt" data-nova><i class="ti ti-plus" aria-hidden="true"></i>Nova campanha</button>';
    var rep=!naSim ? repHTML() : '';   // (par 47; par 51: em todas as abas)
    // (par 41) "Nova campanha" e o seletor das criadas são do Foco; no Atendimento, só o mês
    /* (par 55) HOJE — o Diego (11/12/2026): "coloca um botao, um icone, HOJE, onde a ideia, é que
       quando apertar nele, tudo volta ao normal, ou seja, pro mes atual, sem filtro de mes e nem
       representante". Limpa `S.per`, `S.rep` e a campanha criada à vista (`S.ver`); a campanha
       (Foco/Atendimento) e a aba ficam onde estão. */
    if(naSim) return '<span class="psv-chip">'+esc(P.mes)+'</span>';
    /* (par 59) OS FILTROS DENTRO DE UM ÍCONE — o Diego (11/12/2026): "tanto atedimento, quanto foco,
       coloca os filtros todos dentro de um icone". O botão do funil abre uma caixinha (`S.fAb`) com o
       representante, o período (o Geral não tem) e o Hoje. Com filtro escolhido o botão fica marcado e
       ESCREVE o que está valendo ("Fernando · Outubro 2026"): filtro escondido não pode enganar.
       Clicar fora fecha (ckFora). Vale também no Geral, para as três opções ficarem iguais.
       "NOVA CAMPANHA": "deixa ele somente no geral. E temos que montar essa tela ainda [...] agora só
       poem o botao la" → o botão aparece só no Geral e ainda NÃO abre nada (`data-nova-ge`, sem
       ouvinte). O formulário antigo (abrirForm / `data-nova`) continua no arquivo, sem botão. */
    var ativos=[];
    if(repsAtivos()) ativos.push(repsRot(repsAtivos()));
    if(!GE() && S.per!=null) ativos.push(S.per==='todo' ? 'Todo o período' : Array.isArray(S.per) ? perRot(S.per) : P.mes);
    /* (par 62) o Diego (11/12/2026): "Quando o filtro ta em hoje, pode aparecer o mes atual tbm" → sem
       período escolhido o botão escreve o mês à vista do mesmo jeito; só não fica azul (`.on` continua
       sendo "há filtro valendo"). O Geral não tem mês: lá, sem filtro, fica só o funil. */
    var rot=ativos.slice();
    if(!GE() && S.per==null && P && P.mes) rot.push(P.mes);
    var filtro='<span class="psv-fw"><button type="button" class="psv-bt psv-fb'+(ativos.length ? ' on' : '')+'" data-filtros'
      +' aria-expanded="'+(S.fAb ? 'true' : 'false')+'" aria-label="Filtros'+(ativos.length ? ': '+attr(ativos.join(', ')) : '')+'" title="Filtros">'
      +'<i class="ti ti-filter" aria-hidden="true"></i>'+(rot.length ? '<span>'+esc(rot.join(' · '))+'</span>' : '')+'</button>'
      /* (par 82) o Diego: "Quero que tire o HOJE de dentro, e quero que crie um X de alguma forma ali, que
         basicamente, seria o HOJE, ou seja, volta pro normal" → o X (`.psv-fz`, o mesmo data-hoje) fica
         na ponta do botão do filtro, só quando há filtro valendo; a caixinha perde o Hoje. */
      +(ativos.length ? '<button type="button" class="psv-fz" data-hoje aria-label="Limpar filtros" title="Limpar filtros (volta ao mês atual)"><i class="ti ti-x" aria-hidden="true"></i></button>' : '')
      +(S.fAb ? '<div class="psv-fp" role="group" aria-label="Filtros">'+rep+(GE() ? '' : mesHTML(P))+'</div>' : '')+'</span>';
    var novaGe=GE() ? '<button type="button" class="psv-bt" data-nova-ge title="Em breve"><i class="ti ti-plus" aria-hidden="true"></i>Nova campanha</button>' : '';
    return novaGe+filtro;
  }

  /* ── NOVA CAMPANHA (par 18) — ver o comentário de CRIADAS, lá em cima ────────────────────── */
  function criada(){
    if(!S.ver) return null;
    var c=CRIADAS.filter(function(x){ return x.id===S.ver; })[0] || null;
    if(!c) S.ver=null;
    return c;
  }
  function mesNome(q){ var m=MESES[q%12]; return m.charAt(0).toUpperCase()+m.slice(1)+' '+Math.floor(q/12); }
  /* os meses em que ainda cabe uma campanha: os 12 depois do último mês com dado, menos os que
     já têm campanha criada (`idEdit` = a que está sendo editada continua podendo ficar no dela) */
  function mesesLivres(idEdit){
    var q0=Math.max.apply(null, fonte().map(function(P){ return quando(P.mes); })), a=[];
    for(var q=q0+1; q<=q0+12; q++){
      var nome=mesNome(q);
      if(!CRIADAS.some(function(c){ return c.mes===nome && c.id!==idEdit; })) a.push(nome);
    }
    return a;
  }
  /* a etiqueta do mês: texto parado enquanto só existe o mês com dado; seletor (as criadas, da
     mais nova para a mais velha, e por último o mês com dado) quando há campanha criada */
  /* (par 48) o FILTRO DE PERÍODO: um <select> com os meses da campanha (Foco ou Atendimento), o
     mais novo em cima, e — no Foco — as campanhas criadas na tela antes deles. Valor "p<mês>"
     = um mês de verdade (`S.per`); "c1"… = uma criada (`S.ver`). Com um mês só e nada criado,
     volta a ser a etiqueta. */
  function mesHTML(P){
    var v={}, qs=[], cur=quando(P.mes), cr=AT() ? [] : CRIADAS;
    fonteToda().forEach(function(x){ var q=quando(x.mes); if(!v[q]){ v[q]=1; qs.push(q); } });
    qs.sort(function(a, b){ return b-a; });
    if(qs.length<2 && !cr.length) return '<span class="psv-chip">'+esc(P.mes)+'</span>';
    var c=AT() ? null : criada();
    var mar=Array.isArray(S.per) ? S.per : null;
    return ddHTML('mes', 'Período', [['todo', 'Todo o período', !c && S.per==='todo']]   // (par 52)
      .concat(cr.slice().sort(function(a, b){ return quando(b.mes)-quando(a.mes); }).map(function(x){ return [x.id, x.mes, c===x]; }))
      .concat(qs.map(function(q){ return ['p'+q, mesNome(q), !c && S.per!=='todo' && (mar ? mar.indexOf(q)>=0 : q===cur)]; })), true, mar ? perRot(mar) : '');
  }
  function formHTML(){
    var N=S.nova, meses=mesesLivres(N.id);
    return '<section class="psv-folha psv-form" aria-labelledby="psv-form-t">'
      +'<h3 class="psv-tit" id="psv-form-t">'+(N.id ? 'Editar campanha de foco' : 'Nova campanha de foco')+'</h3>'
      +'<div class="psv-f-l"><label class="psv-f-r" for="psv-f-mes">Mês</label>'
      +'<select class="psv-in" id="psv-f-mes" data-f-mes>'
      +meses.map(function(m){ return '<option'+(m===N.mes?' selected':'')+'>'+esc(m)+'</option>'; }).join('')
      +'</select></div>'
      +'<div class="psv-f-l"><span class="psv-f-r" id="psv-f-pt">Produtos</span>'
      +'<div class="psv-f-ps" role="group" aria-labelledby="psv-f-pt">'
      +N.prods.map(function(p, i){
        return '<div class="psv-f-p"><input class="psv-in" type="text" data-f-nome="'+i+'" value="'+esc(p)+'"'
          +' placeholder="Nome do produto" aria-label="Produto '+(i+1)+'" maxlength="60" autocomplete="off">'
          +'<span class="psv-f-al"><input class="psv-in" type="number" inputmode="numeric" min="1" max="200" step="1" data-f-alvo="'+i+'" value="'+esc(N.alvos[i]==null ? '' : N.alvos[i])+'" placeholder="Meta" aria-label="Meta da campanha do produto '+(i+1)+', em %"><span aria-hidden="true">%</span></span>'
          +(N.prods.length>1 ? '<button type="button" class="psv-bt psv-engb" data-f-rem="'+i+'" aria-label="Tirar o produto '+(i+1)+'" title="Tirar"><i class="ti ti-x" aria-hidden="true"></i></button>' : '')
          +'</div>';
      }).join('')
      +'<button type="button" class="psv-bt" data-f-add><i class="ti ti-plus" aria-hidden="true"></i>Adicionar produto</button>'
      +'</div></div>'
      +(N.erro ? '<p class="psv-f-erro" role="alert">'+esc(N.erro)+'</p>' : '')
      +'<div class="psv-f-fim"><button type="button" class="psv-bt" data-f-canc>Cancelar</button>'
      +'<button type="button" class="psv-bt psv-bt-p" data-f-ok>'+(N.id ? 'Salvar' : 'Criar campanha')+'</button></div>'
      +'</section>';
  }
  function criadaHTML(c){
    var n=c.prods.length;
    return '<section class="psv-folha psv-nova">'
      +'<div class="psv-nv-cab"><div><h3 class="psv-tit">'+esc(c.mes)+'</h3>'
      +'<div class="psv-sd-s">Campanha de foco · '+n+(n===1 ? ' produto' : ' produtos')+'</div></div>'
      +'<div class="psv-nv-ac">'+(S.exc
        ? '<span class="psv-nv-q">Excluir esta campanha?</span>'
          +'<button type="button" class="psv-bt" data-nv-nao>Não</button>'
          +'<button type="button" class="psv-bt psv-bt-x" data-nv-sim>Excluir</button>'
        : '<button type="button" class="psv-bt" data-nv-ed>Editar</button>'
          +'<button type="button" class="psv-bt" data-nv-exc>Excluir</button>')
      +'</div></div>'
      +'<ul class="psv-nv-ps">'+c.prods.map(function(p, i){ return '<li>'+esc(p)+(c.alvos && c.alvos[i] ? ' <span class="psv-nv-al">meta '+c.alvos[i]+'%</span>' : '')+'</li>'; }).join('')+'</ul>'
      +'<p class="psv-nv-v">Ainda sem metas e sem vendas lançadas.</p>'
      +'</section>';
  }
  function avisar(t){ if(typeof toast==='function') toast(t); }
  function abrirForm(c){
    S.nova=c ? { id:c.id, mes:c.mes, prods:c.prods.slice(), alvos:(c.alvos||[]).slice(), erro:'' }
             : { id:null, mes:mesesLivres(null)[0], prods:[''], alvos:[''], erro:'' };
    S.exc=false;
    redesenhar('[data-f-nome="0"]');
  }
  function salvarForm(){
    var N=S.nova; if(!N) return;
    // (par 39) cada produto leva a sua meta da campanha (%): as duas listas andam juntas
    var pares=N.prods.map(function(p, i){ return [String(p||'').replace(/\s+/g, ' ').trim(), Math.round(+N.alvos[i])]; })
      .filter(function(x){ return x[0]; });
    var nomes=pares.map(function(x){ return x[0]; }), alvos=pares.map(function(x){ return x[1]; });
    var semAlvo=alvos.some(function(a){ return !(a>=1 && a<=200); });
    var visto={}, rep='';
    nomes.forEach(function(x){ var k=x.toLowerCase(); if(visto[k]) rep=x; visto[k]=true; });
    var erro=!nomes.length ? 'Escreva pelo menos um produto.'
      : rep ? '"'+rep+'" está repetido.'
      : semAlvo ? 'Escreva a meta de cada produto, de 1 a 200%.'
      : mesesLivres(N.id).indexOf(N.mes)<0 ? 'Já existe campanha de foco nesse mês.' : '';
    if(erro){ N.erro=erro; redesenhar(!nomes.length || rep ? '[data-f-nome="0"]' : semAlvo ? '[data-f-alvo="'+alvos.findIndex(function(a){ return !(a>=1 && a<=200); })+'"]' : '[data-f-mes]'); return; }
    var c=N.id ? CRIADAS.filter(function(x){ return x.id===N.id; })[0] : null;
    if(c){ c.mes=N.mes; c.prods=nomes; c.alvos=alvos; }
    else { c={ id:'c'+(++SEQ), mes:N.mes, prods:nomes, alvos:alvos }; CRIADAS.push(c); }
    S.ver=c.id; S.nova=null;
    redesenhar('[data-mes]');
    avisar(N.id ? 'Campanha salva' : 'Campanha criada — demonstração: some ao recarregar a página');
  }
  /* CAMPANHA: "Atendimento | Foco", ao lado do título da tela (vai DENTRO do <h2> que o
     hubHead() desenha — é o único jeito de ficar na linha do título sem mexer no index.html). */
  /* ── (par 56) GERAL — Foco e Atendimento juntos, mês a mês ─────────────────────────────────
     O Diego (11/12/2026): "uma terceira opcao, que seria a junção dos dois. Qual o objetivo,
     analisar mes a mes, as duas campanhas. Mas tbm, trazer uma visao novamente, para o
     representante, uma visao geral dele, mes a mes, em cada campanha". Dos 5 mockups escolheu o 1:
     "Pode ser esse mes a mesa, lado a lado, a opcao 01. Porém quero tbm mostrar, o quanto
     deixaram de ganhar."
     Uma LINHA por mês; em cada campanha, a barra das rotas batidas, "N de M rotas" e o que ela
     pagou; no fim, Ganharam e Deixaram de ganhar das duas somadas. Em cima, os três cartões do
     prêmio (os mesmos do Resumo), das duas juntas. O REPRESENTANTE do cabeçalho filtra tudo
     (é a "visão geral dele"); o período não se aplica — a tela é todos os meses. Sai tudo de
     calc() de cada campanha: nada é digitado. Mês sem uma das campanhas mostra "—". */
  function geralDados(){
    var rp=repsAtivos(), q={}, ks=[];
    [['f', POSITIVACOES], ['a', ATEND]].forEach(function(par){
      par[1].forEach(function(P){
        var k=quando(P.mes), o=q[k];
        if(!o){ o=q[k]={ k:k, mes:P.mes, f:null, a:null }; ks.push(k); }
        var c=o[par[0]] || (o[par[0]]={ bat:0, met:0, gan:0, jog:0, prods:[], fim:true });
        if(c.prods.indexOf(P.produto)<0) c.prods.push(P.produto);
        if(!encerrouMes(P)) c.fim=false;
        calc(P).reps.forEach(function(r){
          if(rp && rp.indexOf(r.nome)<0) return;
          c.bat+=r.batidas; c.met+=r.metas; c.gan+=r.ganho; c.jog+=r.jogo;
        });
      });
    });
    ks.sort(function(a, b){ return a-b; });
    return ks.map(function(k){ return q[k]; });
  }
  function geralHTML(){
    var D=geralDados(), rps=repsAtivos(), rp=rps ? repsRot(rps) : null;
    var T={ bat:0, met:0, gan:0, jog:0 }, fim=true;
    D.forEach(function(o){ ['f','a'].forEach(function(c){ var x=o[c]; if(!x) return;
      T.bat+=x.bat; T.met+=x.met; T.gan+=x.gan; T.jog+=x.jog; if(!x.fim) fim=false; }); });
    var perdT=fim ? 'Deixaram de ganhar' : 'Ainda em jogo';
    if(rps && rps.length===1) perdT=fim ? 'Deixou de ganhar' : 'Ainda em jogo';
    var pc=T.jog>0 ? Math.round(T.gan/T.jog*100) : 0;
    var h='<section class="psv-folha psv-pr psv-pr-ge" aria-label="Prêmio das duas campanhas'+(rp ? ' · '+attr(rp) : '')+'"><div class="psv-r-cab"><h3 class="psv-tit">Prêmio das duas campanhas'+(rp ? ' · '+esc(rp) : '')+'</h3>'
      +'<span class="psv-sd-s">Foco e Atendimento, '+D.length+' meses</span></div>'
      +'<div class="psv-pr-cs c3">'
        +'<div class="psv-pr-c"><span class="psv-pr-l psv-rot-i">'+(fim ? 'Estava em jogo' : 'Total em jogo')+infoBoxHTML('ge-jg', [   // (par 80)
            ['De onde vem', 'O prêmio possível do Foco e do Atendimento somados, em '+D.length+' meses.'],
            ['Para que serve', 'Ver o tamanho do prêmio oferecido.']])+'</span><span class="psv-pr-v">'+rs0(T.jog)+'</span>'
          +'<span class="psv-pr-m" role="img" aria-label="'+pc+'% do prêmio possível foi ganho"><i style="width:'+pc+'%"></i></span>'
          +'<span class="psv-pr-s"><b>'+pc+'%</b> do prêmio possível foi ganho</span></div>'
        +'<div class="psv-pr-c g"><span class="psv-pr-l psv-rot-i">'+(rps && rps.length===1 ? 'Ganhou' : 'Ganharam')+infoBoxHTML('ge-gn', [
            ['De onde vem', 'O que foi ganho nas rotas batidas, nas duas campanhas.'],
            ['Para que serve', 'Ver quanto do prêmio virou pagamento.']])+'</span><span class="psv-pr-v">'+rs0(T.gan)+'</span>'
          +'<span class="psv-pr-s"><b>'+T.bat+'</b> de '+T.met+' rotas batidas</span></div>'
        +'<div class="psv-pr-c p"><span class="psv-pr-l psv-rot-i">'+perdT+infoBoxHTML('ge-dx', [
            ['De onde vem', 'O que estava em jogo menos o que foi ganho.'],
            ['Para que serve', 'Ver quanto do prêmio ficou na mesa.']])+'</span><span class="psv-pr-v">'+rs0(T.jog-T.gan)+'</span>'
          +'<span class="psv-pr-s"><b>'+(T.met-T.bat)+'</b> '+(fim ? 'rotas com meta não batida' : 'rotas ainda sem a meta batida')+'</span></div>'
      +'</div></section>';
    /* (par 58) os MESES EM COLUNAS — o par 56 era uma linha por mês com duas barras compridas; o
       Diego: "Esse ta feio", e dos 5 acabamentos escolheu o 5, "Meses em colunas". Cada mês é
       uma coluna com duas barras de pé (Foco e Atendimento: % das rotas batidas, na mesma
       escala) e, embaixo, uma tabelinha com as linhas nomeadas à esquerda: rotas de cada
       campanha, Ganharam e Deixaram de ganhar. As linhas nomeadas fazem a vez da legenda. */
    var pcs=[]; D.forEach(function(o){ ['f','a'].forEach(function(c){ var x=o[c]; if(x && x.met>0) pcs.push(x.bat/x.met*100); }); });
    var teto=Math.max(50, Math.ceil(Math.max.apply(null, [0].concat(pcs))/25)*25);
    var barra=function(x, cls, nome, mes){
      if(!x || !(x.met>0)) return '<span class="psv-gc-b vz" title="'+attr(mes+' · '+nome+': sem campanha'+(rp ? ' para '+rp : ''))+'"><b>—</b></span>';
      var p=Math.round(x.bat/x.met*100);
      return '<span class="psv-gc-b" title="'+attr(mes+' · '+nome+(nome==='Foco' ? ' ('+eLista(x.prods)+')' : '')
          +'\nRotas batidas: '+x.bat+' de '+x.met+' ('+p+'%)\nGanho: '+rs0(x.gan)+'\n'+(x.fim ? 'Deixou de ganhar' : 'Ainda em jogo')+': '+rs0(x.jog-x.gan))+'">'
        +'<b>'+p+'%</b><i class="'+cls+'" style="height:'+Math.max(1.5, Math.min(p/teto*100, 100)).toFixed(1)+'%"></i></span>';
    };
    var rot=function(x){ return (x && x.met>0) ? '<b>'+x.bat+'</b> de '+x.met : '—'; };
    var lin=function(rotulo, cls, f){
      return '<div class="psv-gc-r'+(cls ? ' '+cls : '')+'"><div class="psv-gc-n">'+rotulo+'</div>'+D.map(function(o){ return '<div>'+f(o)+'</div>'; }).join('')+'</div>';
    };
    var soma2=function(o, k){ return (o.f ? o.f[k] : 0)+(o.a ? o.a[k] : 0); };
    h+='<section class="psv-folha psv-ge"><div class="psv-r-cab"><h3 class="psv-tit psv-rot-i">Mês a mês'+infoBoxHTML('ge-mm', [
        ['De onde vem', 'Cada coluna é um mês; as barras são o % das rotas batidas no Foco e no Atendimento.'],
        ['Para que serve', 'Comparar as duas campanhas, mês a mês.']])+'</h3>'
      +'<span class="psv-sd-s">% das rotas batidas em cada campanha</span></div>'
      +'<div class="psv-rolo"><div class="psv-gc" style="--psv-gn:'+D.length+'">'
      +'<div class="psv-gc-r g"><div class="psv-gc-n"></div>'+D.map(function(o){
          return '<div class="psv-gc-p">'+barra(o.a, 'a', 'Atendimento', o.mes)+barra(o.f, 'f', 'Foco', o.mes)+   // (par 71) "Nas barras, traga primeiro atendimento e dai foco"
            '</div>';
        }).join('')+'</div>'
      +lin('', 'm', function(o){ return '<b>'+esc(String(o.mes).split(' ')[0])+'</b>'+(o.f ? '<span title="'+attr(eLista(o.f.prods))+'">'+esc(eLista(o.f.prods))+'</span>' : '<span>&nbsp;</span>'); })
      +lin('<i class="psv-gc-q a" aria-hidden="true"></i>Atendimento · rotas batidas', '', function(o){ return rot(o.a); })
      +lin('<i class="psv-gc-q f" aria-hidden="true"></i>Foco · rotas batidas', '', function(o){ return rot(o.f); })
      +lin(rp ? 'Ganhou' : 'Ganharam', 'v vg', function(o){ return rs0(soma2(o, 'gan')); })
      +lin(perdT, 'v p', function(o){ return rs0(soma2(o, 'jog')-soma2(o, 'gan')); })
      // (par 65) o Diego (11/12/2026): "Coloca mais uma linha abaixo, no final, da soma de ganharam e
      // deixaram de ganhar" = o prêmio que estava em jogo no mês
      +lin('Em jogo', 'v t', function(o){ return rs0(soma2(o, 'jog')); })
      +'</div></div></section>';
    return h;
  }
  function campHTML(){
    return '<span class="psv-seg psv-camp" role="group" aria-label="Tipo de campanha">'
      +CAMP.map(function(x){
        return '<button type="button" class="psv-seg-b" data-camp="'+x[0]+'" aria-pressed="'+(x[0]===S.camp?'true':'false')+'">'+x[1]+'</button>';
      }).join('')+'</span>';
  }
  /* O MÊS ATUAL e os ITENS dele. Uma campanha de foco pode ter mais de um produto no mesmo mês
     ("podem ser mais que um produto naquele mes"): cada produto é uma entrada de POSITIVACOES.
       · doMes(lista) → as entradas do mês mais recente;
       · juntar(L) → "Todos": uma positivação só, somando os kg (meta, vendido) e a bonificação
         de cada pessoa em cada rota. As caixas só aparecem se todos os itens tiverem o mesmo
         kg por caixa (senão a conta de caixas não fecha, e a tela mostra só os kg).
         As rotas de "Todos" são a UNIÃO das rotas dos itens, em ordem de número (par 19).
         Até o par 18 valiam só as do primeiro item: se o segundo produto tivesse uma rota
         que o primeiro não tinha, ela sumia da soma sem aviso. As datas de cada rota vêm do
         primeiro item que a tem.
     (par 23) Desde que o mês tem dois grupos de verdade, "Todos" existe SÓ na aba
     Representantes (onde ele pediu); o Resumo e a aba SKUs mostram um grupo por vez — ver o
     item b do par 23, no topo, e o desenhar().
     ⚠️ Somar os kg é escolha minha. Em "Todos" a rota conta como batida quando os kg SOMADOS
        dos grupos passam da meta SOMADA — a tela trata a campanha como uma cesta só. Não é a
        conta da bonificação, que é por grupo. Se a bonificação faltar em algum grupo, "Todos"
        fica sem ela (linhas com `null`). */
  /* (par 84) `S.per` = null | 'todo' | mês | [meses] (dois ou mais). Vários meses = o Todo o período
     só com eles (periodo() da lista recortada), com o nome "Out + Nov 2026". */
  function perRot(a){
    var ms=a.slice().sort(function(x, y){ return x-y; });
    var anos=ms.map(function(q){ return Math.floor(q/12); }), um=anos.every(function(y){ return y===anos[0]; });
    return ms.map(function(q){ var n=mesNome(q); return um ? n.split(' ')[0].slice(0, 3) : n.slice(0, 3)+'/'+String(Math.floor(q/12)).slice(2); }).join(' + ')+(um ? ' '+anos[0] : '');
  }
  function doMes(lista){
    if(Array.isArray(S.per)){
      var sub=lista.filter(function(P){ return S.per.indexOf(quando(P.mes))>=0; }), mq={};
      sub.forEach(function(P){ mq[quando(P.mes)]=1; });
      if(Object.keys(mq).length>1){ var pp=periodo(sub); pp.mes=pp.produto=perRot(S.per); return [pp]; }
      if(sub.length) return sub;
    }
    if(S.per==='todo' && lista.length) return [periodo(lista)];   // (par 52)
    var q=Math.max.apply(null, lista.map(function(P){ return quando(P.mes); }));
    // (par 48) o PERÍODO escolhido no cabeçalho (`S.per`), se esta lista tem esse mês
    if(S.per!=null && lista.some(function(P){ return quando(P.mes)===S.per; })) q=S.per;
    return lista.filter(function(P){ return quando(P.mes)===q; });
  }
  /* (par 52) TODO O PERÍODO — o Diego (11/12/2026): "Pode ter filtro de todo o periodo tbm".
     Um grupo só, em que cada MÊS faz o papel de uma rota: "Julho · Alfajor e Pipoca" com o
     vendido e a meta do mês (os produtos do mês somados, como o "Todos" de um mês). O que
     é de ROTA — quantas bateram, quanto ganharam, quanto havia em jogo — NÃO sai da soma do
     mês: vem pronto de calc() de cada campanha de verdade (`_x`, por pessoa e por mês), e
     calc() usa isso quando existe. Os quadrinhos de cada mês (lista e Valores) marcam a meta
     DO MÊS. `_fim` = o mês já encerrou (encerrou()). */
  function periodo(lista){
    var q={}, ks=[];
    lista.forEach(function(P){ var k=quando(P.mes); if(!q[k]){ q[k]=[]; ks.push(k); } q[k].push(P); });
    ks.sort(function(a, b){ return a-b; });
    var n=ks.length, idx={}, reps=[], X={}, fim=[], rotas=[], sems=[];
    var zeros=function(){ var a=[]; for(var i=0;i<n;i++) a.push(0); return a; };
    ks.forEach(function(k, i){
      var L=q[k], nr=Math.max.apply(null, L.map(function(P){ return P.semanas.length; }));
      rotas.push(String(L[0].mes).split(' ')[0]);
      sems.push(AT() ? nr+' rotas' : eLista(L.map(function(P){ return P.produto; })));
      fim.push(L.every(encerrouMes));
      L.forEach(function(P){
        calc(P).reps.forEach(function(c){
          var r=idx[c.nome];
          if(!r){ r=idx[c.nome]=[c.nome, zeros(), zeros(), null]; reps.push(r);
                  X[c.nome]={ met:zeros(), bat:zeros(), gan:zeros(), jog:zeros() }; }
          var x=X[c.nome];
          r[1][i]+=c.meta; r[2][i]+=c.vend;
          x.met[i]+=c.metas; x.bat[i]+=c.batidas; x.gan[i]+=c.ganho; x.jog[i]+=c.jogo;
        });
      });
    });
    var cx=lista.every(function(P){ return P.kgPorCaixa===lista[0].kgPorCaixa; }) ? lista[0].kgPorCaixa : 0;
    var alvos=lista.map(function(P){ return +P.alvo||0; }).filter(Boolean);
    return { produto:'Todo o período', mes:'Todo o período', periodo:true, atend:lista[0].atend,
      premio:lista[0].premio, meio:lista.some(function(P){ return P.meio && P.meio.length; }) ? ['—'] : null,
      kgPorCaixa:cx, alvo:alvos.length ? Math.round(soma(alvos)/alvos.length) : null,
      semanas:sems, rotas:rotas, reps:reps, _x:X, _fim:fim };
  }
  /* `naOrdemDada` = não reordenar as rotas pelo número (só o `Pcal` da simulação pede: lá a
     ordem é a do calendário, e tem de continuar sendo) */
  function juntar(L, naOrdemDada){
    if(L.length===1) return L[0];
    var base=L[0], rotas=[], datas=[], idx={}, reps=[];
    L.forEach(function(P){
      P.rotas.forEach(function(rot, i){
        if(rotas.indexOf(rot)<0){ rotas.push(rot); datas.push(P.semanas[i]); }
      });
    });
    // "Rota 2" antes de "Rota 10"; nome sem número fica no fim, na ordem em que apareceu
    var num=function(s){ var n=parseInt(String(s).replace(/\D+/g, ''), 10); return isNaN(n) ? 1e9 : n; };
    var ord=rotas.map(function(r, i){ return i; });
    if(!naOrdemDada) ord.sort(function(a, b){ return (num(rotas[a])-num(rotas[b])) || (a-b); });
    rotas=ord.map(function(i){ return rotas[i]; });
    datas=ord.map(function(i){ return datas[i]; });
    var T=rotas.length;
    var zeros=function(){ var a=[]; for(var i=0;i<T;i++) a.push(0); return a; };
    var temBon=L.every(function(P){ return P.reps.every(function(d){ return !!d[3]; }); });
    L.forEach(function(P){
      P.reps.forEach(function(d){
        var r=idx[d[0]];
        if(!r){ r=idx[d[0]]=[d[0], zeros(), zeros(), zeros()]; reps.push(r); }
        P.rotas.forEach(function(rot, i){
          var k=rotas.indexOf(rot);
          r[1][k]+=(+d[1][i]||0); r[2][k]+=(+d[2][i]||0); r[3][k]+=(d[3] ? (+d[3][i]||0) : 0);
        });
      });
    });
    if(!temBon) reps.forEach(function(r){ r[3]=null; });
    var mesmaCx=L.every(function(P){ return P.kgPorCaixa===base.kgPorCaixa; });
    // (par 39) a meta da campanha em "Todos": a mesma, se todos os produtos tiverem a mesma; senão, a média
    var alvos=L.map(function(P){ return +P.alvo||0; }).filter(Boolean);
    var alvo=alvos.length===L.length ? Math.round(alvos.reduce(function(a, b){ return a+b; }, 0)/alvos.length) : null;
    return { produto:'Todos', mes:base.mes, kgPorCaixa:mesmaCx ? base.kgPorCaixa : 0, alvo:alvo,
      semanas:datas, rotas:rotas, reps:reps };
  }
  /* o GRUPO na tela (era "o item"): um botão por grupo do mês e, só na aba Representantes
     (`comTodos`), "Todos" na frente. Em Representantes aparece SEMPRE, mesmo com um grupo só
     (ele pediu o filtro e precisa ver que existe); no Resumo e na aba SKUs, só quando o mês tem
     dois grupos ou mais. `sel` = quem está escolhido ('todos' ou o nome do grupo).
     O botão guarda a POSIÇÃO (0 = Todos · 1 = o primeiro grupo…), e não o nome — por isso
     "Batata" e "Massa" têm o mesmo número nas três abas. */
  function itemHTML(L, comTodos, sel){
    var ops=L.map(function(P, i){ return [i+1, P.produto, P.produto]; });
    if(comTodos) ops.unshift([0, 'todos', 'Todos']);
    return '<div class="psv-seg" role="group" aria-label="Grupo da campanha">'
      +ops.map(function(x){
        return '<button type="button" class="psv-seg-b" data-item="'+x[0]+'" aria-pressed="'+(x[1]===sel?'true':'false')+'">'+esc(x[2])+'</button>';
      }).join('')+'</div>';
  }

  /* ── HISTÓRICO: como cada representante vem se saindo de uma positivação para a outra ─────
     Uma COLUNA por positivação (mês + produto), em ordem de calendário. Um mês pode ter mais
     de um produto: as colunas dele ficam juntas, embaixo do mesmo rótulo de mês.
     Duas contagens, escolhidas na hora (S.hist):
       'mes' — a célula traz o % da meta do MÊS; cheia e com ✓ = bateu. "Bateu N de M" conta
               em quantas positivações a pessoa bateu a meta do mês;
       'sem' — a célula traz um quadrado por ROTA (os mesmos da lista); "Bateu N de M" conta
               metas de rota (só as rotas em que a pessoa tinha meta). Só aqui aparece a
               TENDÊNCIA: metas de rota batidas na metade mais recente das campanhas menos as
               da metade anterior — +2 ou mais = subindo · −2 ou menos = caindo · no meio =
               estável. Com uma campanha só não há o que comparar e a coluna não aparece.
               (par 19) A conta usa só as campanhas de que a pessoa PARTICIPOU: a média de
               metas batidas por campanha em cada metade, vezes o tamanho da metade — para
               quem participou de todas dá o mesmo número de antes. Quem ficou fora de uma
               metade inteira fica com "—" (antes a ausência contava como zero, e a pessoa
               aparecia "caindo" sem ter caído).
     Quem não participou de uma campanha — ou não tinha meta nenhuma nela — fica com "—", e
     ela não entra no "de M" dele.
     As colunas de verdade saem de POSITIVACOES (mesmas contas da tela: calc(), bateu(), pct()).
     As do exemplo (🎭) só entram com `S.ex` ligado — ver EX_POS, lá em cima.
     (O seletor "Por produto | Por mês" do par 13 saiu no 14: "tire fora o Por mes, nao vai ter
     mais, vai ficar somente por produto". A conta da média dos produtos — unificar() — foi
     junto; está no hub-positivacao13.js.)
     Cada coluna leva também `sd` = os três números da SAÚDE daquela campanha (saudeNums()):
     é o que a aba Gráficos desenha — ver graficoHTML(). */
  function quando(mes){
    var a=/(\d{4})/.exec(mes||''), m=MESES.indexOf(String(mes||'').split(' ')[0].toLowerCase());
    return (a ? +a[1]*12 : 0)+(m>=0 ? m : 0);
  }
  function curto(mes){ return (mes==='Todo o período' || / \+ /.test(String(mes))) ? String(mes).toLowerCase() : String(mes||'').split(' ')[0].slice(0, 3); }
  function exemploLigado(){ return EX_OK && S.ex && !AT(); }
  /* `sem` de cada célula: uma entrada por rota — true = bateu · false = não bateu · null = a
     pessoa não tinha meta naquela rota (não conta). comMetaN() = quantas contam. */
  function comMetaN(sem){ return sem.filter(function(x){ return x!=null; }).length; }
  function historico(){
    var cols=fonte().map(function(P){
      var C=calc(P), por={}, nomes=[];
      C.reps.forEach(function(r){
        if(!temMeta(r.meta)) return;   // sem meta nenhuma nesta campanha: como quem não participou
        por[r.nome]={ p:pctNum(r.vend, r.meta), ok:bateu(r.vend, r.meta),
          sem:r.m.map(function(m, i){ return temMeta(m) ? bateu(r.v[i], m) : null; }) };
        nomes.push(r.nome);
      });
      var kc=+P.kgPorCaixa||0;
      var gl=C.reps.map(function(r){ return { nome:r.nome, frac:r.frac, vend:r.vend, hits:r.batidas, metas:r.metas, cx:kc>0 ? r.vend/kc : null }; });
      return { mes:P.mes, produto:P.produto, ex:false, por:por, sd:saudeDe(C), nomes:nomes, gl:gl };
    });
    if(exemploLigado()){
      EX_POS.forEach(function(x, j){
        var por={}, nomes=[], L=[];
        Object.keys(EX_REPS).forEach(function(nome){
          var d=EX_REPS[nome][j];
          if(!d) return;
          var sem=d[1].split('').map(function(c){ return c==='1'; });
          por[nome]={ p:d[0], ok:d[0]>=100, sem:sem };
          nomes.push(nome);
          // para a saúde do exemplo: o kg vendido sai do peso inventado × o % do mês
          L.push({ nome:nome, cx:null, frac:d[0]/100, vend:(EX_PESO[nome]||400)*d[0]/100, hits:sem.filter(Boolean).length, metas:sem.length });
        });
        cols.push({ mes:x[0], produto:x[1], ex:true, por:por, sd:saudeNums(L), nomes:nomes, gl:L });
      });
    }
    // ordem de calendário; dentro do mesmo mês vale a ordem em que foram escritas
    cols=cols.map(function(c, i){ return { c:c, i:i }; })
      .sort(function(a, b){ return (quando(a.c.mes)-quando(b.c.mes))||(a.i-b.i); })
      .map(function(x){ return x.c; });
    var vistos={}, nomes=[];
    cols.slice().reverse().forEach(function(c){
      c.nomes.forEach(function(nm){ if(!vistos[nm]){ vistos[nm]=1; nomes.push(nm); } });
    });
    var nc=cols.length, h=Math.floor(nc/2);
    var hits=function(a){ return soma(a.map(function(x){ return x.sem.filter(Boolean).length; })); };
    return { cols:cols, reps:nomes.map(function(nm){
      var cel=cols.map(function(c){ return c.por[nm]||null; }), part=cel.filter(Boolean);
      // a tendência: só as campanhas de que a pessoa participou, em cada metade
      var nova=cel.slice(nc-h).filter(Boolean), velha=cel.slice(nc-2*h, nc-h).filter(Boolean);
      return { nome:nm, cel:cel, n:part.length,
        mesOk:part.filter(function(x){ return x.ok; }).length,
        semN:hits(part), semT:soma(part.map(function(x){ return comMetaN(x.sem); })),
        media:part.length ? soma(part.map(function(x){ return x.p; }))/part.length : 0,
        d:(h>=1 && nova.length && velha.length) ? (hits(nova)/nova.length-hits(velha)/velha.length)*h : null,
        // (par 40) a tendência do "Meta do mês": a média do % do mês, metade recente − metade anterior (em pontos)
        dm:(h>=1 && nova.length && velha.length) ? soma(nova.map(function(x){ return x.p; }))/nova.length-soma(velha.map(function(x){ return x.p; }))/velha.length : null };
    }) };
  }
  /* os meses, um rótulo por cima de todas as colunas (produtos) daquele mês — a grade e os
     gráficos usam o mesmo agrupamento */
  function gruposDe(cols){
    var grupos=[];
    cols.forEach(function(c){
      var g=grupos[grupos.length-1];
      if(g && g.mes===c.mes) g.n++; else grupos.push({ mes:c.mes, n:1 });
    });
    return grupos;
  }
  /* O GRÁFICO DA SAÚDE, campanha a campanha — a aba GRÁFICOS (par 15). Nasceu no par 14, em
     cima da grade do Histórico, com os três lado a lado ("poderiamos trazer um gráfico desses
     03 indicadores tbm ... mes a mes como estamos indo"). No 15 o Diego pediu três coisas:
     "traz em outra aba, ao lado de histórico"; "nao quero que apareca os 03 gráficos de uma
     vez, coloca como filtros ... com o nome dos 03 gráficos"; e "cada mes, com o % junto".
       · UM gráfico por vez, o que estiver escolhido em `S.graf` (o seletor fica na barra das
         abas — ctlGrafHTML()). São três porque os três são % mas medem coisas diferentes, e
         na Dependência menos é melhor: numa linha só, juntos, não se leriam.
       · um PONTO por coluna do histórico (mês + produto), na mesma ordem da grade; mês com
         dois produtos tem dois pontos em cima do mesmo rótulo de mês. Embaixo de cada ponto
         vai o produto;
       · TODO ponto leva o número escrito (pedido dele), em cima do ponto — ou embaixo, quando
         o ponto é um vale da linha; o valor também está na dica do mouse e no texto para
         leitor de tela. ⚠️ Com muitas campanhas num corpo estreito os números
         vão se encostar (cada um pede uns 40px): quando o histórico de verdade crescer, o
         caminho é mostrar só as últimas N campanhas;
       · a escala vai de 0 a 100% (sobe de 25 em 25 se algum valor passar disso);
       · ponto cheio = dado de verdade · ponto vazado = mês do exemplo (🎭). A forma muda, não
         só a cor.
     Com um mês só (hoje, sem o exemplo) o gráfico tem um ponto por grupo e nenhuma linha: a
     linha só liga meses diferentes (par 23).
     A linha é um <svg> esticado (preserveAspectRatio="none"); os pontos e os números são HTML
     por cima, para não esticarem junto.
     EVOL: [chave em `sd`, título, linha de apoio, nome curto do seletor]. */
  /* (par 34) os GRÁFICOS são GERAIS, um ponto por MÊS — o Diego (11/12/2026), vendo um ponto
     da Batata e outro da Massa: "Aqui os indicadores, não serão por produtos, e sim, um geral,
     ou seja, de forma geral, como estamos indo mes a mes".
     Junta as colunas do mesmo mês numa só. A conta é a da Saúde em "Todos" (saudeTodos(), par
     33): acerto = metas de rota de todos os produtos · metade = a média dos % de cada pessoa
     nos produtos · dependência = em caixas quando todo produto do mês tem peso de caixa.
     Cada coluna do histórico leva `gl` = a lista de pessoas [{ nome, frac, vend, hits, metas,
     cx }] de onde isto sai. Mês com um produto só dá o mesmo número de antes. */
  function geralDe(cols){
    var meses=[];
    cols.forEach(function(c){
      var g=meses[meses.length-1];
      if(g && g.mes===c.mes) g.cs.push(c); else meses.push({ mes:c.mes, cs:[c] });
    });
    return meses.map(function(g){
      var comGl=g.cs.filter(function(c){ return c.gl; });
      var emCx=comGl.every(function(c){ return c.gl.every(function(r){ return r.cx!=null; }); });
      var idx={}, L=[];
      comGl.forEach(function(c){
        c.gl.forEach(function(r){
          var o=idx[r.nome];
          if(!o){ o=idx[r.nome]={ vend:0, hits:0, metas:0, fr:[] }; L.push(o); }
          o.vend+=emCx ? r.cx : r.vend; o.hits+=r.hits; o.metas+=r.metas;
          if(r.metas>0) o.fr.push(r.frac);
        });
      });
      L.forEach(function(o){ o.frac=o.fr.length ? soma(o.fr)/o.fr.length : 0; });
      return { mes:g.mes, produto:g.cs.map(function(c){ return c.produto; }).join(' + '),
        ex:g.cs.every(function(c){ return c.ex; }), sd:L.length ? saudeNums(L) : null };
    });
  }
  var EVOL=[ ['a','Acerto de metas','metas de rota batidas','Acerto de metas'],
             ['m','Metade da equipe ficou abaixo de','da meta do mês','Metade da equipe'],
             ['d','Dependência','do vendido veio de 2 representantes','Dependência', -1] ];   // -1 = subir é ruim (par 67)
  /* (par 64) o Diego (11/12/2026): "Coloca os 03 gráficos, um do lado do outro, sem precisar escolher
     entre um deles." graficosHTML() desenha os três (EVOL) numa grade `.psv-evs`; o seletor saiu de
     ctlGrafHTML(). graficoHTML(H, g) = um deles; a legenda do exemplo vai só no primeiro. */
  function graficosHTML(H){
    return '<div class="psv-evs">'+EVOL.map(function(x){ return graficoHTML(H, x[0]); }).join('')+'</div>';
  }
  function graficoHTML(H, g){
    var cols=geralDe(H.cols), n=cols.length, ex=exemploLigado();
    var e=EVOL.filter(function(x){ return x[0]===(g||S.graf); })[0]||EVOL[0];
    var leg=(ex && e===EVOL[0])
      ? '<span class="psv-legs"><span class="psv-leg"><span class="psv-ev-p" aria-hidden="true"></span>dado real</span>'
        +'<span class="psv-leg"><span class="psv-ev-p ex" aria-hidden="true"></span>exemplo (inventado)</span></span>'
      : '';
    var infG=e[0]==='a' ? infoBoxHTML('ev', [   // (par 76)
        ['De onde vem', 'O Acerto de metas, mês a mês.'],
        ['Para que serve', 'Ver a tendência da equipe.']
      ], 'Como ler o gráfico') : '';
    var cab='<div class="psv-r-cab"><div><h3 class="psv-tit'+(infG ? ' psv-rot-i' : '')+'">'+e[1]+infG+'</h3><div class="psv-sd-s">'+e[2]+'</div></div>'+leg+'</div>';
    var vals=cols.map(function(c){ return (c.sd && c.sd[e[0]]!=null) ? c.sd[e[0]] : null; });
    var tem=vals.filter(function(v){ return v!=null; });
    /* (par 67) o Diego (11/12/2026): "De uma vida para os gráficos. estao apagados". Mesmo formato,
       mais acabamento: o número do ÚLTIMO mês grande no cabeçalho, com a variação contra o mês
       anterior (verde = melhorou, vermelho = piorou; na Dependência subir é piorar), área em
       degradê embaixo da linha e o último ponto realçado. */
    var ult=-1, pen=-1;
    vals.forEach(function(v, i){ if(v!=null){ pen=ult; ult=i; } });
    var cab2=cab;
    if(ult>=0){
      var dif=pen>=0 ? vals[ult]-vals[pen] : null, chip='';
      if(dif!=null) chip='<span class="psv-ev-d'+(dif===0 ? '' : (((dif>0)===(e[4]!==-1)) ? ' up' : ' dn'))+'" title="'+attr('contra '+cols[pen].mes)+'">'
        +(dif===0 ? 'igual' : (dif>0 ? '▲ ' : '▼ ')+Math.abs(dif)+' p.p.')+'</span>';
      cab2=cab.replace('</h3>', '</h3><div class="psv-ev-k"><b>'+vals[ult]+'%</b>'+chip+'<span>'+esc(curto(cols[ult].mes))+'</span></div>');
    }
    // nenhuma campanha tem este número (a Dependência pede 3 pessoas e venda): diz isso, em
    // vez de deixar a folha só com o título
    if(!tem.length) return '<section class="psv-folha psv-sd psv-ev">'+cab
      +'<p class="psv-ev-vz">Ainda não há dado para este gráfico.</p></section>';
    var X=function(i){ return (i+0.5)/n*100; };
    var teto=Math.max(100, Math.ceil(Math.max.apply(null, tem)/25)*25);
    var Y=function(v){ return Math.max(0, Math.min(v/teto*100, 100)); };
    /* (par 23) a linha liga um MÊS ao seguinte — é o tempo passando. Dois grupos do MESMO mês
       não se ligam (Batata 34% → Massa 4% em novembro leria como queda, e não é): a linha
       quebra ali e recomeça. `segs` = os pedaços; pedaço de um ponto só não desenha nada. */
    var segs=[[]], mesAnt=null, pontos='', fala=[];
    // o vizinho com valor, para trás (-1) ou para a frente (+1)
    var viz=function(i, d){ for(var j=i+d; j>=0 && j<vals.length; j+=d){ if(vals[j]!=null) return vals[j]; } return null; };
    vals.forEach(function(v, i){
      if(v==null) return;
      var c=cols[i], onde=c.mes;
      if(mesAnt!==null && c.mes===mesAnt) segs.push([]);
      mesAnt=c.mes;
      var linha=segs[segs.length-1];
      // o número vai EM CIMA do ponto; num VALE (a linha chega descendo e não continua
      // descendo) vai embaixo, para a linha não passar por cima dele. Rente ao chão do
      // gráfico fica em cima de qualquer jeito (embaixo bateria na régua dos meses).
      var ant=viz(i, -1), prox=viz(i, 1);
      var baixo=ant!=null && v<ant && (prox==null || v<=prox) && Y(v)>=12;
      linha.push(X(i).toFixed(2)+','+(100-Y(v)).toFixed(2));
      fala.push(onde+' '+v+'%');
      /* (par 82) o Diego: "Quero que as bolinhas mudem de cor, azul se manteve, vermelho se caiu e verde
         se subiu, mas mudar só a cor da bolinha" — contra o mês anterior (o 1º fica azul). */
      var tend=ant==null || v===ant ? '' : (v>ant ? ' su' : ' cai');
      pontos+='<span class="psv-ev-h'+(baixo?' bx':'')+(i===ult?' ul':'')+tend+'" style="left:'+X(i).toFixed(2)+'%;bottom:'+Y(v).toFixed(2)+'%"'
        +' title="'+attr(onde+(ex ? (c.ex?' (exemplo)':' (dado real)') : '')+'\n'+e[1]+': '+v+'%')+'">'
        +'<i class="psv-ev-p'+(c.ex?' ex':'')+'"></i><b>'+v+'%</b></span>';
    });
    // a régua de baixo: os meses (um rótulo por cima de todos os produtos do mês) e os produtos
    var meses='<div class="psv-ev-x" aria-hidden="true">'
      +gruposDe(cols).map(function(g){
        return '<span style="grid-column:span '+g.n+'" title="'+attr(g.mes)+'">'+esc(curto(g.mes))+'</span>';
      }).join('')+'</div>';
    var prods='<div class="psv-ev-x p" aria-hidden="true">'
      // o <em> é quem quebra em duas linhas ou corta com "…", conforme a largura da coluna (CSS)
      +cols.map(function(c){ return '<span title="'+attr(c.produto)+'"><em>'+esc(c.produto)+'</em></span>'; }).join('')+'</div>';
    return '<section class="psv-folha psv-sd psv-ev">'+cab2
      +'<div class="psv-ev-c" style="--psv-en:'+n+'">'
        +'<div class="psv-ev-g" role="img" aria-label="'+attr(e[1]+', campanha a campanha: '+fala.join('; '))+'">'
          +'<span class="psv-ev-y t">'+teto+'%</span>'
          +'<span class="psv-ev-y m">'+String(teto/2).replace('.', ',')+'%</span>'
          +'<span class="psv-ev-y b">0%</span>'
          +(segs.some(function(s){ return s.length>1; })
            ? '<svg class="psv-ev-s" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">'
              +'<defs><linearGradient id="psv-evg-'+e[0]+'" x1="0" y1="0" x2="0" y2="1"><stop offset="0" class="a"/><stop offset="1" class="b"/></linearGradient></defs>'
              +segs.filter(function(s){ return s.length>1; }).map(function(s){
                return '<polygon points="'+s.join(' ')+' '+s[s.length-1].split(',')[0]+',100 '+s[0].split(',')[0]+',100" fill="url(#psv-evg-'+e[0]+')"/>';
              }).join('')
              +segs.filter(function(s){ return s.length>1; }).map(function(s){
                return '<polyline points="'+s.join(' ')+'" fill="none" vector-effect="non-scaling-stroke"/>';
              }).join('')+'</svg>'
            : '')
          +pontos
        +'</div>'+meses
      +'</div></section>';
  }
  // o 3º = a classe que pinta a seta (par 27: caindo vermelha, subindo verde, estável sem cor)
  var TEND={ sobe:['ti-arrow-up-right','subindo','sobe'], cai:['ti-arrow-down-right','caindo','cai'], igual:['ti-arrow-right','estável','igual'] };
  function tendencia(d){ return d>=2 ? TEND.sobe : (d<=-2 ? TEND.cai : TEND.igual); }
  function histHTML(H){
    var sem=S.hist==='sem', nc=H.cols.length, ex=exemploLigado();
    // (par 23) a tendência pede dois MESES: com dois grupos do mesmo mês ela compararia um
    // grupo com o outro, como se fosse o tempo passando
    // (par 40) a tendência vale também em "Meta do mês" — o Diego (11/12/2026): "Coloca a tendencia no
    // mes a mes tbm". Lá ela compara a MÉDIA do % do mês (r.dm): 5 pontos ou mais = subindo / caindo.
    var comTend=gruposDe(H.cols).length>=2;
    var dDe=function(r){ return sem ? r.d : (r.dm==null ? null : r.dm/2.5); };
    var fr=function(a, b){ return b>0 ? a/b : 0; };
    var N=function(r){ return sem ? r.semN : r.mesOk; }, T=function(r){ return sem ? r.semT : r.n; };
    var reps=H.reps.slice().sort(function(a, b){
      return (fr(N(b), T(b))-fr(N(a), T(a))) || (N(b)-N(a)) || (sem ? (b.d||0)-(a.d||0) : b.media-a.media);
    });
    var bat=soma(reps.map(N)), tot=soma(reps.map(T));
    var maxSem=Math.max.apply(null, [4].concat(H.cols.map(function(c){
      return Math.max.apply(null, [0].concat(Object.keys(c.por).map(function(k){ return c.por[k].sem.length; })));
    })));
    // largura de cada campanha: 84px para o "✓ 145%"; por semana, o que os quadrados pedem
    // (14px cada + 3 de vão), com 72 de mínimo
    var cw=sem ? Math.max(72, maxSem*17+4) : 84;
    // o rótulo do mês, uma vez só, por cima das colunas (produtos) daquele mês
    var grupos=gruposDe(H.cols);
    // (par 52) um mês sim, outro não, as colunas ganham um fundo leve (.alt) — o Diego: "Entre os
    // meses, teria que dar uma respiro na visualização"
    var alt=[]; grupos.forEach(function(g, gi){ for(var k=0; k<g.n; k++) alt.push(gi%2===1); });
    var h='<div class="psv-h-l psv-h-gr" aria-hidden="true"><div></div>'
      +grupos.map(function(g, gi){ return '<div class="psv-h-mes'+(gi%2 ? ' alt' : '')+'" style="grid-column:span '+g.n+'" title="'+attr(g.mes)+'">'+esc(curto(g.mes))+'</div>'; }).join('')
      +'<div style="grid-column:span '+(comTend?4:3)+'"></div></div>';
    h+='<div class="psv-h-l psv-h-cab" role="row"><div class="psv-h-ch" role="columnheader">Representante</div>'
      +H.cols.map(function(c, j){
        return '<div class="psv-h-col'+(alt[j] ? ' alt' : '')+'" role="columnheader" aria-label="'+attr(c.mes+', '+c.produto+(ex ? (c.ex?', exemplo':', dado real') : ''))+'"'
          +' title="'+attr(c.mes+' · '+c.produto)+'">'
          +'<span>'+esc(c.produto)+'</span>'+(ex ? '<em>'+(c.ex?'exemplo':'dado real')+'</em>' : '')+'</div>';
      }).join('')
      +'<div class="psv-h-ch r" role="columnheader">Bateu</div>'
      +'<div class="psv-h-ch" role="columnheader" style="grid-column:span 2">Acerto</div>'
      +(comTend ? '<div class="psv-h-ch" role="columnheader" title="'+attr((sem ? 'Metas de rota batidas' : 'Média do % da meta do mês')+' nas '+Math.floor(nc/2)+' campanhas mais recentes contra as '+Math.floor(nc/2)+' anteriores\n(só as campanhas de que a pessoa participou)')+'">Tendência</div>' : '')
      +'</div>';
    reps.forEach(function(r){
      var p=Math.round(fr(N(r), T(r))*100);
      h+='<div class="psv-h-l" role="row"><div class="psv-h-n" role="rowheader">'+esc(r.nome)+'</div>'
        +r.cel.map(function(x, j){
          var c=H.cols[j], onde=r.nome+' · '+c.mes+' · '+c.produto;
          if(!x) return '<div class="psv-hc vz'+(alt[j] ? ' alt' : '')+'" role="cell" title="'+attr(onde+': não participou')+'">—</div>';
          if(sem){
            var k=x.sem.filter(Boolean).length, de=comMetaN(x.sem);
            return '<div class="psv-hs'+(alt[j] ? ' alt' : '')+'" role="cell" title="'+attr(onde+': '+k+' de '+de+' rotas batidas')+'">'
              +'<span class="psv-ws" role="img" aria-label="'+k+' de '+de+' rotas batidas">'
              +x.sem.map(function(ok){ return wHTML(ok); }).join('')
              +'</span></div>';
          }
          return '<div class="psv-hc'+(x.ok?' ok':'')+(alt[j] ? ' alt' : '')+'" role="cell" title="'+attr(onde+': '+x.p+'% da meta do mês'+(x.ok?' (bateu)':''))+'">'
            +(x.ok?CHECK('Bateu a meta'):'')+x.p+'%</div>';
        }).join('')
        +'<div class="psv-h-k" role="cell"><b>'+N(r)+'</b> de '+T(r)+'</div>'
        +'<div class="psv-h-b" aria-hidden="true"><i style="width:'+(fr(N(r), T(r))*100).toFixed(1)+'%"></i></div>'
        +'<div class="psv-h-p" role="cell">'+p+'%</div>'
        // sem tendência (ficou fora de uma das metades): um traço, não "estável"
        +(comTend ? (dDe(r)==null
            ? '<div class="psv-h-t vz" role="cell" title="'+attr(r.nome+': não dá para comparar — ficou fora de uma das metades')+'">—</div>'
            : (function(t){ return '<div class="psv-h-t '+t[2]+'" role="cell"><span class="psv-h-tp"><i class="ti '+t[0]+'" aria-hidden="true"></i>'+t[1]+'</span></div>'; })(tendencia(dDe(r)))) : '')
        +'</div>';
    });
    h+='<div class="psv-h-l psv-h-pe" role="row"><div class="psv-h-n" role="rowheader">'+(sem?'Metas batidas':'Bateram a meta')+'</div>'
      +H.cols.map(function(c, j){
        var ks=Object.keys(c.por);
        var a=sem ? soma(ks.map(function(k){ return c.por[k].sem.filter(Boolean).length; })) : ks.filter(function(k){ return c.por[k].ok; }).length;
        var b=sem ? soma(ks.map(function(k){ return comMetaN(c.por[k].sem); })) : ks.length;
        return '<div class="psv-h-k c'+(alt[j] ? ' alt' : '')+'" role="cell"><b>'+a+'</b> de '+b+'</div>';
      }).join('')
      +'<div class="psv-h-k" role="cell"><b>'+bat+'</b> de '+tot+'</div><div aria-hidden="true"></div>'
      +'<div class="psv-h-p" role="cell">'+Math.round(fr(bat, tot)*100)+'%</div>'
      +(comTend ? '<div aria-hidden="true"></div>' : '')+'</div>';
    var leg=sem
      ? '<span class="psv-leg"><span class="psv-w ok" aria-hidden="true"><i class="ti ti-check"></i></span>rota com a meta batida</span>'
        +'<span class="psv-leg"><span class="psv-w" aria-hidden="true"></span>rota sem bater</span>'
        // a terceira marca só entra na legenda quando existe na grade
        +(H.cols.some(function(c){ return Object.keys(c.por).some(function(k){ return c.por[k].sem.indexOf(null)>=0; }); })
          ? '<span class="psv-leg">'+wHTML(null).replace('<span ', '<span aria-hidden="true" ')+'rota sem meta</span>' : '')
      : '<span class="psv-leg"><span class="psv-h-sw ok" aria-hidden="true"></span>bateu a meta do mês</span>'
        +'<span class="psv-leg"><span class="psv-h-sw" aria-hidden="true"></span>não bateu · o número é o % da meta</span>';
    var exs=H.cols.filter(function(c){ return c.ex; });
    var nomeMes=function(c){ return String(c.mes).split(' ')[0]; };
    var nota=(ex && exs.length)
      ? '<p class="psv-h-nota"><b>Exemplo:</b> '+esc(exs.length>1 && nomeMes(exs[0])!==nomeMes(exs[exs.length-1])
            ? nomeMes(exs[0])+' a '+nomeMes(exs[exs.length-1]).toLowerCase()+' são inventados'
            : nomeMes(exs[0])+' é inventado')+', só para mostrar o desenho. O dado de verdade é o que está marcado "dado real".</p>'
      : '';
    // (os gráficos da saúde, que no par 14 vinham em cima da grade, têm aba própria desde o 15)
    return '<section class="psv-folha psv-hist">'
      +'<div class="psv-r-cab"><h3 class="psv-tit psv-rot-i">'+(sem?'Metas de rota batidas em cada campanha':'Quem bateu a meta em cada campanha')+infoBoxHTML('hist', [   // (par 80)
        ['De onde vem', 'Cada linha é um representante; cada marca, uma rota. ✓ = bateu a meta da rota.'],
        ['Para que serve', 'Ver quem bate a meta com frequência, campanha após campanha.']])+'</h3>'
        +'<span class="psv-h-tot"><b>'+bat+' de '+tot+'</b> '+(sem?'metas de rota batidas':(tot===1?'meta do mês batida':'metas do mês batidas'))
        +' · acerto da equipe <b>'+Math.round(fr(bat, tot)*100)+'%</b></span></div>'
      +nota
      +'<div class="psv-rolo"><div class="psv-h'+(sem?' sem':'')+(comTend?' tend':'')+'" role="table" aria-label="Histórico por representante"'
        +' style="--psv-nc:'+nc+';--psv-cw:'+cw+'px">'+h+'</div></div>'
      +'<div class="psv-legs psv-h-leg">'+leg+'</div></section>';
  }

  /* ── SKUs (par 23): o que foi vendido de cada item do grupo, e por quem ───────────────────
     Pedido do Diego (09/12/2026): "trazer tbm a analise, a nivel de SKU's tbm, e não só grupo
     batata como um todo". A aba mostra o grupo que está na tela, em duas folhas:
       1 · VENDIDO POR SKU — uma linha por SKU, do que mais vendeu para o que menos vendeu:
           nome · barra · kg · % do grupo · quantos representantes venderam. A barra compara os
           SKUs entre si (a maior é o SKU que mais vendeu): não é "quanto da meta" — SKU não
           tem meta —, por isso não tem trilho atrás. Os % somam 100 (partes100()).
       2 · QUEM VENDEU CADA SKU — representante × SKU, em kg no mês. Célula com fundo e número
           = vendeu · "—" = não vendeu (a diferença é o número × o traço, não só o fundo). À
           direita, em quantos SKUs a pessoa vendeu e o total dela; embaixo, quantos venderam
           cada SKU. As colunas seguem a ordem da folha de cima; as pessoas, do maior total
           para o menor. O cabeçalho da coluna leva o nome curto ("Original 85g"); o nome
           inteiro está na dica do mouse.
     Sem caixas: o kg por caixa que a tela conhece é o do GRUPO, e cada SKU tem o seu.
     Três estados (skusDe()): o grupo não tem SKUs · tem os nomes mas não a venda (HOJE: a
     folha 1 com "—" no lugar dos números, e mais nada) · tem a venda (ou o exemplo ligado). */
  /* o nome do SKU sem o nome do grupo na frente: "Batata Original 85g" → "Original 85g" */
  function skuCurto(nome, grupo){
    var n=String(nome||''), g=String(grupo||'');
    return (g && n.length>g.length+1 && n.toLowerCase().indexOf(g.toLowerCase()+' ')===0) ? n.slice(g.length+1) : n;
  }
  /* percentuais INTEIROS que somam 100 (o maior resto leva a sobra): arredondar cada um
     sozinho daria 99 ou 101 numa lista de seis, e pareceria erro de soma */
  function partes100(vals){
    var tot=soma(vals);
    if(!(tot>0)) return vals.map(function(){ return 0; });
    var ex=vals.map(function(v){ return (+v||0)/tot*100; }), p=ex.map(Math.floor);
    ex.map(function(x, i){ return { i:i, r:x-p[i] }; })
      .sort(function(a, b){ return (b.r-a.r)||(a.i-b.i); })
      .slice(0, 100-soma(p)).forEach(function(o){ p[o.i]++; });
    return p;
  }
  /* 🎭 EXEMPLO DA ABA SKUs (TEMPORÁRIO) — enquanto a venda por SKU não chega, o botão "Ver
     exemplo" (na barra das abas, só nesta aba) reparte a venda DE VERDADE de cada representante
     no grupo entre os SKUs, com pesos INVENTADOS: os primeiros SKUs da lista pesam mais, cada
     pessoa tem um desvio próprio e, em um a cada quatro casos, não vende o SKU (o primeiro da
     lista, todo mundo que vendeu alguma coisa vende). É uma conta fixa — a mesma pessoa e o
     mesmo SKU dão sempre o mesmo número —, sem sorteio. O total de cada pessoa e o do grupo
     continuam os de verdade; SÓ A DIVISÃO é inventada, e a folha diz isso em cima.
     PARA TIRAR quando a venda por SKU chegar: exRnd(), exSkuPesos(), `S.exs`, o botão em
     ctlSkuHTML(), a linha `[data-exs]` no ligar(), `PSV.exemploSku`, e em skusDe()/skusHTML()
     o `ex` e a nota "Exemplo:". O botão já some sozinho no grupo que tiver a venda. */
  function exRnd(a, b){
    var h=Math.imul(a+1, 73856093) ^ Math.imul(b+1, 19349663);
    h=Math.imul(h ^ (h>>>13), 1274126177);
    return ((h ^ (h>>>16))>>>0)%1000/1000;
  }
  function exSkuPesos(r, n){
    var w=[], s=0;
    for(var k=0;k<n;k++){
      var x=(k>0 && exRnd(r, k)<0.24) ? 0 : Math.pow(n-k, 1.3)*(0.4+1.2*exRnd(r+50, k));
      w.push(x); s+=x;
    }
    return w.map(function(x){ return s>0 ? x/s : 0; });
  }
  /* Os SKUs de um grupo, prontos para desenhar. `ex` = o exemplo está ligado.
     null = o grupo não tem SKUs · { tem:false } = tem os nomes, falta a venda · senão:
       linhas — um por SKU, do maior para o menor: { k (a posição em `skus`), nome, curto,
                vend, reps (quantos venderam) };
       reps   — um por pessoa: { nome, v (kg por SKU, na ordem de `skus`), total, n (em
                quantos SKUs vendeu) };
       total  — a soma de tudo · `ex` = os números são do exemplo.
     A venda de verdade é o 5º elemento da linha de `reps`: por SKU, os kg de cada rota ou um
     número só. A aba mostra o mês; a divisão por rota fica guardada para quando for pedida. */
  /* (par 26) `soGrupo` = só o total do mês de cada SKU (`skuKg`), sem saber quem vendeu:
     `linhas` sem `reps`, e `reps` nulo. */
  function skusDe(P, ex){
    var nomes=P.skus||[];
    if(!nomes.length) return null;
    var real=P.reps.some(function(d){ return !!d[4]; });
    if(!real && P.skuKg && P.skuKg.length){
      var ls=nomes.map(function(nome, k){
        return { k:k, nome:nome, curto:skuCurto(nome, P.produto), vend:+P.skuKg[k]||0, reps:null };
      }).sort(function(a, b){ return (b.vend-a.vend)||(a.k-b.k); });
      return { nomes:nomes, tem:true, ex:false, soGrupo:true, linhas:ls, reps:null,
        total:soma(ls.map(function(l){ return l.vend; })) };
    }
    if(!real && !ex) return { nomes:nomes, tem:false };
    var reps=P.reps.map(function(d, r){
      var v;
      if(real) v=nomes.map(function(s, k){
        var x=d[4] ? d[4][k] : 0;
        return Array.isArray(x) ? soma(x) : (+x||0);
      });
      else {
        var tot=soma(d[2]);
        v=exSkuPesos(r, nomes.length).map(function(w){ return tot*w; });
      }
      return { nome:d[0], v:v, total:soma(v), n:v.filter(function(x){ return x>0; }).length };
    });
    var linhas=nomes.map(function(nome, k){
      return { k:k, nome:nome, curto:skuCurto(nome, P.produto),
        vend:soma(reps.map(function(r){ return r.v[k]; })),
        reps:reps.filter(function(r){ return r.v[k]>0; }).length };
    }).sort(function(a, b){ return (b.vend-a.vend)||(a.k-b.k); });
    return { nomes:nomes, tem:true, ex:!real, linhas:linhas, reps:reps,
      total:soma(reps.map(function(r){ return r.total; })) };
  }
  function skusHTML(G){
    var P=G.P, K=skusDe(P, S.exs), nR=P.reps.length;
    var tit='<div><h3 class="psv-tit">Vendido por SKU</h3><div class="psv-sd-s">Grupo '+esc(P.produto)+'</div></div>';
    if(!K) return '<section class="psv-folha psv-sk"><div class="psv-r-cab">'+tit+'</div>'
      +'<p class="psv-nv-v">Este grupo ainda não tem SKUs.</p></section>';
    var n=K.nomes.length, sg=!!K.soGrupo;
    // (par 28) as CAIXAS: o relatório por SKU só traz kg; a conversão é a do grupo (kgPorCaixa),
    // a mesma das caixas do Resumo. Cada linha arredonda para caixa inteira; o total é a soma delas.
    var kgCx=+P.kgPorCaixa||0, cx=kgCx>0;
    var cxN=function(v){ return Math.round(v/kgCx); };
    var cxTxt=function(v){ var c=cxN(v); return (v>0 && c===0) ? '&lt;1 caixa' : n0(c)+(c===1 ? ' caixa' : ' caixas'); };
    // (par 26) só o total do grupo: a soma dos SKUs vem de outro relatório e não fecha com o
    // vendido do Resumo — a dica do total diz os dois números
    var dTot=(sg && G.C && Math.round(G.C.vend)!==Math.round(K.total))
      ? ' title="'+attr('Soma do relatório por SKU: '+n2(K.total)+' kg\nVendido no Resumo (por representante): '+n2(G.C.vend)+' kg')+'"' : '';
    var cab='<div class="psv-r-cab">'+tit
      +'<span class="psv-h-tot"'+dTot+'>'+(K.tem ? '<b>'+kg(K.total)+'</b>'+(cx ? ' · <b>'+n0(soma(K.linhas.map(function(l){ return cxN(l.vend); })))+' caixas</b>' : '')+' em ' : '')+n+(n===1 ? ' SKU' : ' SKUs')+'</span></div>';
    var th='<div class="psv-k psv-k-th" aria-hidden="true"><div>SKU</div><div>Vendido</div>'
      +'<div class="r">Em kg</div>'+(cx ? '<div class="r">Em caixas</div>' : '')+'<div class="r">% do grupo</div>'+(sg ? '' : '<div class="r">Representantes</div>')+'<div class="psv-k-ath">Acumulado</div></div>';
    // os nomes, sem a venda: a mesma lista, com "—" onde vão os números
    if(!K.tem) return '<section class="psv-folha psv-sk'+(cx ? ' cx' : '')+'">'+cab+th+'<div role="list">'
      +K.nomes.map(function(nome){
        return '<div class="psv-k vz" role="listitem"><div class="psv-k-n" title="'+attr(nome)+'">'+esc(nome)+'</div>'
          +'<span class="psv-k-bar" aria-hidden="true"></span><div class="psv-k-kg">—</div>'+(cx ? '<div class="psv-k-cx">—</div>' : '')
          +'<div class="psv-k-p">—</div><div class="psv-k-v">—</div></div>';
      }).join('')+'</div><p class="psv-nv-v">Ainda sem vendas por SKU.</p></section>';
    var nota=K.ex
      ? '<p class="psv-h-nota"><b>Exemplo:</b> a divisão por SKU é inventada, só para mostrar o desenho. O total de cada representante é o de verdade.</p>'
      : '';
    var maior=Math.max.apply(null, K.linhas.map(function(l){ return l.vend; }).concat([0]));
    var pp=partes100(K.linhas.map(function(l){ return l.vend; }));
    /* (par 35) o ACUMULADO — formato 1 dos 5 mockups da aba (claude.ai/artifact/2CFm18nwQRh1LA1kREXKe5),
       escolhido pelo Diego em 11/12/2026: uma coluna a mais com a soma dos % até aquela linha
       e, em cima, a frase "N dos M SKUs fazem X% do vendido". `nTop` = quantos SKUs (do maior
       para o menor) bastam para passar de 75%; as barras deles ficam mais escuras. A frase só
       aparece com 3 SKUs ou mais e quando sobra algum fora do grupo de cima. */
    var acs=[], sAc=0, nTop=0;
    pp.forEach(function(p, i){ sAc+=p; acs.push(Math.min(sAc, 100)); if(!nTop && sAc>=75) nTop=i+1; });
    var frase=(n>=3 && nTop>0 && nTop<n)
      ? '<p class="psv-k-fr"><b>'+nTop+' dos '+n+' SKUs fazem '+acs[nTop-1]+'% do vendido.</b> '
        +((n-nTop)===1 ? 'O outro soma ' : 'Os outros '+(n-nTop)+' somam ')+(100-acs[nTop-1])+'%.</p>' : '';
    var h='<section class="psv-folha psv-sk ac'+(sg ? ' sg' : '')+(cx ? ' cx' : '')+'">'+cab+nota+frase+th+'<div role="list">'
      +K.linhas.map(function(l, i){
        var fora=sg ? [] : K.reps.filter(function(r){ return !(r.v[l.k]>0); }).map(function(r){ return r.nome; });
        var dicaT=l.nome+'\nVendido: '+n2(l.vend)+' kg'+(cx ? ' ≈ '+cxTxt(l.vend).replace('&lt;', 'menos de ')+' ('+n2(kgCx)+' kg por caixa, a do grupo)' : '')+(sg ? '' : '\nVenderam: '+l.reps+' de '+nR+' representantes')
          +((fora.length && fora.length<=6) ? '\nNão venderam: '+fora.join(', ') : '');
        return '<div class="psv-k'+((frase && i>=nTop) ? ' me' : '')+'" role="listitem" title="'+attr(dicaT+'\nAcumulado: '+acs[i]+'%')+'">'
          +'<div class="psv-k-n">'+esc(l.nome)+'</div>'
          +'<span class="psv-k-bar" aria-hidden="true">'+((l.vend>0 && maior>0)
            ? '<i style="width:'+Math.max(l.vend/maior*100, 0.5).toFixed(1)+'%"></i>' : '')+'</span>'
          +'<div class="psv-k-kg">'+((l.vend>0 && Math.round(l.vend)===0) ? '&lt;1 kg' : kg(l.vend))+'</div>'
          +(cx ? '<div class="psv-k-cx">'+cxTxt(l.vend)+'</div>' : '')
          +'<div class="psv-k-p">'+((pp[i]===0 && l.vend>0) ? '&lt;1%' : pp[i]+'%')+'</div>'
          +(sg ? '' : '<div class="psv-k-v"><b>'+l.reps+'</b> de '+nR+'<span class="psv-k-vs"> venderam</span></div>')
          +'<div class="psv-k-ac" aria-hidden="true"><span class="psv-k-acb"><i style="width:'+acs[i]+'%"></i></span><b>'+acs[i]+'%</b></div>'
          +'</div>';
      }).join('')+'</div></section>';
    // (par 26) sem a venda por representante não há a grade de quem vendeu
    if(sg) return h;
    // 2 · representante × SKU
    var reps=K.reps.slice().sort(function(a, b){ return (b.total-a.total)||(b.n-a.n); });
    var cel=function(v, onde){
      if(!(v>0)) return '<div class="psv-xc vz" role="cell" title="'+attr(onde+': não vendeu')+'">—</div>';
      return '<div class="psv-xc" role="cell" title="'+attr(onde+': '+n2(v)+' kg')+'">'+(Math.round(v)>0 ? n0(v) : '&lt;1')+'</div>';
    };
    var g='<div class="psv-x-l psv-x-cab" role="row"><div class="psv-h-ch" role="columnheader">Representante</div>'
      +K.linhas.map(function(l){
        return '<div class="psv-x-col" role="columnheader" title="'+attr(l.nome)+'">'+esc(l.curto)+'</div>';
      }).join('')
      +'<div class="psv-h-ch r" role="columnheader">SKUs</div><div class="psv-h-ch r" role="columnheader">Total</div></div>';
    reps.forEach(function(r){
      g+='<div class="psv-x-l" role="row"><div class="psv-h-n" role="rowheader">'+esc(r.nome)+'</div>'
        +K.linhas.map(function(l){ return cel(r.v[l.k], r.nome+' · '+l.nome); }).join('')
        +'<div class="psv-h-k" role="cell"><b>'+r.n+'</b> de '+n+'</div>'
        +'<div class="psv-h-k" role="cell"><b>'+kg(r.total)+'</b></div></div>';
    });
    g+='<div class="psv-x-l psv-x-pe" role="row"><div class="psv-h-n" role="rowheader">Venderam</div>'
      +K.linhas.map(function(l){ return '<div class="psv-h-k c" role="cell"><b>'+l.reps+'</b> de '+nR+'</div>'; }).join('')
      +'<div aria-hidden="true"></div><div class="psv-h-k" role="cell"><b>'+kg(K.total)+'</b></div></div>';
    return h+'<section class="psv-folha psv-hist psv-sx">'
      +'<div class="psv-r-cab"><h3 class="psv-tit">Quem vendeu cada SKU</h3>'
        +'<span class="psv-h-tot">kg vendidos no mês</span></div>'
      +'<div class="psv-rolo"><div class="psv-x" role="table" aria-label="'+attr('Venda de cada representante por SKU, em kg — grupo '+P.produto)+'"'
        +' style="--psv-nc:'+n+'">'+g+'</div></div>'
      +'<div class="psv-legs psv-h-leg"><span class="psv-leg"><span class="psv-x-sw" aria-hidden="true"></span>vendeu · o número são os kg</span>'
        +'<span class="psv-leg"><span class="psv-x-sw vz" aria-hidden="true">—</span>não vendeu</span></div></section>';
  }
  /* os controles da aba SKUs: o grupo (com dois ou mais) e o "Ver exemplo" (🎭, só enquanto o
     grupo na tela tem os nomes dos SKUs e não tem a venda) */
  function ctlSkuHTML(G){
    var K=skusDe(G.P, false);
    var h=(G.L.length>1 ? itemHTML(G.L, false, G.P.produto) : '')
      +((false) ? '<button type="button" class="psv-bt" data-exs title="'+attr(S.exs ? 'Voltar a mostrar só o que existe de verdade' : 'Ver como fica com números (a divisão por SKU é inventada)')+'">'
          +(S.exs ? 'Sair do exemplo' : 'Ver exemplo')+'</button>' : '');
    return h ? '<div class="psv-ctl">'+h+'</div>' : '';
  }

  /* ── as ABAS: Resumo (mês atual) · Representantes · SKUs · Histórico · Gráficos (mesmo
        desenho das da Loja de fábrica). À direita da barra ficam os controles da aba aberta:
        o GRUPO — "Batata | Massa" no Resumo e em SKUs (só com dois grupos ou mais), "Todos |
        Batata | Massa" em Representantes (sempre) —, e mais: "Ver exemplo" (SKUs, enquanto
        faltar a venda por SKU); "Meta do mês | Rotas" + "Ver exemplo" (Histórico); "Acerto de
        metas | Metade da equipe | Dependência" + "Ver exemplo" (Gráficos). ──────────────── */
  // 🎭 TEMPORÁRIO — some sozinho quando houver histórico de verdade (EX_OK). O mesmo botão (e o
  // mesmo `S.ex`) serve ao Histórico e aos Gráficos: ligou num, está ligado no outro.
  // (par 48) "pode tirar o simular e exemplo": o botão não aparece mais (os meses agora são de verdade)
  function exBtHTML(){
    return false ? '<button type="button" class="psv-bt" data-ex title="'+attr(S.ex ? 'Voltar a mostrar só o dado de verdade' : 'Ver como fica com mais campanhas (meses inventados)')+'">'
          +(S.ex?'Sair do exemplo':'Ver exemplo')+'</button>' : '';
  }
  function ctlHistHTML(){
    var b=exBtHTML()+ckBtHTML();   // (par 68) sem o seletor Meta do mês | Rotas
    return b ? '<div class="psv-ctl">'+b+'</div>' : '';
  }
  function ctlGrafHTML(){
    var b=exBtHTML();   // (par 64) sem o seletor: os três gráficos aparecem juntos
    return b ? '<div class="psv-ctl">'+b+'</div>' : '';
  }
  /* `G` = o GRUPO na tela (P e C dele, e L = a lista dos grupos do mês): é o que o Resumo e a
     aba SKUs mostram · `R` = o que a aba Representantes mostra (o mesmo grupo, ou "Todos").
     O número ao lado de "Representantes" é o de quem está na lista que a aba vai abrir; o ao
     lado de "SKUs", quantos SKUs o grupo tem. */
  /* ── (par 47) FICHA DO REPRESENTANTE — o Diego (11/12/2026): "E se criasemos na aba
     representante, alguma analise, detalhada e especifica, por representante. Ou seja, onde a
     ideia é poder, num dia que ele vier, pode mostrar pra ele. Poderiamos somente colocar um
     filtro junto com o filtro de periodo". Mockup aprovado ("Pode construir").
     `S.rep` = o nome escolhido no seletor do cabeçalho (só na aba Representantes); null = a
     lista de todos, como antes. Com um nome, a aba vira a ficha dele:
       · quatro números do mês (meta do mês · rotas batidas · ganhou/deixou · posição);
       · as rotas do mês (barra verde = bateu, vermelha = não);
       · mês a mês (todas as campanhas da fonte, do mesmo grupo — ou Todos);
       · o período inteiro e a comparação com a equipe no mês.
     O filtro de grupo (Batata | Massa | Todos) continua valendo. ⚠️ Em "Todos" as ROTAS e o
     PRÊMIO contam produto a produto (é assim que se paga — como em Valores); só o % da meta do
     mês soma os produtos. Por isso a ficha não usa o juntar() para rota: usa agg(). */
  function repsTodos(){
    var v={}, a=[];
    (GE() ? POSITIVACOES.concat(ATEND) : fonteToda()).forEach(function(P){ P.reps.forEach(function(d){ if(!v[d[0]]){ v[d[0]]=1; a.push(d[0]); } }); });
    return a.sort(function(x, y){ return x.localeCompare(y, 'pt-BR'); });
  }
  /* (par 83) o Diego (12/12/2026), apontando a lista aberta do seletor de representante: "Deixe essa
     parte do seletor, tbm mais moderna". O <select> abre a lista do sistema, que não aceita
     acabamento; ddHTML() desenha a nossa: um botão com o valor e uma setinha, e embaixo a lista
     (`.psv-dd-l`) com cantos redondos, sombra, a linha sob o mouse em azul claro e a escolhida com ✓.
     `tipo` = 'rep' | 'mes'; `ops` = [[valor, texto, escolhido], ...]. Abre e fecha sem redesenhar
     (classe `.ab`); escolher chama escolher(tipo, valor), a mesma conta dos antigos onchange. */
  /* (par 84) `multi` = cada linha liga/desliga (quadradinho), a lista fica aberta (`S.ddAb`) e o botão
     escreve o que está marcado (`txt`). A 1ª linha ("Todos" / "Todo o período") é escolha única. */
  function ddHTML(tipo, rot, ops, multi, txt){
    var cur=ops.filter(function(o){ return o[2]; })[0] || ops[0];
    if(multi) return '<div class="psv-dd mu'+(S.ddAb===tipo ? ' ab' : '')+'" data-dd="'+tipo+'">'
      +'<button type="button" class="psv-dd-b" data-dd-b aria-haspopup="listbox" aria-expanded="'+(S.ddAb===tipo)+'" aria-label="'+attr(rot+': '+(txt||cur[1]))+'">'
        +'<span>'+esc(txt||cur[1])+'</span><i class="ti ti-chevron-down" aria-hidden="true"></i></button>'
      +'<div class="psv-dd-l" role="listbox" aria-multiselectable="true" aria-label="'+attr(rot)+'">'
        +ops.map(function(o, i){
          return '<button type="button" role="option" class="psv-dd-o'+(o[2] ? ' on' : '')+(i===0 ? ' t' : '')+'" aria-selected="'+(o[2] ? 'true' : 'false')+'" data-dd-v="'+attr(o[0])+'">'
            +(i===0 ? '' : '<span class="psv-dd-c" aria-hidden="true">'+(o[2] ? '<i class="ti ti-check"></i>' : '')+'</span>')+'<span>'+esc(o[1])+'</span>'
            +(i===0 && o[2] ? '<i class="ti ti-check" aria-hidden="true"></i>' : '')+'</button>'
            +(i===0 ? '<div class="psv-dd-sep" aria-hidden="true"></div>' : '');
        }).join('')+'</div></div>';
    return '<div class="psv-dd" data-dd="'+tipo+'">'
      +'<button type="button" class="psv-dd-b" data-dd-b aria-haspopup="listbox" aria-expanded="false" aria-label="'+attr(rot+': '+cur[1])+'">'
        +'<span>'+esc(cur[1])+'</span><i class="ti ti-chevron-down" aria-hidden="true"></i></button>'
      +'<div class="psv-dd-l" role="listbox" aria-label="'+attr(rot)+'">'
        +ops.map(function(o){
          return '<button type="button" role="option" class="psv-dd-o'+(o[2] ? ' on' : '')+'" aria-selected="'+(o[2] ? 'true' : 'false')+'" data-dd-v="'+attr(o[0])+'">'
            +'<span>'+esc(o[1])+'</span>'+(o[2] ? '<i class="ti ti-check" aria-hidden="true"></i>' : '')+'</button>';
        }).join('')+'</div></div>';
  }
  function escolher(tipo, v){
    var liga=function(a, x){ a=a.slice(); var i=a.indexOf(x); if(i<0) a.push(x); else a.splice(i, 1); return a; };
    if(tipo==='rep'){
      if(!v) S.rep=null;
      else { var a=liga(repsAtivos() || [], v); S.rep=a.length ? a : null; }
    } else {
      if(v==='todo'){ S.ver=null; S.per='todo'; S.nova=null; }
      else if(v.charAt(0)==='p'){
        // sem período escolhido vale o mês à vista (o último), que a lista mostra marcado: ele entra na conta
        var base=Array.isArray(S.per) ? S.per : (typeof S.per==='number' ? [S.per] : S.per==null ? [Math.max.apply(null, fonteToda().map(function(P){ return quando(P.mes); }))] : []);
        var m=liga(base, +v.slice(1)).sort(function(x, y){ return x-y; });
        S.ver=null; S.nova=null; S.per=!m.length ? null : m.length===1 ? m[0] : m;
      } else { S.ver=v || null; S.ddAb=null; }
      S.exc=false;
    }
    redesenhar(S.ddAb===tipo ? '[data-dd="'+tipo+'"] [data-dd-v="'+String(v).replace(/"/g, '')+'"]' : '[data-dd="'+tipo+'"] [data-dd-b]');
  }
  function repHTML(){
    var a=repsAtivos();
    return ddHTML('rep', 'Representante', [['', 'Todos os representantes', !a]]
      .concat(repsTodos().map(function(n){ return [n, n, !!a && a.indexOf(n)>=0]; })), true, a ? repsRot(a) : '');
  }
  // uma pessoa somada nos grupos de `L` (cada grupo com o seu calc) — null se não tem meta em nenhum
  function agg(L, nome){
    var o=null;
    L.forEach(function(P){
      var C=calc(P);
      C.reps.forEach(function(x){
        if(x.nome!==nome || !temMeta(x.meta)) return;
        o=o || { nome:nome, vend:0, meta:0, batidas:0, metas:0, ganho:0, jogo:0, por:[] };
        o.vend+=x.vend; o.meta+=x.meta; o.batidas+=x.batidas; o.metas+=x.metas; o.ganho+=x.ganho; o.jogo+=x.jogo;
        o.por.push({ P:P, C:C, r:x });
      });
    });
    return o;
  }
  // a equipe inteira, do mesmo jeito (para posição, mediana e médias)
  function equipe(L){
    var v={}, a=[];
    L.forEach(function(P){ P.reps.forEach(function(d){ if(!v[d[0]]){ v[d[0]]=1; var o=agg(L, d[0]); if(o) a.push(o); } }); });
    a.forEach(function(o){ o.frac=o.vend/o.meta; });
    return a.sort(function(x, y){ return (y.frac-x.frac)||(y.vend-x.vend); });
  }
  // os grupos da tela num mês: o escolhido, ou todos ("Todos")
  // (par 48) com um grupo escolhido, mês que não tem esse grupo fica de fora do mês a mês (null)
  function gruposDoMes(L, rigido){
    if(S.item==='todos') return L;
    var um=L.filter(function(P){ return P.produto===S.grupo; });
    return um.length ? um : (rigido ? null : L);
  }
  // os meses da fonte, em ordem de calendário
  function mesesDe(nome){
    var q={}, ks=[];
    fonte().forEach(function(P){ var k=quando(P.mes); if(!q[k]){ q[k]=[]; ks.push(k); } q[k].push(P); });
    ks.sort(function(a, b){ return a-b; });
    return ks.map(function(k){
      var L=gruposDoMes(q[k], S.per!=='todo' && !Array.isArray(S.per));   // (par 52) em Todo o período, os grupos todos de cada mês
      return L ? { mes:L[0].mes, alvo:juntar(L).alvo, r:agg(L, nome) } : null;
    }).filter(Boolean);
  }
  function pctTx(a, b){ return b>0 ? Math.round(a/b*100)+'%' : '—'; }
  function eLista(a){ return a.length<2 ? a.join('') : a.slice(0, -1).join(', ')+' e '+a[a.length-1]; }
  // verde/vermelho do mês: pela meta da campanha (`alvo`, a mesma do cartão do Resumo); sem ela, por bater 100%
  function okMes(r, alvo){ return alvo>0 ? r.vend/r.meta*100>=alvo : bateu(r.vend, r.meta); }
  function alvoTx(alvo){ return alvo>0 && alvo<100 ? ' · meta '+alvo+'%' : ''; }
  /* (par 77) o gráfico Mês a mês da ficha, sozinho: o Resumo também o desenha quando há um
     representante escolhido. `M` = mesesDe(nome); `P` = a campanha da tela (o mês em negrito). */
  function mesAMesGraf(P, nome, M){
    var vals=M.map(function(x){ return x.r ? pctNum(x.r.vend, x.r.meta) : null; });
    var tem=vals.filter(function(v){ return v!=null; }), nM=M.length;
    var teto=Math.max(100, Math.ceil(Math.max.apply(null, [0].concat(tem))/25)*25);
    var Xf=function(i){ return (i+0.5)/nM*100; }, Yf=function(v){ return Math.max(0, Math.min(v/teto*100, 100)); };
    var segs=[[]], pts='', fala=[];
    var alvoM=M.map(function(x){ return x.alvo; }).filter(Boolean)[0] || null;
    vals.forEach(function(v, i){
      var x=M[i];
      if(v==null){ if(segs[segs.length-1].length) segs.push([]); return; }
      var ant=i>0 ? vals[i-1] : null, prox=i<nM-1 ? vals[i+1] : null;
      var baixo=ant!=null && v<ant && (prox==null || v<=prox) && Yf(v)>=12;
      segs[segs.length-1].push(Xf(i).toFixed(2)+','+(100-Yf(v)).toFixed(2));
      fala.push(x.mes+' '+v+'%');
      pts+='<span class="psv-ev-h'+(baixo ? ' bx' : '')+'" style="left:'+Xf(i).toFixed(2)+'%;bottom:'+Yf(v).toFixed(2)+'%"'
        +' title="'+attr(nome+' · '+x.mes+'\n'+v+'% da meta do mês'+alvoTx(x.alvo)+'\nRotas batidas: '+x.r.batidas+' de '+x.r.metas+'\nGanhou: '+rs0(x.r.ganho)+' de '+rs0(x.r.jogo))+'">'
        +'<i class="psv-ev-p"></i><b>'+v+'%</b></span>';
    });
    var graf='<div class="psv-ev-c psv-fx-ev" style="--psv-en:'+nM+'">'
      +'<div class="psv-ev-g" role="img" aria-label="'+attr('% da meta do mês, mês a mês: '+fala.join('; '))+'">'
        +'<span class="psv-ev-y t">'+teto+'%</span><span class="psv-ev-y m">'+String(teto/2).replace('.', ',')+'%</span><span class="psv-ev-y b">0%</span>'
        +(alvoM && alvoM<teto ? '<span class="psv-fx-al" style="bottom:'+Yf(alvoM).toFixed(2)+'%" title="'+attr('Meta da campanha: '+alvoM+'%')+'"></span>' : '')
        +(segs.some(function(q){ return q.length>1; })
          ? '<svg class="psv-ev-s" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">'
            +segs.filter(function(q){ return q.length>1; }).map(function(q){ return '<polyline points="'+q.join(' ')+'" fill="none" vector-effect="non-scaling-stroke"/>'; }).join('')+'</svg>'
          : '')
        +pts+'</div>'
      +'<div class="psv-ev-x" aria-hidden="true">'+M.map(function(x){ return '<span'+(x.mes===P.mes ? ' class="on"' : '')+'>'+esc(curto(x.mes))+'</span>'; }).join('')+'</div>'
      +'<div class="psv-ev-x p" aria-hidden="true">'+M.map(function(x){ return '<span><em>'+(x.r ? x.r.batidas+' de '+x.r.metas+' · '+rs0(x.r.ganho) : 'sem meta')+'</em></span>'; }).join('')+'</div>'
      +'</div>';
    return graf;
  }
  function fichaHTML(G, nome){
    var L=gruposDoMes(G.L), P=juntar(L), fim=L.every(encerrouMes), M=mesesDe(nome);
    var r=agg(L, nome), E=equipe(L), multi=L.length>1;
    var h='<div class="psv-fx">';
    var kc=function(l, v, s, cls){
      return '<div class="psv-folha psv-fx-kc"><span class="psv-fx-kl">'+l+'</span>'
        +'<b class="psv-fx-kv'+(cls ? ' '+cls : '')+'">'+v+'</b><span class="psv-fx-ks" title="'+attr(s.replace(/<[^>]+>/g, ''))+'">'+s+'</span></div>';
    };
    if(r){
      var pos=0; E.forEach(function(o, i){ if(o.nome===nome) pos=i+1; });
      // "Rota 1 e Rota 4"; em "Todos", "Batata: 1, 2, 3 e 4"
      var bat=[];
      r.por.forEach(function(g){
        var b=[];
        g.C.sem.forEach(function(s, i){ if(bateu(g.r.v[i], g.r.m[i])) b.push(multi ? String(s.rot).replace(/^Rota /, '') : s.rot); });
        if(b.length) bat.push(multi ? g.P.produto+': '+eLista(b) : eLista(b));
      });
      var med=mediana(E.map(function(o){ return o.frac*100; }));
      h+='<div class="psv-fx-k">'
        +kc(P.periodo ? 'Meta do período' : 'Meta do mês', pct(r.vend, r.meta), n0(r.vend)+' de '+kg(r.meta)+suf()+alvoTx(P.alvo), okMes(r, P.alvo) ? 'v' : 'r')
        +kc('Rotas batidas', r.batidas+' de '+r.metas, P.periodo ? 'em '+M.length+(M.length===1 ? ' mês' : ' meses') : (bat.length ? bat.join(' · ') : 'nenhuma'))
        +kc('Ganhou', rs0(r.ganho), (fim ? 'deixou ' : 'em jogo ')+rs0(r.jogo-r.ganho), r.ganho>0 ? 'v' : '')
        +kc('Na equipe', pos+'º de '+E.length, 'metade ficou abaixo de '+Math.round(med)+'%')
        +'</div>';
      // as rotas do mês (em "Todos", um bloco por produto)
      var rot='';
      r.por.forEach(function(g){
        if(multi) rot+='<div class="psv-fx-sub">'+esc(g.P.produto)+'</div>';
        g.C.sem.forEach(function(s, i){
          var m=g.r.m[i], v=g.r.v[i], b=bateu(v, m);
          rot+='<div class="psv-fx-r'+(temMeta(m) ? (b ? ' ok' : ' no') : ' sm')+'">'
            +'<span class="psv-fx-rn">'+esc(s.rot)+'<small>'+esc(s.datas)+'</small></span>'
            +'<span class="psv-fx-b" aria-hidden="true"><i style="width:'+larg(v, m)+'"></i></span>'
            +'<span class="psv-fx-q">'+(temMeta(m) ? '<b>'+n0(v)+'</b> de '+n0(m)+(b ? ' '+CHECK('bateu') : '') : 'sem meta')+'</span></div>';
        });
      });
      h+='<div class="psv-fx-g2"><section class="psv-folha psv-fx-c"><h3 class="psv-fx-t">'+(P.periodo ? 'Por mês' : 'Rotas de '+esc(String(P.mes).split(' ')[0].toLowerCase()))+'</h3>'+rot+'</section>';
    } else {
      h+='<section class="psv-folha psv-fx-c psv-fx-vz">'+esc(nome)+' não tem meta em '+esc(P.mes)+(multi || L.length===G.L.length ? '' : ' ('+esc(P.produto)+')')+'.</section>';
      h+='<div class="psv-fx-g2">';
    }
    // mês a mês
    var part=M.filter(function(x){ return x.r; });
    /* (par 53) o MÊS A MÊS em LINHA, no desenho da aba Gráficos (.psv-ev-*) — o Diego: "Põem aqui
       o gráfico, mes a mes, mas no formato nao de barra, mas no mesmo formato que temos em
       gráficos". O número é o % da meta do mês; o tracejado, a meta da campanha. Mês sem meta
       quebra a linha. Embaixo do mês: rotas batidas e o que ganhou. */
    var graf=mesAMesGraf(P, nome, M);
    h+='<section class="psv-folha psv-fx-c"><h3 class="psv-fx-t">Mês a mês</h3>'+graf+'</section></div>';
    // o período e a equipe
    var lin=function(a, b, cls){ return '<div class="psv-fx-l"><span>'+a+'</span><span'+(cls ? ' class="'+cls+'"' : '')+'>'+b+'</span></div>'; };
    var tot=function(k){ return soma(part.map(function(x){ return x.r[k]; })); };
    var per='';
    if(part.length){
      var gT=tot('ganho'), bT=tot('batidas'), mT=tot('metas');
      var mx=Math.max.apply(null, part.map(function(x){ return pctNum(x.r.vend, x.r.meta); }));
      var top=part.filter(function(x){ return pctNum(x.r.vend, x.r.meta)===mx; }).map(function(x){ return curto(x.mes); });
      per+=lin('Prêmio ganho', rs0(gT)+' de '+rs0(tot('jogo')), gT>0 ? 'v' : '')
        +lin('Rotas batidas', bT+' de '+mT+' ('+pctTx(bT, mT)+')')
        +lin('Meta do mês batida', part.filter(function(x){ return bateu(x.r.vend, x.r.meta); }).length+' de '+part.length)
        +lin('Melhor mês', eLista(top)+' ('+mx+'%)');
      var nc=part.length, hm=Math.floor(nc/2);
      if(hm>=1){
        var med2=function(a){ return soma(a.map(function(x){ return pctNum(x.r.vend, x.r.meta); }))/a.length; };
        var t=tendencia((med2(part.slice(nc-hm))-med2(part.slice(nc-2*hm, nc-hm)))/2.5);
        per+=lin('Tendência', '<span class="psv-h-t '+t[2]+'"><span class="psv-h-tp"><i class="ti '+t[0]+'" aria-hidden="true"></i>'+t[1]+'</span></span>');
      }
    } else per=lin('Sem meta', 'em nenhum mês');
    var eq='';
    if(r){
      var eT=function(k){ return soma(E.map(function(o){ return o[k]; })); };
      var dv=Math.round(r.meta)-Math.round(r.vend);
      eq=lin('% da meta do mês', pct(r.vend, r.meta)+' · equipe '+pctTx(eT('vend'), eT('meta')))
        +lin('Rotas batidas', pctTx(r.batidas, r.metas)+' · equipe '+pctTx(eT('batidas'), eT('metas')))
        +lin('Prêmio', rs0(r.ganho)+' · média '+rs0(E.length ? eT('ganho')/E.length : 0))
        +(dv>0 ? lin('Para bater a meta do mês', (fim ? 'faltaram ' : 'faltam ')+kg(dv)+suf(), 'r')
               : lin('Meta do mês', 'bateu, '+kg(-dv)+suf()+' acima', 'v'));
    }
    h+='<div class="psv-fx-g2"><section class="psv-folha psv-fx-c"><h3 class="psv-fx-t">'+(M.length>1 ? 'Nos '+M.length+' meses' : 'No mês')+'</h3>'+per+'</section>'
      +(eq ? '<section class="psv-folha psv-fx-c"><h3 class="psv-fx-t">Comparado com a equipe ('+esc(curto(P.mes).toLowerCase())+')</h3>'+eq+'</section>' : '')+'</div>';
    return h+'</div>';
  }

  function abasHTML(G, R){
    var nk=(G.P.skus||[]).length, multi=G.L.length>1;
    var h='<div class="psv-folha psv-abas"><div class="psv-tabs" role="tablist" aria-label="Partes da campanha">';
    ABAS.forEach(function(a){
      if(a[0]==='skus' && (AT() || !G.L.some(function(P){ return P.skus && P.skus.length; }))) return;   // (par 41/48) sem SKU, sem aba   // (par 41) atendimento não tem SKU
      var on=a[0]===S.aba;
      h+='<button type="button" class="psv-tab" role="tab" id="psv-tab-'+a[0]+'" aria-controls="psv-painel"'
        +' aria-selected="'+(on?'true':'false')+'" tabindex="'+(on?'0':'-1')+'" data-aba="'+a[0]+'">'+a[1]
        +(a[0]==='reps' ? '<span class="psv-n">'+R.C.reps.length+'</span>' : '')
        +((a[0]==='skus' && nk) ? '<span class="psv-n">'+nk+'</span>' : '')+'</button>';
    });
    h+='</div>';
    if(S.aba==='resumo' && multi) h+='<div class="psv-ctl">'+itemHTML(G.L, true, S.item==='todos' ? 'todos' : G.P.produto)+'</div>';
    if(S.aba==='reps') h+='<div class="psv-ctl">'+modoHTML()+(multi || (!AT() && !G.P.periodo) ? itemHTML(G.L, true, S.item==='todos' ? 'todos' : G.P.produto) : '')+ckBtHTML()+'</div>';
    if(S.aba==='skus') h+=ctlSkuHTML(G);
    if(S.aba==='hist') h+=ctlHistHTML();
    if(S.aba==='graf') h+=ctlGrafHTML();
    return h+'</div>';
  }
  function painelHTML(G, R, opt, H){
    var corpo=S.aba==='reps' ? (S.modo==='val' ? valoresHTML(S.item==='todos' ? G.L : [G.P]) : rankHTML(R.P, R.C, opt))
      : (S.aba==='skus' ? skusHTML(G)
      : (S.aba==='hist' ? histHTML(H)
      : (S.aba==='graf' ? graficosHTML(H)
      /* (par 31) "Nessa tela de resumo, tbm coloca o filtro, Todos, Batata e massa": em "Todos" o
         Resumo mostra a soma dos grupos (R, o mesmo da lista) e o prêmio de todos; num grupo,
         só o dele — inclusive o prêmio. */
      /* (par 85) o Diego (12/12/2026): "Olha como esta desparelho, deixe os cards, na mesma disposicao de
         layout. Precio da campanha joga pra rota e joga pra baixo" → linha 1 = mês · Saúde · Prêmio;
         linha 2 = rotas · gráfico do Acerto. */
      : (function(){
          var LC=cartoesLista(R.P, R.C, G.L.length>1 ? R.P.produto : '');
          return '<section class="psv-res">'+cartaoHTML(LC[0], opt.mesLinha)+saudeHTML(R.P, R.C, S.item==='todos' ? G.L : null)+premioHTML(S.item==='todos' ? G.L : [G.P])+'</section>'
            +'<div class="psv-lin2">'+rotasHTML(LC.slice(1));
        })()
        /* (par 83) o Diego (12/12/2026): "Quero tudo em duas linhas somente" → em cima, mês · Saúde · rotas;
           embaixo, Prêmio · gráfico do Acerto (`.psv-lin2`). */
        /* (par 82) "reorganiza novamente os cards": Saúde (a largura do cartão do mês) + Prêmio numa
           linha, como o cartão do mês + rotas em cima; o gráfico do Acerto embaixo, largura toda. */
        +(H ? graficoHTML(H, 'a') : '')+'</div>'
        /* (par 77) o Diego (12/12/2026): "quando aplicar o filtro de representante, quero trazer esse
           gráfico de mes a mes no resumo tbm" — o da antiga ficha, com a largura toda. */
        +(repAtivo() ? '<section class="psv-folha psv-fx-c psv-mm"><h3 class="psv-fx-t psv-rot-i">Mês a mês'+infoBoxHTML('mm', [   // (par 80)
             ['De onde vem', 'O % da meta do mês de '+esc(repAtivo())+', mês a mês. Embaixo, rotas batidas e o prêmio.'],
             ['Para que serve', 'Ver a evolução dele ao longo da campanha.']])+'</h3>'+mesAMesGraf(R.P, repAtivo(), mesesDe(repAtivo()))+'</section>' : ''))));
    /* (par 71) o Diego (12/12/2026): "Agora deixe tudo isso em uma linha" e, em seguida, "Gráficos tira
       fora, e deixa somente o grafico acerto de metas, no resumo junto, dai pode redistribuir de novo
       com o gráfico". `.psv-lin` = à esquerda (`.psv-lin-e`) o Prêmio em cima da Saúde; à direita o
       gráfico do Acerto de metas (graficoHTML(H, 'a'), o mesmo da antiga aba). */
    return '<div class="psv-painel" id="psv-painel" role="tabpanel" aria-labelledby="psv-tab-'+S.aba+'" tabindex="0">'+corpo+'</div>';
  }

  /* 🎭 SIMULAÇÃO (TEMPORÁRIA). Das seis ideias de 05/12, três entraram na tela (ver o topo) e
     três continuam aqui porque dependem de dado que não existe: RITMO (precisa do mês em
     andamento), CLIENTES (contagem de clientes por representante) e MÊS ANTERIOR (histórico).
     ⚠️ DESLIGADA no par 19: o botão "Simular" saiu do cabeçalho a pedido do Diego, e nada na
        tela chama o simLigar(). O bloco ficou porque as três ideias ainda não foram julgadas.
     O botão "Simular" baixava (uma vez só) hub-positivacao-sim3.css e .js e entregava a tela ao
     `PSV_SIM.render`, que chama o `desenhar()` daqui com as variações de cada ideia.
     (sim3 = o sim2 acompanhando as ROTAS do par 14: o Ritmo passou a usar `K.Pcal`, o mês em
     ordem de calendário, porque ali o tempo precisa correr na ordem certa.)
     ⚠️ Fica NA TELA, e não num link: ele abre o app pelo menu e não clica em link do chat.
     ⚠️ Nada é gravado: `SIMON` vive só na memória, e um F5 desfaz. O que a simulação inventa
        está só no arquivo dela, nunca em POSITIVACOES.
     PARA TIRAR quando ele decidir: apagar este bloco (simLigar, simSair, SIMON, simBaixando),
     o KIT lá embaixo, a linha do SIMON no render(), a linha `[data-psv-sim]` no ligar(), o
     comentário do botão em acaoHTML(), o CAL e o `naOrdemDada` do juntar() (só o KIT usa), e
     o que o `opt` carrega só para a simulação (mesLinha, sub, corpo, depois, classe, ligar,
     semSimular) — sem `opt`, cartaoHTML() e `.psv-sems` também saem (só o Ritmo desenha). */
  var MAIN=null, SIMON=false, simBaixando=false;
  /* a tela está no ar? O `main` é o mesmo de todas as áreas do app: quem saiu da Campanha não
     pode ter outra tela redesenhada por cima (o arquivo da simulação chegando atrasado, ou a
     API de teste chamada pelo console em outra área). */
  function montada(){ return !!(MAIN && MAIN.querySelector('.psv')); }
  function simLigar(){
    var pronto=function(){
      if(!window.PSV_SIM || typeof window.PSV_SIM.render!=='function') return false;
      if(!montada()) return true;   // baixou, mas a pessoa já foi para outra tela: não desenha
      SIMON=true; render(MAIN); return true;
    };
    if(pronto() || simBaixando) return;
    simBaixando=true;
    var falhou=function(){ simBaixando=false; if(typeof toast==='function') toast('Não consegui carregar a simulação'); };
    // o CSS vai para o FIM do <body>: tem de vir depois do hub-positivacao86.css (que é carregado
    // no corpo da página) para as regras da simulação valerem sobre as da tela
    var css=document.createElement('link');
    css.rel='stylesheet'; css.href='hub-assets/hub-positivacao-sim3.css';
    css.onload=function(){
      var sc=document.createElement('script');
      sc.src='hub-assets/hub-positivacao-sim3.js';
      sc.onload=function(){ simBaixando=false; if(!pronto()) falhou(); };
      sc.onerror=falhou;
      document.body.appendChild(sc);
    };
    css.onerror=falhou;
    document.body.appendChild(css);
  }
  function simSair(){ SIMON=false; render(MAIN); }

  /* redesenha por dentro (aba, item, modo do histórico) e devolve o foco, sem rolar a página */
  function redesenhar(foco){
    if(!montada()) return;
    render(MAIN);
    var f=foco && MAIN.querySelector(foco);
    if(f){ try{ f.focus({ preventScroll:true }); }catch(e){ f.focus(); } }
  }
  function irAba(a, foco){
    if(a==='graf') a='resumo';   // (par 71) a aba Gráficos saiu
    if(!ABAS.some(function(x){ return x[0]===a; })) return;
    S.aba=a; S.ckAb=false;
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
    q('[data-modo]').forEach(function(b){ b.onclick=function(){
      var m=b.getAttribute('data-modo');
      if(!MODOS.some(function(x){ return x[0]===m; })) return;
      S.modo=m;
      redesenhar('[data-modo="'+m+'"]');
    }; });
    q('[data-hist]').forEach(function(b){ b.onclick=function(){
      var m=b.getAttribute('data-hist');
      if(!HIST.some(function(x){ return x[0]===m; })) return;
      S.hist=m;
      redesenhar('[data-hist="'+m+'"]');
    }; });
    q('[data-ex]').forEach(function(b){ b.onclick=function(){ S.ex=!S.ex; redesenhar('[data-ex]'); }; });
    // (par 29) a paleta da cor do check: abre/fecha no botão, escolhe na grade, Esc fecha
    q('[data-ck-ab]').forEach(function(b){ b.onclick=function(){
      S.ckAb=!S.ckAb;
      redesenhar(S.ckAb ? '[data-ck="'+S.ck+'"]' : '[data-ck-ab]');
    }; });
    q('[data-ck]').forEach(function(b){ b.onclick=function(){
      var v=b.getAttribute('data-ck');
      if(!ckValida(v)) return;
      S.ck=v; S.ckAb=false; ckGravar(v);
      redesenhar('[data-ck-ab]');
    }; });
    q('.psv-ckw').forEach(function(w){ w.onkeydown=function(e){
      if(e.key==='Escape' && S.ckAb){ e.stopPropagation(); S.ckAb=false; redesenhar('[data-ck-ab]'); }
    }; });
    ckFora();
    // SKUs: 🎭 o exemplo da divisão por SKU
    q('[data-exs]').forEach(function(b){ b.onclick=function(){ S.exs=!S.exs; redesenhar('[data-exs]'); }; });
    // Gráficos: qual dos três indicadores aparece
    q('[data-graf]').forEach(function(b){ b.onclick=function(){
      var g=b.getAttribute('data-graf');
      if(!EVOL.some(function(x){ return x[0]===g; })) return;
      S.graf=g;
      redesenhar('[data-graf="'+g+'"]');
    }; });
    // Campanha: "Atendimento | Foco" (ao lado do título)
    q('[data-camp]').forEach(function(b){ b.onclick=function(){
      var c=b.getAttribute('data-camp');
      if(!CAMP.some(function(x){ return x[0]===c; })) return;
      S.camp=c; S.nova=null; S.exc=false;
      redesenhar('[data-camp="'+c+'"]');
    }; });
    // Nova campanha (par 18): o botão, o seletor do mês, o formulário e a folha da criada
    q('[data-nova]').forEach(function(b){ b.onclick=function(){ abrirForm(null); }; });
    q('[data-filtros]').forEach(function(b){ b.onclick=function(){ S.fAb=!S.fAb; S.ddAb=null; redesenhar('[data-filtros]'); }; });   // (par 59)
    q('[data-hoje]').forEach(function(b){ b.onclick=function(){
      S.per=null; S.rep=null; S.ver=null; S.nova=null; S.exc=false; S.fAb=false; S.ddAb=null;
      redesenhar('[data-hoje]');
    }; });
    q('[data-mes]').forEach(function(s){ s.onchange=function(){
      var v=s.value || '';
      if(v==='todo'){ S.ver=null; S.per='todo'; S.nova=null; }   // (par 52)
      else if(v.charAt(0)==='p'){ S.ver=null; S.per=+v.slice(1); S.nova=null; } else S.ver=v || null;
      S.exc=false;
      redesenhar('[data-mes]');
    }; });
    // (par 47) o representante da ficha
    // (par 83) as listas do filtro (ddHTML)
    q('[data-dd-b]').forEach(function(b){ b.onclick=function(){
      var w=b.parentNode, ab=!w.classList.contains('ab');
      S.ddAb=ab ? w.getAttribute('data-dd') : null;   // (par 84) a lista de várias escolhas reabre depois de redesenhar
      q('.psv-dd.ab').forEach(function(o){ o.classList.remove('ab'); o.querySelector('[data-dd-b]').setAttribute('aria-expanded', 'false'); });
      if(ab){ w.classList.add('ab'); b.setAttribute('aria-expanded', 'true'); var on=w.querySelector('.psv-dd-o.on'); if(on){ on.scrollIntoView({ block:'nearest' }); on.focus({ preventScroll:true }); } }
    }; });
    q('[data-dd-v]').forEach(function(o){ o.onclick=function(){ escolher(o.closest('[data-dd]').getAttribute('data-dd'), o.getAttribute('data-dd-v')); }; });
    q('.psv-dd').forEach(function(w){ w.onkeydown=function(e){
      if(!w.classList.contains('ab')) return;
      var os=[].slice.call(w.querySelectorAll('.psv-dd-o')), k=os.indexOf(document.activeElement);
      if(e.key==='Escape'){ e.preventDefault(); e.stopPropagation(); S.ddAb=null; w.classList.remove('ab'); var bt=w.querySelector('[data-dd-b]'); bt.setAttribute('aria-expanded', 'false'); bt.focus(); }
      else if(e.key==='ArrowDown' || e.key==='ArrowUp'){ e.preventDefault(); var n=os[Math.max(0, Math.min(os.length-1, k+(e.key==='ArrowDown' ? 1 : -1)))]; if(n) n.focus(); }
    }; });
    q('[data-rep]').forEach(function(s){ s.onchange=function(){
      S.rep=s.value || null;
      redesenhar('[data-rep]');
    }; });
    q('[data-f-mes]').forEach(function(s){ s.onchange=function(){ S.nova.mes=s.value; }; });
    // o que a pessoa digita vai direto para o rascunho, sem redesenhar (o cursor fica onde está)
    q('[data-f-nome]').forEach(function(i){
      i.oninput=function(){
        S.nova.prods[+i.getAttribute('data-f-nome')]=i.value;
        // voltou a digitar: o aviso de erro some (direto no DOM, para não perder o cursor)
        var e=main.querySelector('.psv-f-erro');
        if(e){ e.parentNode.removeChild(e); S.nova.erro=''; }
      };
      i.onkeydown=function(e){ if(e.key==='Enter'){ e.preventDefault(); salvarForm(); } };
    });
    q('[data-f-alvo]').forEach(function(i){
      i.oninput=function(){
        S.nova.alvos[+i.getAttribute('data-f-alvo')]=i.value;
        var e=main.querySelector('.psv-f-erro');
        if(e){ e.parentNode.removeChild(e); S.nova.erro=''; }
      };
      i.onkeydown=function(e){ if(e.key==='Enter'){ e.preventDefault(); salvarForm(); } };
    });
    q('[data-f-add]').forEach(function(b){ b.onclick=function(){
      S.nova.prods.push(''); S.nova.alvos.push(''); S.nova.erro='';
      redesenhar('[data-f-nome="'+(S.nova.prods.length-1)+'"]');
    }; });
    q('[data-f-rem]').forEach(function(b){ b.onclick=function(){
      var i=+b.getAttribute('data-f-rem');
      S.nova.prods.splice(i, 1); S.nova.alvos.splice(i, 1); S.nova.erro='';
      redesenhar('[data-f-nome="'+Math.min(i, S.nova.prods.length-1)+'"]');
    }; });
    q('[data-f-canc]').forEach(function(b){ b.onclick=function(){
      S.nova=null;
      redesenhar(criada() ? '[data-nv-ed]' : '[data-nova]');
    }; });
    q('[data-f-ok]').forEach(function(b){ b.onclick=salvarForm; });
    q('[data-nv-ed]').forEach(function(b){ b.onclick=function(){ abrirForm(criada()); }; });
    q('[data-nv-exc]').forEach(function(b){ b.onclick=function(){ S.exc=true; redesenhar('[data-nv-nao]'); }; });
    q('[data-nv-nao]').forEach(function(b){ b.onclick=function(){ S.exc=false; redesenhar('[data-nv-exc]'); }; });
    q('[data-nv-sim]').forEach(function(b){ b.onclick=function(){
      var c=criada();
      CRIADAS=CRIADAS.filter(function(x){ return x!==c; });
      S.ver=null; S.exc=false;
      redesenhar('[data-nova]');
      avisar('Campanha excluída');
    }; });
    // O grupo na tela (Resumo, Representantes e SKUs): "Todos" (só em Representantes) ou um
    // grupo do mês. O botão guarda a POSIÇÃO (0 = Todos), e não o nome, para o nome do grupo
    // nunca ir parar num seletor de CSS.
    q('[data-item]').forEach(function(b){ b.onclick=function(){
      var i=+b.getAttribute('data-item'), L=doMes(fonte());
      S.item=(i>0 && L[i-1]) ? L[i-1].produto : 'todos';
      redesenhar('[data-item="'+i+'"]');
    }; });
    // Saúde: o "i" de cada indicador. Quem mostra a dica é o CSS (mouse em cima ou foco no
    // botão); aqui só o que o CSS não faz:
    //  · Esc fecha;
    //  · clicar ou tocar põe o foco À MÃO — o Safari não dá foco a botão clicado, e no toque
    //    não existe "passar o mouse": sem isso a dica nunca abriria no iPhone;
    //  · clicar ou tocar de novo no "i" já aberto fecha (`estava` = já tinha o foco antes do clique).
    // Fechar com o mouse ainda em cima do ícone pede a marca `fx` ("fechado de propósito"): o
    // CSS ignora o `:hover` enquanto ela estiver lá. Sai quando o mouse sai ou o foco volta.
    q('[data-inf]').forEach(function(b){
      var estava=false;
      var fechar=function(){ b.classList.add('fx'); b.blur(); };
      b.onkeydown=function(e){ if(e.key==='Escape'){ e.stopPropagation(); fechar(); } };
      b.onmousedown=function(){ estava=(document.activeElement===b); };
      b.onclick=function(){ if(estava) fechar(); else b.focus(); estava=false; };
      b.onfocus=function(){ b.classList.remove('fx'); };
      b.onmouseleave=function(){ b.classList.remove('fx'); };
    });
    if(typeof opt.ligar==='function') opt.ligar(main);
  }
  /* Desenha a tela. `opt` vem vazio no dia a dia; a simulação passa as variações dela.
     ⚠️ A SIMULAÇÃO (🎭) não tem abas nem a escolha da campanha: ela foi feita em cima da tela
        de uma página só (cartões + lista) e continua assim até o Diego decidir o que fica.
        Quem chama pela simulação sempre manda `semSimular`.
     O MÊS: `T` = todos os grupos do mês somados (a simulação e o "Todos" da aba
     Representantes) · `G` = o grupo na tela (o Resumo e a aba SKUs) · `R` = o que a aba
     Representantes mostra: `T` com "Todos" escolhido, senão o próprio `G`.
     (par 23) Até o par 22 o Resumo mostrava `T`. Com um grupo só, `G` e `T` são a mesma coisa. */
  function desenhar(main, opt){
    opt=opt||{};
    var sim=!!opt.semSimular;
    // a simulação desenha sempre em cima do dado de verdade; a tela, em cima de fonte()
    var L=doMes(sim ? POSITIVACOES : fonte()), P=juntar(L), T={ L:L, P:P, C:calc(P) };
    if(!CAMP.some(function(x){ return x[0]===S.camp; })) S.camp='foco';
    if(!ABAS.some(function(x){ return x[0]===S.aba; })) S.aba='resumo';
    if(S.aba==='skus' && (AT() || !L.some(function(x){ return x.skus && x.skus.length; }))) S.aba='resumo';   // (par 48) mês sem SKU
    // o grupo na tela: o escolhido (`S.item`), senão o último escolhido (`S.grupo`), senão o
    // primeiro do mês. Nome que não existe mais (outra lista de teste) cai no primeiro.
    var g=L.filter(function(p){ return p.produto===S.grupo; })[0] || L[0];
    if(S.item!=='todos'){
      var um=L.filter(function(p){ return p.produto===S.item; })[0];
      if(um) g=um;
      S.item=g.produto;
    }
    S.grupo=g.produto;
    var G={ L:L, P:g, C:(g===P ? T.C : calc(g)) }, R=(S.item==='todos') ? T : G;
    var titulo='Campanha', corpo, acao;
    if(!sim && GE()){
      corpo='<div class="psv-corpo">'+geralHTML()+'</div>'; acao=acaoHTML(P, opt);   // (par 56)
    } else if(!sim && S.nova && !AT()){
      // o formulário de nova campanha (ou de edição) ocupa a tela: sem abas e sem botões em cima
      corpo='<div class="psv-corpo">'+formHTML()+'</div>'; acao='';
    } else if(!sim && criada() && !AT()){
      // uma campanha criada na tela: ainda não tem número nenhum — só a folha dela
      corpo='<div class="psv-corpo">'+criadaHTML(criada())+'</div>';
      acao=acaoHTML(P, opt);
    } else {
      var H=(!sim && !opt.corpo && (S.aba==='hist' || S.aba==='resumo')) ? historico() : null;   // (par 71) o Resumo também usa (o gráfico)
      corpo=opt.corpo || ('<div class="psv-corpo">'+(sim
        ? cartoesHTML(P, T.C, opt)+rankHTML(P, T.C, opt)
        : abasHTML(G, R)+painelHTML(G, R, opt, H))+'</div>');
      acao=acaoHTML(P, opt);
    }
    var tela=(typeof _cpTela==='function')
      ? _cpTela(titulo+(sim ? '' : campHTML()), '', corpo, null, acao)
      : '<div style="padding:20px 4px 60px"><h2 style="font-size:20px;margin:0 0 20px">'+titulo+'</h2>'+corpo+'</div>';
    main.innerHTML='<div class="psv ckc-'+S.ck+(opt.classe?' '+opt.classe:'')+'">'+tela+(opt.depois||'')+'</div>';
    ligar(main, opt);
  }
  /* clicar fora da paleta aberta fecha (um ouvinte só, posto na primeira vez) */
  var ckOuvindo=false;
  function ckFora(){
    if(ckOuvindo) return;
    ckOuvindo=true;
    document.addEventListener('mousedown', function(e){
      // (par 59) a caixinha dos filtros fecha do mesmo jeito
      if(S.fAb && montada() && !(e.target && e.target.closest && e.target.closest('.psv-fw'))){ S.fAb=false; S.ddAb=null; redesenhar(); return; }
      if(!S.ckAb || !montada()) return;
      if(e.target && e.target.closest && e.target.closest('.psv-ckw')) return;
      S.ckAb=false; redesenhar();
    });
  }
  function render(main){
    if(!main) return;
    MAIN=main; DIA=hojeTxt();
    if(SIMON && window.PSV_SIM){ window.PSV_SIM.render(main, KIT); return; }
    desenhar(main, {});
  }
  /* A PORTA DE FORA (é o que o app chama: `PSV.render`). O index.html redesenha a área aberta
     a cada 60 s — o relógio da "Agenda de hoje" olha `currentTab`, que continua 'hoje' dentro
     do Comercial — e a cada sincronização. Até o par 16 isso refazia a tela inteira: o menu
     aberto fechava sozinho e o foco do teclado caía para fora da tela. O dado daqui é
     fixo: se a tela já está montada neste mesmo `main`, e o dia não virou, não há o que
     redesenhar. Por dentro (abas, filtros, simulação) continua valendo o render() de cima. */
  var DIA='';
  function hojeTxt(){ return new Date().toDateString(); }
  function renderDeFora(main){
    if(main && main===MAIN && DIA===hojeTxt() && main.querySelector('.psv')) return;
    render(main);
  }

  /* 🎭 o que a simulação recebe: o dado e as mesmas funções da tela, para ela não repetir conta.
     `P` = o mês (todos os itens), em ordem de ROTA, como a tela · `Pcal` = o mesmo mês em
     ordem de CALENDÁRIO, com o nome da rota em cada semana — só o Ritmo usa. */
  var KIT={ P:juntar(doMes(POSITIVACOES)), Pcal:juntar(doMes(CAL), true),
            calc:calc, esc:esc, attr:attr, soma:soma, n0:n0, n2:n2, kg:kg,
            bateu:bateu, pct:pct, pctNum:pctNum, larg:larg, CHECK:CHECK, cartaoHTML:cartaoHTML,
            cartoesLista:cartoesLista, nomeHTML:nomeHTML, cabListaHTML:cabListaHTML,
            LEG_META:LEG_META, desenhar:desenhar, sair:simSair };

  /* `_calc`, `_dif`, `_hist`, `_juntar` e `_teste` existem para conferir a conta pelo console;
     a tela não chama nenhum deles por fora. `_teste(lista)` — ver fonte(), lá em cima. */
  window.PSV={ render:renderDeFora, _calc:function(){ return calc(juntar(doMes(fonte()))); }, _dif:dif,
               _hist:historico, _juntar:function(L){ return juntar(L.map(porRota)); },
               _teste:function(lista){
                 TESTE=(lista && lista.length) ? lista.map(porRota) : null;
                 S.item=''; S.grupo=null; S.ver=null; S.nova=null; S.exc=false;
                 redesenhar();
                 return !!TESTE;
               },
               /* (par 23) os SKUs do grupo na tela, como a aba desenha (com o exemplo, se ligado) */
               _skus:function(){
                 var L=doMes(fonte()), g=L.filter(function(p){ return p.produto===S.grupo; })[0] || L[0];
                 return skusDe(g, S.exs);
               },
               exemploSku:function(b){ if(b!=null){ S.exs=!!b; redesenhar(); } return S.exs; },
               rep:function(n){ if(n!==undefined){ S.rep=n || null; redesenhar(); } return S.rep; },
               campanha:function(c){ if(c && CAMP.some(function(x){ return x[0]===c; })){ S.camp=c; S.nova=null; S.exc=false; redesenhar(); } return S.camp; },
               _criadas:function(){ return CRIADAS.map(function(c){ return { id:c.id, mes:c.mes, prods:c.prods.slice() }; }); },
               /* o grupo na tela: o nome de um grupo do mês, 'todos' (vale na aba Representantes)
                  ou '' = de volta ao padrão, o primeiro grupo */
               item:function(p){
                 if(p!=null){
                   if(doMes(fonte()).some(function(x){ return x.produto===p; })) S.item=p;
                   else if(p==='todos') S.item='todos';
                   else { S.item=''; S.grupo=null; }
                   redesenhar();
                 }
                 return S.item;
               },
               aba:function(a){ if(a) irAba(a, false); return S.aba; },
               modo:function(m){ if(m && MODOS.some(function(x){ return x[0]===m; })){ S.modo=m; redesenhar(); } return S.modo; },
               hist:function(m){ if(m && HIST.some(function(x){ return x[0]===m; })){ S.hist=m; redesenhar(); } return S.hist; },
               graf:function(g){ if(g && EVOL.some(function(x){ return x[0]===g; })){ S.graf=g; redesenhar(); } return S.graf; },
               exemplo:function(b){ if(b!=null && EX_OK){ S.ex=!!b; redesenhar(); } return exemploLigado(); } };
})();
