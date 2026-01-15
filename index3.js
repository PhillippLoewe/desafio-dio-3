class Heroi {
  constructor(nome, idade, tipo) {
    this.nome = nome;
    this.idade = idade;
    this.tipo = tipo;
  }

   atacar() {
    let ataque;

    // Definindo ataque de acordo com o tipo
    if (this.tipo === "mago") {
      ataque = "magia";
    } else if (this.tipo === "guerreiro") {
      ataque = "espada";
    } else if (this.tipo === "monge") {
      ataque = "artes marciais";
    } else if (this.tipo === "ninja") {
      ataque = "shuriken";
    } else {
      ataque = "ataque desconhecido";
    }

      console.log(`${this.tipo} atacou usando ${ataque}`);
  }
}


const heroi1 = new Heroi("Gandalf", 150, "mago");
heroi1.atacar();

const heroi2 = new Heroi("Aragorn", 87, "guerreiro");
heroi2.atacar();

const heroi3 = new Heroi("Lee", 30, "monge");
heroi3.atacar();

const heroi4 = new Heroi("Shadow", 25, "ninja");
heroi4.atacar();
