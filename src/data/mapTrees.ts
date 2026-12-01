export type Arr = 'A' | 'B' | 'C' | 'D' | 'E';
export type Curve = 'curve' | 'arc' | 'straight' | 'zig';
export type CenterShape = 'ellipse' | 'cloud' | 'box' | 'burst';
export type NodeStyle = 'underline' | 'box' | 'dot';

// l = título, n = explicação curta, f = fórmula principal, g = sub-sub-ramificações
export type Child = { l: string; n: string; g?: string[] };
export type Main = { l: string; n: string; f?: string; c: [Child, Child] };
export type MapTree = {
  arr: Arr;
  curve: Curve;
  center: CenterShape;
  node: NodeStyle;
  sub: string;
  tree: Main[];
};

export const mapTrees: MapTree[] = [
  {
    arr: 'A', curve: 'curve', center: 'ellipse', node: 'underline', sub: 'Rol → Tabela',
    tree: [
      { l: 'Rol e amplitude', f: 'AT = Xmáx − Xmín', n: 'Ordene os dados e ache o espalhamento total', c: [
        { l: 'Rol', n: 'Dados em ordem crescente', g: ['Xmín e Xmáx'] },
        { l: 'Amplitude AT', n: 'Maior menos o menor', g: ['58 − 10 = 48'] },
      ] },
      { l: 'Sturges', f: 'k = 1 + 3,322·log n', n: 'Define quantas classes usar', c: [
        { l: 'Nº de classes k', n: 'Arredonde para inteiro', g: ['n = 40 → k ≈ 6'] },
        { l: 'Por que log?', n: 'Mais dados, mais classes, mas devagar' },
      ] },
      { l: 'Amplitude h', f: 'h = AT / k', n: 'Tamanho de cada intervalo', c: [
        { l: 'Mesma largura', n: 'Todas as classes iguais' },
        { l: 'Exemplo', n: '48 / 6 = 8', g: ['classes de 8 em 8'] },
      ] },
      { l: 'Intervalo e xᵢ', f: 'xᵢ = (Lᵢ + lᵢ) / 2', n: 'Fechado à esquerda, aberto à direita', c: [
        { l: '[Lᵢ ⊢ lᵢ)', n: 'Lᵢ entra, lᵢ não entra' },
        { l: 'Ponto médio xᵢ', n: 'Representa a classe nas contas', g: ['[18 ⊢ 26) → 22'] },
      ] },
      { l: 'Frequências', f: 'frᵢ = fᵢ / n', n: 'Contagem, proporção e acumulado', c: [
        { l: 'fᵢ absoluta', n: 'Quantos caem na classe', g: ['Σ fᵢ = n'] },
        { l: 'frᵢ e Fᵢ', n: '% da classe e soma até ela', g: ['10/40 = 25%', 'última Fᵢ = n'] },
      ] },
    ],
  },
  {
    arr: 'B', curve: 'arc', center: 'cloud', node: 'box', sub: 'Histograma e polígono',
    tree: [
      { l: 'Eixos', f: 'X = classes | Y = fᵢ', n: 'Onde cada coisa fica', c: [
        { l: 'Eixo X', n: 'Limites de classe', g: ['escala contínua'] },
        { l: 'Eixo Y', n: 'Frequência fᵢ ou frᵢ', g: ['altura da barra'] },
      ] },
      { l: 'Barras', f: 'base = h | altura = fᵢ', n: 'Retângulos colados', c: [
        { l: 'Sem espaços', n: 'Mostra variável contínua' },
        { l: 'Área total', n: 'Soma é n (ou 100%)', g: ['Σ áreas = n'] },
      ] },
      { l: 'Polígono', f: 'vértice (xᵢ, fᵢ)', n: 'Linha ligando os topos das barras', c: [
        { l: 'Pontos médios', n: 'Centro do topo de cada barra' },
        { l: 'Fechamento', n: 'Liga no eixo X com f = 0', g: ['x₀ = L₁ − h/2'] },
      ] },
      { l: 'Simetria', f: 'x̄ ≈ Md ≈ Mo', n: 'Pico no centro da curva', c: [
        { l: 'Simétrica', n: 'Os dois lados se espelham' },
        { l: 'Pico único', n: 'Só uma moda' },
      ] },
      { l: 'Assimetria', n: 'A cauda puxa a média', c: [
        { l: 'Positiva', n: 'Cauda à direita', g: ['x̄ > Md > Mo'] },
        { l: 'Negativa', n: 'Cauda à esquerda', g: ['x̄ < Md < Mo'] },
      ] },
    ],
  },
  {
    arr: 'C', curve: 'straight', center: 'burst', node: 'dot', sub: 'Centro dos dados',
    tree: [
      { l: 'Média simples', f: 'x̄ = Σxᵢ / n', n: 'Soma tudo e divide por n', c: [
        { l: 'Propriedade', n: 'Os desvios somam zero', g: ['Σ(xᵢ − x̄) = 0'] },
        { l: 'Ponto fraco', n: 'Outliers puxam a média' },
      ] },
      { l: 'Média ponderada', f: 'x̄ₚ = Σxᵢpᵢ / Σpᵢ', n: 'Cada valor tem seu peso', c: [
        { l: 'Pesos pᵢ', n: 'Importância de cada nota' },
        { l: 'Exemplo', n: '7 (2), 8 (3), 9 (5)', g: ['83 / 10 = 8,3'] },
      ] },
      { l: 'Dados agrupados', f: 'x̄ = Σxᵢfᵢ / n', n: 'Usa ponto médio e frequência', c: [
        { l: 'xᵢ', n: 'Ponto médio da classe' },
        { l: 'fᵢ', n: 'Faz o papel de peso' },
      ] },
      { l: 'Mediana', f: 'posição (n+1)/2', n: 'Valor do meio no rol', c: [
        { l: 'n ímpar', n: 'Elemento central exato' },
        { l: 'n par', n: 'Média dos dois centrais', g: ['posições n/2 e n/2+1'] },
      ] },
      { l: 'Moda', f: 'Mo = maior fᵢ', n: 'Valor mais frequente', c: [
        { l: 'Amodal', n: 'Ninguém se repete' },
        { l: 'Uni / Bimodal', n: 'Um ou dois picos', g: ['serve p/ dados nominais'] },
      ] },
    ],
  },
  {
    arr: 'D', curve: 'zig', center: 'box', node: 'underline', sub: 'Variabilidade',
    tree: [
      { l: 'Por que medir?', n: 'Mesma média, espalhamentos diferentes', c: [
        { l: 'Média não basta', n: 'Esconde a variação' },
        { l: 'Regularidade', n: 'Quanto os dados oscilam' },
      ] },
      { l: 'Desvios', f: 'dᵢ = xᵢ − x̄', n: 'Afastamento de cada valor', c: [
        { l: 'Desvio simples', n: 'Positivo ou negativo', g: ['somam zero'] },
        { l: 'Ao quadrado', n: 'Tira o sinal e pesa extremos' },
      ] },
      { l: 'Variância', f: 's² = Σ(xᵢ−x̄)²/(n−1)', n: 'Média dos desvios ao quadrado', c: [
        { l: 'Amostral s²', n: 'Divide por n − 1', g: ['graus de liberdade'] },
        { l: 'Populacional σ²', n: 'Divide por N e usa μ' },
      ] },
      { l: 'Desvio padrão', f: 's = √s²', n: 'Volta para a unidade original', c: [
        { l: 'Leitura', n: 'Distância típica da média' },
        { l: 'Exemplo', n: '{4, 6, 8, 10}: s ≈ 2,58', g: ['s² = 20/3 ≈ 6,67'] },
      ] },
      { l: 'Coef. de variação', f: 'CV = s/x̄ · 100%', n: 'Dispersão relativa em %', c: [
        { l: 'CV < 15%', n: 'Dados homogêneos' },
        { l: 'CV > 30%', n: 'Dados heterogêneos', g: ['compara unidades'] },
      ] },
    ],
  },
  {
    arr: 'E', curve: 'curve', center: 'burst', node: 'box', sub: '−1 ≤ r ≤ +1',
    tree: [
      { l: 'Variáveis X e Y', f: 'pares (xᵢ, yᵢ)', n: 'Dois valores por indivíduo', c: [
        { l: 'X', n: 'Independente (horizontal)' },
        { l: 'Y', n: 'Dependente (resposta)' },
      ] },
      { l: 'Dispersão', n: 'Nuvem de pontos no plano', c: [
        { l: 'Direção', n: 'Sobe, desce ou sem padrão' },
        { l: 'Linearidade', n: 'Os pontos seguem uma reta?' },
      ] },
      { l: 'Somas S', f: 'Sₓᵧ = Σ(xᵢ−x̄)(yᵢ−ȳ)', n: 'Base do cálculo de r', c: [
        { l: 'Sₓₓ e Sᵧᵧ', n: 'Variação de X e de Y', g: ['sempre > 0'] },
        { l: 'Sₓᵧ', n: 'Covariação, define o sinal' },
      ] },
      { l: 'Pearson r', f: 'r = Sₓᵧ/√(Sₓₓ·Sᵧᵧ)', n: 'Força da relação linear', c: [
        { l: '−1 ≤ r ≤ +1', n: 'Não tem unidade' },
        { l: 'Leitura', n: '+1 sobem juntos, −1 inverso', g: ['r ≈ 0: sem relação'] },
      ] },
      { l: 'R²', f: 'R² = r²', n: 'Quanto Y é explicado por X', c: [
        { l: '0 a 100%', n: 'Perto de 1 = bom ajuste' },
        { l: 'Exemplo', n: 'r = 0,92 → R² = 84,6%' },
      ] },
    ],
  },
  {
    arr: 'A', curve: 'zig', center: 'cloud', node: 'dot', sub: 'ŷ = a + b·x',
    tree: [
      { l: 'Objetivo', f: 'ŷ = a + b·x', n: 'Prever Y usando X', c: [
        { l: 'Reta ŷ', n: 'Valor estimado de Y' },
        { l: 'Previsão', n: 'Troque x e ache ŷ', g: ['2,5 + 1,4·5 = 9,5'] },
      ] },
      { l: 'Inclinação b', f: 'b = Sₓᵧ / Sₓₓ', n: 'Quanto Y muda a cada +1 em X', c: [
        { l: 'b > 0', n: 'A reta sobe' },
        { l: 'b < 0', n: 'A reta desce', g: ['b = 0: horizontal'] },
      ] },
      { l: 'Intercepto a', f: 'a = ȳ − b·x̄', n: 'Valor de ŷ quando x = 0', c: [
        { l: 'Ponto (x̄, ȳ)', n: 'A reta sempre passa nele' },
        { l: 'Ajuste', n: 'Sobe ou desce a reta toda' },
      ] },
      { l: 'Mínimos quadrados', f: 'min Σ(yᵢ − ŷᵢ)²', n: 'A melhor reta possível', c: [
        { l: 'Resíduo eᵢ', n: 'Real menos previsto', g: ['eᵢ = yᵢ − ŷᵢ'] },
        { l: 'Menor erro', n: 'Soma dos quadrados mínima' },
      ] },
      { l: 'Qualidade', f: 'R² = r²', n: 'Confiança na previsão', c: [
        { l: 'Interpolação', n: 'x dentro de Xmín..Xmáx', g: ['previsão confiável'] },
        { l: 'R² alto', n: 'Perto de 1 = bom modelo' },
      ] },
    ],
  },
  {
    arr: 'B', curve: 'zig', center: 'box', node: 'underline', sub: '0 ≤ P(A) ≤ 1',
    tree: [
      { l: 'Experimento', f: 'Ω = todos os casos', n: 'Resultado incerto, mesmas condições', c: [
        { l: 'Espaço Ω', n: 'Moeda: {C, K}' },
        { l: 'Evento A', n: 'Subconjunto de Ω', g: ['certo: P = 1', 'impossível: P = 0'] },
      ] },
      { l: 'Clássica', f: 'P(A) = n(A)/n(Ω)', n: 'Favoráveis sobre possíveis', c: [
        { l: '0 ≤ P ≤ 1', n: 'Nunca sai desse intervalo' },
        { l: 'Complementar', n: 'Chance de A não ocorrer', g: ['P(Ā) = 1 − P(A)'] },
      ] },
      { l: 'União', f: 'A ou B', n: 'Soma e tira a interseção', c: [
        { l: 'Com interseção', n: 'P(A) + P(B) − P(A∩B)' },
        { l: 'Exclusivos', n: 'A∩B = ∅, só soma', g: ['P(A) + P(B)'] },
      ] },
      { l: 'Condicional', f: 'P(A|B)=P(A∩B)/P(B)', n: 'Chance de A sabendo que B ocorreu', c: [
        { l: 'Espaço reduzido', n: 'Só vale o que está em B' },
        { l: 'Exemplo', n: 'Ás dado carta vermelha', g: ['2/26 = 1/13'] },
      ] },
      { l: 'Independência', f: 'P(A∩B)=P(A)·P(B)', n: 'Um evento não afeta o outro', c: [
        { l: 'Teste', n: 'P(A|B) = P(A)' },
        { l: 'Exemplo', n: '2 caras em 2 moedas', g: ['0,5 · 0,5 = 25%'] },
      ] },
    ],
  },
  {
    arr: 'C', curve: 'curve', center: 'ellipse', node: 'box', sub: 'E(X) e Var(X)',
    tree: [
      { l: 'Variável X', f: 'X: Ω → ℝ', n: 'Transforma resultado em número', c: [
        { l: 'Discreta', n: 'Valores contáveis: 0, 1, 2…' },
        { l: 'Exemplo', n: 'Nº de caras em 2 moedas' },
      ] },
      { l: 'Distribuição', f: 'Σ P(xᵢ) = 1', n: 'Chance de cada valor possível', c: [
        { l: 'P(X = xᵢ)', n: 'Sempre entre 0 e 1', g: ['0,25 | 0,50 | 0,25'] },
        { l: 'Acumulada F(x)', n: 'P(X ≤ x), cresce até 1' },
      ] },
      { l: 'Esperança', f: 'E(X) = Σ xᵢ·P(xᵢ)', n: 'Média teórica ponderada', c: [
        { l: 'Leitura', n: 'Valor médio no longo prazo' },
        { l: 'Exemplo', n: 'R$ 10 com p = 0,2 → R$ 2', g: ['2 moedas: E = 1'] },
      ] },
      { l: 'Variância', f: 'Var = E(X²) − [E(X)]²', n: 'Espalhamento ao redor de E(X)', c: [
        { l: 'E(X²)', n: 'Σ xᵢ² · P(xᵢ)', g: ['2 moedas: 1,5'] },
        { l: 'DP(X)', n: 'Raiz da variância' },
      ] },
      { l: 'Propriedades', f: 'E(aX+b) = aE(X)+b', n: 'Como média e variância mudam', c: [
        { l: 'Média', n: 'Linear: sai o a, soma o b' },
        { l: 'Variância', n: 'Var(aX+b) = a²·Var(X)', g: ['o b não altera'] },
      ] },
    ],
  },
  {
    arr: 'D', curve: 'arc', center: 'burst', node: 'underline', sub: 'Discretos especiais',
    tree: [
      { l: 'Bernoulli', f: 'q = 1 − p', n: 'Um ensaio, dois resultados', c: [
        { l: 'Sucesso p', n: 'Chance fixa em todo ensaio' },
        { l: 'Fracasso q', n: 'Complemento de p' },
      ] },
      { l: 'Combinatória', f: 'C(n,k)=n!/[k!(n−k)!]', n: 'De quantas formas k sucessos ocorrem', c: [
        { l: 'Fatorial n!', n: 'n · (n−1) · … · 1', g: ['0! = 1'] },
        { l: 'Ordem não importa', n: 'Conta grupos, não filas' },
      ] },
      { l: 'Binomial', f: 'P = C(n,k)·pᵏ·qⁿ⁻ᵏ', n: 'k sucessos em n ensaios', c: [
        { l: 'Média e variância', n: 'E = n·p  |  Var = n·p·q', g: ['n=4, p=0,5: E = 2'] },
        { l: 'Exemplo', n: '2 caras em 4 lançamentos', g: ['6 · 0,0625 = 37,5%'] },
      ] },
      { l: 'Poisson', f: 'P = e⁻λ · λᵏ / k!', n: 'Eventos raros num intervalo', c: [
        { l: 'Taxa λ', n: 'Média de eventos no intervalo', g: ['sempre λ > 0'] },
        { l: 'Número e', n: 'Constante ≈ 2,71828' },
      ] },
      { l: 'Comparação', f: 'Poisson: E = Var = λ', n: 'Quando usar cada modelo', c: [
        { l: 'Binomial', n: 'n fixo de ensaios, p conhecido' },
        { l: 'Poisson', n: 'Contagem por tempo ou área', g: ['λ = 2: P(0) ≈ 13,5%'] },
      ] },
    ],
  },
  {
    arr: 'E', curve: 'straight', center: 'cloud', node: 'dot', sub: 'N(μ, σ²) e Escore-Z',
    tree: [
      { l: 'V.A. contínua', f: 'P(X = c) = 0', n: 'Infinitos valores num intervalo', c: [
        { l: 'Medições', n: 'Peso, altura, tempo' },
        { l: 'Só intervalos', n: 'P(a ≤ X ≤ b) é uma área' },
      ] },
      { l: 'Densidade f(x)', f: '∫ f(x) dx = 1', n: 'A área sob a curva é a probabilidade', c: [
        { l: 'f(x) ≥ 0', n: 'Nunca fica negativa' },
        { l: 'Área total', n: '100%, metade de cada lado de μ' },
      ] },
      { l: 'Curva de Gauss', f: 'X ~ N(μ, σ²)', n: 'Sino simétrico em torno de μ', c: [
        { l: 'Centro', n: 'Média = Mediana = Moda' },
        { l: 'Largura', n: 'σ maior, sino mais aberto', g: ['cauda toca o eixo'] },
      ] },
      { l: 'Escore-Z', f: 'Z = (X − μ) / σ', n: 'Quantos desvios X está da média', c: [
        { l: 'Normal padrão', n: 'Z ~ N(0, 1), consulta a tabela' },
        { l: 'Exemplo', n: 'μ = 100, σ = 15, X = 130', g: ['Z = +2,0'] },
      ] },
      { l: 'Regra empírica', f: 'μ ± 1σ, 2σ, 3σ', n: 'Quanto fica perto da média', c: [
        { l: '68% e 95%', n: 'Dentro de ±1σ e de ±2σ' },
        { l: '99,7%', n: 'Dentro de ±3σ', g: ['fora disso é raro'] },
      ] },
    ],
  },
];