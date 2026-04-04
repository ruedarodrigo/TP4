//1- Crea un objeto llamado auto que tenga algunas características como el color, marca, modelo y si está encendido o apagado. Crea los métodos necesarios para permitir encender y apagar el auto.

// Output:
// objeto.encender(); auto encendido
// objeto.apadar(); El auto se apagó

const auto = {
    marca : "Nissan",
    color : "Negro",
    modelo: "2025",
    estado: "apagado",
    encender : function(){
        this.estado = "encendido"
        console.log('auto encendido')
    },
    apagar : function(){
        this.estado = "apagado"
        console.log('El auto se apago')
    }
}


auto.encender()
console.log(auto.estado)
auto.apagar()
console.log(auto.estado)