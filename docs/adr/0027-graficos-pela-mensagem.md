# ADR-0027: Gráficos escolhidos pela mensagem

**Status:** Aceito
**Data:** 2026-12-09
**Decisores:** grupo do Formandos (dono do produto)
**Origem:** pergunta do dono: "foi feita alguma pesquisa sobre qual gráfico de comparativos usar para mostrar o dado de maneira mais fácil de entender?". A escolha já estava no código (`grafico-enquete.tsx`) e no guia de estudo (seção 3.8), mas sem justificativa com fontes. Esta ADR registra o porquê, com a pesquisa da área.

## Contexto

O site mostra números em sete lugares. Em cada um, a pessoa precisa entender uma coisa diferente:

| Tela | O que a pessoa precisa entender (a mensagem) |
|---|---|
| Relatório de votações (`/votacoes/relatorio`) | "Qual opção a turma prefere, e por quanto?" |
| Votos da enquete, admin (`/admin/votacoes/votos/[id]`) | "Quantos já votaram?" e "quem votou em quê?" |
| Minha situação, "Você pagou" (`/minha-situacao`) | "Quanto falta para eu quitar?" |
| Minha situação, "Caixa da turma" | "A turma está perto do previsto?" |
| Votações, lista de catálogos (`/votacoes`) | "Quanto falta eu responder?" |
| Tarefas (`/tarefas`) | "Quanto da lista já foi feito?" |
| Início da comissão (`/dashboard`) | "Tem alguma coisa pedindo ação agora?" |

**Não existe gráfico certo para tudo. Existe o gráfico certo para a mensagem.** Por isso a decisão começa pela pergunta que a pessoa faz à tela, e só depois chega ao tipo de gráfico. O guia do Financial Times (Visual Vocabulary) faz o mesmo: ele organiza os gráficos em nove tipos de relação (desvio, correlação, ranking, distribuição, mudança no tempo, magnitude, parte do todo, espacial e fluxo). Primeiro se escolhe a relação, depois o gráfico.

## O que a pesquisa diz

1. **Cleveland e McGill (1984).** Eles mediram com que precisão as pessoas leem valores codificados de formas diferentes. A ordem, da mais precisa para a menos precisa:
   1. posição numa escala comum;
   2. posição em escalas não alinhadas;
   3. comprimento;
   4. direção e ângulo;
   5. área;
   6. volume e curvatura;
   7. sombreamento e saturação de cor.

   A regra prática que eles propõem é usar a tarefa mais alta da lista que o dado permitir. Barras que partem do mesmo zero usam as duas primeiras (posição e comprimento). A pizza depende de ângulo, arco e área, que ficam mais abaixo.
2. **Heer e Bostock (2010)** repetiram os experimentos com centenas de pessoas pela internet. A ordem se manteve no geral.
3. **A ordem não é lei.**
   - Spence e Lewandowsky (1991) mostraram que, para ler **proporções**, pizza e barra ficam quase empatadas. A pizza até ganha um pouco quando a pergunta é "estas duas fatias juntas passam da metade?".
   - Skau e Kosara (2016) mostraram que, na pizza, as pessoas leem mais o arco e a área do que o ângulo. A rosca (donut) é tão precisa quanto a pizza.
   - Davis e outros (2022) mostraram que a ordem muda de pessoa para pessoa.

   Conclusão: a pizza não é proibida. Ela serve quando a mensagem é "parte de um todo que soma 100%" e há poucas fatias. Para **comparar opções entre si**, a barra é melhor.
4. **Munzner (Visualization Analysis and Design, 2014)** resume em dois princípios:
   - **Expressividade:** o gráfico mostra o dado como ele é. Categorias sem ordem natural (opções de buffet) pedem barras, não linhas.
   - **Efetividade:** o dado mais importante vai no canal mais preciso, que é a posição e o comprimento.
5. **Correll, Bertini e Franconeri (2020)** mostraram que, numa barra que não começa no zero, a pessoa vê uma diferença maior do que a real. O efeito continua mesmo quando a pessoa sabe que o eixo foi cortado. Em barras, o zero é obrigatório.
6. **Stephen Few:**
   - O ensaio "Save the pies for dessert" (2007) mostra que a barra, por ter escala, deixa ler percentuais quebrados, que a pizza não deixa.
   - O livro *Information Dashboard Design* (2006) e o bullet graph trocam velocímetros e mostradores por uma barra simples com a meta ao lado. O mostrador gasta espaço, enfeita e mostra pouco contexto.
7. **Acessibilidade (W3C WAI e WCAG 1.1.1).** Um gráfico é uma imagem complexa. Ele precisa de um texto curto que diga o que é e de uma alternativa completa, que costuma ser uma tabela de dados.

## Decisão

### 1. Regra geral: escolher pela mensagem

Antes de desenhar qualquer gráfico, escrever em uma frase a pergunta que ele responde (a coluna "mensagem" da tabela acima). Depois, escolher a forma por esta tabela:

| Mensagem | Forma no Formandos | Evitar |
|---|---|---|
| Comparar opções entre si (ranking) | Barras horizontais, ordenadas da maior para a menor, com o número na ponta | Pizza, rosca, barras 3D |
| Um valor em relação a uma meta ou total ("X de Y") | O número grande e, embaixo, uma barra de progresso fina | Velocímetro, mostrador, rosca de progresso |
| Algo pede ação agora | Só o número, com link para a tela onde se age | Gráfico de qualquer tipo |
| Parte de um todo com 2 ou 3 partes que somam 100% | Barra empilhada; uma pizza só se for preciso | Pizza com mais de 3 fatias |
| Mudança ao longo do tempo (ainda não existe no site) | Linha | Barras para séries longas |

### 2. Como cada tela fica (e já está no código)

1. **Relatório de votações: barras horizontais** (`src/components/features/grafico-enquete.tsx`).
   - **Horizontais** porque os nomes das opções são longos ("Buffet completo com bebidas") e cabem à esquerda, em até duas linhas, sem girar o texto.
   - **Ordenadas por votos** (`src/lib/relatorio.ts:112`). Assim a ordem visual já responde "qual ganhou", e a pessoa não precisa comparar barras soltas.
   - **Começam no zero** (`domain={[0, "dataMax"]}`), para não aumentar diferenças (Correll e outros, 2020).
   - **"votos · %" na ponta da barra.** A barra mostra a diferença e o número dá o valor exato, então ninguém precisa estimar o tamanho a olho.
   - **Uma cor só** (`--viz-serie-1`), validada para o tema claro e o escuro. Todas as barras medem a mesma coisa, e cores diferentes sugeririam categorias que não existem.
   - **Sem pizza, por um motivo do próprio dado.** Em enquete de múltipla escolha, o percentual é sobre quem respondeu e a soma passa de 100% (`relatorio.ts:11`). Não existe "todo" para dividir em fatias. Uma pizza aqui estaria errada, e não só mais difícil de ler.
   - **Alternativas acessíveis.** O `aria-label` traz o resumo dos resultados e o botão "Ver como tabela" mostra os dados completos (W3C, ADR-0015).
2. **"X de Y" com barra de progresso:** dashboard, lista de votações, tarefas, Minha situação e participação na enquete do admin.
   - O **número vem primeiro e em destaque**. A barra só reforça a ideia de "quanto falta".
   - A barra tem escala de 0 a 100% e nunca passa disso (`Math.min(100, …)` no caixa).
   - **Quando o texto ao lado já diz o número, a barra fica fora da leitura** (`aria-hidden`), para o leitor de tela não repetir a informação. Quando a barra é a única forma de ler o dado, ela tem `aria-label`.
3. **Indicadores do Início:** número com link, e barra só quando existe um total. "Dúvidas sem resposta" não tem total, então mostra só o número. A mensagem é "tem coisa para fazer", não "quanto do total".
4. **Votos da enquete, admin:** a mensagem principal é **conferir quem votou em quê**. Por isso a tela é uma lista, com a contagem, uma barra fina e os nomes de cada opção. As opções vêm da mais votada para a menos votada, como no relatório, e no empate segue a ordem do catálogo. O selo "Mais votada" continua. (Primeiro a tela seguia a ordem do catálogo; o dono pediu para ordenar em 2026-12-09.)
5. **Vitrine:** as barras são um exemplo animado, marcado como "Exemplo ilustrativo". Não são dados reais.

### 3. Regras para gráficos novos

1. Escrever a mensagem em uma frase antes de escolher o gráfico.
2. Barras sempre começam no zero.
3. Ordenar pelo valor quando as categorias não têm ordem natural. Quando têm (meses, parcelas), manter a ordem natural.
4. Mostrar o número junto da forma. O gráfico mostra a diferença e o número mostra o valor.
5. Usar uma cor por série, não uma cor por barra. A cor nova precisa de contraste de pelo menos 4,5:1 (regra do dono) e precisa ser validada nos dois temas.
6. Não usar 3D, sombra na barra, velocímetro ou rosca de progresso.
7. Todo gráfico tem um texto curto (`aria-label`) e uma tabela ou lista com os mesmos dados.
8. Nada de gráfico quando um número sozinho responde a pergunta.

## Alternativas consideradas

| Alternativa | Por que não |
|---|---|
| Pizza ou rosca no relatório de votações | Comparar opções é ler ângulo e área, que ficam abaixo de posição e comprimento (Cleveland e McGill). Em múltipla escolha, a soma passa de 100% e a pizza fica errada. Com 5 ou mais opções, as fatias pequenas ficam ilegíveis. |
| Barras verticais (colunas) | Os nomes das opções são longos. Na vertical, o texto precisaria girar ou ser cortado, principalmente no celular. |
| Velocímetro ou rosca para "quanto já paguei" | Ocupa mais espaço e mostra menos. Ler um arco é menos preciso do que ler o comprimento de uma barra (Few, bullet graph). |
| Só tabela, sem gráfico | A tabela é exata, mas não mostra de imediato quem ganhou e por quanto. Ela fica como alternativa ("Ver como tabela"), não como forma principal. |
| Gráfico de pontos (dot plot), recomendado por Cleveland | É tão preciso quanto a barra, mas menos conhecido pela turma. A barra horizontal tem a mesma precisão e é mais familiar. |
| Manter a ordem do catálogo na tela de votos do admin | Ajudava a achar cada opção, mas deixava a tela diferente do relatório. O dono preferiu a mesma regra nas duas: ordenar por votos. |

## Consequências

**Fica melhor**
- A escolha de cada gráfico tem um motivo escrito e fontes que dá para citar na apresentação.
- Quem criar um gráfico novo tem uma regra curta para seguir: a mensagem primeiro, depois a forma.
- O mesmo dado chega a quem usa leitor de tela, pelo resumo e pela tabela.

**Fica pior ou mais difícil**
- **Não houve teste com usuários reais** sobre os gráficos. A decisão se apoia na pesquisa da área, não em dados da turma. Para validar, mostrar o relatório a 3 ou 5 formandos e pedir: "qual opção ganhou, e por quanto?". Medir quanto tempo cada um leva e se acerta. Comparar com a tabela.
- A pesquisa mede o "leitor médio", e Davis e outros (2022) mostram que pessoas diferentes leem de formas diferentes. Isso reforça a necessidade de manter sempre a tabela ao lado do gráfico.

**Arquivos**
- `src/components/features/grafico-enquete.tsx`, `src/components/features/grafico-enquete-lazy.tsx`, `src/lib/relatorio.ts`, `src/components/ui/progress.tsx`, `src/app/globals.css` (`--viz-serie-1`).
- Telas: `/votacoes/relatorio`, `/admin/votacoes/votos/[enqueteId]`, `/minha-situacao`, `/votacoes`, `/tarefas`, `/dashboard`.

## Referências

1. CLEVELAND, W. S.; McGILL, R. Graphical Perception: Theory, Experimentation, and Application to the Development of Graphical Methods. *Journal of the American Statistical Association*, v. 79, n. 387, p. 531–554, 1984. DOI: 10.1080/01621459.1984.10478080.
2. HEER, J.; BOSTOCK, M. Crowdsourcing Graphical Perception: Using Mechanical Turk to Assess Visualization Design. In: *Proceedings of CHI 2010*, p. 203–212. DOI: 10.1145/1753326.1753357.
3. SPENCE, I.; LEWANDOWSKY, S. Displaying Proportions and Percentages. *Applied Cognitive Psychology*, v. 5, 1991.
4. SKAU, D.; KOSARA, R. Arcs, Angles, or Areas: Individual Data Encodings in Pie and Donut Charts. *Computer Graphics Forum (EuroVis)*, v. 35, n. 3, p. 121–130, 2016.
5. DAVIS, R. et al. The Risks of Ranking: Revisiting Graphical Perception to Model Individual Differences in Visualization Performance. arXiv:2212.10533, 2022.
6. MUNZNER, T. *Visualization Analysis and Design*. CRC Press, 2014. Capítulo 5 (marcas e canais).
7. CORRELL, M.; BERTINI, E.; FRANCONERI, S. Truncating the Y-Axis: Threat or Menace? In: *Proceedings of CHI 2020*. DOI: 10.1145/3313831.3376222.
8. FEW, S. Save the Pies for Dessert. *Perceptual Edge Visual Business Intelligence Newsletter*, ago. 2007.
9. FEW, S. *Information Dashboard Design*. O'Reilly, 2006. Ver também: Bullet Graph Design Specification.
10. FINANCIAL TIMES. Visual Vocabulary. Disponível em: https://github.com/Financial-Times/chart-doctor/tree/main/visual-vocabulary.
11. W3C WAI. Complex Images (tutorial). Disponível em: https://www.w3.org/WAI/tutorials/images/complex/. Ver também WCAG 2.1, critério 1.1.1 Non-text Content.
