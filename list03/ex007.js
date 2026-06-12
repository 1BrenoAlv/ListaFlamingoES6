const produtos = [
  { nome: "Camisa", preco: 80 },
  { nome: "Calca", preco: 140 },
  { nome: "Tenis", preco: 250 },
];

const descricoes = produtos.map(({ nome: nomeProduto, preco: precoProduto }) => {
  return `${nomeProduto} custa R$ ${precoProduto}`;
});

console.log(descricoes);
