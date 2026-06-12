const usuarios = [
  { nome: "Ana", telefone: "1111-1111" },
  { nome: "Carlos" },
  { nome: "Marina", telefone: "3333-3333" },
];

const usuariosFormatados = usuarios.map(({ nome, telefone = "Nao informado" }) => {
  return { nome, telefone };
});

console.log(usuariosFormatados);
