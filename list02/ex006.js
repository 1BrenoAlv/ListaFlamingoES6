const respostaApi = [
  { id: 1, nome: "Carlos", senha: "123456", token: "abc" },
  { id: 2, nome: "Marina", senha: "senha123", token: "def" },
  { id: 3, nome: "Joao", senha: "qwerty", token: "ghi" },
];

const usuariosPublicos = respostaApi.map(({ id, nome }) => {
  return { id, nome };
});

console.log(usuariosPublicos);
