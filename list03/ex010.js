class Usuario {
  constructor(nome, email, idade, cidade) {
    this.nome = nome;
    this.email = email;
    this.idade = idade;
    this.endereco = {
      cidade,
    };
  }
}

class Relatorio {
  gerar(usuarios) {
    return usuarios.map(({ nome, email, idade, endereco: { cidade } }) => {
      return `${nome} (${idade} anos) - ${email} - ${cidade}`;
    });
  }
}

const usuarios = [
  new Usuario("Jailson", "jailson@email.com", 22, "Sao Paulo"),
  new Usuario("Pedro", "pedro@email.com", 30, "Rio de Janeiro"),
  new Usuario("Rodriho", "rodrigo@email.com", 27, "Curitiba"),
];

const relatorio = new Relatorio();

console.log(relatorio.gerar(usuarios));
