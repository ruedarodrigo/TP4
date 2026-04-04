//2-Escribe un programa que cree un objeto "cuenta" con las siguientes propiedades:
// Una propiedad titular con el valor "Alex".
// Una propiedad saldo, teniendo como valor inicial 0.
// Un método ingresar() que permita añadir dinero a la cuenta, pasando la cantidad como parámetro
// Un método extraer() que permita retirar la cantidad pasada como parámetro.
// Un método informar() que retorne la información del estado de la cuenta.

const cuenta = {
  titular: "Alex",
  saldo: 0,
  ingresar: function (cantidad) {
    this.saldo = this.saldo + cantidad;
    alert(`Ingresaste $${cantidad}.Tu saldo actual es: $${this.saldo} `);
  },
  extraer: function (cantidad) {
    if (this.saldo >= cantidad) {
      this.saldo = this.saldo - cantidad;
      alert(`Retiraste $${cantidad}.Tu saldo actual es: $${this.saldo} `);
    } else {
      alert("Saldo insuficiente");
    }
  },
  informar: function () {
    console.log("Tu saldo actual es: ", this.saldo);
    alert(`Tu saldo actual es: $${this.saldo}`);
  },
};

do {
  const opcion = prompt(
    "Ingresa una opcion: 1-Ingresar dinero, 2-Retirar dinero, 3-Consultar saldo",
  );
  console.log(opcion);

  switch (opcion) {
    case "1":
    case "Depositar":
      const deposito = parseInt(
        prompt("Ingresa la cantidad que queres depositar"),
      );
      cuenta.ingresar(deposito);
      break;
    case "2":
    case "Extraer":
      const extraccion = parseInt(
        prompt("Ingresa la cantidad que queres extraer"),
      );
      cuenta.extraer(extraccion);
      break;
    case "3":
    case "Saldo":
      cuenta.informar();
      break;
    case null:
        break;
    default:
      alert("Ingresaste una opcion erronea");
  }
} while (confirm("¿Quiere realizar otra operación?"));
