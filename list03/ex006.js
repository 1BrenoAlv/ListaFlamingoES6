const estoque = [
  { produto: "Mouse", preco: 50, quantidade: 3 },
  { produto: "Teclado", preco: 120, quantidade: 2 },
  { produto: "Monitor", preco: 900, quantidade: 1 },
];

const estoqueComTotal = estoque.map((item) => {
  return {
    ...item,
    totalItem: item.preco * item.quantidade,
  };
});

console.log(estoqueComTotal);
