const nomes = ["joao", "maria", "pedro", "ana"];

const nomesProprios = nomes.map((nome) => {
  return nome.charAt(0).toUpperCase() + nome.slice(1);
});

console.log(nomesProprios);
