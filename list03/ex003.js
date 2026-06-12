const pessoa = {
  nome: "Joao",
  idade: 30,
  cidade: "Sao Paulo",
};

const chave = "cidade";
const { [chave]: valorExtraido } = pessoa;

console.log(valorExtraido);
