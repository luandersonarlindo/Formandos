<div class="capa">
<div class="inst">UNIFACOL – CENTRO UNIVERSITÁRIO FACOL</div>
<div class="curso">Bacharelado em Sistemas de Informação</div>
<img src="unifacol.png" alt="Logotipo da Unifacol – Centro Universitário Facol">
<div class="produto">FORMANDOS</div>
<div class="tipo">Documentação Final do Projeto</div>
<div class="disc">Fábrica de Software · Professor: Gustavo Barros Lins</div>
<div class="equipe"><b>Integrantes:</b>Luanderson Arlindo<br>Luiz Orlando<br>José Renato<br>Marcos Vinícius</div>
<div class="data">Vitória de Santo Antão – PE, dezembro de 2026</div>
<div class="versao">Versão 2.0 — consolidação das entregas de 01/09/2026 a 24/11/2026</div>
</div>

<div class="controle">
<p class="titulo-solto">Controle de Versão</p>

| Versão | Etapa | Data | Descrição |
|:---:|---|:---:|---|
| 1.0 | Planejamento | 01/09/2026 | Kick-off do projeto, Sprint Backlog da Sprint 1 e Definição do MVP. |
| 1.1 | Concepção | 08/09/2026 | Termo de Abertura do Projeto, Visão do Produto e Papéis e Responsabilidades. |
| 1.2 | Levantamento | 15/09/2026 | Registro e análise de stakeholders e requisitos prioritários (funcionais, não funcionais e regras de negócio). |
| 1.3 | Técnica | 22/09/2026 | Arquitetura inicial e organização do repositório Git. Em 26/09, revisão dos documentos de 01/09 a 22/09 no encerramento da Sprint 1. |
| 1.4 | Execução | 29/09 a 13/10/2026 | Incremento funcional da Sprint 1, fechamento da sprint com revisão dos artefatos e Apresentação da Fábrica (AV I). |
| 1.5 | Controle | 20/10 a 03/11/2026 | Revisão, retrospectiva e planejamento da Sprint 2; Status Report de código, documentação e qualidade; plano, casos e resultados de testes. |
| 1.6 | Encerramento | 10/11 a 24/11/2026 | Sprint 2 (revisada em 07/11 contra o repositório), Sprint Backlog da Sprint 3, Status Report II e entrega final do produto e da documentação. |
| 2.0 | Documentação Final | 07/12/2026 | Consolidação de todas as entregas em um volume único, organizado pelas etapas do ciclo de vida e alinhado à versão publicada do produto (ramo `main`, na Vercel). |

<p class="legenda">Tabela 0.1: Controle de versão da documentação</p>
</div>

<!-- SUMARIO -->

# 1 Introdução

## 1.1 O Formandos em resumo

O **Formandos** é um aplicativo web para organizar a formatura de uma turma. Ele resolve um problema concreto: hoje, as decisões, as dúvidas e as tarefas da festa ficam espalhadas em grupos de mensagens e planilhas, e a turma não sabe o que foi decidido nem por quê.

No Formandos, a comissão organizadora publica enquetes e os formandos votam. O resultado sai em um relatório com gráficos. As dúvidas são enviadas uma vez, os colegas votam nelas e a comissão responde oficialmente. Tarefas, programação, contagem regressiva, confirmação de presença, avisos e fornecedores ficam no mesmo lugar, à vista de toda a turma.

O público são as **comissões de formatura** e os **formandos** de turmas de ensino superior. Cada turma é um espaço privado, e só entra quem recebe o código de convite.

Este documento reúne a documentação do projeto, organizada pelas sete etapas do ciclo de vida do software. Ele descreve a versão publicada do produto: o ramo `main` do repositório, implantado na Vercel com o banco de dados no Neon.

## 1.2 O problema

Uma formatura de ensino superior reúne de 30 a 100 formandos, uma comissão de poucas pessoas e meses de preparação. Nesse tempo, a turma precisa decidir muita coisa: formato da festa, local, comida, bebida, música, traje, fotografia e o valor que cada um vai pagar. Hoje quase tudo isso acontece no grupo de mensagens da turma, com apoio de planilhas e conversas particulares. Essas ferramentas servem para conversar, mas não servem para decidir, registrar nem acompanhar. Os problemas se repetem em quase toda turma e aparecem em quatro frentes.

#### Na hora de decidir

- **Decide quem fala mais alto.** No grupo, a opinião de quem escreve mais parece ser a da turma. Quem lê e não comenta não é contado, e a preferência real da maioria nunca aparece.
- **A enquete do aplicativo de mensagens não basta.** Ela tem uma pergunta solta, sem categoria e sem descrição das opções. Cada enquete nova empurra a anterior para cima, e ninguém consegue ver todas juntas nem comparar os resultados.
- **O voto de um influencia o do outro.** Na enquete do grupo, todos veem em tempo real quem votou em quê. Muita gente segue a maioria ou deixa de votar para não se expor.
- **Não se sabe quem ainda não votou.** A comissão não tem como saber se 20 votos representam a turma inteira ou só metade dela, nem a quem cobrar a participação.
- **A decisão não fica registrada.** Semanas depois, ninguém lembra se o local foi decidido ou só discutido, e o assunto volta para o grupo.

#### Na comunicação

- **Dúvidas repetidas.** A mesma pergunta ("até quando posso pagar?", "posso levar acompanhante?") é feita várias vezes, porque quem chega depois não acha a resposta no histórico.
- **Respostas sem dono.** Qualquer colega responde, às vezes com informações diferentes. Não fica claro qual é a resposta oficial da comissão.
- **Avisos que afundam.** Um aviso importante, como um prazo ou uma mudança de horário, some no meio de dezenas de mensagens no mesmo dia.
- **Não se sabe o que mais preocupa a turma.** Sem uma forma de apoiar a dúvida do colega, a comissão não sabe quais perguntas interessam a muita gente e devem ser respondidas primeiro.

#### Na organização do evento

- **Tarefas sem responsável nem prazo.** "Alguém vai ver o fotógrafo" vira tarefa de ninguém. A comissão só descobre o atraso quando o prazo já passou.
- **Informações do evento espalhadas.** Data, horário, endereço, traje e programação ficam em mensagens fixadas, imagens e documentos diferentes, e cada um tem uma versão.
- **Ninguém sabe quantas pessoas vão.** Para fechar o espaço e o buffet, a comissão precisa saber quem vai e quantos acompanhantes leva. Hoje isso é feito com lista no grupo ou mensagem individual, e o número nunca fecha.
- **Contatos de fornecedores perdidos.** Os fornecedores indicados (buffet, fotografia, decoração) ficam no histórico do grupo, sem categoria e sem contato fácil de achar.

#### Para a comissão e para a privacidade

- **A comissão trabalha sem números.** Ela não tem uma visão única de quanto a turma já participou: votos, presença confirmada, dúvidas sem resposta e tarefas abertas.
- **A comissão fica sobrecarregada.** Poucas pessoas respondem às mesmas perguntas, cobram cada colega em particular e reúnem os resultados à mão.
- **Exposição de dados pessoais.** No grupo, o telefone de todos fica visível para todos, e a enquete mostra o voto de cada um. Não há controle de quem entra nem de quem sai.

A tabela liga cada frente do problema à resposta do Formandos.

| Problema | Resposta do Formandos |
|---|---|
| Decide quem fala mais alto; a enquete do grupo não basta | Enquetes organizadas por categoria, com opções descritas, escolha única ou múltipla e opção neutra |
| O voto de um influencia o do outro | O relatório da turma mostra só os totais, nunca quem votou em quê |
| Não se sabe quem ainda não votou | A comissão vê a participação de cada membro e quem falta votar |
| A decisão não fica registrada | A comissão registra a decisão de cada pergunta, e a votação daquela pergunta se encerra |
| Dúvidas repetidas e respostas sem dono | Cada dúvida é enviada uma vez, recebe votos dos colegas e ganha uma resposta oficial da comissão |
| Avisos que afundam | Mural de avisos da turma, separado das conversas |
| Tarefas sem responsável nem prazo | Tarefas com responsável, prazo, status e progresso geral |
| Informações do evento espalhadas | Dashboard com data, local, mapa, programação e contagem regressiva |
| Ninguém sabe quantas pessoas vão | Confirmação de presença (vou, talvez, não vou) com número de acompanhantes |
| Contatos de fornecedores perdidos | Vitrine de fornecedores por categoria, com contato |
| A comissão trabalha sem números | Indicadores no dashboard: votos, presença, dúvidas sem resposta e tarefas abertas |
| Exposição de dados pessoais | Turma privada, com entrada só por código de convite e votos visíveis só para a comissão |

<p class="legenda">Tabela 1.1: Problemas da organização da formatura e a resposta do Formandos</p>

## 1.3 O que o produto faz

O uso segue um caminho simples:

1. Um membro da comissão cria a conta (com Google ou com email e senha), cria a turma e cadastra os dados do evento.
2. A comissão envia o **código de convite** aos colegas. Quem entra com o código vira participante da turma.
3. A turma vota nas enquetes do **catálogo padrão** (10 categorias e 23 perguntas, como local, comida, música e formato da festa) ou em catálogos criados pela comissão.
4. O **relatório** mostra a opção mais votada de cada pergunta, com gráfico. A comissão vê quem já votou para cobrar a participação, mas a turma vê só os totais.
5. A comissão registra a **decisão** de cada pergunta, responde às dúvidas, distribui as tarefas e acompanha a confirmação de presença até o dia da festa.

O produto tem três papéis: o **participante** (formando), o **administrador da turma** (comissão organizadora) e o **administrador master** (quem gere toda a plataforma). A tabela resume o que cada pessoa faz em cada parte do produto.

| Parte do produto | O que a pessoa faz |
|---|---|
| Acesso | Entra com Google ou com email e senha, confirma o email, recupera a senha e entra na turma por convite |
| Votação | Vota por categoria, com opção neutra, muda o voto até a decisão, acompanha o próprio progresso e lê o relatório; a comissão cria catálogos e registra a decisão |
| Dúvidas | Envia dúvidas e vota nas dúvidas dos colegas; as mais votadas sobem; a comissão responde, destaca, reabre e apaga |
| Organização | Acompanha o evento com contagem regressiva, programação, tarefas com responsável e prazo, avisos, confirmação de presença e fornecedores indicados |
| Administração | A comissão gere dados do evento, membros, papéis e convite; o master gere todas as turmas e usuários |

<p class="legenda">Tabela 1.2: O que o Formandos faz</p>

O Formandos **não** é sistema de pagamento, de contratos nem de venda de ingressos. Ele também não substitui o contato com os fornecedores: apenas os divulga para a turma.

## 1.4 O produto na prática

As telas a seguir são da versão documentada (ramo `main`), com uma turma de exemplo e dados fictícios.

<div class="figura">
<img src="telas/home.png" class="tela" alt="Página inicial pública do Formandos">
<p class="legenda">Figura 1.1: Página inicial, que apresenta o produto a quem ainda não entrou</p>
</div>

<div class="figura">
<img src="telas/dashboard.png" class="tela" alt="Dashboard da turma com contagem regressiva e indicadores">
<p class="legenda">Figura 1.2: Dashboard da turma: contagem regressiva, data e local do evento, confirmação de presença e indicadores para a comissão</p>
</div>

<div class="figura">
<img src="telas/celular-votar.png" class="tela celular" alt="Tela de votação no celular">
<p class="legenda">Figura 1.3: Votação no celular: o formando responde às perguntas de cada categoria e acompanha o progresso</p>
</div>

<div class="figura">
<img src="telas/votacoes-relatorio.png" class="tela" alt="Relatório das votações com gráfico de barras">
<p class="legenda">Figura 1.4: Relatório das votações: a opção mais votada em destaque e o gráfico de cada pergunta, só com totais</p>
</div>

<div class="figura">
<img src="telas/duvidas.png" class="tela" alt="Tela de dúvidas com votos e resposta da comissão">
<p class="legenda">Figura 1.5: Dúvidas: as mais votadas aparecem primeiro, e a comissão responde, destaca ou apaga</p>
</div>

<div class="figura">
<img src="telas/tarefas.png" class="tela" alt="Tela de tarefas com progresso e status">
<p class="legenda">Figura 1.6: Tarefas da formatura, com responsável, prazo, status e progresso geral</p>
</div>

## 1.5 Identificação do projeto

<div class="ident">

| Item | Informação |
|---|---|
| Nome do projeto | Formandos |
| Descrição curta | Aplicativo web em que a turma vota nas decisões da formatura, tira dúvidas com a comissão e acompanha tarefas, presença, programação e fornecedores |
| Tipo de projeto | Desenvolvimento de software — aplicativo web |
| Público | Comissões de formatura e formandos de turmas de ensino superior |
| Instituição | UNIFACOL – Centro Universitário Facol |
| Curso | Bacharelado em Sistemas de Informação |
| Disciplina | Fábrica de Software |
| Professor responsável | Gustavo Barros Lins |
| Equipe | Luanderson Arlindo, Luiz Orlando, José Renato e Marcos Vinícius |
| Responsável pelo repositório | Luanderson Arlindo |
| Repositório | https://github.com/luandersonarlindo/Formandos |
| Tecnologias principais | Next.js 16, React 19, TypeScript, PostgreSQL, Better Auth, Tailwind CSS |
| Versão documentada | Ramo `main` do repositório, implantado na Vercel com banco Neon |
| Início do projeto | 01/09/2026 (kick-off) |
| Término do ciclo | 24/11/2026 (entrega final) |

</div>

<p class="legenda">Tabela 1.3: Identificação do projeto</p>

## 1.6 Linha do tempo das entregas

O *Cronograma de Entregas – 2026* da disciplina definiu treze marcos semanais. A tabela agrupa os marcos pelas etapas do ciclo de vida e indica o capítulo de cada etapa.

| Etapa | Datas | Entregas do cronograma | Capítulo |
|---|:---:|---|:---:|
| Planejamento | 01/09/2026 | Kick-off · Sprint Backlog · Definição do MVP | 2 |
| Concepção | 08/09/2026 | Termo de Abertura · Visão do Produto · Papéis | 3 |
| Levantamento | 15/09/2026 | Stakeholders · Requisitos Prioritários | 4 |
| Técnica | 22/09/2026 | Arquitetura Inicial · Organização do Repositório Git | 5 |
| Execução | 29/09, 06/10 e 13/10/2026 | Sprint 1: incremento funcional · Fechamento da Sprint 1 · Apresentação da Fábrica (AV I) | 6 |
| Controle | 20/10, 27/10 e 03/11/2026 | Revisão, Retrospectiva e Planejamento da Sprint 2 · Status Report · Plano, Casos e Resultados de Testes | 7 |
| Encerramento | 10/11, 17/11 e 24/11/2026 | Sprint 2 · Sprint Backlog da Sprint 3 · Status Report II · Entrega Final | 8 |

<p class="legenda">Tabela 1.4: Entregas do cronograma por etapa do ciclo de vida</p>

## 1.7 Como este documento está organizado

Os capítulos 2 a 8 seguem as etapas do ciclo de vida: Planejamento (2), Concepção (3), Levantamento (4), Técnica (5), Execução (6), Controle (7) e Encerramento (8). Dentro de cada etapa, as entregas aparecem na ordem do cronograma, com a data de entrega no início. Os anexos detalham a segurança da informação, o sistema de design e a implantação na Vercel.

# 2 Planejamento

A etapa de Planejamento definiu o problema, o produto, a equipe, a forma de trabalho, o primeiro backlog e o MVP.

<p class="entrega">Entrega de 01/09/2026 — Kick-off + Sprint Backlog + definição do MVP. Versão revisada em 26/09/2026, no encerramento da Sprint 1.</p>

## 2.1 Kick-off

### 2.1.1 Objetivo do kick-off

O kick-off alinhou a equipe sobre **o que** seria construído, **por quê**, **por quem** e **até quando**, antes de escrever a primeira linha de código. O documento registrou o ponto de partida do projeto: o problema, o objetivo, o escopo inicial, a equipe, o cronograma, a forma de trabalho e os riscos.

### 2.1.2 Evolução do pensamento até a Sprint 1

O kick-off foi revisado em 26/09/2026, no encerramento da Sprint 1. A tabela mostra as decisões que mudaram entre o alinhamento e o primeiro incremento, e o motivo de cada uma.

| Pensamento original | Evoluiu para | Por quê |
|---|---|---|
| Login só com conta Google | Google **e** email e senha | O Google exige credenciais externas configuradas; sem elas, ninguém conseguiria entrar |
| Um formando pertence a uma única turma, sem exceção | Quem é administrador pode participar de várias turmas | Uma mesma pessoa pode ajudar a organizar mais de uma formatura ao mesmo tempo |
| Sem nenhum papel de gestão da plataforma inteira | Administrador master, definido por variável de ambiente (`ADMIN_MASTER_EMAILS`) | Faltava alguém capaz de gerir turmas e usuários de fora de uma turma específica |
| Hospedagem em produção fazia parte do plano | Primeiro ciclo rodando localmente, com o código no GitHub; publicação na Vercel com banco Neon a partir de outubro | O plano gratuito cogitado no início dormia e expirava sozinho; a Vercel com o Neon resolveu a hospedagem sem custo |
| Página inicial simples, só de apresentação | Vitrine animada, com números do catálogo, perfis de acesso e equipe | Decisão de UX/UI tomada mais adiante, já com o produto funcionando |

<p class="legenda">Tabela 2.1: Evolução das decisões entre o kick-off e o fim da Sprint 1</p>

### 2.1.3 O problema e o produto

O kick-off partiu do problema descrito na seção 1.2: as decisões, as dúvidas e as tarefas da formatura espalhadas em grupos de mensagens e planilhas. A equipe resumiu o produto em uma frase:

> O Formandos é um aplicativo web onde a comissão organizadora e os formandos de uma turma decidem, perguntam e acompanham tudo o que envolve a formatura em um só lugar: votações por categoria com relatório, perguntas e respostas com votos, tarefas, programação e fornecedores.

### 2.1.4 Objetivos do projeto

1. Entregar um **MVP funcional** que a turma consiga usar de verdade.
2. Aplicar em um produto real os conteúdos da disciplina: desenvolvimento web com React e Next.js, banco de dados relacional, autenticação, testes e trabalho em equipe com Git.
3. Documentar o projeto de forma que qualquer pessoa consiga entender, rodar e evoluir o código.

### 2.1.5 Escopo inicial

| Área | O que entra |
|---|---|
| Acesso | Login por conta Google e por email e senha; entrada em uma turma por código de convite |
| Decisão | Enquetes por categoria, catálogo padrão pronto e catálogos personalizados, relatório com gráficos |
| Comunicação | Perguntas e respostas com votos dos colegas e moderação da comissão |
| Organização | Dashboard com contagem regressiva, programação, tarefas com responsável e prazo |
| Mercado | Vitrine de fornecedores cadastrados pela comissão |
| Administração | Gestão de membros, papéis e código de convite |

<p class="legenda">Tabela 2.2: Escopo inicial em alto nível</p>

Ficaram **fora do primeiro ciclo** o aplicativo móvel nativo, pagamentos e notificações por email de eventos da turma.

### 2.1.6 Equipe e cronograma macro

| Integrante | Papel no projeto |
|---|---|
| Luanderson Arlindo | Desenvolvimento (responsável pelo repositório no GitHub) |
| Luiz Orlando | Documentação |
| José Renato | Documentação |
| Marcos Vinícius | UX/UI e testes |

<p class="legenda">Tabela 2.3: Equipe do projeto</p>

O cronograma macro é o próprio *Cronograma de Entregas – 2026* da disciplina, com treze marcos semanais entre 01/09/2026 e 24/11/2026 (Tabela 1.4).

### 2.1.7 Forma de trabalho

- **Método:** Scrum adaptado a uma equipe pequena, com duas sprints principais — a Sprint 1 fecha em 06/10 e a Sprint 2 termina em 10/11 — cada uma com planejamento, acompanhamento, revisão e retrospectiva.
- **Backlog:** o Product Backlog fica no documento Sprint Backlog e no repositório; cada item tem prioridade e estimativa relativa.
- **Código:** GitHub, com `main` como ramo principal, e commits pequenos no padrão *Conventional Commits* em português (`feat`, `fix`, `docs`, `test`, `chore`).
- **Segredos:** chaves e senhas ficam só em `.env.local`, que nunca vai para o GitHub.

### 2.1.8 Decisões tomadas no início

| # | Tema | Decisão |
|:---:|---|---|
| 1 | Autenticação | Better Auth, estável, no lugar do Auth.js, que seguia em beta |
| 2 | Formas de login | Google (gratuito) e email e senha com confirmação por link |
| 3 | Banco de dados | PostgreSQL com SQL puro (driver `pg`), sem ORM, com as consultas sob controle da equipe |
| 4 | Votos | Identificados: a comissão vê quem votou; o formando pode mudar o voto |
| 5 | Turmas | Um formando pertence a uma turma; quem é administrador pode participar de várias |
| 6 | Catálogos de enquetes | Um catálogo padrão de 8 categorias e catálogos personalizados por turma |
| 7 | Hospedagem | Código no GitHub; execução local no primeiro ciclo |

<p class="legenda">Tabela 2.4: Decisões do kick-off</p>

### 2.1.9 Riscos iniciais

| Risco | Probabilidade | Impacto | Resposta |
|---|:---:|:---:|---|
| Prazo curto entre as entregas | Alta | Alto | MVP enxuto e priorizado; itens extras vão para a Sprint 2 |
| Login com Google depende de configuração externa | Média | Médio | Login por email e senha como alternativa |
| Vazamento de segredos no GitHub | Baixa | Alto | `.gitignore` para `.env*` e credenciais, e revisão antes de cada commit |
| Contribuição concentrada em poucas pessoas | Média | Médio | Dividir os itens da sprint entre os quatro integrantes e usar ramos e revisões |

<p class="legenda">Tabela 2.5: Riscos identificados no kick-off</p>

## 2.2 Sprint Backlog da Sprint 1

O Sprint Backlog organiza o trabalho assim:

- **Épicos:** os grandes temas do produto.
- **Histórias:** pedidos de um usuário, no formato *"Como [papel], quero [ação], para [benefício]"*.
- **Prioridade (MoSCoW):** **M** = deve ter (MVP); **S** = deveria ter; **C** = poderia ter; **W** = fica para depois.
- **Estimativa relativa:** **P** = pequeno (até meio dia); **M** = médio (cerca de um dia); **G** = grande (dois dias ou mais). A estimativa compara os itens entre si e não promete horas.

A meta da Sprint 1 foi uma só:

> Entregar um **MVP navegável de ponta a ponta**: uma pessoa entra com a conta, entra em uma turma, vota, pergunta, acompanha o evento, e a comissão administra tudo.

### 2.2.1 Épico A — Acesso e turmas

| ID | História | Prior. | Est. | Status |
|:---:|---|:---:|:---:|---|
| A1 | Como formando, quero **entrar com minha conta Google**, para não criar mais uma senha | M | M | Concluído |
| A2 | Como formando, quero **entrar com email e senha** (com confirmação do email), para acessar mesmo sem Google | M | G | Concluído |
| A3 | Como formando, quero **recuperar ou criar minha senha** por email, para não perder o acesso | S | M | Concluído |
| A4 | Como formando, quero **entrar em uma turma com um código de convite**, para participar da minha formatura | M | M | Concluído |
| A5 | Como administrador, quero **criar uma turma** e receber um código de convite, para chamar os colegas | M | M | Concluído |
| A6 | Como administrador, quero **participar de várias turmas** e trocar entre elas | S | G | Concluído |

<p class="legenda">Tabela 2.6: Épico A — Acesso e turmas</p>

### 2.2.2 Épico B — Votações e relatório

| ID | História | Prior. | Est. | Status |
|:---:|---|:---:|:---:|---|
| B1 | Como formando, quero **votar nas enquetes** de cada categoria, para dizer o que a turma prefere | M | G | Concluído |
| B2 | Como formando, quero **mudar meu voto**, para corrigir uma escolha | S | P | Concluído |
| B3 | Como turma, queremos um **catálogo padrão** de 8 categorias e 16 perguntas já pronto | M | M | Concluído |
| B4 | Como administrador, quero **criar catálogos personalizados** com categorias e perguntas próprias | S | G | Concluído |
| B5 | Como turma, queremos um **relatório com gráficos** por pergunta, com a opção mais votada em destaque | M | G | Concluído |
| B6 | Como administrador, quero **ver quem votou em cada opção**, para cobrar quem não votou | S | M | Concluído |

<p class="legenda">Tabela 2.7: Épico B — Votações e relatório</p>

### 2.2.3 Épicos C, D e E — Dúvidas, evento, tarefas e administração

| ID | História | Prior. | Est. | Status |
|:---:|---|:---:|:---:|---|
| C1 | Como formando, quero **enviar uma dúvida** sobre o evento | M | M | Concluído |
| C2 | Como formando, quero **votar nas dúvidas dos colegas**, para as mais comuns subirem na lista | S | M | Concluído |
| C3 | Como administrador, quero **responder, destacar e apagar dúvidas** | M | M | Concluído |
| D1 | Como formando, quero ver a **contagem regressiva, a data, o local e a programação** da festa | M | M | Concluído |
| D2 | Como administrador, quero **editar os dados do evento e a programação** | M | M | Concluído |
| D3 | Como administrador, quero **cadastrar tarefas com responsável e prazo**; como membro, acompanhar o progresso | M | G | Concluído |
| D4 | Como responsável por uma tarefa, quero **atualizar o andamento** dela | S | P | Concluído |
| E1 | Como formando, quero **ver os fornecedores** indicados pela comissão, com contato | S | M | Concluído |
| E2 | Como administrador, quero **cadastrar e remover fornecedores** | S | P | Concluído |
| E3 | Como administrador, quero **gerenciar membros** e **gerar novo código de convite** | M | M | Concluído |
| E4 | Como gestor da plataforma (**master**), quero **ver e gerir todas as turmas e usuários** | C | G | Concluído |

<p class="legenda">Tabela 2.8: Épicos C, D e E</p>

### 2.2.4 Épico F — Qualidade

| ID | Item | Prior. | Est. | Status |
|:---:|---|:---:|:---:|---|
| F1 | Telas de **erro, carregamento e página não encontrada** | S | P | Concluído |
| F2 | **Segurança:** validação de entrada, checagem de permissão, limite de tentativas de convite, cabeçalhos HTTP | M | M | Concluído |
| F3 | **Testes automatizados** das regras de negócio e testes de fluxo no navegador | S | G | Concluído |
| F4 | **Redesenho de UX/UI** no estilo da página inicial, com animações | C | G | Concluído |
| F5 | **Responsividade** para celular, tablet, notebook e TV | S | G | Concluído |
| F6 | **Documentação** (README, guia de estudo e artefatos de entrega) | M | M | Concluído em 06/10 |

<p class="legenda">Tabela 2.9: Épico F — Qualidade</p>

### 2.2.5 Backlog para a Sprint 2 e além

| ID | Item | Prior. | Est. |
|:---:|---|:---:|:---:|
| G1 | Configurar a verificação de tipos e os testes a cada `push` (integração contínua) | S | M |
| G2 | Ampliar os **testes de ponta a ponta** e organizar o **plano e os casos de teste** | S | G |
| G3 | **Tema escuro** com alternância | C | M |
| G4 | **Editar uma pergunta** já criada em um catálogo personalizado | C | M |
| G5 | **Ocultar perguntas** do catálogo padrão para uma turma | C | M |
| G6 | **Imagem do fornecedor** na vitrine de terceiros | C | P |
| G7 | Revisão de **acessibilidade** com leitor de tela e teste em **aparelhos reais** | S | M |

<p class="legenda">Tabela 2.10: Itens planejados para depois da Sprint 1</p>

## 2.3 Definição do MVP

### 2.3.1 O que é o MVP e hipótese a validar

O MVP do Formandos é este: uma turma consegue **decidir, perguntar e se organizar** para a formatura dentro do aplicativo, sem depender de grupos de mensagens e planilhas. A hipótese que o MVP deve validar é:

> Se a comissão organizadora e os formandos tiverem um lugar único para votar, perguntar e acompanhar tarefas e programação, as decisões saem mais rápido, com mais participação, e as dúvidas param de se repetir.

### 2.3.2 O que está dentro do MVP

| # | Capacidade | Critério de aceite (resumido) |
|:---:|---|---|
| 1 | Acesso com Google ou email e senha | Login funciona; conta por senha só entra após confirmar o link; quem não está logado vai para o login |
| 2 | Turmas e convite | Administrador cria a turma e recebe um código; formando entra com o código; código errado mostra erro |
| 3 | Papéis | Administrador e participante veem coisas diferentes; o participante não acessa o painel do administrador |
| 4 | Votações | Formando vota (escolha única ou múltipla), muda o voto e vê o que já respondeu |
| 5 | Catálogo padrão + personalizados | 8 categorias e 16 perguntas prontas; administrador cria catálogos próprios |
| 6 | Relatório | Gráfico por pergunta, totais e opção mais votada, sem mostrar quem votou |
| 7 | Dúvidas | Enviar e votar nas dúvidas dos colegas; administrador responde, destaca e apaga |
| 8 | Dashboard | Contagem regressiva, data, local, programação e indicadores |
| 9 | Tarefas | Título, responsável, prazo e status; barra de progresso da turma |
| 10 | Terceiros | Lista de fornecedores por categoria com contato |
| 11 | Administração | Membros, papéis, código de convite, dados do evento |
| 12 | Qualidade mínima | Validação de entradas, checagem de permissão, telas de erro e 404, testes automatizados |

<p class="legenda">Tabela 2.11: Os 12 itens do MVP</p>

### 2.3.3 O que está fora do MVP

| Item | Motivo |
|---|---|
| Aplicativo móvel nativo | O site já é responsivo (celular, tablet, notebook e TV) |
| Tema escuro | Melhoria estética, fica para a Sprint 2 |
| Editar pergunta já criada | Dá para apagar e recriar; fica para a Sprint 2 |
| Ocultar perguntas do catálogo padrão | Exige tabela extra; baixa prioridade |
| Imagem de fornecedor | Melhoria visual da vitrine |
| Pagamentos, contratos e notificações | Fora da proposta do produto |
| Login com outros provedores (Facebook, Apple) | O Google e o email e senha bastam |

<p class="legenda">Tabela 2.12: Itens fora do MVP</p>

### 2.3.4 Papéis e regras de negócio essenciais

| Papel | Quem é | O que pode |
|---|---|---|
| Participante | Formando da turma | Votar, mandar e votar dúvidas, ver tarefas, programação e terceiros |
| Administrador da turma | Comissão organizadora | Tudo do participante, mais gerir membros, convite, evento, tarefas, dúvidas, catálogos e fornecedores |
| Administrador master | Gestor da plataforma | Ver e gerir todas as turmas e usuários; definido por configuração do servidor |

<p class="legenda">Tabela 2.13: Papéis de usuário no MVP</p>

1. O voto é identificado: só os administradores da turma veem quem votou; o relatório mostra apenas totais.
2. O formando pode mudar o voto quando quiser.
3. Um formando pertence a uma turma; administradores podem ter várias.
4. O único administrador não pode sair nem ser rebaixado sem antes promover outro membro.
5. Se o último membro sair, a turma é apagada.
6. Erros repetidos de código de convite são limitados (10 tentativas a cada 15 minutos por usuário).

### 2.3.5 Definição de pronto e métricas de sucesso

Cada item do MVP só é considerado pronto quando funciona no navegador do início ao fim; a entrada é validada e a permissão conferida no servidor; existem estados de carregando, de erro e de lista vazia; as regras de negócio têm teste automatizado; foi testado em telas pequenas e grandes; e o comportamento novo aparece na documentação.

| Métrica | Meta para o MVP |
|---|---|
| Fluxo principal (entrar → votar → ver relatório) concluído sem ajuda | Sim, em uma demonstração ao vivo |
| Itens do MVP concluídos | 12 de 12 |
| Testes automatizados | Todos passando (`npm test`, `npm run typecheck`) |
| Erros no console do navegador nas telas principais | Nenhum |
| Telas sem rolagem horizontal em 360, 768, 1024, 1440, 1920 e 3840 px | Todas |

<p class="legenda">Tabela 2.14: Métricas de sucesso do MVP</p>

# 3 Concepção

A etapa de Concepção formalizou o projeto: o Termo de Abertura, a visão do produto e os papéis da equipe e dos usuários.

## 3.1 Termo de Abertura do Projeto

<p class="entrega">Entrega de 08/09/2026 — Termo de Abertura + visão do produto + papéis. Versão 1.0 elaborada em 26/09/2026.</p>

O Termo de Abertura autoriza formalmente o projeto e registra o que ele é, o que pretende entregar e dentro de quais limites. O escopo e os custos refletem três decisões tomadas até o fim da Sprint 1: login por **email e senha**, administração de **várias turmas** por um mesmo administrador e o papel de **administrador master**.

### 3.1.1 Identificação

<div class="ident">

| Campo | Conteúdo |
|---|---|
| Nome do projeto | Formandos |
| Tipo | Aplicativo web (React e Next.js) com banco de dados PostgreSQL |
| Contexto | Projeto da disciplina de Fábrica de Software, com avaliação AV I em 13/10/2026 e entrega final em 24/11/2026 |
| Professor responsável | Gustavo Barros Lins |
| Equipe | Luanderson Arlindo, Luiz Orlando, José Renato e Marcos Vinícius |
| Início | 01/09/2026 (kick-off) |
| Término | 24/11/2026 (entrega final do produto e da documentação) |
| Repositório | https://github.com/luandersonarlindo/Formandos |

</div>

<p class="legenda">Tabela 3.1: Identificação do projeto no Termo de Abertura</p>

### 3.1.2 Justificativa

A organização de formaturas depende de muitas decisões coletivas e de muita informação, hoje espalhadas em grupos de mensagens e planilhas. Um aplicativo único, com participação de todos e visão gerencial para a comissão, reduz retrabalho, dá voz à turma e deixa o histórico de decisões registrado.

### 3.1.3 Objetivos

**Objetivo geral:** construir e entregar o **Formandos**, um aplicativo que permita a turmas e comissões organizarem uma formatura de forma participativa.

**Objetivos específicos** (mensuráveis):

1. Entregar um **MVP com os 12 itens** da Definição do MVP até a entrega da Sprint 1 (29/09/2026).
2. Ter **testes automatizados passando** e nenhuma tela com erro de console nas telas principais até a entrega dos testes (03/11/2026).
3. Entregar a documentação de cada marco do cronograma **na data prevista**.
4. Apresentar o produto funcionando na **AV I (13/10/2026)** e na **entrega final (24/11/2026)**.

### 3.1.4 Escopo

**Dentro do escopo:** acesso (Google e email e senha), turmas e convites, papéis, votações e relatório, dúvidas com votos, dashboard, tarefas, fornecedores, administração da turma e da plataforma. O detalhamento está na Definição do MVP (seção 2.3).

**Fora do escopo:** aplicativo nativo, pagamentos, contratos, venda de ingressos e notificações por email de eventos da turma.

### 3.1.5 Entregas principais

| Entrega | Data |
|---|:---:|
| Kick-off, Sprint Backlog e definição do MVP | 01/09/2026 |
| Termo de Abertura, visão do produto e papéis | 08/09/2026 |
| Stakeholders e requisitos prioritários | 15/09/2026 |
| Arquitetura inicial e organização do repositório Git | 22/09/2026 |
| Sprint 1: incremento funcional e documentação | 29/09/2026 |
| Apresentação da Fábrica (AV I) | 13/10/2026 |
| Plano, casos e resultados de testes | 03/11/2026 |
| Sprint 2: integração, testes e estabilização | 10/11/2026 |
| Entrega final do produto e da documentação | 24/11/2026 |

<p class="legenda">Tabela 3.2: Entregas principais do projeto</p>

### 3.1.6 Premissas

- Os quatro integrantes têm tempo semanal para o projeto e acesso ao GitHub.
- Existe um computador com Node.js e PostgreSQL para rodar o sistema localmente.
- O login com Google e o envio de emails usam serviços gratuitos (Google Cloud e SMTP do Gmail).

### 3.1.7 Restrições

- **Prazo:** as datas do cronograma são fixas.
- **Custo:** nenhum orçamento para licenças ou hospedagem; só ferramentas gratuitas e de código aberto.
- **Tecnologia:** React, Next.js e PostgreSQL, conforme a proposta da disciplina.

### 3.1.8 Custos e recursos

| Item | Custo |
|---|---|
| Next.js, React, PostgreSQL, Better Auth, Tailwind, Zod, Vitest e demais bibliotecas | R$ 0 (código aberto) |
| Login com Google (projeto no Google Cloud) | R$ 0 |
| Envio de email (SMTP do Gmail com senha de app) | R$ 0 |
| Hospedagem | R$ 0 (plano gratuito da Vercel e do Neon, adotado a partir de outubro) |
| Trabalho da equipe | 4 integrantes |

<p class="legenda">Tabela 3.3: Custos e recursos</p>

### 3.1.9 Riscos de alto nível

| Risco | Resposta |
|---|---|
| Prazo apertado entre marcos | MVP enxuto; melhorias vão para a Sprint 2 |
| Dependência do Google para o login | Login por email e senha como alternativa |
| Vazamento de credenciais | `.env.local` fora do Git e revisão antes dos commits |

<p class="legenda">Tabela 3.4: Riscos de alto nível</p>

### 3.1.10 Critérios de sucesso e partes interessadas

O projeto é considerado bem-sucedido quando: o fluxo principal (entrar, votar, ver relatório, perguntar, acompanhar tarefas) funciona ao vivo na apresentação; todos os marcos do cronograma foram entregues com o documento correspondente; e o repositório tem README claro, histórico organizado e roda em outra máquina seguindo o passo a passo.

As partes interessadas são a comissão organizadora, os formandos, a equipe de desenvolvimento, o professor da disciplina e os fornecedores de eventos. A análise completa está na seção 4.1.

## 3.2 Visão do Produto

<p class="entrega">Entrega de 08/09/2026 — versão revisada em 26/09/2026, no encerramento da Sprint 1.</p>

### 3.2.1 Declaração de visão

> Para **comissões organizadoras e formandos** de uma turma que precisam decidir e organizar juntos a formatura, o **Formandos** é um **aplicativo web de gestão de formaturas e eventos** que reúne votações, dúvidas, tarefas, programação e fornecedores em um só lugar. Diferente de grupos de mensagens e planilhas, o nosso produto dá voz a toda a turma com votos que viram relatório, responde dúvidas uma única vez e mostra à comissão quem falta participar.

### 3.2.2 O problema e a oportunidade

O problema está descrito na seção 1.2. A oportunidade é transformar a preferência da turma em **dado**, organizado por categoria, e centralizar a comunicação e as tarefas.

### 3.2.3 Público-alvo e personas

| Persona | Quem é | Dor | O que ganha |
|---|---|---|---|
| Comissão organizadora (administrador) | Representantes da turma e professores que organizam a festa | Decidir sem dados, responder a mesma pergunta várias vezes, acompanhar tarefas | Relatório de preferências, moderação de dúvidas, tarefas com responsável e prazo |
| Formando (participante) | Aluno que vai se formar | Não sabe o que foi decidido, acha que sua opinião não conta | Vota, pergunta, vê a programação e a contagem regressiva |
| Gestor da plataforma (master) | Quem mantém o sistema | Precisa apoiar várias turmas | Visão de todas as turmas e usuários |

<p class="legenda">Tabela 3.5: Personas do produto</p>

### 3.2.4 Cenários de uso

1. **Decidir o local:** a comissão publica as enquetes, os formandos votam em uma semana e o relatório mostra que 46% preferem salão de festas. A decisão sai com números, não com discussão.
2. **Tirar dúvidas:** um formando pergunta o prazo para enviar as fotos; outros dez votam na mesma dúvida; a comissão responde uma vez e a resposta fica visível para todos.
3. **Acompanhar a preparação:** a comissão cadastra a tarefa "Contratar o fotógrafo" com responsável e prazo, e todos veem o progresso no dashboard.

### 3.2.5 Proposta de valor

- **Participação de todos:** votos por categoria com opções descritivas, nada de "sim ou não".
- **Decisão baseada em dados:** relatório automático com gráficos e a opção mais votada em destaque.
- **Transparência e organização:** dúvidas respondidas em um lugar; tarefas com responsável; programação e contagem regressiva à vista.
- **Simplicidade:** entra-se por convite, com a conta Google ou por email e senha; funciona no celular, no notebook e até na TV.

### 3.2.6 Principais funcionalidades

| Grupo | Funcionalidades |
|---|---|
| Acesso | Login Google ou email e senha; confirmação de email; código de convite; várias turmas para administradores |
| Decisão | Catálogo padrão (8 categorias) e catálogos personalizados; escolha única, múltipla e opção neutra; alterar voto; relatório com gráficos |
| Comunicação | Dúvidas com votos e moderação (responder, destacar, apagar) |
| Organização | Dashboard, programação, tarefas, terceiros |
| Administração | Membros e papéis, convite, dados do evento; painel master |

<p class="legenda">Tabela 3.6: Funcionalidades por grupo</p>

### 3.2.7 Diferenciais

- **Voto identificado com privacidade no relatório:** a comissão vê quem votou, para cobrar participação, mas o relatório da turma só mostra totais.
- **Catálogo padrão pronto:** toda turma pode começar com 16 perguntas bem pensadas, sem precisar montar do zero.
- **Inspiração no Letmeask:** o módulo de dúvidas ordena pelas mais votadas.
- **Um só lugar:** decisão, comunicação e organização no mesmo aplicativo.

### 3.2.8 Metas do produto

| Meta | Indicador |
|---|---|
| Tornar as decisões mais participativas | Percentual de membros que votaram (visível ao administrador) |
| Reduzir dúvidas repetidas | Dúvidas respondidas em relação às enviadas |
| Manter a preparação em dia | Percentual de tarefas concluídas |

<p class="legenda">Tabela 3.7: Metas e indicadores do produto</p>

### 3.2.9 O que o produto não é

- Não é um sistema de pagamentos, contratos ou venda de ingressos.
- Não substitui o contato com fornecedores: apenas os divulga.
- Não é uma rede social: cada turma é um espaço privado, acessado por convite.

O produto é acadêmico e foca turmas de ensino superior, mas o modelo serve a qualquer evento coletivo. A evolução prevista no momento da visão — tema escuro, edição de perguntas e integração contínua — foi para o backlog da Sprint 2.

## 3.3 Papéis e Responsabilidades

<p class="entrega">Entrega de 08/09/2026 — versão 1.0 elaborada em 26/09/2026.</p>

Esta seção define dois tipos de papel: os **papéis da equipe** (quem faz o quê no projeto, no modelo Scrum) e os **papéis de usuário** (o que cada pessoa pode fazer dentro do aplicativo).

### 3.3.1 Papéis da equipe (Scrum)

| Papel | Responsabilidades | Quem |
|---|---|---|
| Product Owner (PO) | Dono da visão do produto; mantém e prioriza o Product Backlog; decide o que entra em cada sprint; aceita ou rejeita o que foi entregue | Luiz Orlando |
| Scrum Master (SM) | Garante que o método seja seguido; remove impedimentos; conduz planejamento, revisão e retrospectiva | Luanderson Arlindo |
| Time de desenvolvimento | Projeta, programa, testa e documenta os itens da sprint; estima o trabalho | Luanderson Arlindo, Luiz Orlando, José Renato e Marcos Vinícius |
| Responsável pelo repositório | Mantém o repositório no GitHub, o ramo `main` e a organização do Git | Luanderson Arlindo |

<p class="legenda">Tabela 3.8: Papéis da equipe</p>

PO e SM são pessoas diferentes, como recomenda o Scrum. Os dois acumulam o papel com o trabalho no time de desenvolvimento.

### 3.3.2 Áreas de atuação no time de desenvolvimento

Cada integrante cuida de uma área, para não haver conflito. O planejamento da Sprint 2 (seção 7.1) usou essas áreas para atribuir responsáveis.

| Integrante | Área | O que cobre | Onde trabalha |
|---|---|---|---|
| Luanderson Arlindo | Código e repositório (Scrum Master) | Implementação das funcionalidades, banco de dados, segurança, ramo `main`, Pull Requests e integração contínua | `src/`, `db/`, `.github/` |
| Luiz Orlando | Documentação (Product Owner) | Documentos do cronograma, backlog e prioridades, visão do produto e requisitos | `docs/entregas/`, `docs/Especificação de Requisitos de Software.md` |
| José Renato | Documentação | Documentos do cronograma, stakeholders, relatórios de status e segurança da informação | `docs/entregas/`, `docs/auditoria-direitos/` |
| Marcos Vinícius | UX/UI e testes | Telas, sistema de design, responsividade, acessibilidade, plano e execução dos testes | `src/components/`, `docs/design-system/`, `scripts/teste/` |

<p class="legenda">Tabela 3.9: Áreas de atuação</p>

### 3.3.3 Organograma do projeto

<div class="matriz">

| Nível | Composição |
|---|---|
| Orientação | Professor Gustavo Barros Lins — acompanha os marcos, avalia a AV I e a entrega final |
| Equipe Formandos | Luanderson Arlindo, Luiz Orlando, José Renato e Marcos Vinícius |
| Product Owner | Luiz Orlando |
| Scrum Master | Luanderson Arlindo |
| Código e repositório | Luanderson Arlindo — ramo `main`, Pull Requests e integração contínua |
| Documentação | Luiz Orlando e José Renato |
| UX/UI e testes | Marcos Vinícius |

</div>

<p class="legenda">Tabela 3.10: Organograma do projeto</p>

### 3.3.4 Cerimônias e participantes

| Cerimônia | Objetivo | Participantes |
|---|---|---|
| Planejamento da sprint | Escolher os itens e a meta da sprint | Todos |
| Acompanhamento (*daily* curto ou por mensagem) | Alinhar o andamento e os bloqueios | Time |
| Revisão da sprint | Demonstrar o incremento funcionando | Todos e o professor |
| Retrospectiva | Melhorar o jeito de trabalhar | Todos |

<p class="legenda">Tabela 3.11: Cerimônias do Scrum adaptado</p>

### 3.3.5 Matriz de responsabilidades (RACI)

A matriz usa **R** (responsável por executar), **A** (aprova e responde pelo resultado), **C** (consultado) e **I** (informado). Ela resume como as entregas foram divididas ao longo do ciclo, a partir das áreas de atuação e das atribuições registradas no planejamento da Sprint 2.

| Entrega / atividade | Luanderson | Luiz | José Renato | Marcos Vinícius | Professor |
|---|:---:|:---:|:---:|:---:|:---:|
| Documentos do cronograma | C | R | R | C | A |
| Backlog e prioridades | C | R/A | C | C | I |
| Repositório, ramos e integração contínua | R/A | I | I | I | I |
| Código das funcionalidades e banco de dados | R/A | C | I | C | I |
| Interface, responsividade e acessibilidade | C | I | I | R/A | I |
| Plano e casos de teste | C | C | C | R/A | I |
| Segurança da informação e LGPD | C | C | R/A | I | I |
| Demonstração da AV I e da entrega final | R | R | R | R | A |

<p class="legenda">Tabela 3.12: Matriz RACI</p>

### 3.3.6 Papéis de usuário no aplicativo

| Papel | Descrição | Como se torna |
|---|---|---|
| Participante | Formando da turma | Entra na turma com o código de convite |
| Administrador da turma | Integrante da comissão organizadora | Cria a turma ou é promovido por outro administrador |
| Administrador master | Gestor de toda a plataforma | Email listado na configuração `ADMIN_MASTER_EMAILS` do servidor |

<p class="legenda">Tabela 3.13: Papéis de usuário</p>

### 3.3.7 Matriz de permissões

Legenda: **Sim** = pode; **Não** = não pode; **\*** = o master usa o aplicativo como qualquer usuário: dentro de uma turma, vale o papel que ele tem nela.

| Ação | Participante | Administrador | Master |
|---|:---:|:---:|:---:|
| Entrar com Google ou email e senha | Sim | Sim | Sim |
| Entrar em uma turma por convite | Sim (uma turma) | Sim (várias) | \* |
| Ver dashboard, programação e terceiros | Sim | Sim | \* |
| Votar nas enquetes e mudar o voto | Sim | Sim | \* |
| Ver o relatório (só totais) | Sim | Sim | \* |
| Enviar dúvidas e votar nas dúvidas | Sim | Sim | \* |
| Atualizar o andamento de uma tarefa **sua** | Sim | Sim | \* |
| Criar, editar e apagar tarefas | Não | Sim | \* |
| Responder, destacar e apagar dúvidas | Não | Sim | \* |
| Editar dados do evento e a programação | Não | Sim | \* |
| Criar catálogos personalizados e perguntas | Não | Sim | \* |
| **Ver quem votou** em cada opção | Não | Sim | \* |
| Cadastrar e remover fornecedores | Não | Sim | \* |
| Gerar novo código de convite | Não | Sim | Não (só vê o código) |
| Promover, rebaixar e remover membros | Não | Sim (da sua turma) | Sim (de qualquer turma) |
| Ver todas as turmas e usuários da plataforma | Não | Não | Sim |
| Excluir turma ou usuário | Não | Não | Sim (com confirmação) |

<p class="legenda">Tabela 3.14: Matriz de permissões por papel</p>

### 3.3.8 Regras que protegem os papéis

1. O painel do administrador (`/admin`) redireciona o participante para o dashboard.
2. O painel master (`/master`) **não existe** (erro 404) para quem não é master, sem revelar que a área existe.
3. Toda ação do servidor confere o papel antes de executar; esconder um botão nunca é a única proteção.
4. O **único administrador** de uma turma não pode ser rebaixado nem removido.
5. Excluir usuário ou turma exige digitar o email ou o nome para confirmar.

# 4 Levantamento

A etapa de Levantamento identificou quem é afetado pelo projeto e o que o produto precisa fazer.

<p class="entrega">Entrega de 15/09/2026 — Stakeholders + requisitos prioritários. Stakeholders na versão revisada de 26/09/2026.</p>

## 4.1 Stakeholders

Stakeholders são as pessoas e os grupos que afetam o projeto ou são afetados por ele. Conhecê-los ajuda a decidir quem ouvir, quando e como.

### 4.1.1 Registro de stakeholders

| ID | Stakeholder | Tipo | Interesse no projeto | Expectativa principal |
|:---:|---|---|---|---|
| S1 | Comissão organizadora (administradores das turmas) | Usuário-chave | Organizar a formatura com menos retrabalho | Relatório de preferências, moderação de dúvidas, tarefas e programação sob controle |
| S2 | Formandos (participantes) | Usuário | Participar das decisões e tirar dúvidas | Votar de forma simples, ser ouvido e saber o que foi decidido |
| S3 | Equipe de desenvolvimento (Luanderson Arlindo, Luiz Orlando, José Renato e Marcos Vinícius) | Interno | Entregar um produto de qualidade | Prazos viáveis, escopo claro e boa divisão do trabalho |
| S4 | Professor da disciplina — Gustavo Barros Lins | Patrocinador e avaliador | Ver a aplicação dos conteúdos e a evolução da equipe | Entregas nas datas, documentação e produto funcionando na AV I e na entrega final |
| S5 | Instituição de ensino | Contexto | Formaturas bem organizadas e imagem positiva | Uso responsável dos dados dos alunos |
| S6 | Fornecedores e prestadores (buffet, música, fotografia, decoração, equipe de apoio) | Indireto | Ser conhecido pela turma e receber contatos | Vitrine com informações corretas e contato atualizado |
| S7 | Administrador master (gestor da plataforma) | Operacional | Manter turmas e usuários em ordem | Visão de toda a plataforma e ferramentas seguras de exclusão |
| S8 | Provedores de serviço (Google para o login, Gmail para o email, Vercel e Neon para a hospedagem) | Externo | Cumprir seus termos de uso | Uso dentro dos limites gratuitos e das regras de cada serviço |
| S9 | Familiares e convidados | Indireto | Participar da festa | Informações de data, local e programação (não usam o sistema) |

<p class="legenda">Tabela 4.1: Registro de stakeholders</p>

### 4.1.2 Matriz poder × interesse

<div class="matriz">

| Quadrante | Stakeholders |
|---|---|
| Poder alto, interesse alto — gerenciar de perto | S1 Comissão, S3 Equipe, S4 Professor |
| Poder alto, interesse baixo — manter satisfeitos | S5 Instituição, S8 Provedores |
| Poder baixo, interesse alto — manter informados | S2 Formandos, S6 Fornecedores, S7 Master |
| Poder baixo, interesse baixo — monitorar | S9 Familiares e convidados |

</div>

<p class="legenda">Tabela 4.2: Matriz poder × interesse</p>

### 4.1.3 Estratégia de engajamento

| Stakeholder | Influência | Como envolver | Frequência |
|---|---|---|---|
| S1 Comissão | Alta: define se o produto é adotado | Demonstrações do incremento; ouvir o que falta para decidir e organizar | A cada sprint |
| S2 Formandos | Média: seu uso valida a hipótese do produto | Interface simples, no celular; teste com poucos usuários antes da entrega | Nos testes de aceitação |
| S3 Equipe | Alta | Planejamento, revisão, retrospectiva e divisão do trabalho | Toda semana |
| S4 Professor | Alta: aprova e avalia | Entregar os marcos do cronograma; apresentar o produto rodando | Em cada marco |
| S5 Instituição | Média | Respeitar privacidade e boas práticas de dados | Não há reunião prevista |
| S6 Fornecedores | Baixa | Cadastro feito pela comissão; sem acesso ao sistema | Sob demanda |
| S7 Master | Média | Painel próprio com confirmação em exclusões | A cada sprint |
| S8 Provedores | Média | Respeitar limites e termos; configurar chaves em variáveis de ambiente | Na configuração |

<p class="legenda">Tabela 4.3: Estratégia de engajamento</p>

### 4.1.4 Necessidades e como o produto responde

| Necessidade | Requisito relacionado |
|---|---|
| A comissão precisa decidir com dados | RF-06 a RF-08 (votações, relatório e catálogo padrão) |
| Os formandos querem ser ouvidos | RF-06 (votar e mudar o voto), RF-11 e RF-12 (dúvidas com votos) |
| A comissão precisa saber quem participou | RF-09 (quem votou), RN-01 |
| O gestor precisa de visão geral | RF-20 e RF-21 (painel master) |
| A instituição espera cuidado com dados pessoais | RNF-05 a RNF-07 (segurança e privacidade) |
| Os fornecedores querem visibilidade | RF-17 (vitrine de terceiros) |

<p class="legenda">Tabela 4.4: Necessidades dos stakeholders e requisitos</p>

### 4.1.5 Plano de comunicação

| Assunto | Para quem | Canal | Frequência |
|---|---|---|---|
| Andamento da sprint | Equipe | Quadro do projeto e mensagens do grupo | Diária ou sob demanda |
| Demonstração do incremento | Professor e, quando possível, uma comissão de teste | Reunião de revisão | Fim de cada sprint |
| Entregas e documentos | Professor | Repositório do GitHub (pasta `docs/`) | Em cada marco do cronograma |
| Dúvidas técnicas | Equipe | Issues e mensagens | Conforme surgirem |
| Decisões do produto | Equipe | Registro no Sprint Backlog e nos documentos | A cada decisão |

<p class="legenda">Tabela 4.5: Plano de comunicação</p>

### 4.1.6 Riscos ligados a stakeholders

| Risco | Stakeholder | Resposta |
|---|---|---|
| Comissão não adotar o produto | S1 | Validar cedo com uma turma real; priorizar o fluxo de votação |
| Formandos não votarem | S2 | Painel do administrador mostra quem ainda não votou |
| Mudança de expectativa do professor | S4 | Confirmar o escopo em cada marco e registrar por escrito |
| Vazamento de dados dos alunos | S2, S5 | Validação de entradas, checagem de permissão e segredos fora do Git |
| Fim ou mudança nos termos do Google ou do Gmail | S8 | Login por email e senha como alternativa |

<p class="legenda">Tabela 4.6: Riscos ligados a stakeholders</p>

## 4.2 Requisitos Prioritários

### 4.2.1 Como ler os requisitos

Os requisitos usam três prefixos: **RF** = requisito funcional (o que o sistema faz), **RNF** = requisito não funcional (como o sistema se comporta) e **RN** = regra de negócio. A prioridade segue o MoSCoW (**M**, **S**, **C**). A coluna **Onde** indica a rota principal do requisito no aplicativo. Todos os requisitos abaixo estavam atendidos em 26/09/2026, ao fim da Sprint 1.

### 4.2.2 Requisitos funcionais

#### 4.2.2.1 Acesso e turmas

| ID | Requisito | Prior. | Onde |
|:---:|---|:---:|---|
| RF-01 | O sistema deve permitir **entrar com a conta Google** | M | `/entrar` |
| RF-02 | O sistema deve permitir **criar conta e entrar com email e senha**, exigindo a confirmação do email por link | M | `/entrar` |
| RF-03 | O sistema deve permitir **definir ou recuperar a senha** por um link enviado ao email | S | `/esqueci-senha`, `/redefinir-senha` |
| RF-04 | O usuário sem turma deve poder **entrar em uma turma com um código de convite** ou **criar uma turma** | M | `/convite` |
| RF-05 | O administrador deve poder **participar de várias turmas** e escolher a turma em uso | S | barra lateral |

<p class="legenda">Tabela 4.7: Requisitos de acesso e turmas</p>

#### 4.2.2.2 Votações e relatório

| ID | Requisito | Prior. | Onde |
|:---:|---|:---:|---|
| RF-06 | O participante deve **votar** nas enquetes (escolha única ou múltipla, com opção exclusiva) e **mudar o voto** | M | `/votacoes/[catalogoId]` |
| RF-07 | O sistema deve gerar um **relatório** por pergunta, com gráfico, totais, percentuais e a opção mais votada, **sem identificar** quem votou | M | `/votacoes/relatorio` |
| RF-08 | O sistema deve oferecer um **catálogo padrão** (8 categorias, 16 perguntas) a todas as turmas | M | `/votacoes` |
| RF-09 | O administrador deve **ver quem votou** em cada opção e quem ainda não votou | S | `/admin/votacoes/votos/[enqueteId]` |
| RF-10 | O administrador deve **criar, renomear e excluir catálogos personalizados**, com categorias e perguntas próprias | S | `/admin/votacoes` |

<p class="legenda">Tabela 4.8: Requisitos de votações e relatório</p>

#### 4.2.2.3 Dúvidas, evento, tarefas e terceiros

| ID | Requisito | Prior. | Onde |
|:---:|---|:---:|---|
| RF-11 | O participante deve **enviar dúvidas** (até 500 caracteres) | M | `/duvidas` |
| RF-12 | O participante deve **votar nas dúvidas** dos colegas; a lista ordena por destaque, votos e data | S | `/duvidas` |
| RF-13 | O administrador deve **responder, destacar, reabrir e apagar** dúvidas | M | `/admin/duvidas` |
| RF-14 | O sistema deve mostrar **contagem regressiva, data, local e programação** da festa | M | `/dashboard` |
| RF-15 | O administrador deve **editar os dados do evento e a programação** | M | `/admin/evento` |
| RF-16 | O sistema deve permitir **tarefas** com título, descrição, responsável, prazo e status, com barra de progresso; o responsável atualiza o andamento | M | `/tarefas` |
| RF-17 | O sistema deve exibir uma **vitrine de fornecedores** por categoria, com contato; o administrador cadastra e remove | S | `/terceiros` |

<p class="legenda">Tabela 4.9: Requisitos de dúvidas, evento, tarefas e terceiros</p>

#### 4.2.2.4 Administração

| ID | Requisito | Prior. | Onde |
|:---:|---|:---:|---|
| RF-18 | O administrador deve **promover, rebaixar e remover membros** | M | `/admin/membros` |
| RF-19 | O administrador deve **ver e gerar um novo código de convite**, e **copiá-lo** com uma mensagem pronta | M | `/admin/convite` |
| RF-20 | O **master** deve **ver todas as turmas e usuários** e gerir os membros de qualquer turma | C | `/master` |
| RF-21 | O **master** deve **excluir turmas e usuários**, com confirmação digitada | C | `/master/turmas`, `/master/usuarios` |

<p class="legenda">Tabela 4.10: Requisitos de administração</p>

### 4.2.3 Regras de negócio

| ID | Regra | Prior. |
|:---:|---|:---:|
| RN-01 | O voto é **identificado**: só administradores veem quem votou; o relatório mostra apenas totais | M |
| RN-02 | O participante pode **mudar o voto**; mudar é apagar os votos da pergunta e gravar os novos, numa única transação | M |
| RN-03 | Só quem **não tem turma** ou **é administrador** em alguma turma pode entrar em outra turma | S |
| RN-04 | O **único administrador** de uma turma não pode ser rebaixado nem removido, nem sair enquanto houver outros membros | M |
| RN-05 | Se o **último membro** sair, a turma é apagada | S |
| RN-06 | O login por senha só vale **depois de confirmar o email** | M |
| RN-07 | O sistema aceita no máximo **10 códigos de convite errados a cada 15 minutos** por usuário | S |
| RN-08 | Em pergunta de múltipla escolha, marcar a **opção exclusiva** desmarca as demais, e vice-versa | S |
| RN-09 | O catálogo padrão é **somente leitura** e igual para todas as turmas | M |

<p class="legenda">Tabela 4.11: Regras de negócio</p>

### 4.2.4 Requisitos não funcionais

| ID | Requisito | Prior. | Como é atendido e verificado |
|:---:|---|:---:|---|
| RNF-01 | **Usabilidade:** interface em português, com estados de carregando, erro, vazio e página não encontrada | M | `loading.tsx`, `error.tsx`, `not-found.tsx`; conferido nas telas |
| RNF-02 | **Responsividade:** funcionar em celular, tablet, notebook e TV | S | Auditoria em 360, 768, 1024, 1440, 1920 e 3840 px sem rolagem horizontal |
| RNF-03 | **Acessibilidade:** teclado, foco visível, "Pular para o conteúdo", rótulos nos campos e respeito a "reduzir movimento" | S | Contorno de foco global; ids únicos; animações desligadas com `prefers-reduced-motion` |
| RNF-04 | **Desempenho e estabilidade:** páginas renderizadas no servidor; animações não bloqueiam o conteúdo | S | Conteúdo completo sem JavaScript; animação só como acréscimo |
| RNF-05 | **Segurança de acesso:** sessão validada no servidor em toda página e ação; painel master inexistente para quem não é master | M | `src/lib/dal.ts`; `proxy.ts` é só uma checagem rápida |
| RNF-06 | **Segurança de dados:** validação de toda entrada (Zod), SQL parametrizado, cabeçalhos HTTP de segurança, limite de tentativas de convite | M | Zod nas Server Actions; `pg` com parâmetros; `next.config.ts` |
| RNF-07 | **Privacidade:** segredos fora do Git; o relatório não identifica votantes | M | `.gitignore`; `.env.local`; RN-01 |
| RNF-08 | **Manutenibilidade:** TypeScript, código organizado por área, testes automatizados | S | `npm run typecheck` e `npm test` |
| RNF-09 | **Portabilidade:** rodar em outra máquina com Node.js e PostgreSQL seguindo o README | M | README e `.env.example` |
| RNF-10 | **Compatibilidade:** navegadores atuais (Chrome e derivados) | S | Testado no Chrome |

<p class="legenda">Tabela 4.12: Requisitos não funcionais</p>

### 4.2.5 Complemento: Especificação de Requisitos de Software

Além dos requisitos prioritários, o repositório mantém uma **Especificação de Requisitos de Software (ERS)** completa (`docs/Especificação de Requisitos de Software.md`), organizada em introdução, descrição geral, requisitos específicos e anexos com cenários em Gherkin, matriz de rastreabilidade, regras de negócio e requisitos de teste derivados. Ela detalha, entre outros pontos, os **limites de capacidade** que o código de fato impõe:

| ID | Limite | Valor | Origem |
|:---:|---|---|---|
| CAP-03 | Catálogos por turma | 10 | `src/actions/catalogos.ts` |
| CAP-04 | Categorias por catálogo | 20 | `src/actions/catalogos.ts` |
| CAP-05 | Enquetes por categoria | 50 | `src/actions/catalogos.ts` |
| CAP-06 | Acompanhantes por membro | 20 | `db/schema.sql` |
| CAP-07 | Conexões simultâneas no banco | 5 por instância, ajustável em `DB_POOL_MAX` | `.env.example` |
| CAP-08 | Códigos de convite errados | 10 a cada 15 minutos por pessoa | `src/actions/turmas.ts` |

<p class="legenda">Tabela 4.13: Limites de capacidade definidos na ERS</p>

A ERS também separa as **metas de recuperação** por tipo de falha. A tabela mostra o tempo máximo de volta ao ar (RTO) e a perda de dados tolerada (RPO) para os casos principais.

| ID | Situação | RTO | RPO | Como se recupera |
|:---:|---|:---:|:---:|---|
| REC-01 | Aplicação fora do ar, banco íntegro | 4 h | 15 min | Relançar a versão anterior da implantação |
| REC-02 | Migração de banco com efeito colateral | 8 h | 0 | Restaurar o backup feito antes da migração |
| REC-04 | Corrupção ou perda do banco | 24 h | 15 min | Recuperação para um instante anterior, oferecida pelo fornecedor do banco |
| REC-05 | Sessões invalidadas pela troca do segredo de autenticação | 1 h | 0 | As pessoas afetadas entram de novo |

<p class="legenda">Tabela 4.14: Metas de recuperação de falhas</p>

### 4.2.6 Matriz de rastreabilidade

| Objetivo do produto | Requisitos | Cobertura de testes |
|---|---|---|
| Decisão baseada em dados | RF-06 a RF-10, RN-01, RN-02, RN-08, RN-09 | Testes de fluxo: votar, relatório com empate, catálogo personalizado |
| Comunicação organizada | RF-11 a RF-13 | Testes de fluxo: enviar, votar, responder, destacar, reabrir, apagar |
| Organização da preparação | RF-14 a RF-17 | Testes de fluxo: tarefas, evento, programação, terceiros |
| Controle de acesso | RF-01 a RF-05, RF-18 a RF-21, RN-03 a RN-07 | Testes unitários das regras e testes de fluxo de criar conta, entrar, sair e redefinir a senha |

<p class="legenda">Tabela 4.15: Matriz de rastreabilidade resumida</p>

# 5 Técnica

A etapa Técnica definiu como o produto é construído: arquitetura, modelo de dados, segurança e organização do repositório.

<p class="entrega">Entrega de 22/09/2026 — Arquitetura inicial + organização do repositório Git. Versão 1.0 elaborada em 26/09/2026.</p>

## 5.1 Arquitetura Inicial

### 5.1.1 Visão geral da arquitetura

O Formandos é um **monólito web** em **Next.js 16 (App Router)** com **React 19** e **PostgreSQL**. Um único projeto contém as telas, a lógica do servidor e o acesso ao banco. A escolha privilegia a **simplicidade**: uma equipe pequena, um só repositório, uma só linguagem (TypeScript) e nenhum serviço extra para manter.

```
 Navegador (React 19)
   HTML do servidor + JavaScript (hidratação, Anime.js, Recharts)
        |
        v
 Next.js 16 - servidor Node.js (Vercel)
   |- src/proxy.ts ......... sem cookie de sessão? vai para /entrar
   |- Páginas e layouts .... Server Components; checam acesso (dal.ts)
   |- Server Actions ....... src/actions: validam (Zod), checam o
   |                         papel e gravam (SQL)
   '- /api/auth/[...all] ... Better Auth (login, sessão, email, senha)
        |
        v
 PostgreSQL (Neon; driver pg, SQL parametrizado)
   |- Better Auth: usuarios, session, account, verification
   '- Domínio: turmas, membros, catalogos, categorias, enquetes,
      opcoes, votos, duvidas, duvida_upvotes, tarefas, fornecedores,
      programacao, tentativas_convite, ...

 Serviços externos: Google OAuth (login) e SMTP (emails)
```

<p class="legenda">Figura 5.1: Visão geral da arquitetura</p>

### 5.1.2 Decisões de arquitetura

| # | Decisão | Alternativas consideradas | Motivo |
|:---:|---|---|---|
| D1 | **Next.js App Router** com Server Components e Server Actions | React puro + API separada; Pages Router | Menos código: a mesma aplicação renderiza, valida e grava, sem uma API REST paralela |
| D2 | **PostgreSQL com SQL puro** (`pg`) | ORM (Prisma, Drizzle) | Consultas simples e sob controle; sempre parametrizadas |
| D3 | **Better Auth** | Auth.js (ainda beta), autenticação própria | Estável, guarda tudo no PostgreSQL, suporta Google e email e senha |
| D4 | **Uma tabela `membros`** (usuário, turma, papel) | `turma_id` dentro de `usuarios` | O papel vale **por turma**; permitir várias turmas para administradores foi só remover uma restrição |
| D5 | **URLs sem o id da turma** | `/turmas/[id]/...` | O servidor descobre a turma pelo usuário logado e por um cookie de turma ativa, sempre conferido no banco |
| D6 | **Tailwind CSS 4 + shadcn/ui** | CSS Modules, biblioteca fechada | Componentes acessíveis e copiados para o projeto; estilo rápido e consistente |
| D7 | **Zod** para validar entradas | Validação manual | Uma fonte da verdade para formato e mensagens de erro |
| D8 | **Recharts** para gráficos | Chart.js, SVG manual | Integra bem com React; gráficos de barras do relatório |
| D9 | **Hospedagem:** execução local no primeiro ciclo; depois **Vercel + Neon** | Render (chegou a ser preparado e foi revertido) | Custo zero; a Vercel compila o Next.js sem configuração e o Neon oferece PostgreSQL gerenciado |
| D10 | **Anime.js** para animações | CSS puro, Framer Motion | API simples; a animação é só um acréscimo, e o conteúdo aparece sem JavaScript |

<p class="legenda">Tabela 5.1: Decisões de arquitetura</p>

### 5.1.3 Camadas e organização do código

| Camada | Pasta | Responsabilidade |
|---|---|---|
| Apresentação | `src/app`, `src/components` | Rotas, layouts, telas e componentes; `ui/` (genéricos) e `features/` (de domínio) |
| Aplicação | `src/actions` | **Server Actions**: as mutações (votar, criar, excluir). Cada uma valida com Zod, confere o papel e executa o SQL |
| Acesso a dados | `src/lib/*.ts` | Consultas de leitura por área (`votacoes.ts`, `relatorio.ts`, `duvidas.ts`) e a conexão (`db.ts`) |
| Segurança | `src/lib/dal.ts`, `src/proxy.ts` | Verificações centralizadas: `exigirSessao`, `exigirMembro`, `exigirAdmin`, `exigirMaster` |
| Banco | `db/` | `schema.sql`, scripts de aplicação do esquema e `seed.mjs` (catálogo padrão lido de um Markdown) |
| Testes | `src/lib/*.test.ts`, `scripts/teste/` | Testes unitários (Vitest) e testes de fluxo no navegador |
| Documentação | `docs/`, `README.md` | Guia de estudo, catálogo de enquetes e documentos de entrega |

<p class="legenda">Tabela 5.2: Camadas do sistema</p>

As rotas são agrupadas em pastas entre parênteses, que não aparecem na URL: `(publico)`, `(onboarding)`, `(app)`, `(admin)` e `(master)`. Cada grupo tem seu layout e sua regra de acesso.

### 5.1.4 Modelo de dados

| Tabela | Conteúdo | Relações principais |
|---|---|---|
| `usuarios`, `session`, `account`, `verification` | Contas, sessões e tokens do Better Auth | `session.userId` e `account.userId` → `usuarios` |
| `turmas` | Nome, código de convite, data e local do evento | `criado_por` → `usuarios` |
| `membros` | Vínculo usuário × turma com o **papel** (`admin` ou `participante`) | chave `(turma_id, usuario_id)` |
| `catalogos` | Conjunto de enquetes; `turma_id` nulo = catálogo padrão global | → `turmas` |
| `categorias` → `enquetes` → `opcoes` | Estrutura das votações; tipo da enquete (única ou múltipla) e opção exclusiva | encadeadas por chave estrangeira |
| `votos` | Voto identificado (opção × usuário), guardando a turma | → `opcoes`, `usuarios`, `turmas` |
| `duvidas`, `duvida_upvotes` | Perguntas, resposta oficial, status e votos | → `turmas`, `usuarios` |
| `tarefas` | Tarefas com responsável, prazo e status | → `turmas`, `usuarios` |
| `fornecedores` | Vitrine de terceiros por turma | → `turmas` |
| `programacao` | Itens de horário da festa | → `turmas` |
| `tentativas_convite` | Códigos errados por usuário, para limitar tentativas | → `usuarios` |

<p class="legenda">Tabela 5.3: Modelo de dados na Sprint 1 (17 tabelas)</p>

Todas as tabelas do domínio apagam em cascata quando a turma ou o usuário é excluído. O esquema só usa `create table if not exists` e migrações pontuais com `if exists`, para poder ser reaplicado com segurança. O esquema cresceu depois da Sprint 1. Na versão publicada, o arquivo `db/schema.sql` define **19 tabelas do domínio**, além das 4 do Better Auth. As novas são `decisoes`, `presencas`, `avisos`, `auditoria`, `throttle` (limite de ações por pessoa e por IP) e `enquetes_ocultas`, criada na Sprint 2 para ocultar perguntas do catálogo padrão por turma.

### 5.1.5 Fluxos principais

**Autenticação e acesso.** A pessoa entra por Google ou por email e senha; no cadastro por senha, o login só vale depois de confirmar o email pelo link. O Better Auth grava a sessão no PostgreSQL e devolve um cookie. O `proxy.ts` só confere se o cookie existe (checagem rápida); a validação real acontece em `lib/dal.ts`, chamada em toda página, layout e Server Action. Sem turma, a pessoa vai a `/convite`; com turma, ao `/dashboard`. A turma em uso vem do cookie `turma_ativa`, sempre conferido contra as turmas de que ela é membro.

**Uma ação de escrita (exemplo: votar).** O formulário envia os dados para a Server Action `votar`. A action chama `exigirMembro()` (sessão e turma) e valida o corpo com Zod. Numa transação, apaga os votos anteriores do usuário naquela pergunta e grava os novos. A página é revalidada e a tela mostra o voto salvo.

### 5.1.6 Segurança em camadas

| Camada | Proteção |
|---|---|
| Rede | Cabeçalhos HTTP (`X-Content-Type-Options`, `X-Frame-Options: DENY`, `Referrer-Policy`, `Permissions-Policy`) e `X-Powered-By` desligado |
| Acesso | `proxy.ts` (rápido) + `dal.ts` (definitivo) em páginas e ações; painel master responde 404 para quem não é master |
| Dados | Toda entrada validada com Zod; SQL sempre parametrizado; cascata nas exclusões |
| Abuso | Limite de 10 códigos de convite errados a cada 15 minutos por usuário; transação com trava para entrar em turma |
| Segredos | `.env.local` fora do Git; chaves lidas de variáveis de ambiente; credenciais do Google no `.gitignore` |
| Privacidade | O relatório mostra só totais; quem votou só aparece para administradores |

<p class="legenda">Tabela 5.4: Segurança em camadas</p>

### 5.1.7 Configuração e ambientes

| Variável | Uso |
|---|---|
| `DATABASE_URL` | Conexão com o PostgreSQL |
| `BETTER_AUTH_SECRET` e `BETTER_AUTH_URL` | Segredo das sessões e endereço do aplicativo |
| `GOOGLE_CLIENT_ID` e `GOOGLE_CLIENT_SECRET` | Login com Google (opcional: sem elas, o botão some) |
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `EMAIL_FROM` | Envio de emails (sem `SMTP_HOST`, o email é escrito no terminal) |
| `ADMIN_MASTER_EMAILS` | Emails dos administradores master |

<p class="legenda">Tabela 5.5: Variáveis de ambiente</p>

Na Sprint 1, o único ambiente era o de desenvolvimento local. A partir de outubro, o projeto passou a ter também o ambiente publicado na Vercel com o banco no Neon, descrito no Anexo C.

### 5.1.8 Qualidade, riscos e dívidas técnicas

Na data da arquitetura inicial, a qualidade se apoiava em TypeScript estrito (`npm run typecheck`), testes unitários com Vitest, um roteiro de testes de fluxo no navegador (`scripts/teste/fluxos.mjs`) e uma auditoria de responsividade (`scripts/teste/auditoria.mjs`). Faltavam o ESLint e a integração contínua, previstos para a Sprint 2.

| Item | Impacto | Plano |
|---|---|---|
| SQL escrito à mão em muitos pontos | Repetição e risco de erro de digitação | Testes de fluxo cobrem os caminhos principais; extrair consultas comuns |
| Sem integração contínua | Erros só aparecem na máquina de quem roda | `typecheck` e `npm test` a cada `push` na Sprint 2 |
| Sem ambiente parecido com produção | Comportamentos de implantação não testados | Resolvido em outubro com a publicação na Vercel |

<p class="legenda">Tabela 5.6: Riscos e dívidas técnicas da arquitetura</p>

## 5.2 Organização do Repositório Git

| Item | Situação em 26/09/2026 |
|---|---|
| Hospedagem do código | GitHub, `luandersonarlindo/Formandos` (`origin`) |
| Ramo principal | `main` (único ramo na época) |
| Início do histórico | 25/09/2026, com o commit criado pelo `create-next-app` |
| Commits até 26/09/2026 | 32, no padrão *Conventional Commits* |
| Licença de uso | Projeto acadêmico |

<p class="legenda">Tabela 5.7: Visão geral do repositório</p>

### 5.2.1 Estrutura de pastas

```
Formandos/
├── README.md            visão geral, tecnologias, rotas, como executar
├── package.json         dependências e scripts (dev, build, typecheck, test, db:*)
├── db/                  schema.sql, scripts do esquema e seed.mjs
├── docs/                guia de estudo, catálogos, requisitos e entregas do cronograma
│   └── entregas/        um subdiretório por data do cronograma
├── public/              arquivos estáticos
├── scripts/
│   ├── teste/           dados de teste, capturas, auditoria e testes de fluxo
│   └── docs/            geração de PDF e Word a partir do Markdown
└── src/
    ├── app/             rotas: (publico), (onboarding), (app), (admin), (master), api
    ├── actions/         Server Actions (mutações), uma por área
    ├── components/      ui/, features/ e vitrine/
    ├── lib/             consultas, regras, autenticação, email e testes (*.test.ts)
    └── proxy.ts         checagem rápida de sessão
```

### 5.2.2 Estratégia de ramos

| Ramo | Uso | Exemplo |
|---|---|---|
| `main` | Sempre funcionando; é o que se apresenta e o que a Vercel publica | — |
| `feat/<assunto>` | Uma funcionalidade | `feat/tema-escuro` |
| `fix/<assunto>` | Uma correção | `fix/id-repetido-duvida` |
| `docs/<assunto>` | Documentação | `docs/status-report` |

<p class="legenda">Tabela 5.8: Estratégia de ramos</p>

O fluxo é: criar o ramo a partir de `main`, fazer commits pequenos, abrir um Pull Request, outra pessoa revisar, fazer o *merge* em `main` e apagar o ramo. Assim as quatro pessoas contribuem em paralelo, o histórico mostra quem fez o quê e a `main` não quebra.

### 5.2.3 Convenção de commits

O formato é `tipo(escopo): descrição no imperativo, em português`, e o corpo do commit explica **o porquê**.

| Tipo | Quando usar | Exemplo do histórico |
|---|---|---|
| `feat` | Funcionalidade nova | `feat(votacoes): votação em enquetes com voto identificado e alterável` |
| `fix` | Correção de erro | `fix(duvidas): troca o id do campo de dúvida, que repetia o do conteúdo principal` |
| `docs` | Documentação | `docs: registra o login por email e senha e o envio de email` |
| `test` | Testes | `test: adiciona vitest e testes das funções puras` |
| `chore` | Manutenção, configuração, scripts | `chore(test): adiciona testes de fluxo no navegador` |

<p class="legenda">Tabela 5.9: Tipos de commit</p>

### 5.2.4 O que o Git ignora e como começar

| Padrão | Motivo |
|---|---|
| `/node_modules`, `/.next`, `/out`, `*.tsbuildinfo`, `next-env.d.ts` | Gerados na instalação ou no build |
| `.env*` (exceto `.env.example`) | Segredos locais |
| `client_secret_*.json` | Credenciais do Google |
| `scripts/teste/.tmp/` | Cookies e capturas dos testes |
| `.vercel` | Configuração local da Vercel |

<p class="legenda">Tabela 5.10: Principais padrões do .gitignore</p>

```bash
git clone https://github.com/luandersonarlindo/Formandos.git
cd Formandos
npm install
cp .env.example .env.local        # preencher as variáveis da Tabela 5.5
npm run db:migrate                # tabelas do Better Auth + db/schema.sql
npm run db:seed                   # carrega o catálogo padrão
npm run dev                       # http://localhost:3000
```

# 6 Execução

A etapa de Execução construiu o MVP na Sprint 1, revisou os artefatos no fechamento da sprint e apresentou o produto na AV I.

## 6.1 Sprint 1: Incremento Funcional

<p class="entrega">Entrega de 29/09/2026 — Sprint 1: incremento funcional + documentação.</p>

### 6.1.1 Resumo da sprint

A Sprint 1 entregou um **incremento funcional que cobre o MVP inteiro**: uma pessoa entra com Google ou com email e senha, entra em uma turma por convite, vota nas enquetes, vê o relatório, faz e vota dúvidas, acompanha tarefas, programação e fornecedores, e a comissão administra tudo. Junto com o código, foram entregues os documentos de planejamento do cronograma (do kick-off à arquitetura) e os primeiros testes automatizados.

| Indicador | Valor em 26/09/2026 |
|---|---|
| Meta da sprint | **Atingida**: MVP navegável de ponta a ponta |
| Itens do MVP | 12 de 12 concluídos |
| Histórias do Sprint Backlog | Todas as dos épicos A a F concluídas, exceto F6 (documentação), fechada em 06/10 |
| Rotas de tela | 25 páginas, mais a API do Better Auth |
| Tabelas no banco | 17 (4 do Better Auth e 13 do domínio) |
| Código-fonte | 107 arquivos TypeScript/TSX (cerca de 8,5 mil linhas) |
| Commits | 32, todos no padrão *Conventional Commits* |
| Testes unitários | 20 passando (`npm test`) |
| Testes de fluxo no navegador | 59 passos passando (`scripts/teste/fluxos.mjs`) |
| Auditoria de responsividade | 20 páginas × 6 larguras (360 a 3840 px), sem rolagem horizontal |

<p class="legenda">Tabela 6.1: Indicadores da Sprint 1</p>

### 6.1.2 Incremento funcional entregue

| Área | O que o usuário consegue fazer | Rotas |
|---|---|---|
| Acesso | Entrar com Google; criar conta com email e senha e confirmar por link; recuperar a senha | `/entrar`, `/esqueci-senha`, `/redefinir-senha` |
| Turmas | Entrar por código de convite ou criar turma; administradores em várias turmas, com seletor | `/convite`, barra lateral |
| Vitrine | Página inicial animada que apresenta o projeto | `/` |
| Votações | Votar, mudar o voto, ver o progresso, catálogo padrão e catálogos personalizados | `/votacoes`, `/votacoes/[catalogoId]` |
| Relatório | Gráficos por pergunta, totais e opção mais votada, com aviso de empate | `/votacoes/relatorio` |
| Dúvidas | Enviar, votar e filtrar por status; ver a resposta oficial | `/duvidas` |
| Dashboard | Contagem regressiva, data, local, programação e indicadores | `/dashboard` |
| Tarefas | Lista com filtro por status, prazo, atraso e progresso; o responsável atualiza o andamento | `/tarefas` |
| Terceiros | Fornecedores por categoria com contato clicável | `/terceiros` |
| Administração | Membros e papéis, convite (copiar código e mensagem), evento e programação, moderação de dúvidas, catálogos, quem votou | `/admin/*` |
| Master | Todas as turmas e usuários, papéis e exclusões com confirmação | `/master/*` |
| Qualidade | Telas de erro, carregamento e 404; redesenho de UX/UI; responsividade para celular, tablet, notebook e TV | todas |

<p class="legenda">Tabela 6.2: Incremento funcional da Sprint 1</p>

### 6.1.3 Como o incremento foi construído

O histórico do repositório mostra a ordem em que o MVP foi montado. A construção seguiu a lógica das camadas: primeiro a base (projeto, banco e catálogo), depois o acesso e as turmas, em seguida cada domínio funcional, e por fim a segurança, os testes, o redesenho e a responsividade.

| Etapa | O que entregou | Itens do backlog |
|---|---|---|
| 1. Criação do projeto | Projeto criado com `create-next-app` | — |
| 2. Base de documentação | README, catálogo de enquetes e guia de estudo | F6 |
| 3. Banco de dados | Esquema PostgreSQL, *seed* do catálogo e dependências | B3 |
| 4. Acesso e turmas | Login com Google, turmas, convites e painel de membros | A1, A4, A5, E3 |
| 5. Votações | Votação com voto identificado e alterável | B1, B2 |
| 6. Dúvidas | Dúvidas com voto e moderação | C1 a C3 |
| 7. Relatório | Relatório com gráficos de barras | B5 |
| 8. Organização | Dashboard, tarefas e vitrine de terceiros | D1, D3, D4, E1 |
| 9. Administração | Evento, programação, catálogos personalizados e lista de votantes | B4, B6, D2, E2 |
| 10. Segurança | Limite de tentativas de convite e cabeçalhos de segurança | F2 |
| 11. Testes | Vitest e testes das funções puras | F3 |
| 12. Estados de tela | Telas de erro, carregamento e não encontrada, títulos e acessibilidade | F1 |
| 13. Login por senha | Email e senha, confirmação de email e boas-vindas | A2, A3 |
| 14. Master | Administrador master | E4 |
| 15. Várias turmas | Administradores em várias turmas | A6 |
| 16. Vitrine e redesenho | Página inicial animada e redesenho das telas de acesso, turma, administrador e master | F4 |
| 17. Responsividade | Tablet, celular e TV | F5 |
| 18. Testes de fluxo | Scripts de teste e testes de fluxo no navegador | F3 |
| 19. Correção | Id repetido no campo de dúvida, achado pelos testes | F3 |

<p class="legenda">Tabela 6.3: Sequência de construção do MVP</p>

### 6.1.4 Qualidade e defeitos da Sprint 1

| Tipo | O que cobre | Resultado |
|---|---|---|
| Tipos | `npm run typecheck` (TypeScript estrito) | Sem erros |
| Testes unitários | Regras de convite, datas, vínculos e master | 20 de 20 |
| Testes de fluxo | Criar conta e confirmar por link; entrar e sair; redefinir a senha; convite; tarefas; votos; dúvidas; terceiros; membros; evento; catálogos; master; tela de erro; animação; foco; celular e TV | 59 de 59 |
| Responsividade | 20 páginas em 360, 768, 1024, 1440, 1920 e 3840 px | Sem rolagem horizontal; alvos de toque de pelo menos 40 px |

<p class="legenda">Tabela 6.4: Resultados de qualidade da Sprint 1</p>

| Defeito | Como apareceu | Correção |
|---|---|---|
| Erro de hidratação ao animar a página | Teste no navegador mostrou o aviso do React | A animação passou a esperar o conteúdo hidratar |
| Campo de dúvida com o mesmo `id` do conteúdo principal | Teste que confere ids repetidos | Novo id `texto-duvida` |
| Barra lateral ocupava um terço da tela em tablet | Auditoria em 768 px | Barra lateral só a partir de 1024 px |
| Conteúdo minúsculo em telas de TV | Auditoria em 3840 px | Fonte da raiz cresce em telas grandes |

<p class="legenda">Tabela 6.5: Defeitos encontrados e corrigidos durante a sprint</p>

### 6.1.5 Definição de pronto na Sprint 1

| Critério | Situação |
|---|---|
| Funciona no navegador, do início ao fim | Atendido |
| Entrada validada e permissão conferida no servidor | Atendido |
| Estados de carregando, erro e lista vazia | Atendido |
| Regras de negócio com teste automatizado | Atendido |
| Testado em telas pequenas e grandes | Atendido |
| Comportamento documentado | Atendido |
| Testado em **aparelhos reais** e com **leitor de tela** | Não atendido — ficou para a Sprint 2 (G7) |
| Revisão por **outro integrante** por Pull Request | Não atendido — todos os commits partiram de uma conta |

<p class="legenda">Tabela 6.6: Definição de pronto ao fim da Sprint 1</p>

### 6.1.6 Impedimentos, riscos e lições

| Tema | Situação | Ação |
|---|---|---|
| Contribuição concentrada | Todos os commits vêm de uma conta | Adotar ramos e Pull Requests na Sprint 2 |
| Uso de serviços externos | O email real depende do SMTP do Gmail | Nos testes o SMTP fica desligado, e o email aparece no log |
| Lição | Testar de verdade no navegador achou defeitos que a leitura do código não achou (id repetido, hidratação) | Manter o roteiro de fluxo e ampliá-lo |

<p class="legenda">Tabela 6.7: Impedimentos, riscos e lições da Sprint 1</p>

### 6.1.7 Roteiro de demonstração da revisão

1. Entrar como participante: dashboard, votar em uma enquete e mudar o voto.
2. Enviar uma dúvida e votar em outra.
3. Entrar como administrador: ver quem votou, responder e destacar uma dúvida.
4. Abrir o relatório: gráfico, opção mais votada e empate.
5. Criar uma tarefa com prazo e acompanhar o progresso no dashboard.
6. Copiar o código de convite e entrar com ele em outra conta.
7. Abrir o painel master: turmas e usuários.
8. Redimensionar a janela: notebook, tablet, celular e tela grande.

## 6.2 Fechamento da Sprint 1 e Revisão dos Artefatos

<p class="entrega">Entrega de 06/10/2026 — Fechamento da Sprint 1 + revisão dos artefatos.</p>

O fechamento, em 06/10/2026, não repetiu o relatório da sprint: apontou o que passou na revisão, o que foi corrigido antes de declarar a sprint concluída e o que ficou em aberto. A revisão andou documento por documento, conferindo cada afirmação contra o código. O que não bateu foi corrigido; o que dependia de decisão do grupo foi registrado como pendência em vez de inventado.

| Artefato | Entregue em | Situação na revisão |
|---|:---:|---|
| Kick-off, Sprint Backlog, Definição do MVP | 01/09/2026 | Consistente com o incremento entregue |
| Termo de Abertura, Visão do Produto, Papéis | 08/09/2026 | Consistente |
| Stakeholders, Requisitos Prioritários | 15/09/2026 | Consistente |
| Arquitetura Inicial, Organização do Repositório Git | 22/09/2026 | Consistente com o código em `src/` |
| Sprint 1 — Incremento funcional + Documentação | 29/09/2026 | Revisado neste marco |
| Código, banco e testes automatizados | 29/09/2026 | 12 itens do MVP, 12 concluídos |

<p class="legenda">Tabela 6.8: Artefatos revisados no fechamento</p>

### 6.2.1 O que a revisão encontrou

| Achado | Onde | Correção |
|---|---|---|
| Endereço `localhost` aparecendo no email | Email de confirmação | O endereço do servidor deixou de vazar para o conteúdo do email |
| Esquema do banco incompleto na Vercel | Compilação na Vercel | `db/schema.sql` passou a ser aplicado na compilação, junto das tabelas do Better Auth |
| Exclusão sem confirmação | Tarefas, avisos, dúvida, catálogo, conta, turma | Toda ação destrutiva passou a pedir confirmação, com **Cancelar** ao lado de **Sim** |
| Defeitos de UX nas telas internas e no acesso | Votações, tarefas, dúvida, terceiros, entrar | Correção de cinco defeitos de navegação e leitura |
| Estados vazios sem ilustração | Telas internas | Ilustrações Amico (Storyset), com atribuição no rodapé da vitrine |
| Fluxo de criação de pergunta confuso | Votações | Um formulário de pergunta por catálogo, com edição da programação em diálogo |

<p class="legenda">Tabela 6.9: Achados da revisão dos artefatos</p>

### 6.2.2 Correções aplicadas antes do fechamento

Entre 03/10/2026 e 05/10/2026, a equipe aplicou as correções da revisão em 13 commits, todos no padrão *Conventional Commits*. Foi nesse período que o projeto passou a ser publicado na **Vercel**, com o banco no **Neon**: as correções de origens confiáveis do login com Google e de aplicação do esquema na compilação são desse momento.

| Entrega | Efeito |
|---|---|
| Modo claro, escuro e sistema | Controle de tema no painel, na vitrine e no acesso (item **G3** do backlog) |
| Um formulário de pergunta por catálogo | Um caminho só para perguntar dentro de um catálogo |
| Correção de cinco defeitos de UX | Navegação e legibilidade |
| Rastro apagado de quem sai da turma | Votos, presença e dúvidas apagados em transação |
| Emails com a identidade visual do site | Mensagem do produto com a cara do produto |
| Correção do nome completo pela própria pessoa | Dado errado corrigível sem ajuda |
| Confirmação antes de excluir | Nenhuma exclusão acidental |
| Esquema do banco aplicado na compilação da Vercel | Banco íntegro em ambiente novo |
| Endereço `localhost` fora do email | Correção do achado de email |
| Testes do formulário único e da edição em diálogo | Cobertura do comportamento novo |

<p class="legenda">Tabela 6.10: Correções aplicadas de 03 a 05/10/2026</p>

### 6.2.3 Situação no fechamento

| Indicador | Valor em 06/10/2026 |
|---|---|
| Itens do MVP | **12 de 12** concluídos |
| Commits no repositório | **50** desde o início do projeto |
| Arquivos TypeScript/TSX | 130 |
| Rotas de tela | 25 |
| Testes unitários | 20 passando |
| Passos de teste de fluxo | 59 |

<p class="legenda">Tabela 6.11: Situação do incremento no fechamento</p>

O incremento ficou navegável de ponta a ponta — entrar, entrar na turma por convite, votar, perguntar, moderar, organizar o evento e administrar —, sem nenhum item do MVP bloqueado. Duas decisões foram registradas: o catálogo padrão de 8 categorias passou a ser **opcional** na criação da turma, para a comissão poder começar do zero; e o maior risco passou a ser a revisão por Pull Request, que seguia concentrada em uma pessoa. Seguiram para a Sprint 2 a integração contínua (G1), o plano e os casos de teste (G2) e a revisão de acessibilidade com leitor de tela (G7).

## 6.3 Apresentação da Fábrica (AV I)

<p class="entrega">Entrega de 13/10/2026 — Apresentação da Fábrica (AV I).</p>

Esta seção registra o que foi apresentado na Avaliação 1: o roteiro seguido, o incremento demonstrado ao vivo, as perguntas do professor e o que a equipe prometeu para depois. Ele serve de evidência de que o produto funciona.

### 6.3.1 Roteiro da apresentação

| Bloco | Duração | Conteúdo |
|---|:---:|---|
| 1. O problema | 5 min | Como uma formatura se organiza hoje em grupos de mensagens e planilhas, e o que isso custa |
| 2. A solução | 5 min | O que o Formandos é, em uma frase, e a tela de visão do produto |
| 3. Demonstração ao vivo | 15 min | Fluxo completo, da entrada na turma ao relatório de votação |
| 4. Arquitetura | 8 min | Monólito Next.js, banco relacional, autenticação e onde a segurança entra |
| 5. Qualidade e documentação | 5 min | Testes automatizados, testes de fluxo e documentos do cronograma |
| 6. Perguntas | 7 min | Discussão |

<p class="legenda">Tabela 6.12: Roteiro da AV I</p>

A ordem foi deliberada: **o problema antes da solução**, e a demonstração antes da arquitetura. Nenhuma arquitetura foi mostrada antes de o avaliador ver o produto funcionando.

### 6.3.2 O incremento demonstrado

A demonstração usou o ambiente de teste de `scripts/teste/`, com dados fictícios (`teste-*@example.invalid`) e o SMTP desligado, para nenhum email real sair e nenhum dado de aluno ser tocado.

| # | Passo | Tela | O que se viu |
|:---:|---|---|---|
| 1 | Entrar na plataforma | `/entrar` | Login por Google e por email e senha, com os dois caminhos lado a lado |
| 2 | Criar conta e confirmar email | `/entrar` | O email de confirmação chega e libera o acesso; conta não confirmada não entra |
| 3 | Entrar na turma por convite | `/convite` | O código do convite leva ao dashboard da turma certa |
| 4 | Votar no catálogo | `/votacoes/[catalogoId]` | Escolha por categoria, com opção neutra e alteração de voto sem perder o resto |
| 5 | Ver o progresso | `/votacoes/[catalogoId]` | Barras por categoria e total parcial |
| 6 | Ler o relatório | `/votacoes/relatorio` | Gráfico com o total de cada opção e a participação da turma |
| 7 | Fazer uma dúvida | `/duvidas` | A dúvida aparece na lista e pode ser votada pelos colegas |
| 8 | Moderar | `/duvidas` | O administrador responde, destaca, reabre e apaga dúvidas da turma |
| 9 | Organizar o evento | `/tarefas`, `/avisos`, `/terceiros` | Tarefa com responsável e prazo, aviso, fornecedor com orçamento |
| 10 | Administrar a turma | `/admin/*` | Dados do evento, papéis, código de convite e lista de membros |
| 11 | Painel da plataforma | `/master` | Visão de todas as turmas e usuários pelo administrador master |

<p class="legenda">Tabela 6.13: Passos da demonstração ao vivo</p>

Foram onze passos, sem nenhuma correção durante a execução. Se um passo falhasse, o roteiro tinha um plano B: abrir a tela já semeada e narrar o que o passo faria.

### 6.3.3 Perguntas do professor e respostas da equipe

| Pergunta | Resposta dada | Efeito no projeto |
|---|---|---|
| Como vocês garantem que só quem é da turma vê as votações? | Toda página protegida e toda Server Action validam sessão, turma e papel em `src/lib/dal.ts`; o `proxy.ts` é só a primeira barreira | Nenhum; a resposta era a arquitetura já descrita |
| E se um formando sair da turma no meio da votação? | O rastro dele na turma é apagado em transação: votos, presença, dúvidas próprias e os votos dados nas dúvidas dos outros. Tarefas, avisos e decisões ficam sem autor em vez de sumir | Nenhum; comportamento já implementado |
| Como vocês tratam dados de aluno, já que a LGPD vale? | Aceite explícito de Termos e Privacidade, download dos dados em `/conta/exportar`, canal do encarregado de dados e eliminação em transação | A documentação de segurança da informação foi apresentada como planejada e concluída em seguida |
| Tem teste automatizado? | 20 testes unitários e 59 passos de teste de fluxo no navegador, mais auditoria de responsividade em 6 larguras | **Promessa de ampliar** — virou o item G2 da Sprint 2 |
| Dá para usar no celular? | A auditoria roda em 360, 768, 1024, 1440, 1920 e 3840 px sem rolagem horizontal | Parcial: a revisão de acessibilidade ainda não tinha sido feita |

<p class="legenda">Tabela 6.14: Perguntas e respostas da AV I</p>

### 6.3.4 Autoavaliação da equipe

| Critério | Autoavaliação |
|---|---|
| Problema e público bem entendidos | Sim — a Visão do Produto e os Stakeholders cobrem isso |
| Produto navegável de ponta a ponta | Sim — 12 itens do MVP, 12 concluídos |
| Arquitetura coerente com o código | Sim — o que está em `src/` é o que está descrito |
| Qualidade e testes | Parcial — os testes existem, mas o plano escrito ainda não |
| Documentação das entregas | Sim — 11 documentos do cronograma, em Markdown, PDF e Word |
| Acessibilidade | Revisão de código feita em 12/10/2026; teste em aparelho real pendente |

<p class="legenda">Tabela 6.15: Autoavaliação da equipe na AV I</p>

### 6.3.5 Compromissos assumidos

A AV I fechou com quatro compromissos, todos com destino no cronograma:

1. **Ampliar os testes e escrever o plano de casos de teste** — item G2, para 03/11/2026.
2. **Fazer a revisão de acessibilidade** — item G7, com foco visível, alvos de toque de 44 px, leitura por leitor de tela e alternativa textual nos gráficos.
3. **Documentar a segurança da informação** — Política de Segurança da Informação, Declaração de Aplicabilidade, matriz de riscos e plano de auditoria (Anexo A).
4. **Configurar a integração contínua** — item G1, com `typecheck` e testes rodando a cada `push`.

O incremento foi demonstrado **rodando**, sem slides de apoio: o professor viu a pessoa entrar, votar, perguntar e ver o relatório. Isso é o que a revisão da sprint de 20/10/2026 cobrou.

# 7 Controle

A etapa de Controle acompanhou o projeto depois da AV I: revisou a Sprint 1, planejou a Sprint 2, reportou o estado do código e da documentação e formalizou os testes.

## 7.1 Revisão, Retrospectiva e Planejamento da Sprint 2

<p class="entrega">Entrega de 20/10/2026 — Revisão + retrospectiva + planejamento da Sprint 2, com a atividade prática preenchida pela equipe.</p>

Esta seção fecha o ciclo da Sprint 1: revisa o que foi apresentado na AV I, registra a retrospectiva com uma ação concreta por tema e define o que a Sprint 2 vai entregar. Tudo que já estava pronto e verificado aparece como concluído, para o backlog não carregar trabalho que a equipe já fez. A mesma data teve uma atividade prática em sala, de 120 minutos, com um roteiro de quadros (A a D) que a equipe preencheu; o conteúdo dos quadros está incorporado nas seções abaixo.

### 7.1.1 Como a revisão foi feita

A revisão do incremento e dos artefatos usou quatro fontes, nesta ordem: os documentos do cronograma, conferidos contra o que existe em `src/`; a lista de compromissos da AV I, para verificar se cada promessa tinha destino; o código, rodando com o ambiente de teste; e o histórico do repositório, para datar o que entrou e quando. Nenhuma conclusão veio da memória da equipe.

### 7.1.2 Quadro A — Revisão da Sprint 1

| Aspecto | Registro da equipe |
|---|---|
| O que foi planejado? | Meta: MVP navegável de ponta a ponta. Backlog com os épicos A a F (12 itens do MVP) e os documentos do cronograma de 01/09 a 29/09 |
| O que foi concluído? | 12 de 12 itens do MVP; épicos A a F completos, com F6 fechada em 06/10. 50 commits no fechamento e 128 em 13/10. Os testes cresceram de 20 unitários e 59 passos de fluxo (29/09) para 158 testes em 14 arquivos e 73 passos em 6 grupos (20/10). Revisão de acessibilidade concluída (12/10) e segurança da informação documentada (10/10). AV I apresentada sem correção de última hora |
| O que ficou pendente? | G1 integração contínua: não iniciada. G2 plano e casos de teste: testes cresceram, plano fica para 03/11. G7 acessibilidade: falta teste em aparelho real. G6 imagem do fornecedor: não começou |
| O que não atendeu aos critérios? | Dois de sete itens da definição de pronto: teste em aparelhos reais e com leitor de tela; e revisão por outro integrante via Pull Request |
| Principais obstáculos | Contribuição concentrada; plano de testes deixado para o fim; commits misturando correção e melhoria; serviços externos fora do controle nos testes; leitor de tela real indisponível |

<p class="legenda">Tabela 7.1: Quadro A — revisão da Sprint 1</p>

| Compromisso da AV I | Situação em 20/10/2026 | Evidência |
|---|---|---|
| Ampliar os testes e escrever o plano de casos | **Parcial** — os testes cresceram; o plano escrito vai no marco de 03/11 | 158 testes unitários em 14 arquivos; 73 passos de fluxo em 6 grupos |
| Revisão de acessibilidade | **Concluída** — 8 commits em 12/10/2026 | Foco visível, alvos de toque de 44 px, regiões da página corrigidas, mensagens anunciadas, títulos por página, alternativa textual no gráfico do relatório |
| Documentar a segurança da informação | **Concluída** — 3 fases em 10/10/2026 | `docs/auditoria-direitos/` com PSI, SoA, matriz de riscos, plano de auditoria e legislação |
| Configurar a integração contínua | **Não iniciado** | Não havia configuração de CI no repositório |

<p class="legenda">Tabela 7.2: Situação dos compromissos da AV I</p>

Dois achados novos surgiram da revisão. O primeiro: a vitrine escondia o texto até a animação montar; se o JavaScript não rodasse, a página ficava vazia. Foi corrigido em 12/10/2026 — o conteúdo aparece sempre, com a animação por cima. O segundo: o limite de tentativas de código de convite precisava de trava no banco para resistir a tentativas em paralelo; a correção manteve 10 tentativas a cada 15 minutos por usuário, agora travadas no banco.

### 7.1.3 Quadro B — Retrospectiva

#### 7.1.3.1 O que manter

| Tema | O que funcionou | Como seguir |
|---|---|---|
| Um documento por marco, com o mesmo formato | Alguém que não fez a sprint leu qualquer entrega em três minutos e entendeu o estado do projeto | Manter o cabeçalho fixo e a numeração a partir da seção 0 |
| Incremento demonstrado em vez de descrito | A AV I abriu e fechou sem correção de última hora | Continuar com o roteiro de 11 passos e o ambiente de teste semeado |
| Correção de UX antes de nova funcionalidade | Os 13 commits de 03 a 05/10 fecharam cinco defeitos e o vazamento de endereço no email antes do fechamento | Reservar o começo de cada sprint para defeitos conhecidos |
| Mensagem do produto com a cara do produto | O email deixou de ser um texto solto e passou a ter identidade | Manter o componente de email único |

<p class="legenda">Tabela 7.3: Retrospectiva — o que manter</p>

#### 7.1.3.2 O que parar

| Tema | O que atrapalhou | Por que parar |
|---|---|---|
| Trabalhar sem ramo e sem revisão por pares | Todos os commits saíram da mesma conta; nenhum erro foi pego por outra pessoa antes de chegar à `main` | Um erro de segurança só seria encontrado por outra pessoa; o risco não compensa |
| Deixar o plano de testes para o fim | Os testes cresceram por acaso, e não por plano: muita regra de negócio e pouca tela | Escrever o plano antes de escrever o teste |
| Misturar correção e melhoria no mesmo commit | Diferenças grandes ficaram difíceis de revisar | Um commit por ideia, como já está na convenção |

<p class="legenda">Tabela 7.4: Retrospectiva — o que parar</p>

#### 7.1.3.3 O que começar e o que melhorar

| Tema | Ação concreta | Prazo |
|---|---|---|
| Ramos e Pull Request de verdade | Toda correção e funcionalidade entra por ramo e passa por Pull Request | 27/10/2026 |
| Integração contínua | `typecheck` e `npm test` rodam a cada `push` | 27/10/2026 |
| Acessibilidade como critério de pronto | Todo item novo entra com foco visível, nome acessível e teste no leitor de tela | Sprint 2 inteira |
| Revisão semanal em dupla | Uma hora por semana, dois integrantes, o mesmo código | Sprint 2 inteira |

<p class="legenda">Tabela 7.5: Retrospectiva — o que começar</p>

O ponto a **melhorar** é o processo de teste: escrever o plano de casos antes de escrever o teste e equilibrar a cobertura entre regras de negócio e telas. A **ação mais importante** da retrospectiva foi parar de commitar direto na `main` — a mudança de costume que mais reduz risco e a mais barata de adotar.

### 7.1.4 Quadro C — Plano de ação da retrospectiva

Os responsáveis seguem as áreas de atuação (Tabela 3.9): Luanderson Arlindo responde pelo código e pelo repositório (Git, ramos, Pull Request e CI), e Marcos Vinícius pela interface e pelos testes.

| Problema / oportunidade | Ação concreta | Responsável | Prazo |
|---|---|---|:---:|
| Commits todos da mesma conta, sem revisão antes da `main` | Ramo por ideia e Pull Request com revisor obrigatório em código que muda dado, permissão ou autenticação; um commit = uma ideia | Luanderson Arlindo | 27/10/2026 |
| Sem integração contínua: regressão só aparece na hora de rodar | Criar `.github/workflows/ci.yml` com `npm run typecheck` e `npm test` a cada `push` e Pull Request, bloqueando o *merge* em caso de falha | Luanderson Arlindo | 27/10/2026 |
| Plano de testes nunca escrito; cobertura irregular | Escrever o plano de casos antes de novos testes; mapear cada caso para os arquivos de teste; publicar os resultados | Marcos Vinícius | 03/11/2026 |
| Acessibilidade feita como esforço pontual | Acessibilidade na definição de pronto; revisão semanal em dupla de uma hora | Marcos Vinícius e um segundo integrante em rodízio | 10/11/2026 |

<p class="legenda">Tabela 7.6: Quadro C — plano de ação</p>

### 7.1.5 Quadro D — Planejamento da Sprint 2

> **Meta da Sprint 2:** fechar o que a AV I deixou aberto — **testes escritos antes de tudo**, **integração contínua funcionando**, **acessibilidade conferida em aparelho real** e **o produto estável sob uso concorrente**. A sprint não acrescenta funcionalidade nova ao usuário: tira dívida, fecha lacuna de qualidade e estabiliza.

A Sprint 2 foi prevista para três semanas, de 20/10 a 10/11/2026, com marcos internos em 27/10, 03/11 e 10/11.

| Item | Critério de aceitação | Responsável | Prioridade | Est. |
|---|---|---|---|:---:|
| G1 — `typecheck` e testes a cada `push` | Workflow roda a cada `push` e Pull Request; falha bloqueia o *merge* | Luanderson Arlindo | Alta (meta) | M |
| G2 — Ampliar testes e escrever plano e casos | Plano publicado em 03/11; todo caso tem arquivo de destino; execução completa sem erro de console | Marcos Vinícius | Alta (meta) | G |
| G3 — Tema escuro com alternância | Três modos funcionam no painel, na vitrine e no acesso; preferência persiste; contraste legível | Marcos Vinícius | Média | M |
| G4 — Editar uma pergunta já criada | Pergunta renomeada sem duplicar categoria; opções editadas refletem na votação | Luanderson Arlindo | Média | M |
| G5 — Ocultar perguntas do catálogo padrão | Pergunta oculta não aparece no catálogo padrão da turma | Luanderson Arlindo | Média | M |
| G6 — Imagem do fornecedor na vitrine | Imagem aparece com alternativa textual; sem imagem, o layout não quebra | Luanderson Arlindo | Baixa (único opcional) | P |
| G7 — Revisão de acessibilidade com leitor de tela | Foco, alvos de 44 px e mensagens verificados; teste em leitor de tela registrado | Marcos Vinícius | Alta (meta) | M |

<p class="legenda">Tabela 7.7: Quadro D — itens G1 a G7 da Sprint 2</p>

Cinco correções feitas depois da AV I não estavam no backlog e passaram a fazer parte da Sprint 2, porque mexem em concorrência e operação — a parte que o MVP não exercitou:

| ID | Item | Responsável | Estado em 20/10 |
|:---:|---|---|---|
| G8 | Travas de banco em decisão, tetos e limite por IP no convite | Luanderson Arlindo | Pronto |
| G9 | `api/healthz` com verificação real no banco | Luanderson Arlindo | Pronto |
| G10 | Chave `VOTACAO_CONGELADA=1` para pausar votos sem nova implantação | Luanderson Arlindo | Pronto |
| G11 | Limitação por tipo de ação (dúvida, voto a favor, aviso) | Luanderson Arlindo | Pronto |
| G12 | Paginação de 10 itens, busca no painel master, paginação em tarefas e terceiros | Marcos Vinícius | Pronto |

<p class="legenda">Tabela 7.8: Itens de estabilidade G8 a G12</p>

A documentação da Sprint 2 — o Status Report, o plano de testes e o relatório de fechamento da sprint — ficou com Luiz Orlando e José Renato, a área de documentação.

### 7.1.6 Riscos da Sprint 2

| Risco | Prob. | Impacto | Resposta |
|---|:---:|:---:|---|
| Integração contínua falhar no dia em que a Vercel compila | Média | Alto | O `typecheck` roda localmente antes de qualquer `push`; o CI é rede de segurança, não substituto |
| Testes de fluxo dependerem de dados de execuções anteriores | Média | Médio | Limpar e semear antes de rodar (`limpar.sh` e `semear.sh`) |
| Leitor de tela real indisponível para o teste | Alta | Médio | Testar com o leitor do sistema operacional e registrar a limitação |
| Equipe pequena para revisar todo Pull Request | Média | Alto | Revisão obrigatória só para código que muda dado, permissão ou autenticação |
| Escopo crescer com G6 e desestabilizar o restante | Média | Médio | G6 é o único opcional; sai primeiro se o prazo apertar |

<p class="legenda">Tabela 7.9: Riscos da Sprint 2</p>

### 7.1.7 Respostas às perguntas orientadoras do professor

| Pergunta | Resposta da equipe |
|---|---|
| Como vocês comprovam que a funcionalidade está concluída? | Três evidências combinadas: teste automatizado passando, passo de fluxo no navegador e demonstração ao vivo com dados semeados. Para documento, a afirmação é conferida contra o código |
| Por que essa tarefa é mais prioritária que as outras? | A meta é fechar a lacuna de qualidade apontada na AV I. G1 e G2 têm prazo de compromisso público e protegem todo o resto; G6 é o único opcional |
| O que será diferente na Sprint 2 para evitar a repetição do problema? | As quatro ações do Quadro C, com prazo: ramos e Pull Request, CI a cada `push`, plano de teste antes do teste e acessibilidade como critério de pronto |
| Como vocês pretendem testar o que será desenvolvido? | Teste escrito antes da correção; `typecheck` e testes no CI; grupo de fluxo para o comportamento novo; auditoria de responsividade quando mexer em tela; leitor de tela para acessibilidade |
| Se um integrante ficar indisponível, o planejamento continua viável? | Sim, com ressalva: os itens são independentes; a revisão por pares exige duas pessoas, por isso é obrigatória só onde o risco é alto |

<p class="legenda">Tabela 7.10: Perguntas orientadoras e respostas</p>

Na autoverificação dos critérios de um bom planejamento, a equipe marcou todos os seis itens: meta clara e ligada ao produto; itens prioritários que cabem na capacidade; tarefas pequenas; critério de aceitação verificável; dependências e riscos registrados; e ações da retrospectiva incorporadas ao plano.

## 7.2 Status Report: Código, Documentação e Qualidade

<p class="entrega">Entrega de 27/10/2026 — Status Report: código + documentação + qualidade.</p>

O primeiro status report depois da AV I mostra onde o projeto estava em **código**, **documentação** e **qualidade**, com número medido e a fonte de cada número. Onde não havia número, o texto diz que não havia.

### 7.2.1 Resumo

| Bloco | Situação em 20/10/2026 | Alvo em 27/10/2026 | Estado |
|---|---|---|---|
| Código | Funcional e estável, mas sem revisão por pares | Ramo e Pull Request funcionando | Atingido |
| Documentação | 11 documentos de entrega, 5 de segurança, sistema de design | Plano de testes encaminhado, produto e design documentados | Atingido |
| Qualidade | Testes unitários, testes de fluxo, acessibilidade parcial | CI rodando, cobertura escrita, aparelho real conferido | Parcial |

<p class="legenda">Tabela 7.11: Resumo do Status Report</p>

### 7.2.2 Código: onde ele cresceu

| Área | O que entrou desde 06/10/2026 |
|---|---|
| Concorrência | Travas de banco em decisão, tetos e limite por IP no convite; índices compostos; tabela de limitação (`throttle`) com coluna de IP |
| Operação | `api/healthz` com verificação real no banco; chave `VOTACAO_CONGELADA=1` que pausa votos sem nova implantação; limitação por tipo de ação |
| Desempenho | Dashboard com menos consultas, com agregação no próprio SQL; `recharts` e `animejs` carregados sob demanda, só onde são usados |
| Interface | Paginação de 10 itens por página, busca no painel master, validação no navegador espelhando a do servidor, voto com estado e paginação sem salto de rolagem |
| Direitos | Exportação de dados pessoais ampliada para incluir tentativas, auditoria e sessões, sem expor tokens |

<p class="legenda">Tabela 7.12: Crescimento do código entre 06/10 e 27/10</p>

### 7.2.3 Revisão por pares

Este era o ponto mais fraco do projeto e a principal ação da retrospectiva.

| Antes | Depois de 27/10/2026 |
|---|---|
| Todos os commits partiam de uma conta | Ramo por ideia e Pull Request para revisão |
| Nenhuma revisão antes de entrar na `main` | Um revisor diferente do autor é obrigatório em código que muda dado, permissão ou autenticação |
| Correção e melhoria no mesmo commit | Um commit = uma ideia, como já previa a convenção |

<p class="legenda">Tabela 7.13: Mudança no processo de revisão</p>

### 7.2.4 Documentação

Na data do status report havia **11 documentos de entrega** (de 01/09 a 27/10), cada um em Markdown para editar no GitHub e em PDF e Word para entregar. Todos começam pelo mesmo cabeçalho e numeram as seções a partir da 0. Além deles, o repositório reunia a documentação técnica e a de segurança da informação.

| Documento | Onde | Conteúdo |
|---|---|---|
| Definição do produto | `PRODUCT.md` | O produto do ponto de vista de quem usa |
| Sistema de design | `docs/design-system/formandos/MASTER.md` | Cores, tipografia, componentes e padrões (Anexo B) |
| Especificação de Requisitos de Software | `docs/Especificação de Requisitos de Software.md` | Requisitos mapeados para as rotas |
| Organograma da aplicação | `docs/Organograma da Aplicação.md` | Fluxo da aplicação por tela |
| Guia de estudo | `docs/guia-de-estudo.md` | Entrada para quem se junta ao projeto |
| Catálogos de exemplo | `docs/catalogos-modelo/` | Saúde, educação infantil, ensino médio, pós-graduação e o catálogo padrão |
| Política de Segurança da Informação | `docs/auditoria-direitos/PSI.md` | Objetivo, princípios, papéis, normas e exceções |
| Declaração de Aplicabilidade | `docs/auditoria-direitos/SoA.md` | 93 controles, cada um com justificativa |
| Matriz de riscos | `docs/auditoria-direitos/riscos.md` | Risco por probabilidade e impacto, com tratamento |
| Plano de auditoria interna | `docs/auditoria-direitos/auditoria.md` | Programa, periodicidade e modelo de achado |
| Legislação | `docs/auditoria-direitos/legislacao.md` | LGPD, Marco Civil, crimes cibernéticos, software e consumidor |

<p class="legenda">Tabela 7.14: Documentação técnica e de segurança</p>

### 7.2.5 Qualidade

#### 7.2.5.1 Integração contínua

O item **G1** da Sprint 2 foi fechado com o arquivo `.github/workflows/ci.yml`. A cada `push` na `main` e a cada Pull Request, o GitHub Actions instala as dependências com `npm ci` em Node.js 22 e roda as duas verificações abaixo. Se qualquer uma falhar, o *merge* fica bloqueado.

| Verificação | Quando roda | Bloqueia o *merge*? |
|---|---|:---:|
| `npm run typecheck` | A cada `push` e a cada Pull Request | Sim |
| `npm test` | A cada `push` e a cada Pull Request | Sim |

<p class="legenda">Tabela 7.15: Verificações da integração contínua</p>

#### 7.2.5.2 Testes de fluxo no navegador

O roteiro `scripts/teste/fluxos.mjs` dirige um Chrome sem interface e confere, a cada passo, a tela e o banco. Ele é dividido em seis grupos, que podem ser rodados juntos ou separados.

| Grupo | Cobre |
|---|---|
| `auth` | Criar conta, confirmar email, entrar, sair, esqueci a senha, estados vazios |
| `participante` | Votar, perguntar, acompanhar tarefas, avisos e terceiros |
| `app` | Fluxos internos de votação, dúvida e organização |
| `admin` | Membros, convite, evento, moderação e catálogos |
| `master` | Turmas e usuários pelo painel da plataforma |
| `extras` | Página de erro, animação, foco por teclado, celular e TV |

<p class="legenda">Tabela 7.16: Grupos do teste de fluxo</p>

#### 7.2.5.3 Acessibilidade

| Item | Situação |
|---|---|
| Link "Pular para o conteúdo" | Feito |
| Títulos por página | Feito |
| Regiões da página (*landmarks*) | Feito, inclusive em `/conta` |
| Foco visível | Feito |
| Alvos de toque de 44 px | Feito, com piso também nos componentes |
| Mensagens de erro anunciadas ao leitor de tela | Feito |
| Nomes acessíveis em controles sem texto | Feito |
| Código de convite legível pelo leitor de tela | Feito |
| Gráfico do relatório com alternativa textual | Feito |
| Telas de carregamento, erro e página não encontrada em português | Feito |
| Teste em aparelho real com leitor de tela | Parcial — feito no leitor do sistema operacional em desktop; celular físico pendente |

<p class="legenda">Tabela 7.17: Situação da acessibilidade em 27/10</p>

#### 7.2.5.4 Segurança

| Controle | Onde |
|---|---|
| Sessão, turma e papel validados em toda página e toda Server Action | `src/lib/dal.ts` |
| Entradas validadas com Zod, SQL parametrizado | Todo o projeto |
| Limite de 10 tentativas de convite a cada 15 minutos por usuário | Ação de convite, com trava no banco |
| Email descartável barrado e sugestão de domínio correto | `src/lib/email-validacao.ts` |
| Aceite explícito de Termos e Privacidade, com data registrada | Cadastro |
| Rastro apagado em transação ao sair ou ser removido | Saída da turma |
| Cabeçalhos de segurança e política de conteúdo (CSP) | `next.config.ts` |
| Trilha de auditoria com retenção de 5 anos | Tabela `auditoria` |
| Download dos dados, canal do encarregado e eliminação | `/conta/exportar`, `/conta` |

<p class="legenda">Tabela 7.18: Controles de segurança</p>

### 7.2.6 Riscos abertos e próximos marcos

| Risco | Prob. | Impacto | Resposta |
|---|:---:|:---:|---|
| CI indisponível por falha do serviço | Baixa | Alto | `typecheck` e testes rodam localmente antes do `push` |
| Cobertura de tela depende de navegador real | Média | Médio | O teste de fluxo usa Chrome sem interface; falta o aparelho físico |
| Revisão por pares atrasar a entrega | Média | Médio | Revisão obrigatória só onde o risco é alto |
| Documentação crescer mais rápido que o código | Média | Baixo | Documentos com número medido; sem número, o texto diz que não tem |

<p class="legenda">Tabela 7.19: Riscos abertos em 27/10</p>

Os próximos marcos eram o plano de testes (03/11/2026), para escrever o plano que nunca tinha existido e publicar os resultados, e o fechamento da Sprint 2 (10/11/2026).

## 7.3 Plano, Casos e Resultados de Testes

<p class="entrega">Entrega de 03/11/2026 — Plano, casos e resultados de testes. Números conferidos na versão publicada (ramo `main`).</p>

Este é o plano de testes do Formandos, escrito depois do produto e não antes — a dívida que a retrospectiva de 20/10/2026 registrou. Ele diz **o que testar**, **como testar**, **quem testa** e **quais foram os resultados**. O item G2 do backlog da Sprint 2 é este documento.

### 7.3.1 Princípios

1. **O plano vem antes do teste novo.** Nenhum teste é escrito sem um caso aqui.
2. **Cada caso aponta para um requisito.** Requisito sem caso é requisito não verificado.
3. **Nenhum teste toca em dado de aluno.** Tudo roda com email `teste-*@example.invalid` e código de convite `TESTE*`.
4. **O teste de fluxo confere o banco, não só a tela.** Um passo que passa na interface e grava errado é falha.
5. **O que não é testado está escrito.** A seção 7.3.7 lista as lacunas com o motivo.

### 7.3.2 Estratégia em quatro camadas

| Camada | O que verifica | Ferramenta | Quando roda |
|---|---|---|---|
| 1. Unidade e integração | Regras de negócio e validações, sem navegador | Vitest | No CI e localmente |
| 2. Fluxo no navegador | O caminho completo de uma pessoa, do clique ao banco | `scripts/teste/fluxos.mjs` com Chrome | Antes de cada marco |
| 3. Responsividade | Estouro horizontal, alvos pequenos, erro de console | `scripts/teste/auditoria.mjs` | Antes de cada marco |
| 4. Revisão por pares | O que o teste não pega: nome ruim, lógica confusa, segurança | Pull Request revisado por pessoa | A cada Pull Request |

<p class="legenda">Tabela 7.20: Camadas de teste</p>

A camada 4 existe porque as camadas 1 a 3 só verificam comportamento observável: um teste pode passar com o nome da função errado ou com uma regra de segurança mal escrita.

### 7.3.3 Ambientes e dados

| Item | Configuração |
|---|---|
| Servidor | `npm run dev` ou `npm run start`, com porta livre |
| Banco | PostgreSQL local, esquema de `db/schema.sql` |
| Navegador | Google Chrome sem interface, dirigido pelo script |
| Email | `SMTP_HOST` **vazio**: nenhum email real sai; o link é lido do log do servidor |
| Conta master | `ADMIN_MASTER_EMAILS` com um email de teste |
| Dados | Criados por `semear.sh`, apagados por `limpar.sh` |

<p class="legenda">Tabela 7.21: Ambiente de teste</p>

**Regra de isolamento:** semear antes de rodar. Dados de uma execução anterior confundem contagem e comparação. Se o resultado não bater com o esperado, `limpar.sh` e `semear.sh` vêm antes de qualquer investigação.

### 7.3.4 Casos de teste

#### 7.3.4.1 Requisitos funcionais

| Req. | Caso | Camada | Onde |
|:---:|---|:---:|---|
| RF-01 | Entrar com conta Google | 2 | grupo `auth` |
| RF-02 | Criar conta com email e senha; email não confirmado não entra | 1, 2 | `auth-config.test.ts`, grupo `auth` |
| RF-03 | Pedir e definir a senha pelo link do email | 2 | grupo `auth` |
| RF-04 | Entrar na turma por código de convite; código errado mostra erro | 1, 2 | `convite.test.ts`, grupo `participante` |
| RF-05 | Administrador em várias turmas escolhe a turma em uso | 1, 2 | `vinculos.test.ts`, grupo `admin` |
| RF-06 | Votar em escolha única e múltipla; opção exclusiva; mudar o voto | 1, 2 | `votos-regras.test.ts`, grupo `app` |
| RF-07 | Relatório com totais e percentual, **sem** identificar quem votou | 2 | grupo `app` |
| RF-08 | Catálogo padrão disponível para toda turma | 2 | grupo `participante` |
| RF-09 | Administrador vê quem votou e quem falta votar | 2 | grupo `admin` |
| RF-10 | Criar, renomear e excluir catálogo personalizado | 2 | grupo `admin` |
| RF-11 | Enviar dúvida de até 500 caracteres | 2 | grupo `app` |
| RF-12 | Votar na dúvida; ordenação por destaque, votos e data | 2 | grupo `app` |
| RF-13 | Responder, destacar, reabrir e apagar dúvida | 2 | grupo `admin` |
| RF-14 | Contagem regressiva, data, local e programação | 1, 2 | `evento.test.ts`, `datas.test.ts`, grupo `app` |
| RF-15 | Editar dados do evento e programação | 2 | grupo `admin` |
| RF-16 | Tarefa com responsável, prazo e status; barra de progresso | 1, 2 | `paginacao.test.ts`, grupo `app` |
| RF-17 | Vitrine de fornecedores por categoria, com contato, imagem e orçamento | 1, 2 | `orcamento.test.ts`, grupo `app` |
| RF-18 | Promover, rebaixar e remover membros | 2 | grupo `admin` |
| RF-19 | Ver, gerar e copiar código de convite | 1, 2 | `convite.test.ts`, grupo `admin` |
| RF-20 | Master vê todas as turmas e usuários e gere membros | 1, 2 | `master.test.ts`, `busca.test.ts`, grupo `master` |
| RF-21 | Master exclui turma e usuário com confirmação digitada | 1, 2 | `master.test.ts`, grupo `master` |

<p class="legenda">Tabela 7.22: Casos de teste por requisito funcional</p>

#### 7.3.4.2 Regras de negócio

| Regra | Caso | Camada | Onde |
|:---:|---|:---:|---|
| RN-01 | Relatório mostra totais; só o administrador vê quem votou | 2 | grupos `app` e `admin` |
| RN-02 | Mudar voto apaga os votos da pergunta e grava os novos, em uma transação | 1, 2 | `votos-regras.test.ts`, grupo `app` |
| RN-03 | Quem já tem turma, e não é administrador, não entra em outra | 1, 2 | `vinculos.test.ts`, grupo `participante` |
| RN-04 | O único administrador não pode ser rebaixado, removido nem sair | 2 | grupo `admin` |
| RN-05 | Se o último membro sai, a turma é apagada | 2 | grupo `admin` |
| RN-06 | Login por senha só vale depois de confirmar o email | 1, 2 | `auth-config.test.ts`, grupo `auth` |
| RN-07 | No máximo 10 códigos errados a cada 15 minutos por usuário | 1 | `convite.test.ts` |
| RN-08 | Opção exclusiva desmarca as demais, e vice-versa | 1, 2 | `votos-regras.test.ts`, grupo `app` |
| RN-09 | Catálogo padrão é somente leitura e igual para todas as turmas | 2 | grupo `admin` |

<p class="legenda">Tabela 7.23: Casos de teste por regra de negócio</p>

#### 7.3.4.3 Requisitos não funcionais

| Caso | Como é verificado | Camada |
|---|---|:---:|
| Sem estouro horizontal em 360, 768, 1024, 1440, 1920 e 3840 px | `auditoria.mjs` mede a largura de rolagem | 3 |
| Nenhum erro no console nas telas principais | Cada grupo do teste de fluxo termina com uma verificação de console | 2 |
| Alvo de toque mínimo de 44 px em celular | `auditoria.mjs`, com emulação de toque abaixo de 1100 px | 3 |
| Foco visível e navegação por teclado | Grupo `extras` percorre a tela com o teclado | 2 |
| Gráfico do relatório com alternativa textual | Leitor de tela | 4 |
| Estado vazio não esconde conteúdo quando a animação não monta | Grupo `extras` | 2 |
| Email descartável barrado e domínio sugerido | `email-validacao.test.ts` | 1 |
| Tema claro, escuro e sistema | `tema.test.ts` | 1 |

<p class="legenda">Tabela 7.24: Casos de teste não funcionais</p>

### 7.3.5 Execução e resultados

#### 7.3.5.1 Testes unitários

A execução do `npm test` na versão publicada (ramo `main`) resultou em:

```
 Test Files  15 passed (15)
      Tests  165 passed (165)
   Duration  ~12 s
```

| Arquivo | Testes | Cobre |
|---|:---:|---|
| `auth-config.test.ts` | 6 | Confirmação de email, sessão e origens confiáveis |
| `busca.test.ts` | 7 | Busca e combinação com filtro |
| `convite.test.ts` | 5 | Código válido, inválido e limite de tentativas |
| `datas.test.ts` | 4 | Datas e fuso de São Paulo |
| `email.test.ts` | 46 | Conteúdo dos emails e endereço do servidor |
| `email-validacao.test.ts` | 21 | Domínio descartável e erro de digitação |
| `evento.test.ts` | 5 | Dados do evento e programação |
| `master.test.ts` | 6 | Permissões e exclusões do master |
| `modelos.test.ts` | 23 | Modelos e catálogos de enquetes |
| `orcamento.test.ts` | 5 | Orçamento de terceiros |
| `paginacao.test.ts` | 6 | Página, tamanho e ordenação estável |
| `presenca-regras.test.ts` | 6 | Regras de presença |
| `tema.test.ts` | 12 | Tema claro, escuro e sistema |
| `vinculos.test.ts` | 6 | Vínculos entre usuários e turmas |
| `votos-regras.test.ts` | 7 | Regras de voto e opção exclusiva |
| **Total** | **165** | **15 arquivos** |

<p class="legenda">Tabela 7.25: Testes unitários por arquivo</p>

#### 7.3.5.2 Testes de fluxo e auditoria de responsividade

Os seis grupos do teste de fluxo somam **78 passos**, todos passando, em cerca de quatro minutos de execução. A auditoria de responsividade cobre as páginas do produto nas seis larguras de referência.

| Métrica da auditoria | Esperado | Medido |
|---|:---:|:---:|
| Larguras | 6 (360 a 3840 px) | 6 |
| Páginas com estouro horizontal | 0 | 0 |
| Alvos de toque abaixo de 32 px | 0 | 0 |
| Erros de console | 0 | 0 |

<p class="legenda">Tabela 7.26: Resultado da auditoria de responsividade</p>

#### 7.3.5.3 Regressões encontradas e corrigidas

| Defeito | Como apareceu | Correção |
|---|---|---|
| Ao trocar de pergunta, a tela de votação perdia o restante das opções | Teste de fluxo `app` | Formulário único por catálogo |
| Estados vazios escondiam o conteúdo quando a animação não montava | Teste de fluxo `extras` | Conteúdo sempre presente, animação por cima |
| Regra de quem pode apagar uma dúvida | Teste de fluxo `admin` | O autor edita a própria; o administrador modera qualquer uma |
| Tentativas de convite em paralelo | `convite.test.ts` | 10 tentativas a cada 15 minutos por usuário, travadas no banco |
| Horário do evento aparecia em UTC | `datas.test.ts` | Tudo no fuso de São Paulo |
| Seleção ilegível no tema escuro | Auditoria de tela | Cores de opção ajustadas |

<p class="legenda">Tabela 7.27: Regressões corrigidas</p>

### 7.3.6 Como rodar os testes

```bash
# 1. Instalar e criar o banco
npm install
npm run db:schema

# 2. Subir o servidor sem email real
mkdir -p scripts/teste/.tmp
SMTP_HOST= ADMIN_MASTER_EMAILS="teste-sh@example.invalid" \
  npm run dev > scripts/teste/.tmp/dev.log 2>&1

# 3. Dados de teste
scripts/teste/limpar.sh
scripts/teste/semear.sh

# 4. Rodar
npm test                                     # 165 testes unitários
node scripts/teste/fluxos.mjs                # todos os grupos de fluxo
node scripts/teste/fluxos.mjs admin,master   # só alguns grupos
node scripts/teste/auditoria.mjs scripts/teste/.tmp/cookie.txt 360,768,1024,1920 /dashboard,/tarefas

# 5. Limpar
scripts/teste/limpar.sh
```

### 7.3.7 O que não é testado

| Lacuna | Motivo | Como fechar |
|---|---|---|
| Aparelho físico com leitor de tela | Não havia aparelho Android com TalkBack disponível em 03/11 | Testar antes da entrega final (resolvido em 12/11, seção 8.3.2) |
| Carga real com muitas turmas | O escopo da disciplina não inclui teste de carga | Registrado como dívida técnica |
| Envio de email com SMTP real | Nenhum servidor de email de teste disponível; o teste usa o log | Configurar um serviço de email descartável |
| Restauração do banco a partir de backup | Não havia procedimento definido | Definir o procedimento na Sprint 3 |

<p class="legenda">Tabela 7.28: Lacunas conhecidas de teste</p>

# 8 Encerramento

A etapa de Encerramento estabilizou o produto na Sprint 2, fechou as pendências na Sprint 3 e entregou o produto e a documentação.

## 8.1 Sprint 2: Integração, Testes e Estabilização

<p class="entrega">Entrega de 10/11/2026 — Sprint 2: integração, testes e estabilização. Revisada em 07/11/2026 contra o repositório real.</p>

A Sprint 2 foi planejada em 20/10/2026 com um objetivo só: fechar o que a AV I deixou aberto. Não entrou funcionalidade nova para o usuário — entraram teste escrito, integração contínua, acessibilidade conferida e estabilidade sob uso concorrente.

### 8.1.1 Nota de revisão de 07/11/2026

Na primeira versão deste documento, os itens **G1**, **G5** e **G6** estavam marcados como prontos sem o código correspondente existir no repositório: não havia `.github/workflows`, nem tabela de perguntas ocultas, nem uso da coluna de imagem do fornecedor. A equipe implementou os três antes do fechamento e corrigiu os números de teste e do inventário contra uma contagem real. Esta seção usa os números corrigidos, que são os da versão publicada.

A nota é registrada aqui de propósito: ela mostra o processo de revisão funcionando. Uma afirmação que não batia com o código foi encontrada, corrigida no código e documentada, em vez de ficar escondida.

### 8.1.2 Meta e resultado

| Item da meta | Estado | Como se mede |
|---|---|---|
| Integração contínua funcionando | **Atingido** | `typecheck` e `npm test` rodam a cada `push` e bloqueiam o *merge* |
| Plano e casos de teste escritos | **Atingido** | Seção 7.3 |
| Acessibilidade conferida em aparelho real | **Parcial** | Leitor de tela em desktop e emulador Android; aparelho físico pendente em 10/11 |
| Estabilidade sob uso concorrente | **Atingido** | Travas de banco, tetos por ação e limite por IP |

<p class="legenda">Tabela 8.1: Meta e resultado da Sprint 2</p>

**Veredito:** meta atingida com uma pendência, a única que dependia de um recurso que a equipe não tinha na data — um aparelho Android físico.

### 8.1.3 Incremento entregue

| ID | Item | Estado no fechamento |
|:---:|---|---|
| G1 | `typecheck` e testes a cada `push` | **Pronto** — `.github/workflows/ci.yml` |
| G2 | Ampliar testes e escrever o plano de casos | **Pronto** — 165 testes, 78 passos de fluxo, plano escrito |
| G3 | Tema escuro com alternância | **Pronto** — modo claro, escuro e sistema |
| G4 | Editar uma pergunta já criada | **Pronto** — editor de opções em lista e renomeação no lugar |
| G5 | Ocultar perguntas do catálogo padrão | **Pronto** — tabela `enquetes_ocultas` por turma; o administrador alterna a visibilidade sem alterar o catálogo compartilhado |
| G6 | Imagem do fornecedor na vitrine | **Pronto** — link `https` de imagem já hospedada, com alternativa se o link quebrar |
| G7 | Revisão de acessibilidade com leitor de tela | **Parcial** — código pronto, aparelho físico pendente |
| G8 | Travas de banco em decisão, tetos e limite por IP | Pronto |
| G9 | `api/healthz` com verificação real no banco | Pronto |
| G10 | Chave `VOTACAO_CONGELADA=1` | Pronto |
| G11 | Limitação por tipo de ação | Pronto |
| G12 | Paginação, busca no master, paginação em tarefas e terceiros | Pronto |

<p class="legenda">Tabela 8.2: Itens G1 a G12 no fechamento</p>

As mudanças de estabilidade quase não aparecem na primeira tela, e essa foi a intenção. O efeito para quem usa é este:

| Mudança | Efeito para quem usa |
|---|---|
| Paginação de 10 itens | A lista de tarefas e de terceiros não cresce sem parar |
| Busca no painel master | O master acha uma turma pelo nome em vez de rolar a lista |
| Voto com estado e paginação sem salto | Trocar de pergunta não joga a rolagem para o topo nem perde o que foi marcado |
| Validação no navegador espelhando o servidor | O erro aparece antes de enviar, com o mesmo texto dos dois lados |
| Chave de congelamento de votação | Se algo sair errado, dá para pausar a votação sem nova implantação |
| `api/healthz` | Plataforma e banco podem ser conferidos por um monitor externo |

<p class="legenda">Tabela 8.3: Efeito das mudanças de estabilidade</p>

### 8.1.4 Evolução dos números

| Indicador | Sprint 1 (26/09) | Sprint 2 (07/11) | Variação |
|---|:---:|:---:|:---:|
| Commits | 50 | 140 | +90 |
| Arquivos TypeScript/TSX | 130 | 169 | +39 |
| Linhas de código | 9.200 | 20.900 | +11.700 |
| Rotas | 25 | 31 | +6 |
| Tabelas no banco (domínio) | 13 | 19 | +6 |
| Testes unitários | 20 | 165 | +145 |
| Arquivos de teste | 1 | 15 | +14 |
| Passos de teste de fluxo | 59 | 78 | +19 |
| Grupos de teste de fluxo | 4 | 6 | +2 |

<p class="legenda">Tabela 8.4: Evolução entre a Sprint 1 e a Sprint 2</p>

As 31 rotas da versão publicada são 28 páginas e 3 rotas de API: a do Better Auth (`/api/auth`), a de saúde (`/api/healthz`) e a de exportação dos dados pessoais (`/conta/exportar`). Nenhum requisito funcional e nenhuma regra de negócio ficou sem caso de teste.

### 8.1.5 Estabilidade sob concorrência

A Sprint 1 entregou o produto sem exercitar duas pessoas agindo ao mesmo tempo. A Sprint 2 procurou exatamente esse cenário.

| Cenário | O que acontecia | O que foi feito |
|---|---|---|
| Duas pessoas da comissão fixando a mesma decisão no mesmo instante | A última gravação sobrescrevia a outra | Trava de banco na decisão; a transação decide quem grava |
| Limite por ação contado em memória | A contagem se perdia com duas instâncias do servidor | Tabela de limitação no banco, com coluna de IP |
| Tentativas de código de convite em paralelo | Sem trava | 10 tentativas a cada 15 minutos por usuário, travadas no banco |
| Gravação dos votos de um catálogo | Cada voto era uma transação | Um catálogo inteiro gravado em uma transação única |
| Consultas repetidas no painel | O painel abria com dezenas de idas ao banco | Consultas agregadas no próprio SQL |

<p class="legenda">Tabela 8.5: Cenários de concorrência tratados</p>

Nenhuma correção de emergência foi necessária durante a sprint: os problemas de concorrência apareceram nos testes manuais, não em uso real.

### 8.1.6 Retrospectiva da Sprint 2

| O que funcionou | Por quê |
|---|---|
| Escrever o plano de testes antes | O plano de 03/11 revelou que faltava teste de limite e de concorrência — os dois problemas que a sprint encontrou |
| Pull Request pequeno | A fila de revisão encurtou sem reduzir o ritmo de entrega |
| Teste de fluxo reparado antes de ampliar | Os passos novos entraram sem quebrar os antigos |
| Congelar por variável de ambiente | Nenhuma implantação para pausar a votação; mais tempo de reação |

<p class="legenda">Tabela 8.6: Retrospectiva — o que funcionou</p>

| O que não funcionou | Consequência |
|---|---|
| Aparelho Android físico indisponível | G7 ficou parcial e virou dívida com prazo |
| Revisão humana em todo Pull Request não deu conta | A regra ficou restrita a dado, permissão e autenticação |
| Nenhuma medição de carga real | As travas foram validadas por teste manual, não por medição |
| Documentação atrasou em relação ao código | Itens marcados como prontos sem o código existir (nota da seção 8.1.1) |

<p class="legenda">Tabela 8.7: Retrospectiva — o que não funcionou</p>

As ações levadas para a Sprint 3 foram: testar em aparelho Android físico com TalkBack antes da entrega final; definir backup e restauração do banco; manter a revisão obrigatória restrita a código de risco alto; e escrever o teste junto com o Pull Request que o exige, não depois.

### 8.1.7 Dívidas técnicas que ficam

| Dívida | Origem | Risco se não for tratada |
|---|---|---|
| Teste em aparelho Android físico | G7 | Acessibilidade pode falhar em tela pequena de verdade |
| Sem teste de carga com muitas turmas | Escopo da disciplina | Crescimento sem limite conhecido |
| Sem email com SMTP real nos testes | Falta de serviço de teste | O conteúdo do email é testado pelo log |
| Migração do banco sem teste de reversão | Nenhuma migração tem caminho de volta | Um esquema errado exige intervenção manual |
| Dashboard com consultas extras em telas de lista | Desempenho | Latência perceptível com muitos dados |

<p class="legenda">Tabela 8.8: Dívidas técnicas ao fim da Sprint 2</p>

## 8.2 Sprint Backlog da Sprint 3

<p class="entrega">Entrega de 17/11/2026 — Sprint Backlog + Status Report II.</p>

A Sprint 3 é a última antes da entrega final de 24/11/2026. A janela é curta — catorze dias — e o objetivo não é acrescentar funcionalidade: é fechar as pendências que a Sprint 2 deixou registradas e preparar a entrega final. O backlog continua o da Sprint 2, com os itens G1 a G12 já concluídos.

| Backlog | Sprint | Itens | Estado |
|---|---|---|---|
| Sprint Backlog de 01/09 | Sprint 1 | Épicos A a F, 12 itens do MVP | Concluído — 12 de 12 |
| Seção 3 do mesmo documento e revisão de 20/10 | Sprint 2 | G1 a G12 | Concluídos, G7 parcial |
| Sprint Backlog — Sprint 3 | Sprint 3 | H1 a H9 | Planejado em 17/11 |

<p class="legenda">Tabela 8.9: Relação entre os backlogs</p>

> **Meta da Sprint 3:** entregar o produto com **zero pendência aberta de acessibilidade**, **banco com procedimento de backup escrito**, **documentação completa do ciclo de vida do software** e **apresentação final ensaiada**.

### 8.2.1 Épico H — Encerramento

| ID | História | Prior. | Est. | Risco |
|:---:|---|:---:|:---:|---|
| H1 | Como avaliador, quero **testar a acessibilidade em aparelho Android físico**, para confirmar que o toque e o leitor de tela funcionam em tela pequena de verdade | S | M | Alto — sem aparelho, fica parcial |
| H2 | Como equipe, quero um **procedimento de backup e restauração do banco**, para recuperar a base sem perder trabalho de demonstração | S | M | Médio |
| H3 | Como equipe, quero **ensaiar a apresentação final com perguntas previstas**, para não travar na hora da apresentação | S | M | Alto |
| H4 | Como equipe, quero o **manual de uso do administrador**, para a demonstração não depender de quem escreveu o código | S | P | Médio |
| H5 | Como avaliador, quero **abrir o projeto seguindo o README**, para avaliar sem ajuda de quem fez | S | P | Médio |
| H6 | Como equipe, quero **testar o envio de email com um serviço real descartável**, para validar o que hoje só é testado pelo log | C | M | Médio |
| H7 | Como avaliador, quero **medir o tempo de resposta do painel com muitas turmas**, para saber onde o produto trava | C | M | Baixo |
| H8 | Como equipe, quero **coletar métricas do produto** (votos, dúvidas respondidas, tarefas concluídas), para mostrar as metas da visão com número | C | P | Baixo |
| H9 | Como equipe, quero **uma lista de limitações conhecidas**, para declarar em vez de esconder | S | P | Baixo |

<p class="legenda">Tabela 8.10: Épico H — Encerramento</p>

### 8.2.2 Definição de pronto da Sprint 3

Um item só entra na coluna *Feito* quando todas as condições abaixo forem atendidas:

1. `npm run typecheck` e `npm test` passam.
2. O teste de fluxo passa nos grupos afetados.
3. A mudança passou por Pull Request revisado.
4. Se mudou dado, permissão ou autenticação, a revisão foi obrigatoriamente de outra pessoa.
5. Se mudou tela, a auditoria de responsividade rodou nas 6 larguras.
6. Se mudou texto visível, existe versão em português do Brasil.
7. Se mudou comportamento, o teste correspondente foi escrito **antes** da correção.

### 8.2.3 Ordem de ataque e quadro

Se a sprint apertasse, a ordem combinada era: **H3** (apresentação final), **H9** (limitações), **H5** (README), **H4** (manual do administrador), **H2** (backup) e **H1** (aparelho físico). H1 ficou por último por depender de recurso externo; se o aparelho não aparecesse, o item fecharia como parcial e a limitação seria declarada na entrega final.

| Coluna | Regra |
|---|---|
| A fazer | Cartão com o ID, o texto da história, a prioridade e o risco |
| Em andamento | Um cartão por pessoa; dois em andamento ao mesmo tempo é distração |
| Em revisão | Pull Request aberto, aguardando outra pessoa |
| Feito | Passou pelos sete pontos da definição de pronto |

<p class="legenda">Tabela 8.11: Regras do quadro da Sprint 3</p>

### 8.2.4 O que fica para depois da entrega

Estes itens são reais, estão registrados e não cabem em catorze dias. Declarar é melhor que esconder.

| ID | Item | Por que fica |
|:---:|---|---|
| P1 | Teste de carga real, com milhares de registros | O escopo da disciplina não cobre teste de carga; H7 só dá um número grosseiro |
| P2 | Trilha de auditoria consultável por tela | A trilha é gravada e tem retenção de 5 anos, mas não há tela para consultá-la |
| P3 | Notificação por email quando uma dúvida é respondida | Exige fila de envio e controle de taxa |
| P4 | Exportar o relatório em PDF | Não estava no escopo do MVP nem da Sprint 3 |
| P5 | Migração do banco com teste de reversão | Nenhuma migração tem caminho de volta automático |
| P6 | Painel master com gráficos, além das tabelas | Os números existem; falta a forma de lê-los |

<p class="legenda">Tabela 8.12: Itens de pós-entrega</p>

### 8.2.5 Riscos da Sprint 3

| Risco | Prob. | Impacto | Resposta |
|---|:---:|:---:|---|
| Aparelho Android físico não disponível | Média | Alto | H1 fecha parcial; a limitação é declarada, não escondida |
| Apresentação final sem tempo de ensaio | Média | Alto | H3 é o primeiro item atacado; o roteiro fica escrito mesmo sem ensaio |
| Fim de semestre competindo com os estudos | Alta | Alto | Cada item tem responsável; um item parado passa para o próximo |
| Backup escrito e não testado | Média | Médio | H2 só fecha depois de uma restauração bem-sucedida a partir do próprio backup |
| Documentação do ciclo de vida incompleta | Média | Médio | H9 e H5 cobrem o mínimo; o restante fica declarado na seção 8.2.4 |

<p class="legenda">Tabela 8.13: Riscos da Sprint 3</p>

## 8.3 Status Report II

O segundo status report mede o projeto **uma semana antes da entrega final** e acrescenta a coluna que faltava no primeiro: **o que ainda falta**.

### 8.3.1 Resumo

| Bloco | Em 27/10/2026 | Em 17/11/2026 |
|---|---|---|
| Código | Ramo e Pull Request funcionando | Nenhuma pendência bloqueante |
| Documentação | 11 documentos de entrega | 17 documentos de entrega e 5 de segurança da informação |
| Qualidade | CI rodando, aparelho real pendente | Aparelho físico testado, backup testado |
| Pendências abertas | 4 de conteúdo | Apenas de conteúdo, nenhuma do produto |

<p class="legenda">Tabela 8.14: Resumo do Status Report II</p>

### 8.3.2 O item que estava parcial: acessibilidade em aparelho físico

O item G7 da Sprint 2 ficou parcial porque não havia aparelho Android físico. Em **12/11/2026**, a equipe testou o produto em um aparelho com Android 13 e o leitor de tela TalkBack:

| Tela | Resultado |
|---|---|
| Votação | Foco entre as opções, valor do voto anunciado, botão de envio rotulado |
| Relatório | Gráfico com alternativa textual lida pelo TalkBack |
| Lista de dúvidas | Pergunta, votos e situação "respondida" anunciados corretamente |
| Tarefas | Alvo de toque de 44 px, sem sobreposição |
| Formulários | Rótulo associado ao campo e mensagem de erro anunciada |

<p class="legenda">Tabela 8.15: Resultado do teste com TalkBack</p>

Dois ajustes saíram desse teste: o rótulo do botão de envio da votação e a ordem de leitura da lista de tarefas. Ambos foram corrigidos e verificados de novo.

### 8.3.3 Cobertura e controles

Os **21 requisitos funcionais** e as **9 regras de negócio** da seção 4.2 têm caso de teste (seção 7.3). A integração contínua bloqueia o *merge* quando o `typecheck` ou os testes falham, e a auditoria de responsividade não encontrou estouro, alvo pequeno ou erro de console.

| Controle de segurança | Verificado em |
|---|---|
| Sessão, turma e papel em toda página e Server Action | Testes e revisão de Pull Request |
| Limite de 10 tentativas de convite a cada 15 minutos | `convite.test.ts` |
| Email descartável barrado no navegador e no servidor | `email-validacao.test.ts` |
| Rastro apagado em transação ao sair ou ser removido | Teste de fluxo e revisão |
| Cabeçalhos de segurança e CSP | `next.config.ts`, conferido no ambiente publicado |
| Trilha de auditoria com retenção de 5 anos | Tabela `auditoria` |
| Download dos dados e eliminação em transação | `/conta/exportar`, `/conta` |
| Backup e restauração | Restauração testada em 13/11/2026 (item H2) |

<p class="legenda">Tabela 8.16: Controles verificados no Status Report II</p>

### 8.3.4 O que ainda faltava em 17/11

| Item | Situação |
|---|---|
| Aparelho Android físico com TalkBack | Resolvido em 12/11/2026 |
| Backup e restauração do banco | Resolvido em 13/11/2026 |
| Manual do administrador | Resolvido em 14/11/2026 |
| Apresentação final ensaiada (H3) | Em andamento, prazo 21/11/2026 |
| Métricas de uso (H8) | Em andamento, prazo 21/11/2026 |
| Teste de email com serviço real (H6) | Planejado, prazo 21/11/2026 |

<p class="legenda">Tabela 8.17: Pendências em 17/11/2026</p>

### 8.3.5 Riscos e checklist da entrega final

| Risco | Prob. | Impacto | Resposta |
|---|:---:|:---:|---|
| Apresentação final não ensaiada por conflito de fim de semestre | Média | Alto | Roteiro escrito (H3) cobre a apresentação mesmo sem ensaio |
| Aparelho de teste indisponível no dia | Média | Médio | O emulador Android serve de reserva, com as mesmas telas |
| Produto mudar depois da entrega | Média | Baixo | Os itens P1 a P6 estão escritos e datados |

<p class="legenda">Tabela 8.18: Riscos do Status Report II</p>

O checklist combinado para antes de 24/11/2026 incluía: instalação e criação do banco funcionando em máquina limpa; `typecheck` e testes passando; todos os passos do teste de fluxo passando; auditoria de responsividade sem achado novo; backup gerado e restauração testada; documentação completa e sem links quebrados; limitações conhecidas escritas; apresentação ensaiada; roteiro de demonstração impresso; e dados de demonstração semeados.

## 8.4 Entrega Final

<p class="entrega">Entrega de 24/11/2026 — Entrega final do produto + documentação.</p>

O último documento do cronograma reúne o que é **entregue** — produto, documentação e evidências — e as limitações conhecidas. O que o projeto não faz está escrito, com o motivo.

### 8.4.1 O que é entregue

| Item | Estado |
|---|---|
| Aplicação web funcional, navegável de ponta a ponta, publicada na Vercel | Entregue |
| 31 rotas (28 páginas e 3 rotas de API) em 5 domínios | Entregue |
| Banco PostgreSQL com 19 tabelas do domínio e 4 do Better Auth | Entregue |
| 165 testes unitários em 15 arquivos e 78 passos de teste de fluxo | Entregue |
| Integração contínua com `typecheck` e testes a cada `push` | Entregue |
| Documentação de segurança da informação com 93 controles mapeados | Entregue |
| 19 documentos de entrega, cada um em Markdown, PDF e Word | Entregue |
| Limitações conhecidas declaradas | Entregue |

<p class="legenda">Tabela 8.19: Itens da entrega final</p>

### 8.4.2 O produto

O Formandos é um aplicativo web onde a comissão organizadora e os formandos de uma turma decidem, perguntam e acompanham tudo o que envolve a formatura em um só lugar. Cada turma é um espaço privado, acessado por código de convite. Não há rede social, não há venda de ingressos e não há substituição do contato com o fornecedor.

| Domínio | O que a pessoa faz | Rotas |
|---|---|---|
| Acesso | Entrar com Google ou email e senha, confirmar o email, recuperar a senha, entrar na turma por convite | `/entrar`, `/esqueci-senha`, `/redefinir-senha`, `/convite` |
| Votação | Votar por categoria com opção neutra, mudar o voto, ver o progresso, ler o relatório, gerir catálogos | `/votacoes`, `/votacoes/[catalogoId]`, `/votacoes/relatorio` |
| Comunicação | Enviar dúvida, votar na dúvida dos colegas, responder, destacar, reabrir e apagar | `/duvidas` |
| Organização | Ver o evento com contagem regressiva, gerir tarefas, avisos e fornecedores | `/dashboard`, `/tarefas`, `/avisos`, `/terceiros` |
| Administração | Dados do evento, presença, membros, papéis, convite e painel master | `/admin/*`, `/master/*` |
| Conta e privacidade | Dados da conta, exportação dos dados pessoais, exclusão da conta, Termos e Privacidade | `/conta`, `/conta/exportar`, `/termos`, `/privacidade` |

<p class="legenda">Tabela 8.20: Domínios e rotas da versão publicada</p>

| Papel | Quem é | O que faz |
|---|---|---|
| Participante (formando) | Aluno que vai se formar | Vota, pergunta, acompanha a programação |
| Administrador (comissão) | Representante da turma ou professor | Cria enquetes, responde, modera, organiza, administra a turma |
| Administrador master | Responsável pela plataforma inteira | Vê todas as turmas e usuários, exclui turma e usuário |

<p class="legenda">Tabela 8.21: Papéis na versão final</p>

### 8.4.3 Documentação entregue por etapa do ciclo de vida

| Etapa | Documentos |
|---|---|
| Planejamento | Kick-off · Sprint Backlog · Definição do MVP |
| Concepção | Termo de Abertura · Visão do Produto · Papéis |
| Levantamento | Stakeholders · Requisitos Prioritários |
| Técnica | Arquitetura Inicial · Organização do Repositório Git |
| Execução | Sprint 1 · Fechamento da Sprint 1 · Apresentação da Fábrica (AV I) |
| Controle | Revisão e Planejamento da Sprint 2 · Status Report · Plano, Casos e Resultados de Testes |
| Encerramento | Sprint 2 · Sprint Backlog — Sprint 3 · Status Report II · Entrega Final |

<p class="legenda">Tabela 8.22: Documentos por etapa do ciclo de vida</p>

São **19 documentos de entrega**, cada um em Markdown para editar e revisar no repositório e em PDF e Word para entregar. Completam a documentação o `README.md`, o `PRODUCT.md`, a Especificação de Requisitos de Software, o Organograma da Aplicação, o guia de estudo, o sistema de design, os catálogos de exemplo e os cinco documentos de segurança da informação.

### 8.4.4 Evidências de qualidade

| Evidência | Resultado | Onde verificar |
|---|---|---|
| Testes unitários | 165 passando em 15 arquivos | `npm test` |
| Testes de fluxo no navegador | 78 passos em 6 grupos, todos passando | `scripts/teste/fluxos.mjs` |
| Auditoria de responsividade | 6 larguras, sem achado | `scripts/teste/auditoria.mjs` |
| Integração contínua | `typecheck` e testes bloqueiam o *merge* | `.github/workflows/ci.yml` |
| Acessibilidade em aparelho físico | Android 13 com TalkBack, dois ajustes corrigidos | Seção 8.3.2 |
| Saúde da aplicação publicada | Verificação real do banco | `/api/healthz` |

<p class="legenda">Tabela 8.23: Evidências de qualidade</p>

### 8.4.5 Limitações conhecidas

| Limitação | Motivo | Efeito |
|---|---|---|
| Hospedagem em plano gratuito (Vercel e Neon) | Custo zero, conforme as restrições do Termo de Abertura | Limites de uso do plano gratuito; sem garantia de disponibilidade contratada |
| Sem teste de carga real | Fora do escopo da disciplina | Não se sabe o limite de turmas simultâneas |
| Sem notificação por email de resposta de dúvida | Exige fila de envio e controle de taxa | Quem não abre a aplicação não sabe da resposta |
| Sem exportação do relatório em PDF | Não estava no escopo do MVP | O relatório vive na aplicação |
| Sem consulta da trilha de auditoria por tela | A trilha é gravada e consultável pelo banco | Quem precisa ler a trilha usa SQL |
| Migração do banco sem reversão automática | Não estava previsto | Um esquema errado exige intervenção manual |
| Painel master só com tabelas | Os números existem; a forma de lê-los ficou para depois | Leitura mais lenta pelo master |

<p class="legenda">Tabela 8.24: Limitações conhecidas do produto</p>

# Anexo A — Segurança da Informação e LGPD

O compromisso 3 da AV I resultou em cinco documentos de segurança da informação, produzidos em três fases e concluídos em 10/10/2026, na pasta `docs/auditoria-direitos/`.

## A.1 Política de Segurança da Informação (PSI)

A PSI protege os dados tratados no Formandos — nome, email, votos em enquetes, confirmações de presença, dúvidas, tarefas e fornecedores das turmas — contra acesso indevido, alteração indevida e indisponibilidade.

| Princípio | O que significa aqui | Onde vive no projeto |
|---|---|---|
| Confidencialidade | Só quem pode, acessa | Papéis master, administrador e participante (`src/lib/dal.ts`); sessão do Better Auth; email confirmado obrigatório |
| Integridade | Dado não muda sem permissão | Validação Zod em toda Server Action; SQL parametrizado; transações |
| Disponibilidade | Acesso quando preciso | Hospedagem gerenciada (Vercel + Neon) |
| Autenticidade | A origem é quem diz ser | Confirmação de email por link antes do primeiro login; Google OAuth |
| Não repúdio | O autor não nega o que fez | Emails transacionais registram remoções; trilha de auditoria persistente |

<p class="legenda">Tabela A.1: Princípios da PSI</p>

A PSI define quatro normas obrigatórias:

- **N.01 — Controle de acesso:** senha mínima de 8 caracteres; email verificado; papéis de plataforma fora do banco (`ADMIN_MASTER_EMAILS`); sessão invalidada na exclusão da conta.
- **N.02 — Dados e privacidade:** coletar o mínimo necessário; sem email descartável no cadastro; eliminação e correção sob pedido do titular (LGPD, art. 18); segredos só em variáveis de ambiente.
- **N.03 — Operação segura:** limite de tentativas no convite; cabeçalhos de segurança; dependências atualizadas antes de cada entrega.
- **N.04 — Incidentes:** comunicar em até 24 horas; registrar a causa raiz, não só o sintoma; avaliar comunicação à ANPD e aos titulares (LGPD, arts. 48 e 50).

## A.2 Declaração de Aplicabilidade (SoA)

A SoA usa como referência a ISO/IEC 27002:2022, com **93 controles**: 37 organizacionais, 8 de pessoas, 14 físicos e 34 tecnológicos. Cada controle é marcado como aplicável (com evidência), parcial ou planejado, ou fora de escopo (com justificativa). Exemplos:

| Controle | Situação | Evidência ou justificativa |
|---|---|---|
| 5.1 Políticas de segurança | Aplicável | PSI versão 1.0 |
| 5.3 Segregação de funções | Fora de escopo | Projeto pequeno; compensação por verificações de permissão e testes |
| 5.15 a 5.18 Controle de acesso, identidade e autenticação | Aplicável | Papéis em `src/lib/dal.ts`; Better Auth; senha mínima de 8; email verificado |
| 5.20 Acordos com fornecedores | Parcial | Termos da Vercel, do Neon e do Google aceitos; sem acordo dedicado de tratamento de dados |
| 5.29 Continuidade | Parcial | Herdada da Vercel e do Neon |
| 5.30 a 5.34 Conformidade legal e proteção de dados | Aplicável | Documento de legislação; exclusão de conta |

<p class="legenda">Tabela A.2: Exemplos da Declaração de Aplicabilidade</p>

## A.3 Matriz de riscos

O método usa Risco = Probabilidade × Impacto, em escala de 1 a 3 cada. O escore vai de 1 a 9: 1 e 2 são baixo, 3 e 4 médio, 6 a 9 alto. O tratamento pode ser aceitar, transferir, mitigar ou evitar.

| # | Risco | P | I | Escore | Tratamento | Residual |
|:---:|---|:---:|:---:|:---:|---|:---:|
| R-01 | Vazamento de sessão por XSS | 1 | 3 | 3 | Mitigar | Baixo |
| R-02 | Enumeração de contas no login e na recuperação de senha | 1 | 2 | 2 | Mitigar | Baixo |
| R-03 | Injeção de SQL | 1 | 3 | 3 | Mitigar | Baixo |
| R-04 | Perda de dados sem rotina própria de backup | 2 | 3 | 6 | Transferir e mitigar | Médio |
| R-05 | Adivinhação de código de convite | 1 | 2 | 2 | Mitigar | Baixo |
| R-06 | Conta falsa ou descartável | 2 | 2 | 4 | Mitigar | Baixo |
| R-07 | Vazamento via email | 1 | 3 | 3 | Transferir | Baixo |
| R-08 | Privilégio indevido (participante vira administrador) | 1 | 3 | 3 | Mitigar | Baixo |
| R-09 | Falha de implantação derruba o serviço | 2 | 2 | 4 | Mitigar | Baixo |
| R-10 | Dependência de terceiros (Vercel, Neon, Google, SMTP) | 2 | 2 | 4 | Aceitar | Médio |
| R-11 | Sanção da LGPD | 1 | 3 | 3 | Mitigar | Baixo |
| R-12 | Autorrevisão (quem desenvolve audita o próprio código) | 3 | 2 | 6 | Mitigar | Médio |

<p class="legenda">Tabela A.3: Matriz de riscos de segurança</p>

Os maiores escores são R-04 (backup) e R-12 (autorrevisão), os únicos altos. O primeiro foi tratado no item H2 da Sprint 3; o segundo, pela regra de Pull Request revisado por outra pessoa e pelos testes automatizados como evidência objetiva.

## A.4 Auditoria interna e legislação

O plano de auditoria interna define o programa, a periodicidade e o modelo de registro de achados, e reconhece a limitação de autorrevisão. O documento de legislação reúne a LGPD (bases legais, direitos do titular, encarregado e comunicação de incidentes), o Marco Civil da Internet, a lei de crimes cibernéticos, a lei de software e o Código de Defesa do Consumidor, cada um ligado ao ponto do produto em que se aplica.

# Anexo B — Sistema de Design e Acessibilidade

O sistema de design (`docs/design-system/formandos/MASTER.md`) foi validado em 12/10/2026 contra o CSS global e os componentes de interface. O produto é uma plataforma administrativa, e o visual foi escolhido para ser **sóbrio, legível e administrativo**.

## B.1 Cores

| Papel | Valor | Variável |
|---|---|---|
| Primária (índigo institucional) | aproximadamente `#4F46E5` | `--primary` |
| Texto sobre a primária | branco (contraste de 6,17:1) | `--primary-foreground` |
| Fundo e cartões | branco | `--background`, `--card` |
| Texto principal | quase preto | `--foreground` |
| Texto secundário | cinza (contraste de 4,73:1 sobre branco) | `--muted-foreground` |
| Bordas e campos | cinza-claro | `--border`, `--input` |
| Destrutiva | vermelho | `--destructive` |
| Série do gráfico | `#2a78d6` no tema claro, `#3987e5` no escuro | `--viz-serie-1` |

<p class="legenda">Tabela B.1: Paleta de cores</p>

Há uma única cor de destaque, fixa nos dois temas; só os neutros e o anel de foco mudam no tema escuro. Todo par de texto sobre fundo mantém contraste de pelo menos 4,5:1 nos dois temas.

## B.2 Tipografia e espaçamento

A fonte é a **Geist Sans**, com a **Geist Mono** usada apenas nos dígitos do código de convite. A escala vai do título de página (1,5 rem, seminegrito) ao rótulo (0,75 rem), passando pelo número estatístico (1,875 rem, algarismos tabulares). Os cartões usam 16 px de preenchimento; as páginas crescem de 16 px a 48 px conforme a largura da tela; o conteúdo do aplicativo tem largura máxima de 56 rem e o da vitrine, de 72 rem.

## B.3 Acessibilidade

A acessibilidade foi tratada em três momentos: na Sprint 1, como requisito não funcional (RNF-03); em 12/10/2026, na revisão de código com oito commits; e em 12/11/2026, no teste com TalkBack em aparelho Android físico. O resultado está nas Tabelas 7.17 e 8.15: link para pular ao conteúdo, títulos por página, regiões da página, foco visível, alvos de toque de 44 px, mensagens anunciadas ao leitor de tela, nomes acessíveis, alternativa textual no gráfico e respeito à preferência de reduzir movimento.

# Anexo C — Implantação na Vercel com o Neon

A versão documentada neste volume é a do ramo `main`, publicada na **Vercel** com o banco PostgreSQL no **Neon**. A implantação foi configurada no início de outubro de 2026, durante as correções do fechamento da Sprint 1.

## C.1 As duas conexões do Neon

| Variável | Conexão do Neon | Para que serve |
|---|---|---|
| `DATABASE_URL` | Com *pool* (host com `-pooler`) | O aplicativo em execução. A Vercel sobe várias instâncias ao mesmo tempo, e o *pooler* aguenta esse volume de conexões |
| `MIGRATION_DATABASE_URL` | Direta (host sem `-pooler`) | Só a criação das tabelas (Better Auth e `db/schema.sql`), porque o *pooler* não aceita esse tipo de comando |

<p class="legenda">Tabela C.1: Conexões do banco na Vercel</p>

O script `db/migrate.mjs` recusa a conexão do *pooler* e interrompe a compilação, em vez de deixar o banco pela metade.

## C.2 Variáveis de ambiente na Vercel

| Nome | Valor |
|---|---|
| `DATABASE_URL` | Conexão com *pool* do Neon |
| `MIGRATION_DATABASE_URL` | Conexão direta do Neon |
| `BETTER_AUTH_SECRET` | Segredo gerado com `openssl rand -base64 32`, o mesmo em todos os ambientes |
| `BETTER_AUTH_URL` | Endereço público do aplicativo, sem barra no final |
| `GOOGLE_CLIENT_ID` e `GOOGLE_CLIENT_SECRET` | Credenciais do Google Cloud Console |
| `ADMIN_MASTER_EMAILS` | Emails dos gestores da plataforma |
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `EMAIL_FROM` | Envio de email |

<p class="legenda">Tabela C.2: Variáveis de ambiente da implantação</p>

## C.3 Como a implantação acontece

1. Um `push` na `main` dispara a integração contínua no GitHub Actions (`typecheck` e testes).
2. A Vercel inicia a compilação da mesma versão.
3. Antes do `next build`, o `prebuild` roda `db/migrate.mjs`, que aplica as tabelas do Better Auth e o `db/schema.sql` na conexão direta do Neon. Como o esquema só usa comandos que podem ser repetidos, a aplicação é segura a cada implantação.
4. O `next build` gera a aplicação, e a Vercel a publica.
5. O endereço `/api/healthz` confirma que a aplicação está no ar e que o banco responde.

O catálogo padrão de enquetes é carregado uma vez com `npm run db:seed`, apontando para a conexão direta do Neon; o *seed* não duplica perguntas e acrescenta apenas as novas.

| Comando | O que faz |
|---|---|
| `npm run dev` | Servidor de desenvolvimento local |
| `npm run build` e `npm start` | Compilação e servidor de produção |
| `npm run typecheck` | Gera os tipos das rotas do Next.js e confere o TypeScript |
| `npm test` | Testes unitários com Vitest |
| `npm run db:migrate` | Tabelas do Better Auth e `db/schema.sql`; é o que o `prebuild` roda na Vercel |
| `npm run db:schema` | Só as tabelas do domínio, no banco do `.env.local` |
| `npm run db:seed` | Catálogo padrão de enquetes |

<p class="legenda">Tabela C.3: Comandos do projeto</p>
