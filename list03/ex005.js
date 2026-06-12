const configuracao = {
  tema: "escuro",
  idioma: "pt-BR",
  senha: "123456",
  token: "abc123",
};

const { senha, token, ...configuracaoPublica } = configuracao;

console.log(configuracaoPublica);
