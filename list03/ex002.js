const ids = [1, 2, 3];
const nomes = ["Ana", "Carlos", "Marina"];

const usuarios = ids.map((id, indice) => {
  return {
    id,
    nome: nomes[indice],
  };
});

console.log(usuarios);
