// 1 - criando uma CLASSE SIMPLES
// a classe é um molde para criar obj parecidos, tipo de nome ou skills personagens etc

// class Campeao{
//   constructor(nome, funcao, dano) {
//     this.nome = nome;
//     this.funcao = funcao;
//     this.dano = dano;
//   }
// }

// const jhin = new Campeao("jhin", "atirador mago", "crítico");
// const karma = new Campeao("karma", "mago", "mágico");
// const akali = new Campeao("akali", "assassino", "mágico");
// const shen = new Campeao("shen", "tanque", "dano de ataque");

// console.log(jhin.nome, jhin.funcao, jhin.dano);
// console.log(karma.nome, karma.funcao, karma.dano);
// console.log(akali.nome, akali.funcao, akali.dano);
// console.log(shen.nome, shen.funcao, shen.dano);


///////////////////////////////////////////////////////////////////////

// 2 - adicionando MÉTODOS
// são as functions dentro da classe, uma maneira mais compacta e organizada de agrupar as functions de um mesmo tema, por exemplo, agrupando as skills de um personagem na mesma classe de obj do personagem

// class Jhin{
//     constructor(nome, idade){
//         this.nome = nome;
//         this.idade = idade;
//     }

//     dancaDasGranadas() {
//         return "Q — dança das granadas: a bala ricocheteia entre inimigos.";
//     }
//     florescerMortal() {
//         return "W — florescer mortal: um disparo preciso que enraíza o alvo marcado.";
//     }
//     audienciaCativa() {
//         return "E — audiência cativa: armadilhas que revelam e explodem em arte.";
//     }
//     oChamado = () => {
//         return "R — o chamado: quatro disparos. o último sempre é o mais perfeito.";
//     };

//     apresentar() {
//         return `${this.nome} diz: a arte exige paciência... e precisão.`;
//     }
// }

// const jhin = new Jhin("khada jhin", 37);

// console.log(jhin.apresentar());
// console.log(jhin.dancaDasGranadas());
// console.log(jhin.florescerMortal());
// console.log(jhin.audienciaCativa());
// console.log(jhin.oChamado());


///////////////////////////////////////////////////////////////////////

// 3 - CLASSE com LÓGICA INTERNA
// a classe a principio tem como objetivo guardar e organizar até mesmo function

// class Calculadora{
//     soma(a, b){
//         return a + b;
//     }
//     subtracao(a, b){
//         return a - b;
//     }
//     divisao(a, b){
//         return a / b;
//     }
//     multiplicacao(a, b){
//         return a * b;
//     }
// }

// const calc = new Calculadora();

// console.log(calc.soma(4, 4));


///////////////////////////////////////////////////////////////////////

// 4 - criando uma CLASSE com LISTA INTERNA
// add e lista alunos

// class Turma{
//     constructor(){
//         this.alunos = [];
//     }

//     adicionarAluno(nome){
//         this.alunos.push(nome);
//     }

//     listarAlunos(){
//         console.log("Alunos da turma: ");
//         this.alunos.forEach(a => console.log("- " + a));
//     }

// }

//     const minhaTurma = new Turma();
//     minhaTurma.adicionarAluno("Le");
//     minhaTurma.adicionarAluno("Ale");

//     minhaTurma.listarAlunos();


///////////////////////////////////////////////////////////////////////

// 5 - HERANÇA SIMPLES
// uma classe q herda tudo da outra. tipo classe "mãe" e classe "filha".

// class Funcionario{
//     constructor(nome, salario){
//         this.nome = nome;
//         this.salario = salario;
//     }
// }

// class Gerente extends Funcionario{
//     constructor(nome, salario, departamento){
//         super(nome, salario);
//         this.departamento = departamento
//     }
// }

// const gerente = new Gerente("João", 5000, "TI")
// console.log(gerente);


///////////////////////////////////////////////////////////////////////

// 6 - HERANÇA com MÉTODO

// class Funcionario{
//     constructor(nome, salario){
//         this.nome = nome;
//         this.salario = salario;
//     }

//     mostrarDados(){
//         return `Nome: ${this.nome}
// Salário: R$${this.salario}`;
//     }
// }

// class Gerente extends Funcionario{
//     constructor(nome, salario, departamento){
//         super(nome, salario);
//         this.departamento = departamento
//     }

//     mostrarDados(){
//     return `${super.mostrarDados()}
// Departamento: ${this.departamento}`;
//     }
// }

// const f = new Funcionario("Junin", 2000, "TI")
// const g = new Gerente("Maria", 6000, "TI");
// console.log(f.mostrarDados());
// console.log(g.mostrarDados());


///////////////////////////////////////////////////////////////////////

// 7 - POLIMORFISMO com SOBRESCRITA
// permite o uso da mesma function, porem sobrescrevendo em cada classe com funções diferentes

// class Animal{
//     fazerSom(){
//         console.log("*som de animal qlqer*");
//     }
// }

// class Cachorro extends Animal{
//     fazerSom(){
//         console.log("Auau!");
//     }
// }

// class Gato extends Animal{
//     fazerSom(){
//         console.log("Miauu!");
//     }
// }

// class Corvo extends Animal{
//     fazerSom(){
//         console.log("CacÁAAAAAAAAAAAAAAAAAAAAAA");
//     }
// }

// const bichos = [new Animal(), new Cachorro(), new Gato(), new Corvo()];
// bichos.forEach(b => b.fazerSom())


///////////////////////////////////////////////////////////////////////

// 8 - uso do SUPER() no CONSTRUCTOR
// 

// class Veiculo{
//     constructor(marca, ano){
//         this.marca = marca;
//         this.ano = ano;
//     }
// }

// class Carro extends Veiculo{
//     constructor(marca, ano, modelo){
//         super(marca, ano);
//         this.modelo = modelo;
//     }
// }

// const carro = new Carro("Toyota", 2020, "corolla");
// console.log(carro);


///////////////////////////////////////////////////////////////////////

// 9 - POLIMORFISMO prático (formas geométricas)
// 

// class Forma{
//     area(){
//         return;
//     }
// }

// class Quadrado extends Forma{
//     constructor(lado){
//         super();
//         this.lado = lado;
//     }

//     area(){
//         return this.lado * this.lado;
//     }
// }

// class Triangulo extends Forma{
//     constructor(base, altura){
//         super();
//         this.base = base;
//         this.altura = altura;
//     }

//     area(){
//         return (this.base + this.altura) / 2;
//     }
// }

// const quadrado = new Quadrado(4);
// const triangulo = new Triangulo(6, 3);

// console.log(`Área do quadrado: ${quadrado.area()}`);
// console.log(`Área do triângulo: ${triangulo.area()}`);


///////////////////////////////////////////////////////////////////////

// 10 - mini sistema de transpote ((DESAFIO))

// class Transporte{
//     constructor(tipo){
//         this.tipo = tipo;
//     }

//     mover(){
//         console.log("*se movendo...*");
//     }
// }

// class Carro extends Transporte{
//     mover(){
//         console.log("*o carro está SENDO dirigido...*");
//     }
// }

// class Avião extends Transporte{
//     mover(){
//         console.log("*O avião está voando...*");
//     }
// }

// class Barco extends Transporte{
//     mover(){
//         console.log("*O barco está naufragando pipipi :(...*");
//     }
// }

// const carro = new Carro("Carro");
// const aviao = new Avião("Avião");
// const barco = new Barco("Barco");

// carro.mover();
// aviao.mover();
// barco.mover();