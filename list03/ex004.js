const alunos = [
  { nome: "Ana", notas: [8, 9, 10] },
  { nome: "Carlos", notas: [6, 7, 8] },
  { nome: "Marina", notas: [9, 9, 10] },
];

const medias = alunos.map(({ nome, notas }) => {
  const soma = notas.reduce((total, nota) => total + nota, 0);
  const media = soma / notas.length;

  return { nome, media };
});

console.log(medias);
