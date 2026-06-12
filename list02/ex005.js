const produtos = [
  { nome: "Camisa", preco: 100 },
  { nome: "Calca", preco: 150 },
  { nome: "Tenis", preco: 300 },
];

const produtosComDesconto = produtos.map((produto) => {
  return {
    ...produto,
    preco: produto.preco * 0.9,
  };
});

console.log(produtosComDesconto);
