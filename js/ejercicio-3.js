//3-Escribe un programa que permita crear objetos “rectángulos”, con las propiedades de alto y ancho, mas los métodos necesarios para modificar y mostrar sus propiedades, calcular el perímetro y el área

function crearRectangulo(alto, ancho) {
  const rectangulo = {
    alto: alto,
    ancho: ancho,
    modificarAlto: function (nuevoAlto) {
      this.alto = nuevoAlto;
    },
    modificarAncho: function (nuevoAncho) {
      this.ancho = nuevoAncho;
    },
    calcularPerimetro: function () {
      const perimetro = 2 * this.alto + 2 * this.ancho;
      return perimetro;
    },
    calcularArea: function () {
      const area = this.alto * this.ancho;
      return area;
    },
  };
  return rectangulo;
}

const alto = Number(prompt('Ingresa el alto del rectangulo'))
const ancho = Number(prompt('Ingresa el ancho del rectangulo'))

const rectangulo1 = crearRectangulo(alto, ancho)
console.log(rectangulo1)

console.log(rectangulo1.calcularPerimetro())