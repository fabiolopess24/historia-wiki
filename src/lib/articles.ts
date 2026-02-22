export type Article = {
  slug: string;
  title: string;
  summary: string;
  content: string;
  category: string;
  period: string;
  date: string;
  readTime: number;
  image?: string;
  tags: string[];
};

export type Category = {
  slug: string;
  name: string;
  description: string;
  color: string;
};

export const categories: Category[] = [
  {
    slug: "ancient",
    name: "História Antiga",
    description:
      "Civilizações e eventos desde as primeiras sociedades humanas até à queda do Império Romano do Ocidente (476 d.C.).",
    color: "amber",
  },
  {
    slug: "medieval",
    name: "História Medieval",
    description: "A Idade Média, da queda de Roma ao início do Renascimento (476–1500 d.C.).",
    color: "green",
  },
  {
    slug: "modern",
    name: "História Moderna",
    description: "Do Renascimento e da Era das Descobertas até ao século XIX.",
    color: "blue",
  },
  {
    slug: "contemporary",
    name: "História Contemporânea",
    description: "Eventos e transformações do século XX até aos dias de hoje.",
    color: "red",
  },
  {
    slug: "civilizations",
    name: "Civilizações",
    description: "Olhares aprofundados sobre as grandes civilizações que moldaram a história humana.",
    color: "purple",
  },
];

export const articles: Article[] = [
  {
    slug: "ancient-egypt",
    title: "Egito Antigo: A Terra dos Faraós",
    summary:
      "O Egito Antigo foi uma das primeiras e mais duradouras civilizações do mundo, florescendo ao longo do rio Nilo durante mais de 3.000 anos.",
    content: `
## Visão geral

O Egito Antigo foi uma civilização do nordeste de África, concentrada no baixo curso do rio Nilo. É uma das civilizações mais antigas e duradouras do mundo, florescendo durante mais de 3.000 anos — de cerca de 3100 a.C. a 30 a.C.

## O Nilo: fonte de vida

O rio Nilo foi a base da civilização egípcia. As suas cheias anuais depositavam limo fértil nas margens, criando terra arável num deserto árido. Esta previsibilidade permitiu desenvolver a agricultura, sustentando uma sociedade complexa.

Os egípcios dividiam o território em **Kemet** (Terra Negra — solo fértil junto ao Nilo) e **Deshret** (Terra Vermelha — o deserto árido). Esta dualidade moldou a sua visão do mundo e a religião.

## Os faraós

O faraó era o governante supremo do Egito, considerado simultaneamente deus e rei. Acreditava-se que era a encarnação terrena de Hórus, o deus-falcão, e após a morte tornava-se Osíris, deus do submundo.

Alguns dos faraós mais famosos incluem:

- **Narmer (c. 3100 a.C.)** — tradicionalmente creditado com a unificação do Alto e Baixo Egito
- **Quéops (c. 2589–2566 a.C.)** — construtor da Grande Pirâmide de Gizé
- **Hatshepsut (c. 1507–1458 a.C.)** — uma das faraós mais bem-sucedidas
- **Ramessés II (c. 1279–1213 a.C.)** — Ramessés, o Grande, um dos governantes mais célebres
- **Cleópatra VII (51–30 a.C.)** — a última governante ativa do Reino Ptolemaico

## As pirâmides

As pirâmides são talvez o símbolo mais icónico do Egito Antigo. Construídas como túmulos para faraós e consortes, foram concebidas para proteger o corpo e os bens do falecido por toda a eternidade.

A **Grande Pirâmide de Gizé**, erguida para o faraó Quéops, é a mais antiga das Sete Maravilhas do Mundo Antigo e a única ainda em grande parte intacta. Foi construída com cerca de 2,3 milhões de blocos de pedra, cada um com 2,5 a 15 toneladas.

## Religião e vida após a morte

A religião permeava toda a vida egípcia. Os egípcios acreditavam num panteão complexo de deuses e deusas, cada um representando forças naturais ou aspetos da experiência humana.

Central na religião egípcia estava a crença na **vida após a morte**. Depois de morrer, a alma (ka) viajaria ao submundo para ser julgada por Osíris. Se fosse considerada digna, viveria eternamente no Campo de Juncos — um paraíso que espelhava o próprio Egito.

Esta crença sustentou a prática da **mumificação** — preservar o corpo para que a alma pudesse regressar a ele.

## Escrita: hieróglifos

Os egípcios desenvolveram um dos primeiros sistemas de escrita do mundo: os **hieróglifos**. Este sistema usava símbolos pictóricos para representar sons, palavras e ideias. Era usado em textos religiosos, decretos reais e inscrições monumentais.

A **Pedra de Roseta**, descoberta em 1799, foi a chave para decifrar os hieróglifos. Continha o mesmo texto em três escritas — hieróglifos, demótico e grego — permitindo aos estudiosos decifrar a língua antiga.

## Legado

A influência do Egito Antigo na civilização mundial é imensurável. A sua arte, arquitetura, religião e governação influenciaram gregos, romanos e inúmeras culturas posteriores. Hoje, os monumentos egípcios continuam a inspirar admiração e a atrair milhões de visitantes todos os anos.
    `,
    category: "ancient",
    period: "3100 a.C. – 30 a.C.",
    date: "2024-01-15",
    readTime: 8,
    tags: ["Egito", "Faraós", "Pirâmides", "Nilo", "Hieróglifos"],
  },
  {
    slug: "roman-empire",
    title: "O Império Romano: Mestres do Mundo Antigo",
    summary:
      "No auge, o Império Romano controlou territórios da Britânia à Mesopotâmia, deixando uma marca indelével na civilização ocidental.",
    content: `
## Visão geral

O Império Romano corresponde ao período pós-republicano de Roma. Caracterizou-se por um governo autocrático e vastos domínios territoriais em torno do mar Mediterrâneo, na Europa, Norte de África e Ásia Ocidental.

## Da República ao Império

Roma começou como uma pequena cidade-estado nas margens do rio Tibre, na Itália central. Após séculos de conquistas e evolução política, tornou-se uma república e depois um império que dominou o mundo conhecido.

A transição de República para Império deu-se através de uma série de guerras civis. **Júlio César**, embora nunca tenha sido oficialmente imperador, desempenhou um papel decisivo. O seu assassínio em 44 a.C. provocou mais conflitos, culminando com o seu filho adotivo **Augusto** a tornar-se o primeiro imperador em 27 a.C.

## A Pax Romana

O período que vai do reinado de Augusto até à morte de Marco Aurélio (27 a.C. – 180 d.C.) é conhecido como **Pax Romana** (Paz Romana). Durante estes cerca de 200 anos, o império viveu relativa paz e estabilidade, permitindo grande prosperidade económica e cultural.

Na sua maior extensão, sob o imperador Trajano (117 d.C.), o Império Romano abrangia cerca de 5 milhões de km² e tinha 70 milhões de habitantes — aproximadamente 21% da população mundial à época.

## Engenharia e arquitetura

Os romanos eram mestres engenheiros. Entre as suas inovações estão:

- **Aquedutos** — conduziam água potável para cidades em todo o império
- **Estradas** — mais de 400.000 km de vias ligavam o império (daí a expressão "todos os caminhos vão dar a Roma")
- **O Coliseu** — anfiteatro com capacidade para 50.000–80.000 espectadores
- **O Panteão** — templo com uma cúpula de betão que foi a maior do mundo durante 1.300 anos
- **Betão** — os romanos inventaram um tipo de betão mais durável do que muitos modernos

## Direito e governação

O direito romano é um dos legados mais duradouros de Roma. Conceitos como **inocente até prova em contrário**, o direito de enfrentar o acusador e muitos outros princípios jurídicos têm origem romana. Os sistemas legais de grande parte do Ocidente assentam em bases romanas.

## A queda de Roma

O Império Romano do Ocidente caiu em 476 d.C., quando o chefe germânico Odoacro depôs o último imperador, Rómulo Augústulo. As causas são debatidas, mas incluem:

- Sobre-extensão militar
- Problemas económicos e dependência excessiva de mão de obra escrava
- Instabilidade política e corrupção
- Migrações e invasões de povos germânicos
- Ascensão do Cristianismo, alterando valores tradicionais romanos

O **Império Romano do Oriente** (Império Bizantino) sobreviveu quase mais mil anos, caindo perante os otomanos em 1453 d.C.

## Legado

A influência de Roma na civilização ocidental é profunda e omnipresente. O latim evoluiu para as línguas românicas (português, espanhol, francês, italiano, romeno). O direito romano baseia sistemas legais em todo o mundo. A arquitetura romana inspirou o Renascimento e além. A Igreja Católica, centrada em Roma, levou estruturas administrativas romanas para a Idade Média.
    `,
    category: "ancient",
    period: "27 a.C. – 476 d.C.",
    date: "2024-01-20",
    readTime: 9,
    tags: ["Roma", "César", "Augusto", "Império", "Pax Romana"],
  },
  {
    slug: "black-death",
    title: "A Peste Negra: A pandemia mais mortal da Europa",
    summary:
      "A Peste Negra de 1347–1351 matou entre 30% e 60% da população europeia, transformando profundamente a sociedade medieval.",
    content: `
## Visão geral

A Peste Negra foi uma das pandemias mais devastadoras da história, causando 75–200 milhões de mortes na Eurásia e no Norte de África, com pico na Europa entre 1347 e 1351. A bactéria *Yersinia pestis* é apontada como causa.

## Origem e propagação

Provavelmente teve origem na Ásia Central, talvez nas estepes do atual Quirguistão, na década de 1330. Seguiu para oeste pelas rotas comerciais, alcançando a Crimeia em 1347.

Da Crimeia, chegou em navios mercantes genoveses à Sicília e espalhou-se rapidamente pela Europa. Em três anos, varreu grande parte do continente, deixando devastação.

## As três formas de peste

A Peste Negra manifestava-se em três formas:

1. **Peste bubónica** — a mais comum, com gânglios inchados (bubões) na virilha, axilas ou pescoço. Transmitida por picadas de pulga. Mortalidade: 30–60%.

2. **Peste septicémica** — infeção na corrente sanguínea, escurecendo a pele (origem do nome). Quase sempre fatal.

3. **Peste pneumónica** — infeção nos pulmões, transmitida por gotículas respiratórias. A forma mais contagiosa, com mortalidade perto de 100% sem tratamento.

## Impacto na Europa

O impacto demográfico foi catastrófico. A população europeia, cerca de 75 milhões antes da peste, desceu para aproximadamente 50 milhões em 1400. Algumas regiões perderam 60–70% dos habitantes.

### Consequências sociais

- **Escassez de mão de obra** — com tantos mortos, os camponeses sobreviventes puderam exigir melhores salários e condições, acelerando o declínio do feudalismo
- **Autoridade da Igreja enfraquecida** — a incapacidade de explicar ou travar a peste levou muitos a questionar a Igreja
- **Movimento dos flagelantes** — grupos de penitentes chicoteavam-se em público, vendo a peste como castigo divino
- **Perseguição aos judeus** — falsamente acusados de envenenar poços, foram massacrados em várias regiões

### Consequências económicas

Paradoxalmente, muitos sobreviventes ficaram em melhor situação económica. Com menos pessoas, havia mais terra, comida e recursos por pessoa. Os salários subiram e o nível de vida de muitos camponeses melhorou.

## Compreensão médica

A medicina medieval era impotente perante a peste. Sem conhecimento de germes, os médicos atribuíam a doença a "mau ar" (miasma), a eventos astrológicos ou a castigo divino.

Os tratamentos incluíam sangrias, queimar ervas aromáticas e aplicar galinhas vivas nos bubões. Nada disso resultava.

## Legado

A Peste Negra transformou profundamente a sociedade europeia:

- Acelerou o fim do feudalismo
- Contribuiu para o Renascimento ao abalar as antigas estruturas sociais
- Impulsionou avanços em saúde pública e práticas de quarentena
- Influenciou profundamente a arte e a literatura, com a **Dança da Morte** (Danse Macabre) a tornar-se tema central
- Pode ter contribuído para a Reforma Protestante ao enfraquecer a autoridade da Igreja

A peste regressou várias vezes nos séculos seguintes, com grandes surtos em 1361, 1369 e até ao século XVII.
    `,
    category: "medieval",
    period: "1347–1351",
    date: "2024-02-01",
    readTime: 7,
    tags: ["Peste Negra", "Peste", "Medieval", "Pandemia", "Europa"],
  },
  {
    slug: "french-revolution",
    title: "A Revolução Francesa: Liberdade, Igualdade, Fraternidade",
    summary:
      "A Revolução Francesa (1789–1799) foi um período de mudanças políticas e sociais radicais que derrubou a monarquia e instaurou uma república.",
    content: `
## Visão geral

A Revolução Francesa foi um período de mudança política e social radical em França que começou com os Estados Gerais de 1789 e terminou com a formação do Consulado em novembro de 1799. Muitas das suas ideias são hoje princípios fundamentais da democracia liberal.

## Causas

### Crise financeira
França estava praticamente falida após anos de guerras dispendiosas, incluindo o apoio à Revolução Americana. O sistema fiscal era profundamente injusto — nobreza e clero eram em grande parte isentos, enquanto o peso recaía sobre o povo.

### Desigualdade social
A sociedade francesa estava dividida em três Estados:
- **Primeiro Estado**: o clero (0,5% da população, detinha 10% das terras)
- **Segundo Estado**: a nobreza (1,5% da população, detinha 25% das terras)
- **Terceiro Estado**: todos os restantes (98% da população)

### Ideias iluministas
Filósofos como Voltaire, Rousseau e Montesquieu difundiram ideias sobre direitos naturais, soberania popular e contrato social. Estas ideias inspiraram exigências de reforma política.

### Escassez de alimentos
Más colheitas em 1788 provocaram falta de pão e preços altíssimos. Povo com fome é povo revoltado.

## Eventos-chave

### A Tomada da Bastilha (14 de julho de 1789)
A Bastilha era uma fortaleza-prisão real, símbolo do despotismo. Em 14 de julho de 1789, uma multidão parisiense tomou-a de assalto, matando o governador e libertando os prisioneiros. A data é hoje o **Dia da Bastilha**, feriado nacional francês.

### A Declaração dos Direitos do Homem (agosto de 1789)
A Assembleia Nacional aprovou este documento fundamental, proclamando que "o princípio de toda a soberania reside essencialmente na nação" e que todos os homens "nascem e permanecem livres e iguais em direitos".

### O Terror (1793–1794)
Sob o governo jacobino liderado por **Maximilien Robespierre**, a Revolução tornou-se violenta. Cerca de 17.000 pessoas foram oficialmente executadas na guilhotina e outras 10.000 morreram na prisão. Ironia: o próprio Robespierre acabou guilhotinado.

### A ascensão de Napoleão
A instabilidade revolucionária acabou por conduzir à ascensão de **Napoleão Bonaparte**, que tomou o poder num golpe em 1799, encerrando o período revolucionário e iniciando a era napoleónica.

## A guilhotina

A guilhotina tornou-se símbolo da violência revolucionária. Concebida pelo Dr. Joseph-Ignace Guillotin como método de execução mais "humano" (igual para todas as classes), foi usada para executar o rei Luís XVI, a rainha Maria Antonieta e milhares de outros durante o Terror.

## Legado

O impacto da Revolução Francesa na história mundial foi enorme:

- Espalhou os ideais de liberdade, igualdade e soberania popular pela Europa e pelo mundo
- Inspirou revoluções na América Latina e na Europa
- Conduziu às Guerras Napoleónicas, que redesenharam o mapa europeu
- Estabeleceu o espectro político moderno de "esquerda" e "direita" (a partir da disposição de lugares na Assembleia Nacional)
- Mostrou que pessoas comuns podiam derrubar estruturas de poder estabelecidas

O lema da Revolução — **Liberté, Égalité, Fraternité** (Liberdade, Igualdade, Fraternidade) — permanece até hoje como lema nacional de França.
    `,
    category: "modern",
    period: "1789–1799",
    date: "2024-02-10",
    readTime: 8,
    tags: ["França", "Revolução", "Napoleão", "Iluminismo", "Democracia"],
  },
  {
    slug: "world-war-ii",
    title: "Segunda Guerra Mundial: O conflito mais mortal da história",
    summary:
      "A Segunda Guerra Mundial (1939–1945) foi um conflito global que envolveu a maioria das nações, causando 70–85 milhões de mortes e redefinindo o mundo moderno.",
    content: `
## Visão geral

A Segunda Guerra Mundial foi um conflito global entre 1939 e 1945. Envolveu a maioria dos países do mundo — incluindo todas as grandes potências — em duas alianças militares opostas: **Aliados** e **Eixo**. Foi o conflito mais mortal da história, com 70–85 milhões de mortos.

## Causas

### Ascensão do fascismo
A devastação económica da Grande Depressão e os termos humilhantes do Tratado de Versalhes (que encerrou a Primeira Guerra) criaram terreno fértil para ideologias extremistas. Na Alemanha, **Adolf Hitler** e o Partido Nazi chegaram ao poder em 1933 prometendo restaurar a grandeza alemã.

### Expansionismo alemão
Hitler perseguiu uma política agressiva de expansão territorial. A Alemanha remilitarizou a Renânia (1936), anexou a Áustria (1938) e ocupou a Checoslováquia (1938–1939). Reino Unido e França responderam com **apaziguamento**, tentando evitar nova guerra.

### Invasão da Polónia
Em 1 de setembro de 1939, a Alemanha invadiu a Polónia. Reino Unido e França, que garantiam a independência polaca, declararam guerra dois dias depois. A Segunda Guerra Mundial começava.

## Principais frentes

### Europa
- **Queda de França (1940)**: a guerra-relâmpago (*Blitzkrieg*) derrotou a França em apenas seis semanas
- **Batalha de Inglaterra (1940)**: a RAF defendeu com sucesso o Reino Unido contra a Luftwaffe, na primeira grande campanha aérea da história
- **Operação Barbarossa (1941)**: invasão da União Soviética, a maior operação militar da história
- **Dia D (6 de junho de 1944)**: desembarque aliado na Normandia, iniciando a libertação da Europa Ocidental

### Pacífico
- **Pearl Harbor (7 de dezembro de 1941)**: ataque surpresa japonês à base naval dos EUA levou à entrada americana na guerra
- **Batalha de Midway (1942)**: vitória naval decisiva dos EUA que virou o rumo no Pacífico
- **Salto de ilhas (Island Hopping)**: estratégia americana de conquistar ilhas-chave rumo ao Japão

## O Holocausto

O Holocausto foi a perseguição e assassinato sistemático de seis milhões de judeus pelo regime nazi. Milhões de outras pessoas — Roma, pessoas com deficiência, civis soviéticos, opositores políticos — também foram assassinadas.

O genocídio foi realizado através de fuzilamentos em massa, camiões de gás e, por fim, **campos de extermínio** — instalações industriais concebidas para matar. O mais infame foi **Auschwitz-Birkenau**, onde cerca de 1,1 milhão de pessoas foram mortas.

## O fim da guerra

### Vitória na Europa (8 de maio de 1945)
Com os Aliados a avançar de leste e oeste, Hitler suicidou-se no bunker de Berlim a 30 de abril de 1945. A Alemanha rendeu-se incondicionalmente em 8 de maio — o **Dia da Vitória na Europa (V-E Day)**.

### Vitória no Pacífico (2 de setembro de 1945)
Os EUA lançaram bombas atómicas sobre **Hiroshima** (6 de agosto) e **Nagasaki** (9 de agosto), matando cerca de 129.000–226.000 pessoas. O Japão rendeu-se a 15 de agosto de 1945 — o **Dia da Vitória sobre o Japão (V-J Day)**.

## Legado

A Segunda Guerra Mundial redesenhou o mundo:

- A **Organização das Nações Unidas** foi criada para prevenir novos conflitos
- Começou a **Guerra Fria** entre EUA e União Soviética
- A **descolonização** acelerou à medida que as potências europeias enfraqueceram
- O **Estado de Israel** foi fundado em 1948
- **Armas nucleares** mudaram a natureza da guerra e das relações internacionais
- Os **Julgamentos de Nuremberga** estabeleceram o princípio de crimes contra a humanidade
- O **Plano Marshall** reconstruiu a Europa Ocidental e lançou bases para a UE
    `,
    category: "contemporary",
    period: "1939–1945",
    date: "2024-02-20",
    readTime: 10,
    tags: ["II Guerra", "Hitler", "Holocausto", "Aliados", "Eixo", "Nuclear"],
  },
  {
    slug: "ancient-greece",
    title: "Grécia Antiga: O berço da civilização ocidental",
    summary:
      "A Grécia Antiga lançou as bases da filosofia, democracia, ciência, arte e literatura ocidental — um legado que perdura até hoje.",
    content: `
## Visão geral

A Grécia Antiga foi uma civilização do nordeste do Mediterrâneo, existindo desde a Idade das Trevas Grega (séculos XII–IX a.C.) até ao fim da Antiguidade Clássica (c. 600 d.C.). É amplamente considerada a cultura fundadora da civilização ocidental.

## Cidades-Estado (Pólis)

Ao contrário do Egito ou da Pérsia, a Grécia antiga não era um império unificado, mas um conjunto de **cidades-estado** independentes (póleis). Cada pólis tinha governo, leis e cultura próprios. As mais importantes eram:

- **Atenas** — centro de democracia, filosofia e artes
- **Esparta** — sociedade militarista focada em guerra e disciplina
- **Corinto** — grande centro comercial
- **Tebas** — ganhou destaque no século IV a.C.

## Democracia: o maior legado de Atenas

Atenas é creditada como inventora da **democracia** (do grego: *demos* = povo, *kratos* = poder). Com as reformas de **Clístenes** (508 a.C.), os cidadãos atenienses podiam participar diretamente no governo.

Contudo, havia limitações claras — mulheres, escravos e estrangeiros não participavam. Ainda assim, a ideia de autogoverno dos cidadãos foi revolucionária e moldou o pensamento político desde então.

## Filosofia

A Grécia Antiga produziu alguns dos maiores filósofos da história:

- **Sócrates (470–399 a.C.)** — desenvolveu o método socrático de inquérito; executado por "corromper a juventude"
- **Platão (428–348 a.C.)** — discípulo de Sócrates; autor de *A República*; fundador da Academia
- **Aristóteles (384–322 a.C.)** — discípulo de Platão; tutor de Alexandre, o Grande; escreveu sobre quase tudo

As suas ideias sobre ética, política, metafísica e epistemologia continuam a influenciar o pensamento ocidental.

## Guerras Persas

As Guerras Persas (499–449 a.C.) foram uma série de conflitos entre cidades-estado gregas e o Império Persa. Batalhas-chave incluem:

- **Maratona (490 a.C.)** — Atenas derrotou uma força invasora persa; um mensageiro correu cerca de 42 km para anunciar a vitória (origem da maratona)
- **Termópilas (480 a.C.)** — 300 espartanos e aliados resistiram durante três dias a um exército persa massivo
- **Salamina (480 a.C.)** — a marinha grega derrotou decisivamente a frota persa

## Alexandre, o Grande

**Alexandre III da Macedónia** (356–323 a.C.) foi um dos maiores comandantes militares da história. Ao morrer, com 32 anos, tinha criado um dos maiores impérios de sempre, do Egito ao noroeste da Índia.

As suas conquistas espalharam a cultura grega (helenismo) pelo Médio Oriente e Ásia Central, criando um mundo cosmopolita que fundia influências gregas, persas, egípcias e indianas.

## Arte e arquitetura

A arte e a arquitetura gregas estabeleceram padrões que influenciaram o Ocidente durante milénios:

- O **Partenon** na Acrópole de Atenas continua a ser um dos edifícios mais admirados do mundo
- A escultura grega alcançou naturalismo sem precedentes
- O teatro grego — tragédia e comédia — definiu formas dramáticas ainda usadas hoje

## Legado

As contribuições da Grécia Antiga para a civilização ocidental são imensas:

- **Democracia** e filosofia política
- **Filosofia** e investigação racional
- **Matemática** (Pitágoras, Euclides, Arquimedes)
- **Medicina** (Hipócrates — Juramento Hipocrático)
- **Historiografia** (Heródoto, Tucídides)
- **Jogos Olímpicos** (primeira edição em 776 a.C.)
- **Literatura** (*Ilíada* e *Odisseia* de Homero)
    `,
    category: "ancient",
    period: "800 a.C. – 146 a.C.",
    date: "2024-03-01",
    readTime: 9,
    tags: ["Grécia", "Atenas", "Esparta", "Democracia", "Filosofia", "Alexandre"],
  },
];

export function getArticleBySlug(slug: string): Article | undefined {
  return articles.find((a) => a.slug === slug);
}

export function getArticlesByCategory(categorySlug: string): Article[] {
  return articles.filter((a) => a.category === categorySlug);
}

export function getCategoryBySlug(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}

export function getFeaturedArticles(count = 3): Article[] {
  return articles.slice(0, count);
}
