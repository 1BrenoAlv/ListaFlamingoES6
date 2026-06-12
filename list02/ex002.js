const produtos = [
  { nome: "Mouse", preco: 50 },
  { nome: "Teclado", preco: 120 },
  { nome: "Monitor", preco: 900 },
];

const frases = produtos.map((produto) => {
  return `O produto ${produto.nome} custa R$ ${produto.preco}`;
});

console.log(frases);
