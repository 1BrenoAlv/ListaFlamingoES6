const usuario = {
  nome: "Ana",
  email: "ana@email.com",
  idade: 22,
};

function mostrarUsuario({ nome, email }) {
  console.log(nome);
  console.log(email);
}

mostrarUsuario(usuario);
