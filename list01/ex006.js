const itens = ["caneta", "caderno", "borracha"];

const itensComIndice = itens.map((item, indice) => {
  return `Indice [${indice}]: Valor [${item}]`;
});

console.log(itensComIndice);
