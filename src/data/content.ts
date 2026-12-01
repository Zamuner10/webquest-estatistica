export type VideoItem = {
  title: string;
  category: string;
  duration: string;
  id: string;
  color: string;
  art: 'orbit' | 'bars' | 'wave' | 'grid';
};

export type VisualType =
  | 'freq-table'
  | 'histogram-poly'
  | 'central-table'
  | 'dispersion-table'
  | 'regression-chart'
  | 'prob-table'
  | 'va-discrete-table'
  | 'binomial-chart'
  | 'poisson-chart'
  | 'normal-chart';

export type AreaItem = {
  name: string;
  icon: string;
  text: string;
  formula: string;
  detail: string;
  example: string;
  result: string;
  color: string;
  visual?: VisualType;
};

export type MapFormulaDetail = {
  topic: string;
  formula: string;
  explanation: string;
  example: string;
};

export type MapBranch = {
  label: string;
  formula?: string;
  subBranches: [string, string];
};

export type MapItem = {
  name: string;
  tag: string;
  center: string;
  subCenter: string;
  branches: MapBranch[];
  color: string;
  summary: string;
  items: MapFormulaDetail[];
};

export type ReferenceItem = {
  authors: string;
  title: string;
  edition: string;
  publisher: string;
  year: string;
  topics: string;
};

export type Overlay = { kind: 'video' | 'area' | 'map'; index: number } | null;

export const videos: VideoItem[] = [
  { title: 'Distribuição de Frequências e Histograma com Polígono', category: 'ESSENCIAIS DE ESTATÍSTICA', duration: 'PT-BR', id: 'a2holH0wN1U', color: '#cbef87', art: 'bars' },
  { title: 'Distribuição de Frequências com Intervalo de Classe (Sturges)', category: 'ORGANIZAÇÃO DE DADOS', duration: 'PT-BR', id: 'qYv8mCNiwTs', color: '#92c9dc', art: 'bars' },
  { title: 'Medidas de Dispersão: Variância, Desvio Padrão e CV', category: 'MEDIDAS DE DISPERSÃO', duration: 'PT-BR', id: '7K2jw0IgUxM', color: '#e7b5c6', art: 'bars' },
  { title: 'Correlação e Regressão Linear de Pearson', category: 'CONSTRUA SUA BASE', duration: 'PT-BR', id: 'BHaYU_fP62U', color: '#92c9dc', art: 'grid' },
  { title: 'Correlação de Pearson: ponte para a regressão', category: 'CONSTRUA SUA BASE', duration: 'PT-BR', id: '7OijVi3iPZ8', color: '#efb38b', art: 'grid' },
  { title: 'Probabilidade Condicional e Independência de Eventos', category: 'PROBABILIDADE', duration: 'PT-BR', id: 'qX9QiHDooRU', color: '#b4a0e8', art: 'orbit' },
  { title: 'Valor Esperado e Variância de uma V.A. Discreta', category: 'VARIÁVEIS ALEATÓRIAS', duration: 'PT-BR', id: 'pzjsmWbmalM', color: '#cbef87', art: 'grid' },
  { title: 'Distribuição Binomial de Probabilidade (Zurubabel)', category: 'MODELOS DISCRETOS', duration: 'PT-BR', id: 'v7PnFvRGWRQ', color: '#b4a0e8', art: 'orbit' },
  { title: 'Distribuição de Poisson: Exercícios Resolvidos', category: 'MODELOS DISCRETOS', duration: 'PT-BR', id: 'mIqn0kKPxuw', color: '#e7b5c6', art: 'wave' },
  { title: 'Distribuição Normal: Escore Z e Tabela Z', category: 'PENSE VISUALMENTE', duration: 'PT-BR', id: '8NO4pJiej-A', color: '#efb38b', art: 'wave' },
];

export const areas: AreaItem[] = [
  {
    name: 'Sturges e Intervalo de Classes',
    icon: 'k',
    text: 'Defina o número ideal de classes e a amplitude para agrupar dados brutos.',
    formula: 'k = 1 + 3,322 · log₁₀(n)   |   h = AT / k',
    detail:
      'A Fórmula de Sturges determina a quantidade ideal de classes (k) com base no total de observações (n). Em seguida, divide-se a Amplitude Total (AT = Xmáx − Xmín) por k para obter a amplitude de cada intervalo de classe (h).',
    example: 'Exemplo: n = 40 dados, Xmín = 10, Xmáx = 58 (AT = 48)',
    result: 'k = 1 + 3,322 · log₁₀(40) ≈ 6,32 → 6 classes   |   h = 48 / 6 = 8',
    color: '#c8ec91',
    visual: 'freq-table',
  },
  {
    name: 'Distribuição de Frequência',
    icon: 'fi',
    text: 'Organize dados em classes com frequências absoluta, relativa e acumulada.',
    formula: 'frᵢ = fᵢ / n   |   Fᵢ = ∑ fⱼ   |   xᵢ = (Lᵢ + lᵢ) / 2',
    detail:
      'A tabela de distribuição de frequência resume grandes conjuntos de dados em intervalos de classe, mostrando a contagem simples (fᵢ), a proporção percentual (frᵢ), o acumulado (Fᵢ) e o ponto médio (xᵢ) de cada classe.',
    example: 'Exemplo: Classe [18 ⊢ 26) com fᵢ = 10 em um total n = 40',
    result: 'frᵢ = 10 / 40 = 0,25 (25%)   |   Ponto Médio xᵢ = (18 + 26) / 2 = 22',
    color: '#baa8ec',
    visual: 'freq-table',
  },
  {
    name: 'Histograma e Polígono',
    icon: '📊',
    text: 'Representação gráfica contígua das classes e da curva de tendência.',
    formula: 'Base = Amplitude (h)   |   Altura = fᵢ   |   Vértice = (xᵢ, fᵢ)',
    detail:
      'O Histograma exibe retângulos justapostos (sem espaços) onde a base é o intervalo de classe e a altura é a frequência. O Polígono de Frequência liga os pontos médios (xᵢ) do topo de cada barra, fechando nas extremidades.',
    example: 'Construção visual para 5 classes de notas (n = 40 alunos)',
    result: 'Área total do histograma = n (ou 100% na frequência relativa)',
    color: '#e9b58f',
    visual: 'histogram-poly',
  },
  {
    name: 'Média e Tendência Central',
    icon: 'x̄',
    text: 'Média aritmética simples, ponderada, mediana e moda dos dados.',
    formula: 'x̄ = ∑xᵢ / n   |   x̄ₚ = ∑(xᵢ · pᵢ) / ∑pᵢ',
    detail:
      'Medidas de tendência central indicam o valor típico de um conjunto. A Média Ponderada atribui pesos (pᵢ) diferentes a cada valor (ou usa as frequências fᵢ em dados agrupados). A Mediana (Md) divide os dados ordenados ao meio e a Moda (Mo) é o valor mais frequente.',
    example: 'Exemplo Ponderado: Notas 7 (peso 2), 8 (peso 3) e 9 (peso 5)',
    result: 'x̄ₚ = (7·2 + 8·3 + 9·5) / (2 + 3 + 5) = 83 / 10 = 8,3',
    color: '#9bcbd8',
    visual: 'central-table',
  },
  {
    name: 'Variância, Desvio Padrão e CV',
    icon: 'σ / CV',
    text: 'Meça o grau de espalhamento e a dispersão relativa dos dados.',
    formula: 's² = ∑(xᵢ − x̄)² / (n − 1)   |   s = √s²   |   CV = (s / x̄) · 100%',
    detail:
      'A Variância (s² amostral, σ² populacional) mede o afastamento quadrático médio em relação à média. O Desvio Padrão (s) traz o resultado para a mesma unidade dos dados. O Coeficiente de Variação (CV) compara dispersões em porcentagem (CV < 15% = baixa dispersão).',
    example: 'Exemplo: Dados {4, 6, 8, 10} → Média x̄ = 7',
    result: 's² = [(−3)² + (−1)² + 1² + 3²] / 3 = 20/3 ≈ 6,67   |   s ≈ 2,58   |   CV ≈ 36,9%',
    color: '#e7b5c6',
    visual: 'dispersion-table',
  },
  {
    name: 'Correlação (r) e Regressão Linear',
    icon: 'r / ŷ',
    text: 'Avalie a força da relação linear entre X e Y e faça previsões com a reta.',
    formula: 'r = Sₓᵧ / √(Sₓₓ · Sᵧᵧ)   |   ŷ = a + b·x',
    detail:
      'O Coeficiente de Pearson (r) varia de −1 a +1 e mede a intensidade e direção da relação linear. A Regressão Linear Simples encontra a melhor reta (ŷ = a + b·x), onde b = Sₓᵧ / Sₓₓ é a inclinação e a = ȳ − b·x̄ é o intercepto.',
    example: 'Exemplo: Horas de estudo (x) vs. Nota (y) com r = 0,94',
    result: 'b = Sₓᵧ / Sₓₓ   |   a = ȳ − b·x̄   |   R² = r² (Coef. de Determinação)',
    color: '#c8ec91',
    visual: 'regression-chart',
  },
  {
    name: 'Experimento Aleatório e Probabilidade',
    icon: 'P(A)',
    text: 'Espaço amostral, eventos, probabilidade condicional e independência.',
    formula: 'P(A|B) = P(A ∩ B) / P(B)   |   P(A ∩ B) = P(A) · P(B)',
    detail:
      'Um experimento aleatório produz resultados imprevisíveis dentro de um Espaço Amostral (Ω). A Probabilidade Condicional P(A|B) recalcula a chance de A sabendo que B já ocorreu. Se A e B são eventos independentes, P(A|B) = P(A) e P(A ∩ B) = P(A)·P(B).',
    example: 'Exemplo: Baralho (52 cartas) — P(Ás | Carta Vermelha)',
    result: 'P(Ás ∩ Vermelha) = 2/52   |   P(Vermelha) = 26/52   →   P(Ás|Vermelha) = 2/26 = 1/13',
    color: '#baa8ec',
    visual: 'prob-table',
  },
  {
    name: 'Variável Aleatória Discreta, E(X) e Var(X)',
    icon: 'E(X)',
    text: 'Distribuição de probabilidades para contagens, valor esperado e variância.',
    formula: '∑ P(X = xᵢ) = 1   |   E(X) = ∑ xᵢ·P(xᵢ)   |   Var(X) = E(X²) − [E(X)]²',
    detail:
      'Uma Variável Aleatória Discreta assume valores enumeráveis (0, 1, 2...). A Esperança E(X) representa a média teórica ponderada pelas probabilidades, enquanto Var(X) mede a variabilidade em torno de E(X).',
    example: 'Exemplo: X = nº de caras em 2 moedas → P(0)=0,25; P(1)=0,50; P(2)=0,25',
    result: 'E(X) = 0(0,25) + 1(0,50) + 2(0,25) = 1,0   |   Var(X) = 1,5 − 1² = 0,5',
    color: '#e9b58f',
    visual: 'va-discrete-table',
  },
  {
    name: 'Distribuição Binomial e Combinatória',
    icon: 'B(n,p)',
    text: 'Probabilidade de k sucessos em n ensaios independentes de Bernoulli.',
    formula: 'P(X = k) = C(n,k) · pᵏ · (1 − p)ⁿ⁻ᵏ   |   C(n,k) = n! / [k!(n − k)!]',
    detail:
      'Modela o número de sucessos (k) em n tentativas idênticas e independentes, cada uma com probabilidade fixa de sucesso (p) e fracasso (q = 1 − p). A combinação C(n,k) conta de quantas formas os k sucessos podem ocorrer.',
    example: 'Exemplo: 4 lançamentos de moeda (n=4, p=0,5), chance de k=2 caras',
    result: 'P(X = 2) = C(4,2) · (0,5)² · (0,5)² = 6 · 0,0625 = 0,375 (37,5%)   |   E(X) = n·p = 2',
    color: '#9bcbd8',
    visual: 'binomial-chart',
  },
  {
    name: 'Distribuição de Poisson (Euler)',
    icon: 'e⁻ᵏ',
    text: 'Eventos raros em um intervalo contínuo usando o número de Euler (e).',
    formula: 'P(X = k) = (e⁻ᵏ · λᵏ) / k!   |   E(X) = λ   |   Var(X) = λ',
    detail:
      'Calcula a probabilidade de ocorrerem k eventos em um intervalo fixo de tempo, área ou volume, sabendo a taxa média de ocorrência (λ). Utiliza a constante de Euler (e ≈ 2,71828). Na Poisson, a média e a variância são iguais a λ.',
    example: 'Exemplo: Média de λ = 3 chamadas/min. Qual a chance de k = 2 chamadas?',
    result: 'P(X = 2) = (e⁻³ · 3²) / 2! = (0,04979 · 9) / 2 ≈ 0,2240 (22,4%)',
    color: '#e7b5c6',
    visual: 'poisson-chart',
  },
  {
    name: 'Variável Contínua e Distribuição Normal',
    icon: 'N(μ,σ²)',
    text: 'Densidade de probabilidade, curva de Gauss e padronização Escore-Z.',
    formula: 'Z = (X − μ) / σ   |   P(a ≤ X ≤ b) = ∫ f(x) dx   |   Área Total = 1',
    detail:
      'Uma Variável Aleatória Contínua assume qualquer valor real em um intervalo (peso, altura, tempo), onde probabilidades são áreas sob a curva f(x) e P(X = x) = 0. A Distribuição Normal é simétrica em torno da média μ; o Escore-Z converte qualquer Normal para a Normal Padrão N(0, 1).',
    example: 'Exemplo: Altura com μ = 170 cm e σ = 10 cm. Escore-Z para X = 185 cm',
    result: 'Z = (185 − 170) / 10 = +1,50   (68% em ±1σ, 95% em ±2σ, 99,7% em ±3σ)',
    color: '#c8ec91',
    visual: 'normal-chart',
  },
];

export const maps: MapItem[] = [
  {
    name: 'Sturges e Tabela de Frequências',
    tag: 'MAPA 01 · ORGANIZAÇÃO DE DADOS',
    center: 'Frequências',
    subCenter: '10 Passos · Rol → Tabela',
    color: '#c8ec91',
    summary: 'Mapa mental completo com 10 ramificações cobrindo rol, amplitude total, regra de Sturges, limites de classe e frequências.',
    branches: [
      { label: '1. Dados Brutos', formula: 'Coleta inicial sem ordem', subBranches: ['Valores observados (n)', 'Base antes do agrupamento'] },
      { label: '2. Rol Ordenado', formula: 'Xmín ≤ x₂ ≤ ... ≤ Xmáx', subBranches: ['Ordem crescente', 'Facilita leitura de extremos'] },
      { label: '3. Amplitude Total', formula: 'AT = Xmáx − Xmín', subBranches: ['Diferença maior e menor', 'Espalhamento global'] },
      { label: '4. Regra de Sturges', formula: 'k = 1 + 3,322·log₁₀(n)', subBranches: ['Estima nº de classes (k)', 'Arredonda para inteiro'] },
      { label: '5. Amplitude Classe', formula: 'h = AT / k', subBranches: ['Tamanho do intervalo', 'Igual em todas as classes'] },
      { label: '6. Intervalo [Lᵢ ⊢ lᵢ)', formula: 'Lᵢ ≤ x < lᵢ', subBranches: ['Lᵢ fechado (incluso)', 'lᵢ aberto (não incluso)'] },
      { label: '7. Ponto Médio (xᵢ)', formula: 'xᵢ = (Lᵢ + lᵢ) / 2', subBranches: ['Centro de cada classe', 'Usado para calcular média'] },
      { label: '8. Freq. Absoluta (fᵢ)', formula: '∑ fᵢ = n', subBranches: ['Contagem dentro da classe', 'Soma igual ao total n'] },
      { label: '9. Freq. Relativa (frᵢ)', formula: 'frᵢ = fᵢ / n', subBranches: ['Proporção ou % (×100)', 'Soma total = 1 ou 100%'] },
      { label: '10. Freq. Acumulada', formula: 'Fᵢ = f₁ + f₂ + ... + fᵢ', subBranches: ['Soma até a classe i', 'Última linha Fₖ = n'] },
    ],
    items: [
      {
        topic: 'Fórmula de Sturges (k) e Amplitude (h)',
        formula: 'k = 1 + 3,322 · log₁₀(n)   |   AT = Xmáx − Xmín   |   h = AT / k',
        explanation: 'Calcula quantas classes (linhas) a tabela deve ter para n observações e define o tamanho (amplitude h) de cada intervalo.',
        example: 'Para n = 50 dados variando de 12 a 72: AT = 60, k ≈ 6,64 → 7 classes, h = 60 / 7 ≈ 9.',
      },
      {
        topic: 'Distribuição de Frequência com Classes',
        formula: 'frᵢ = fᵢ / n   |   Fᵢ = f₁ + f₂ + ... + fᵢ   |   xᵢ = (Lᵢ + lᵢ) / 2',
        explanation: 'fᵢ é a frequência absoluta da classe; frᵢ é a relativa (proporção); Fᵢ é a acumulada; xᵢ é o ponto médio usado para cálculos.',
        example: 'Classe [20 ⊢ 30) com fᵢ = 12 em n = 60: frᵢ = 20% e ponto médio xᵢ = 25.',
      },
    ],
  },
  {
    name: 'Histograma e Polígono de Frequência',
    tag: 'MAPA 02 · REPRESENTAÇÃO GRÁFICA',
    center: 'Gráficos de Classe',
    subCenter: '10 Pontos · Histograma & Polígono',
    color: '#e9b58f',
    summary: 'Mapa mental com 10 ramificações detalhando a construção do histograma, áreas, eixos e polígono de frequência.',
    branches: [
      { label: '1. Eixo Horizontal (X)', formula: 'Limites de classe [Lᵢ, lᵢ]', subBranches: ['Escala contínua de valores', 'Marca início e fim da classe'] },
      { label: '2. Eixo Vertical (Y)', formula: 'Frequência fᵢ ou frᵢ', subBranches: ['Altura de cada retângulo', 'Pode usar fᵢ ou % (frᵢ)'] },
      { label: '3. Barras Contíguas', formula: 'Sem espaço entre barras', subBranches: ['Indica variável contínua', 'Diferente de gráfico barras'] },
      { label: '4. Largura da Barra', formula: 'Base = Amplitude (h)', subBranches: ['Intervalos iguais', 'Largura uniforme'] },
      { label: '5. Área do Histograma', formula: 'Área total = n ou 100%', subBranches: ['Proporcional à frequência', 'Visualiza concentração'] },
      { label: '6. Vértices do Polígono', formula: 'Par ordenado (xᵢ, fᵢ)', subBranches: ['Usa ponto médio xᵢ', 'Topo central de cada barra'] },
      { label: '7. Segmentos de Reta', formula: 'Liga (x₁,f₁) → (x₂,f₂)...', subBranches: ['Mostra tendência da curva', 'Suaviza leitura das classes'] },
      { label: '8. Fechamento Extrem.', formula: 'x₀ = L₁ − h/2  |  xₖ₊₁ = lₖ + h/2', subBranches: ['Liga no eixo X com f = 0', 'Fecha o polígono no eixo'] },
      { label: '9. Forma Simétrica', formula: 'Pico no centro', subBranches: ['Lados esquerdo/direito iguais', 'Média ≈ Mediana ≈ Moda'] },
      { label: '10. Assimetria', formula: 'Cauda à direita ou esquerda', subBranches: ['Positiva: cauda à direita', 'Negativa: cauda à esquerda'] },
    ],
    items: [
      {
        topic: 'Histograma e Polígono de Frequência',
        formula: 'Retângulos contíguos (base = h, altura = fᵢ) + Linha nos pontos (xᵢ, fᵢ)',
        explanation: 'O histograma mostra a densidade em cada intervalo sem espaços entre barras. O polígono liga os pontos médios superiores das barras.',
        example: 'Se a classe [20 ⊢ 30) tem fᵢ = 12, o vértice do polígono fica no ponto (25, 12).',
      },
    ],
  },
  {
    name: 'Média e Tendência Central',
    tag: 'MAPA 03 · POSIÇÃO CENTRAL',
    center: 'Tendência Central',
    subCenter: '10 Conceitos · Centro dos Dados',
    color: '#9bcbd8',
    summary: 'Mapa mental com 10 ramificações sobre média aritmética simples, ponderada, dados agrupados, mediana e moda.',
    branches: [
      { label: '1. Média Simples (x̄)', formula: 'x̄ = ∑xᵢ / n', subBranches: ['Soma todos e divide por n', 'Usa todos os valores'] },
      { label: '2. Propriedade Soma', formula: '∑(xᵢ − x̄) = 0', subBranches: ['Centro de equilíbrio', 'Desvios se anulam'] },
      { label: '3. Sensibilidade Média', formula: 'Afetada por extremos', subBranches: ['Outliers puxam a média', 'Requer cuidado com assimetria'] },
      { label: '4. Média Ponderada', formula: 'x̄ₚ = ∑(xᵢ · pᵢ) / ∑pᵢ', subBranches: ['Cada valor tem peso pᵢ', 'Divide pela soma dos pesos'] },
      { label: '5. Média Agrupada', formula: 'x̄ = ∑(xᵢ · fᵢ) / n', subBranches: ['Usa ponto médio xᵢ', 'Peso é a frequência fᵢ'] },
      { label: '6. Mediana (Md) Ímpar', formula: 'Posição = (n + 1) / 2', subBranches: ['Exige rol ordenado', 'Elemento central exato'] },
      { label: '7. Mediana (Md) Par', formula: 'Média dos 2 centrais', subBranches: ['Posições n/2 e (n/2)+1', 'Divide 50% abaixo / acima'] },
      { label: '8. Vantagem Mediana', formula: 'Robusta a outliers', subBranches: ['Não muda com extremos', 'Ideal para salários/preços'] },
      { label: '9. Moda (Mo)', formula: 'Valor de maior fᵢ', subBranches: ['Mais frequente no conjunto', 'Serve para dados nominais'] },
      { label: '10. Tipos de Moda', formula: 'Amodal / Uni / Bimodal', subBranches: ['Amodal: sem repetição', 'Bimodal: 2 picos iguais'] },
    ],
    items: [
      {
        topic: 'Média Simples e Média Ponderada',
        formula: 'x̄ = ∑xᵢ / n   |   x̄ₚ = ∑(xᵢ · pᵢ) / ∑pᵢ',
        explanation: 'A média simples soma todos os valores e divide por n. A ponderada multiplica cada valor pelo seu peso (ou frequência fᵢ) antes de dividir pela soma dos pesos.',
        example: 'Notas 6 (peso 1) e 9 (peso 2): x̄ₚ = (6·1 + 9·2) / (1 + 2) = 24 / 3 = 8,0.',
      },
    ],
  },
  {
    name: 'Variância, Desvio Padrão e CV',
    tag: 'MAPA 04 · MEDIDAS DE DISPERSÃO',
    center: 'Dispersão',
    subCenter: '10 Pilares · Variabilidade',
    color: '#e7b5c6',
    summary: 'Mapa mental com 10 ramificações sobre desvios, variância amostral e populacional, desvio padrão e coeficiente de variação.',
    branches: [
      { label: '1. Por que Dispersão?', formula: 'Média sozinha não basta', subBranches: ['Mesma média, espalhamentos ≠', 'Mede regularidade'] },
      { label: '2. Desvio Simples', formula: 'dᵢ = xᵢ − x̄', subBranches: ['Afastamento da média', 'Positivo ou negativo'] },
      { label: '3. Desvio Quadrático', formula: '(xᵢ − x̄)²', subBranches: ['Elimina sinais negativos', 'Penaliza desvios grandes'] },
      { label: '4. Variância Amostral', formula: 's² = ∑(xᵢ − x̄)² / (n − 1)', subBranches: ['Graus de liberdade n − 1', 'Unidade fica ao quadrado'] },
      { label: '5. Variância Populac.', formula: 'σ² = ∑(xᵢ − μ)² / N', subBranches: ['Divide pelo total N', 'Usa média populacional μ'] },
      { label: '6. Desvio Padrão (s)', formula: 's = √s²', subBranches: ['Raiz quadrada da variância', 'Volta à unidade original'] },
      { label: '7. Desvio Populac. (σ)', formula: 'σ = √σ²', subBranches: ['Dispersão da população', 'Parâmetro teórico'] },
      { label: '8. Dispersão Nula', formula: 's = 0  ⇔  x₁ = x₂ = ... = xₙ', subBranches: ['Todos valores idênticos', 'Zero variabilidade'] },
      { label: '9. Coef. Variação (CV)', formula: 'CV = (s / x̄) · 100%', subBranches: ['Medida relativa em %', 'Compara unidades distintas'] },
      { label: '10. Leitura do CV', formula: 'Baixa / Média / Alta', subBranches: ['CV < 15%: homogêneo', 'CV > 30%: heterogêneo'] },
    ],
    items: [
      {
        topic: 'Variância e Desvio Padrão',
        formula: 's² = ∑(xᵢ − x̄)² / (n − 1)   |   s = √s²',
        explanation: 'A variância calcula a média dos desvios ao quadrado. O desvio padrão extrai a raiz quadrada para retornar à unidade original da variável.',
        example: 'Amostra {2, 4, 6} com x̄ = 4: s² = [(−2)² + 0² + 2²] / 2 = 4 → s = √4 = 2.',
      },
      {
        topic: 'Coeficiente de Variação (CV)',
        formula: 'CV = (s / x̄) · 100%',
        explanation: 'Medida adimensional em porcentagem que permite comparar a dispersão de conjuntos com unidades ou médias muito diferentes.',
        example: 'Se x̄ = 50 e s = 5, então CV = (5 / 50) · 100% = 10% (conjunto homogêneo).',
      },
    ],
  },
  {
    name: 'Correlação Linear de Pearson (r)',
    tag: 'MAPA 05 · ASSOCIAÇÃO ENTRE X E Y',
    center: 'Correlação (r)',
    subCenter: '10 Passos · −1 ≤ r ≤ +1',
    color: '#c8ec91',
    summary: 'Mapa mental com 10 ramificações sobre diagrama de dispersão, somas Sxx, Syy, Sxy, cálculo e interpretação de r e R².',
    branches: [
      { label: '1. Variável X', formula: 'Variável independente', subBranches: ['Eixo horizontal', 'Fator explicativo'] },
      { label: '2. Variável Y', formula: 'Variável dependente', subBranches: ['Eixo vertical', 'Variável resposta'] },
      { label: '3. Pares Ordenados', formula: '(x₁,y₁), (x₂,y₂)... (xₙ,yₙ)', subBranches: ['Medidos no mesmo indivíduo', 'Base da análise bivariada'] },
      { label: '4. Diagrama Dispersão', formula: 'Nuvem de pontos no plano', subBranches: ['Mostra direção visual', 'Detecta relação linear'] },
      { label: '5. Soma Sₓₓ', formula: 'Sₓₓ = ∑(xᵢ − x̄)²', subBranches: ['Variação total de X', 'Sempre positivo (> 0)'] },
      { label: '6. Soma Sᵧᵧ', formula: 'Sᵧᵧ = ∑(yᵢ − ȳ)²', subBranches: ['Variação total de Y', 'Sempre positivo (> 0)'] },
      { label: '7. Soma Cruzada Sₓᵧ', formula: 'Sₓᵧ = ∑(xᵢ − x̄)(yᵢ − ȳ)', subBranches: ['Covariação entre X e Y', 'Define o sinal de r'] },
      { label: '8. Coef. Pearson (r)', formula: 'r = Sₓᵧ / √(Sₓₓ · Sᵧᵧ)', subBranches: ['Adimensional: −1 ≤ r ≤ +1', 'Mede força linear'] },
      { label: '9. Sinal e Intensidade', formula: 'r > 0 | r < 0 | r ≈ 0', subBranches: ['+1: positiva perfeita', '−1: negativa perfeita'] },
      { label: '10. Coef. Determinação', formula: 'R² = r²', subBranches: ['0 ≤ R² ≤ 1 (0% a 100%)', '% de Y explicado por X'] },
    ],
    items: [
      {
        topic: 'Coeficiente de Correlação Linear (r)',
        formula: 'r = Sₓᵧ / √(Sₓₓ · Sᵧᵧ)   onde −1 ≤ r ≤ +1',
        explanation: 'r > 0 indica correlação positiva (X sobe, Y sobe); r < 0 indica negativa; r ≈ 0 indica ausência de relação linear. R² = r² mostra o % explicado.',
        example: 'r = 0,92 indica forte correlação linear positiva (R² = 0,846 → 84,6% explicado).',
      },
    ],
  },
  {
    name: 'Regressão Linear Simples',
    tag: 'MAPA 06 · MODELAGEM E PREVISÃO',
    center: 'Regressão Linear',
    subCenter: '10 Elementos · ŷ = a + b·x',
    color: '#baa8ec',
    summary: 'Mapa mental com 10 ramificações sobre ajuste de reta, mínimos quadrados, inclinação b, intercepto a e previsão.',
    branches: [
      { label: '1. Objetivo Regressão', formula: 'Prever Y a partir de X', subBranches: ['Cria equação matemática', 'Estima valores futuros'] },
      { label: '2. Equação da Reta', formula: 'ŷ = a + b·x', subBranches: ['ŷ = valor estimado de Y', 'Relação linear simples'] },
      { label: '3. Inclinação (b)', formula: 'b = Sₓᵧ / Sₓₓ', subBranches: ['Coeficiente angular', 'Quanto Y muda por +1 em X'] },
      { label: '4. Sinal de b', formula: 'b > 0 (cresce) | b < 0 (cai)', subBranches: ['Mesmo sinal de r e Sₓᵧ', 'b = 0 → reta horizontal'] },
      { label: '5. Intercepto (a)', formula: 'a = ȳ − b·x̄', subBranches: ['Coeficiente linear', 'Valor de ŷ quando x = 0'] },
      { label: '6. Ponto Médio (x̄, ȳ)', formula: 'Passa pelo centro', subBranches: ['Reta sempre contém (x̄, ȳ)', 'Ponto de equilíbrio'] },
      { label: '7. Resíduo (eᵢ)', formula: 'eᵢ = yᵢ − ŷᵢ', subBranches: ['Diferença real − previsto', 'Erro vertical até a reta'] },
      { label: '8. Mínimos Quadrados', formula: 'Minimiza ∑(yᵢ − ŷᵢ)²', subBranches: ['Menor erro quadrático', 'Garante melhor ajuste'] },
      { label: '9. Interpolação', formula: 'x dentro da faixa', subBranches: ['Previsão confiável', 'Entre Xmín e Xmáx'] },
      { label: '10. Qualidade Ajuste', formula: 'R² = r²', subBranches: ['R² perto de 1 = bom ajuste', 'Valida poder preditivo'] },
    ],
    items: [
      {
        topic: 'Equação da Reta de Regressão (Mínimos Quadrados)',
        formula: 'ŷ = a + b·x   |   b = Sₓᵧ / Sₓₓ   |   a = ȳ − b·x̄',
        explanation: 'b representa quanto Y varia a cada +1 unidade em X. a é o valor de Y quando X = 0.',
        example: 'Se ŷ = 2,5 + 1,4x, para x = 5 horas de estudo prevemos ŷ = 2,5 + 7 = 9,5.',
      },
    ],
  },
  {
    name: 'Experimento Aleatório e Probabilidade',
    tag: 'MAPA 07 · INCERTEZA E EVENTOS',
    center: 'Probabilidade',
    subCenter: '10 Regras · 0 ≤ P(A) ≤ 1',
    color: '#9bcbd8',
    summary: 'Mapa mental com 10 ramificações sobre experimento aleatório, espaço amostral, união, condicional e eventos independentes.',
    branches: [
      { label: '1. Exp. Aleatório', formula: 'Resultado imprevisível', subBranches: ['Mesmas condições iniciais', 'Ex: dado, moeda, baralho'] },
      { label: '2. Espaço Amostral Ω', formula: 'Todos casos possíveis', subBranches: ['n(Ω) = total de casos', 'Ex: moeda Ω = {C, K}'] },
      { label: '3. Evento (A)', formula: 'Subconjunto A ⊆ Ω', subBranches: ['Evento certo: P(Ω) = 1', 'Impossível: P(∅) = 0'] },
      { label: '4. Prob. Clássica', formula: 'P(A) = n(A) / n(Ω)', subBranches: ['Casos favoráveis / totais', 'Sempre 0 ≤ P(A) ≤ 1'] },
      { label: '5. Complementar (Ā)', formula: 'P(Ā) = 1 − P(A)', subBranches: ['Chance de A não ocorrer', 'P(A) + P(Ā) = 1'] },
      { label: '6. União (A ∪ B)', formula: 'P(A∪B) = P(A)+P(B)−P(A∩B)', subBranches: ['Ocorre A ou B', 'Subtrai interseção'] },
      { label: '7. Mutuam. Exclusivos', formula: 'A ∩ B = ∅', subBranches: ['Sem casos em comum', 'P(A ∪ B) = P(A) + P(B)'] },
      { label: '8. Condicional P(A|B)', formula: 'P(A|B) = P(A ∩ B) / P(B)', subBranches: ['Chance de A dado B', 'Reduz espaço para B'] },
      { label: '9. Regra do Produto', formula: 'P(A ∩ B) = P(B) · P(A|B)', subBranches: ['Ocorre A e B juntos', 'Eventos dependentes'] },
      { label: '10. Independentes', formula: 'P(A ∩ B) = P(A) · P(B)', subBranches: ['P(A|B) = P(A)', 'Um não afeta o outro'] },
    ],
    items: [
      {
        topic: 'Experimento Aleatório e Espaço Amostral (Ω)',
        formula: 'P(A) = n(A) / n(Ω)   |   0 ≤ P(A) ≤ 1   |   P(Ā) = 1 − P(A)',
        explanation: 'Experimento aleatório tem resultado incerto mesmo repetido nas mesmas condições. Ω é o conjunto de todos os resultados possíveis.',
        example: 'Lançar um dado: Ω = {1,2,3,4,5,6}. Evento A (par) = {2,4,6} → P(A) = 3/6 = 0,5.',
      },
      {
        topic: 'Probabilidade Condicional e Eventos Independentes',
        formula: 'P(A|B) = P(A ∩ B) / P(B)   |   Independentes: P(A ∩ B) = P(A) · P(B)',
        explanation: 'P(A|B) é a chance de A ocorrer dado que B ocorreu. Dois eventos são independentes quando a ocorrência de um não altera a chance do outro.',
        example: 'Lançar duas moedas: P(Cara 1 e Cara 2) = 0,5 · 0,5 = 0,25 (25%).',
      },
    ],
  },
  {
    name: 'Variável Aleatória Discreta, E(X) e Var(X)',
    tag: 'MAPA 08 · DISTRIBUIÇÃO DISCRETA',
    center: 'V.A. Discreta',
    subCenter: '10 Pontos · E(X) & Var(X)',
    color: '#e9b58f',
    summary: 'Mapa mental com 10 ramificações sobre variáveis discretas, função de probabilidade, esperança E(X) e variância Var(X).',
    branches: [
      { label: '1. Definição V.A. (X)', formula: 'X: Ω → ℝ', subBranches: ['Transforma evento em nº', 'Ex: nº de caras em 2 moedas'] },
      { label: '2. Natureza Discreta', formula: 'Valores enumeráveis', subBranches: ['Inteiros: 0, 1, 2, 3...', 'Resulta de contagem'] },
      { label: '3. Função Prob. P(xᵢ)', formula: '0 ≤ P(X = xᵢ) ≤ 1', subBranches: ['Chance de cada valor xᵢ', 'Tabela de distribuição'] },
      { label: '4. Soma Unitária', formula: '∑ P(X = xᵢ) = 1', subBranches: ['Soma das probs = 100%', 'Valida a distribuição'] },
      { label: '5. Acumulada F(x)', formula: 'F(x) = P(X ≤ x)', subBranches: ['Soma probs até x', 'Cresce de 0 até 1'] },
      { label: '6. Esperança E(X)', formula: 'E(X) = ∑ xᵢ · P(X = xᵢ)', subBranches: ['Média teórica da V.A.', 'Valor esperado ponderado'] },
      { label: '7. Momento E(X²)', formula: 'E(X²) = ∑ xᵢ² · P(X = xᵢ)', subBranches: ['Eleva xᵢ ao quadrado', 'Passo para achar Var(X)'] },
      { label: '8. Variância Var(X)', formula: 'Var(X) = E(X²) − [E(X)]²', subBranches: ['Dispersão em torno E(X)', 'Sempre Var(X) ≥ 0'] },
      { label: '9. Desvio Padrão V.A.', formula: 'DP(X) = √Var(X)', subBranches: ['Mesma unidade de X', 'Raiz da variância'] },
      { label: '10. Prop. Esperança', formula: 'E(aX + b) = a·E(X) + b', subBranches: ['Linearidade da média', 'Var(aX + b) = a²·Var(X)'] },
    ],
    items: [
      {
        topic: 'Variável Aleatória Discreta: E(X) e Var(X)',
        formula: 'E(X) = ∑ xᵢ · P(X = xᵢ)   |   Var(X) = ∑ [xᵢ − E(X)]² · P(xᵢ) = E(X²) − [E(X)]²',
        explanation: 'E(X) é a média teórica da distribuição discreta e Var(X) mede a dispersão dos valores possíveis.',
        example: 'Prêmio de R$10 (p=0,2) ou R$0 (p=0,8): E(X) = 10·0,2 + 0·0,8 = R$ 2,00.',
      },
    ],
  },
  {
    name: 'Binomial e Poisson (Euler)',
    tag: 'MAPA 09 · MODELOS DISCRETOS ESPECIAIS',
    center: 'Binomial & Poisson',
    subCenter: '10 Elementos · Combinatória & Euler',
    color: '#e7b5c6',
    summary: 'Mapa mental com 10 ramificações comparando ensaios de Bernoulli, combinatória C(n,k), Binomial e Poisson com número de Euler.',
    branches: [
      { label: '1. Ensaio Bernoulli', formula: 'Sucesso (p) | Fracasso (q)', subBranches: ['Apenas 2 resultados', 'q = 1 − p constante'] },
      { label: '2. Fatorial (n!)', formula: 'n! = n·(n−1)·...·1', subBranches: ['Por definição: 0! = 1', 'Base da combinatória'] },
      { label: '3. Combinatória C(n,k)', formula: 'C(n,k) = n! / [k!(n − k)!]', subBranches: ['Ordem não importa', 'Conta formas de k sucessos'] },
      { label: '4. Fórmula Binomial', formula: 'P(X=k) = C(n,k)·pᵏ·qⁿ⁻ᵏ', subBranches: ['n ensaios independentes', 'k = nº exato de sucessos'] },
      { label: '5. Esperança Binomial', formula: 'E(X) = n · p', subBranches: ['Média de sucessos em n', 'Cálculo direto rápido'] },
      { label: '6. Variância Binomial', formula: 'Var(X) = n · p · (1 − p)', subBranches: ['Dispersão da Binomial', 'DP(X) = √(n·p·q)'] },
      { label: '7. Número de Euler (e)', formula: 'e ≈ 2,71828', subBranches: ['Constante exponencial', 'Base da fórmula Poisson'] },
      { label: '8. Taxa Média (λ)', formula: 'λ = média no intervalo', subBranches: ['Eventos por tempo/área', 'Sempre λ > 0'] },
      { label: '9. Fórmula Poisson', formula: 'P(X=k) = (e⁻ᵏ · λᵏ) / k!', subBranches: ['Eventos raros contínuos', 'k = 0, 1, 2, 3...'] },
      { label: '10. Média/Var Poisson', formula: 'E(X) = λ   |   Var(X) = λ', subBranches: ['Média igual à variância', 'DP(X) = √λ'] },
    ],
    items: [
      {
        topic: 'Distribuição Binomial e Combinatória',
        formula: 'P(X = k) = C(n,k) · pᵏ · (1 − p)ⁿ⁻ᵏ   |   C(n,k) = n! / [k!(n − k)!]',
        explanation: 'Usada para n tentativas independentes com chance fixa p de sucesso. Média E(X) = n·p e Variância Var(X) = n·p·(1 − p).',
        example: 'n = 5 questões (p = 0,2 chute), chance de acertar k = 1: C(5,1)·0,2¹·0,8⁴ = 0,4096.',
      },
      {
        topic: 'Distribuição de Poisson (Número de Euler e)',
        formula: 'P(X = k) = (e⁻ᵏ · λᵏ) / k!   |   E(X) = λ   |   Var(X) = λ',
        explanation: 'Calcula a chance de k ocorrências em um intervalo contínuo dada a taxa média λ (com e ≈ 2,71828).',
        example: 'Média λ = 2 falhas/dia. Chance de k = 0 falhas: P(X=0) = (e⁻² · 2⁰)/0! ≈ 0,1353.',
      },
    ],
  },
  {
    name: 'V.A. Contínua e Distribuição Normal',
    tag: 'MAPA 10 · MODELOS CONTÍNUOS',
    center: 'Curva Normal',
    subCenter: '10 Pontos · N(μ, σ²) & Escore-Z',
    color: '#c8ec91',
    summary: 'Mapa mental com 10 ramificações sobre variáveis contínuas, integral de densidade, curva de Gauss, Escore-Z e regra empírica.',
    branches: [
      { label: '1. V.A. Contínua (X)', formula: 'Valores reais em intervalo', subBranches: ['Medições: peso, altura', 'Infinitos valores possíveis'] },
      { label: '2. Ponto Exato = Zero', formula: 'P(X = c) = 0', subBranches: ['Sem área sob um ponto', 'P(a≤X≤b) = P(a<X<b)'] },
      { label: '3. Função Densidade f(x)', formula: 'P(a ≤ X ≤ b) = ∫ₐᵇ f(x)dx', subBranches: ['Área = Probabilidade', 'f(x) ≥ 0 para todo x'] },
      { label: '4. Área Total = 1', formula: '∫₋∞⁺∞ f(x) dx = 1', subBranches: ['100% abaixo da curva', '0,5 para cada lado de μ'] },
      { label: '5. Curva de Gauss', formula: 'X ~ N(μ, σ²)', subBranches: ['Formato de sino simétrico', 'Assíntota no eixo X'] },
      { label: '6. Centro da Normal', formula: 'Média = Mediana = Moda', subBranches: ['Pico máximo em x = μ', 'Simetria perfeita em μ'] },
      { label: '7. Escore-Z (Padroniz.)', formula: 'Z = (X − μ) / σ', subBranches: ['Desvios padrão da média', 'Z > 0 acima | Z < 0 abaixo'] },
      { label: '8. Normal Padrão', formula: 'Z ~ N(0, 1)', subBranches: ['Média μ = 0 e desvio σ = 1', 'Consulta na Tabela Z'] },
      { label: '9. Regra 68% e 95%', formula: 'μ ± 1σ   |   μ ± 2σ', subBranches: ['±1σ contém 68,2% dados', '±2σ contém 95,4% dados'] },
      { label: '10. Regra 99,7%', formula: 'μ ± 3σ', subBranches: ['Quase toda a distribuição', 'Fora de ±3σ é raro (0,3%)'] },
    ],
    items: [
      {
        topic: 'Variável Aleatória Contínua',
        formula: 'P(a ≤ X ≤ b) = ∫ₐᵇ f(x) dx   |   ∫₋∞⁺∞ f(x) dx = 1   |   P(X = c) = 0',
        explanation: 'Diferente da discreta, a V.A. contínua assume infinitos valores em intervalos. A probabilidade em um ponto exato é sempre zero; calcula-se apenas por intervalos.',
        example: 'Tempo de espera entre 2 e 5 minutos corresponde à área sob f(x) no intervalo [2, 5].',
      },
      {
        topic: 'Distribuição Normal e Escore-Z',
        formula: 'Z = (X − μ) / σ   →   Z ~ N(0, 1)',
        explanation: 'A curva Normal é em forma de sino, simétrica em torno da média μ. A fórmula Z transforma qualquer Normal em Normal Padrão (média 0, desvio 1) para consulta na tabela.',
        example: 'Se μ = 100 e σ = 15, um valor X = 130 equivale a Z = (130 − 100) / 15 = +2,0.',
      },
    ],
  },
];

export const references: ReferenceItem[] = [
  {
    authors: 'MORETTIN, Pedro A.; BUSSAB, Wilton O.',
    title: 'Estatística Básica',
    edition: '9. ed.',
    publisher: 'São Paulo: Saraiva',
    year: '2017',
    topics: 'Distribuição de frequências e histograma (cap. 2), medidas-resumo (cap. 3), binomial e Poisson (cap. 6), regressão linear simples (cap. 16).',
  },
  {
    authors: 'DOWNING, Douglas; CLARK, Jeffrey.',
    title: 'Estatística Aplicada',
    edition: '3. ed.',
    publisher: 'São Paulo: Saraiva',
    year: '2011',
    topics: 'Tabelas e gráficos, medidas de tendência central e dispersão, correlação, regressão linear, probabilidade, binomial, Poisson e normal.',
  },
  {
    authors: 'STURGES, Herbert A.',
    title: 'The choice of a class interval',
    edition: '',
    publisher: 'Journal of the American Statistical Association, v. 21, n. 153, p. 65-66',
    year: '1926',
    topics: 'Origem da regra de Sturges: k = 1 + 3,322·log n.',
  },
];