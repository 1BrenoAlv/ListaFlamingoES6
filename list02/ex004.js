const aluno = {
  nome: "Pedro",
  endereco: {
    cidade: "Sao Paulo",
    estado: "SP",
  },
};

const {
  endereco: { cidade },
} = aluno;

console.log(cidade);
