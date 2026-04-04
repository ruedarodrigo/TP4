// 4- Escribe un programa para crear objetos ”producto”. Estos objetos, deben presentar las propiedades código, nombre y precio, además del método imprime datos, el cual escribe por pantalla los valores de sus propiedades.
// Crea tres objetos “producto” y guárdalas en un array.
// Por último, utilice el método imprime datos para mostrar por pantalla los valores de los tres objetos.

const pantalla = document.getElementById('pantalla')
const arrayProductos = []

for (let i = 0; i<=2 ; i++) {
    const codigo = Number(prompt(`Ingrese el codigo del producto nro ${i+1}`))
    const nombre = prompt(`Ingrese el nombre del producto nro ${i+1}`)
    const precio = Number(prompt(`Ingrese el precio del producto nro ${i+1}`))
    const producto = {
        codigo : codigo,
        nombre : nombre,
        precio : `$${precio}`,
        imprimeDatos: function(){
            pantalla.innerHTML += `<h3>Propiedades del objeto nro ${i+1}</h3>`
            pantalla.innerHTML += `
            <ul>
            <li><strong>Codigo:</strong> ${this.codigo}</li>
            <li><strong>Nombre:</strong> ${this.nombre}</li>
            <li><strong>Precio:</strong> ${this.precio}</li>
            </ul>`
        }
    }
    arrayProductos.push(producto)
}

