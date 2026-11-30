# Organograma — Blueprint

> **RH › Organograma** · 30/11/2026 · escrito antes dos mockups, de propósito.
> O que existe, o que está errado, o que vamos fazer, em qual ordem e como.
> **As decisões da seção 4 precisam da sua resposta antes de eu desenhar qualquer tela.**

---

## 1. Onde estamos hoje — medido, não estimado

Abri a tela e li o estado real, não o código só.

| | |
|---|---|
| Nós na árvore | **31** |
| Níveis | **3** (raiz → área → equipe → sub-equipe) |
| Filhos diretos da raiz | **19** |
| Largura natural do desenho | **2369 px** |
| Largura disponível | **1145 px** (tela de 1440) |
| Escala que o `_orgFit` aplica | **0,48** |
| Tamanho do nome na tela | **6 px** (o CSS pede 12,5) |
| Altura natural | **291 px**, com ~400 px de área vazia embaixo |

**Como funciona hoje**

- Dado em `taskflow_org`, uma árvore `{id, nome, cargo, filhos[]}` — **texto livre**, semeada por `_orgSeed()`.
- Dois modos: **Visualizar** (com `_orgFit`, que escala para caber na largura) e **Editar** (escala 1, tamanho real, com rolagem lateral).
- No Editar, o cartão mostra no hover: ✏️ editar · ➕ adicionar abaixo · 🗑️ excluir.
- Tem **Tela cheia** (`body.org-focus`) e **Restaurar exemplo**.
- **Não existe mover.** Nenhuma função reparenteia um nó.
- `_orgDel` exclui o nó **e tudo que está abaixo dele** ("Excluir Fulano e tudo abaixo?").

### Os dois modos têm públicos diferentes — e isso manda no desenho

| | **Visualizar** | **Editar** |
|---|---|---|
| Quem usa | **todo mundo no HUB** | quem mantém a estrutura |
| Quantas vezes | olha, entende, fecha | sessões longas, muitas mudanças |
| O que precisa | ler sem aprender nada, funcionar no celular, caber na tela | precisão, desfazer, cadastrar em lote |
| O que não pode | mostrar botão de editar, exigir zoom, pedir manual | perder uma mudança |

**Visualizar é uma publicação, não uma ferramenta.** É a tela em que um operador novo descobre a
quem recorrer. Isso é exatamente o oposto de hoje, onde o nome sai em 6&nbsp;px.

---

## 2. As quatro lacunas, que são diferentes entre si

Vale separar, porque cada um se resolve numa fase distinta e misturá-los é o que faz redesenho virar reforma.

**(a) Legibilidade — o ajuste automático mata a fonte.**
O `_orgFit` resolve "não ter rolagem lateral" sacrificando o texto. Com 19 irmãos lado a lado, a conta dá 48% e o nome vira 6 px. O desenho encolhe na horizontal **e não usa nada da vertical**: sobram 400 px de tela vazia embaixo. A raiz do problema não é o zoom, é o **layout em uma linha só**.

**(b) Estrutura do dado — "equipe" é uma frase, não pessoas.**
`{nome: "Marciel, Hitalo, Claudiomiro, Lisani, Matheus, Sabrina (limpeza)"}` é **uma** caixa. Não dá para contar gente, mover uma pessoa, filtrar, nem ligar com nada do app. O código até detecta isso por heurística (`!cargo && /,/.test(nome)` vira a classe `.equipe`) — é um remendo que admite o problema.

**(c) Falta mover.**
Era o seu pedido: *entrou gente nova, preciso organizar*. Hoje o caminho é **apagar e recriar** no pai certo — e, se o nó tinha filhos, eles vão junto para o lixo.

**(d) O braço direito não tem onde existir.**
Cada área tem um líder e um **braço direito**, e isso precisa aparecer. Hoje a árvore só sabe dizer
"é filho de" — um braço direito fica na mesma fila dos subordinados, indistinguível deles.

Isso tem nome e tem solução conhecida: é o nó **assistente** dos organogramas clássicos. O Visio o
posiciona *abaixo e ao lado* do chefe, pendurado na linha vertical **antes** da fila de subordinados
— o desenho já diz "este não é mais um da fila". É o tratamento que vou usar nos mockups.

⚠️ **E isso pode já estar no dado, escondido.** Alguns filhos únicos de hoje têm cara de braço
direito, não de equipe: **Valesca** sob o Stefano (PCP) é o caso mais claro. Se for, a migração da
fase 0 pode marcá-los — mas só com a sua confirmação, item a item.

---

## 3. O nó da questão: existem duas fontes de verdade

Isto é o que precisa ser decidido antes de desenhar, porque muda tudo.

**O app já tem gente de verdade.** Existe `people[]` — cada pessoa com `id`, `name`, `setor`, `macroSetor`, `archived` — e existe `setoresGestao`, um mapa `{"Administrativo|Custos": {gestores:[…], diretores:[…]}}`. Em cima disso rodam `getSetoresGerenciados()`, `getEquipeGerenciada()` e a aba **Equipe** inteira.

**O organograma é uma segunda estrutura, paralela, de texto.** As mesmas pessoas, escritas de novo, sem ligação nenhuma.

Três consequências concretas:

1. **Elas vão divergir.** Alguém entra, sai ou muda de setor no cadastro do app e o organograma não sabe. Ninguém vai lembrar de atualizar os dois.
2. **A hierarquia dos dois é de tipos diferentes.** O app é *pessoa → setor → gestores do setor*. O organograma é *pessoa → pessoa*. Não é a mesma pergunta: "quem é o gestor do setor de Custos" e "quem se reporta a quem" podem ter respostas distintas, e hoje ninguém sabe qual vale.
3. ⚠️ **`LS_ORG` não está na lista de dados compartilhados do guia de migração pro backend** (o comentário "GUILHERME — GUIA DE MIGRAÇÃO", por volta da linha 4661). A lista (A) tem `LS_PEOPLE`, `LS_SETORES_GESTAO` e mais vinte chaves; `taskflow_org` não está em nenhuma das duas listas. Do jeito que está escrito, o organograma **fica de fora da migração** — e ele é dado da empresa, não preferência de usuário. Isso entra no blueprint independentemente do resto.

---

## 4. Decisões — preciso das suas respostas

Minha recomendação em **negrito**. Responda só os números que quiser mudar.

| # | Pergunta | Opções | Recomendo |
|---|---|---|---|
| 1 | **Fonte da verdade** | (a) organograma segue árvore própria de texto · (b) passa a ler as pessoas reais do app · **(c) híbrido: o nó aponta para uma pessoa do cadastro quando ela existe, e aceita texto livre quando não existe** | **(c)** — (b) puro trava enquanto o cadastro não estiver completo; (a) perpetua a divergência |
| 2 | **Granularidade** | ~~caixa com vários nomes · cada pessoa é um nó~~ | ✅ **FEITO 30/11, na v3.** Estava decidido desde o começo e no dado desde a fase 0, mas o desenho só cumpriu agora: os nós `grupo` se dissolveram e cada pessoa é um cartão. Sem isso não havia como marcar ninguém como braço direito |
| 3 | **Como mover** | ~~arrastar · menu · os dois~~ | ✅ **DECIDIDO 30/11: formato 1.** Arrastar move a **função** (com tudo abaixo), e a lista lateral é destino — o alvo está sempre na tela, mesmo sendo a 17ª área. O menu `⋯` do cartão cobre o que arrastar não faz: trocar a pessoa, e o celular. Desenho em `claude.ai/artifact/3XZXCqPx9Y25Jo3XbhKEcn` |
| 4 | **Ao mover, leva quem está abaixo?** | **(a) sim, o ramo inteiro vai junto** · (b) pergunta toda vez | **(a)** — é o que Lucid e Syncfusion fazem, e é o que a cabeça espera |
| 5 | **Ao excluir, o que acontece com quem está abaixo?** | ~~apaga tudo · sobe um nível · pergunta~~ | ✅ **DECIDIDO 30/11: sobe um nível.** Construído na fase 2: o aviso diz para onde a equipe vai **antes do clique**, no menu e no modal |
| 6 | **Desfazer** | (a) não tem · **(b) desfazer do último movimento** | **(b)** — mover sem desfazer dá medo de usar, e medo de usar mata a tela |
| 7 | **Layout para 19 irmãos** | ~~uma linha e zoom · empilhar em coluna · quebrar em linhas~~ | ✅ **DECIDIDO 30/11: árvore clássica + menu lateral.** O Diego escolheu. A lista de áreas é a navegação, então **a largura passa a depender do que está selecionado, não das 19 áreas** — a árvore nunca encolhe. A "Visão geral" é o único ponto que quebra em linhas. Desenho em `claude.ai/artifact/7ckQdGyndHUvA3TnDz8372` |
| 8 | **Colapsar ramos** | (a) não · **(b) sim, e lembra o que estava fechado** | **(b)** |
| 9 | **O organograma é de pessoas ou de cargos?** | (a) pessoas · (b) cargos/setores · **(c) pessoa com o cargo embaixo, como hoje** | **(c)** — é o que já está e funciona |
| 10 | **Quem pode editar** | ~~todos · só quem mantém~~ | ✅ **DECIDIDO 30/11: vem do SERVIDOR, com o Guilherme.** Não é a tela que decide. A tela tem o gancho `window.hubOrgPodeEditar` (booleano ou função), que esconde o botão Editar — 🚨 **conveniência, não segurança**: o portão de verdade é o servidor recusar a escrita em `taskflow_org`. Ler continua sendo de todos |
| 11 | **Como marcar o braço direito** | (a) campo `bracoId` no líder, apontando um filho · **(b) marca `braco:true` no próprio nó da pessoa** · (c) um tipo de nó à parte | **(b)** — ele continua filho do líder, e a marca é só *o papel que ele exerce ali*. (a) cria um segundo jeito de dizer de quem a pessoa é filha, e dois jeitos sempre divergem |
| 12 | **Quantos braços direitos por líder** | **(a) um — marcar outro passa a marca** · (b) quantos quiser | **(a)** — foi o que você descreveu, e assim não existe estado de erro para tratar |
| 13 | **O braço direito pode ter equipe embaixo dele?** | **(a) sim** · (b) não | **(a)** — é comum o braço tocar a linha enquanto o líder faz o resto; e proibir seria regra inventada por mim |
| 14 | **Função pode ficar vaga?** | ~~não · sim~~ | ✅ **DECIDIDO 30/11: sim — "vaga aberta", em âmbar tracejado.** O Diego pediu. ⚠️ É isto que separa "mover pessoa" de "mover função": sem ela as duas viram a mesma operação. E resolve um apagão de informação — quando alguém sai, apagar o cartão apagaria junto o fato de que a área *precisa* daquela função |
| 15 | **A vaga aberta aparece no Visualizar, para todo mundo?** | (a) só para quem edita · **(b) sim, aparece no HUB** | **(b)** — é informação tanto quanto as pessoas, e o HUB é interno. Mostrada em três lugares ao mesmo tempo: contador no cabeçalho (que vira atalho), bolinha âmbar na área dentro da lista lateral, e o cartão com o cargo vago **e desde quando** — é o que transforma "falta gente" em "falta desde 12/11" |
| 16 | **Categorias das áreas** (Administrativo, Produção…) | ~~lista nova · a do app~~ | ✅ **DECIDIDO 30/11: a do app.** Campo `categoria` na ÁREA, escolhido de `macroSetores` — a mesma gaveta do `macroSetor` do cadastro de pessoas. Agrupa a lista lateral e a Visão geral. ⚠️ Nada é pré-atribuído: casaria 6 das 19 e erraria o resto |

**Duas perguntas abertas, que só você responde:**

- Os **dois "Estoque"** (Samuel L. e Cleusa) são o mesmo setor com dois responsáveis, ou setores diferentes?
- Na equipe do Rogério existe um terceiro nível solto — "Claudia, João, Julia" pendurado na lista de nomes. É sub-equipe de verdade ou foi engano?
- **Quem é o braço direito de cada uma das 19 áreas?** Vou precisar da lista. Alguns talvez já estejam
  na árvore como filho único (a Valesca do Stefano); os outros são gente nova a cadastrar. Se preferir,
  faço a tela primeiro e você preenche direto nela — é mais rápido que me ditar 19 nomes.

---

## 5. O que fazer, e em qual ordem

A ordem não é arbitrária: cada fase existe para a seguinte não precisar ser refeita.

### Fase 0 — Travar o dado *(sem mexer em tela)*
- `taskflow_org` entra na **lista (A)** do guia de migração pro backend.
- Migração dos nós de texto: `"Samuel, Luiza, Camila"` vira três nós-pessoa dentro de um nó-grupo, **uma vez só**, com versão no dado (`v:2`) para não rodar duas vezes.
- Cada nó ganha `pessoaId` (opcional) apontando para o `people[]`, casado por nome quando bater sem ambiguidade — e **deixado em branco quando não bater**, nunca chutado.
- Cada nó ganha `braco` (falso por padrão). A migração **não adivinha** quem é braço direito: deixa todo mundo falso e espera a marcação.
- Os `'—'` que o `_orgSalvar` possa ter gravado em `nome` viram vazio. ⚠️ Mas a migração **não cria vaga nenhuma**: um nome vazio herdado não é a mesma coisa que uma vaga que alguém abriu, e `vagaDesde` em branco deixa isso claro.
- *Pronto quando:* a tela desenha igualzinho à de hoje, com o dado novo por baixo. Nenhuma mudança visível.
- *Por que primeiro:* mover e desenhar em cima de string com vírgula é construir no barro.

### Fase 1 — Legibilidade *(só visualização)*
- ✅ **Menu lateral com as 19 áreas** (busca de pessoa inclusa) + árvore clássica à direita, mostrando Diego → a área selecionada. É o que tira a largura da equação, sem abrir mão do desenho que todo mundo reconhece.
- Item **"Visão geral"** no topo da lista, com as 19 áreas quebrando em linhas — o único lugar que abre mão da fila única.
- No celular a lista vira caixa de seleção no topo e a árvore empilha. **Mesma tela, sem versão separada.**
- **Vaga aberta em três lugares de uma vez:** contador no cabeçalho (clicável, lista só as vagas), bolinha âmbar na área dentro da lista lateral, e o cartão tracejado com o cargo e o "desde quando".
- **Braço direito sai da fila:** vai para um ramo lateral, pendurado na linha do líder antes dos subordinados, com um marcador próprio no cartão. É o que faz "líder + braço" ser lido como uma dupla, e não como chefe e mais um.
- Colapsar/expandir ramo, com o estado lembrado.
- Controle de zoom explícito (−/+/ajustar) no lugar do ajuste automático silencioso, e **piso de legibilidade**: nunca abaixo do tamanho em que o nome ainda se lê.
- *Pronto quando:* dá para ler os 31 nós na tela sem apertar os olhos, e sem rolagem horizontal **de página**.

### Fase 2 — Mover *(o seu pedido)*
- Arrastar e soltar com indicador de onde vai cair, mais "mover para…" por menu.
- O ramo vai junto. Bloqueio contra soltar um nó dentro do próprio ramo (ciclo).
- **Marcar e desmarcar braço direito** num clique, pelas mesmas ações do cartão. Marcar um segundo passa a marca do primeiro, sem erro nem aviso.
- ⚠️ **Um gesto, um significado:** arrastar move SEMPRE a função. Trocar a pessoa é ação com nome escrito, no `⋯`, e o menu é dividido em *função* e *pessoa* com a divisão visível — é exatamente a confusão que a tela precisa evitar.
- Soltar **em cima** de um cartão = novo chefe; soltar **entre dois** = só reordena. O desenho avisa qual antes de largar.
- Criar função pela `＋` do cartão ou por **＋ Nova área** no pé da lista. A função vem primeiro e **a pessoa é opcional** — é o que deixa desenhar a estrutura antes de ter gente para ela.
- Desfazer do último movimento.
- Excluir passa a promover os filhos, em vez de apagá-los.
- *Pronto quando:* entra gente nova e você reorganiza sem apagar nada.

### Fase 3 — Ligar nas pessoas de verdade
- Nó ligado ao `people[]` mostra foto, setor e — se fizer sentido — quantas tarefas em aberto.
- Aviso de divergência: quem está no cadastro e não está no organograma, e vice-versa.
- *Pronto quando:* o organograma deixa de ser uma segunda lista de gente.

### Fase 4 — Extras, se valer a pena
Busca com foco num ramo · contagem de pessoas por área · exportar/imprimir · histórico de quem estava onde.

---

## 6. Como fazer — o lado técnico

**Modelo alvo** (compatível com o de hoje; campos novos são opcionais)

```js
{ id, nome, cargo, tipo:'pessoa'|'grupo', braco:false, pessoaId:null, aberto:true, filhos:[] }
```

**O nó é uma FUNÇÃO que pode estar ocupada por uma PESSOA** — e o dado de hoje já faz essa separação
sem saber: `cargo` é a função ("Encarregado de turno"), `nome` é quem ocupa ("Airton"). A única coisa
que falta é a tela tratar como duas coisas, e aceitar `nome` vazio como **vaga** em vez de `'—'`.
Daí saem os três gestos: criar função · mover função (vai com a equipe) · mover pessoa (a função fica).

**Vaga aberta** = `nome` vazio, mais um `vagaDesde` (a data em que ficou vaga, gravada sozinha quando
a pessoa sai). ⚠️ Cuidado com o `_orgSalvar` de hoje: ele faz `n.nome = valor.trim() || '—'`, ou
seja, **grava um travessão quando o campo fica vazio**. Esse `'—'` precisa sair, senão a vaga nasce
com um nome falso e nunca é reconhecida como vaga.

⚠️ `tipo` e `braco` são **eixos diferentes** e não podem virar um campo só: `tipo` diz *o que o nó é*
(uma pessoa ou um grupo), `braco` diz *que papel ele exerce sob aquele líder*. Um braço direito é uma
pessoa como qualquer outra — muda só a posição dele no desenho.

**Layout condensado.** O desenho de hoje é `<ul>/<li>` com `display:inline-block` e as linhas feitas de `::before`/`::after`. Empilhar em coluna é trocar o `inline-block` por bloco num modo alternativo e redesenhar os conectores em L — mesma estrutura de HTML, CSS diferente. Não precisa de biblioteca.

**Braço direito.** Na hora de desenhar, os filhos de um nó saem separados em dois grupos: o marcado
vai para um ramo lateral, preso à linha vertical do líder acima da fila; o resto segue na fila normal.
No dado ele continua um filho igual aos outros, o que mantém mover, excluir e colapsar funcionando
sem caso especial. Como a marca vive no filho e não no pai, trocar de braço direito é mexer em um
campo booleano, não em dois registros.

**Mover.** HTML5 drag-and-drop nativo (`draggable`, `dragover`, `drop`) resolve no desktop; o menu "mover para…" cobre o resto. A operação é uma só — `mover(idQueVai, idDoNovoPai)` — que valida ciclo, remove do pai antigo, insere no novo e salva. O desfazer guarda `{id, paiAntigo, índice}`: uma pilha de um nível basta.

**O que não mexer.** `people[]`, `setoresGestao` e a aba Equipe continuam como estão. A Fase 3 **lê** o cadastro; não escreve nele. Mudar o cadastro de pessoas a partir do organograma é outra conversa, e bem maior.

---

## 7. Riscos, ditos antes

- **O dado é compartilhado.** Com o arrastar liberado, um clique errado de qualquer pessoa muda a estrutura para todo mundo. Por isso o desfazer é fase 2, e não fase 4.
- **Casar nome com pessoa vai errar.** Tem dois "Luciano" na equipe do Everaldo, dois "Matheus" em equipes diferentes e um "Diego" que é você e outro que está na Linha Salgados. Por isso o `pessoaId` fica em branco quando houver ambiguidade — chutar é pior que não ligar.
- **Arrastar no celular é ruim.** Daí o menu "mover para…" não ser opcional.
- **19 áreas num nível só é uma escolha da empresa, não um defeito de tela.** Nenhum layout faz 19 irmãos caberem confortavelmente. O condensado melhora muito; resolver de vez seria agrupar áreas (Produção, Administrativo, Apoio) — mas isso é decisão sua de organização, não minha de interface.

---

## 8. Fontes

Padrões conferidos em produtos do ramo, não em estudo de usabilidade — são práticas de mercado, não evidência testada:

- [draw.io — org chart layout](https://www.drawio.com/docs/manual/layouts/org-chart-layout/): linear é "claro, mas largo para equipes grandes"; *fishbone* empilha em duas colunas ao longo de um eixo e é compacto para pais com muitos filhos sem filhos.
- [Built — Displaying a Wide Org Chart](https://support.builtapp.com/docs/displaying-a-wide-org-chart): estruturas achatadas geram gráficos muito largos; a resposta deles é uma vista "Condensed Tree".
- [Lucid — mover e excluir no organograma](https://help.lucid.co/hc/en-us/articles/44819294208788): ao arrastar, os subordinados vão junto; ao excluir, eles passam a se reportar ao superior do excluído.
- [Syncfusion — Organizational Charts](https://www.syncfusion.com/diagram-sdk/organizational-charts): colapsar esconde filhos sem apagar; orientação e alinhamento definidos por sub-árvore, não só para o gráfico inteiro.
- [Anaplan — hierarchy chart](https://community.anaplan.com/discussion/162159/redesign-your-organization-in-seconds-a-leaders-and-builders-guide-to-the-new-hierarchy-chart): paginação por cartão — mostra os primeiros filhos e um "ver próximos".
- [Creately — large org charts](https://creately.com/blog/hr-planning/how-to-make-a-large-org-chart-readable/): colapsar ramos e focar num setor; e a vista nunca altera a hierarquia por baixo.
- [Visio — organization chart](https://support.microsoft.com/en-us/visio/create-an-organization-chart-in-visio) e a [documentação do Organization Chart Solution](https://technet.microsoft.com/en-us/library/cc751341.aspx): o nó **Assistant** é posicionado *abaixo e ao lado* do chefe, fora da fila dos subordinados — é o tratamento do braço direito. A Microsoft também sugere **linha pontilhada** para relações secundárias de reporte.
