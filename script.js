let nombreTienda = "Drag Donut";
let dineroDisponible = 10000;
let total = 0;

console.log("Bienvenido a " + nombreTienda);




let productos = [
    "Dona de chocolate",
    "Dona de frutilla",
    "Dona de vainilla"
];

console.log("Productos disponibles:");
console.log(productos);




let dona = {
    nombre: "Dona de chocolate",
    precio: 1500,
    sabor: "Chocolate"
};

console.log(dona.nombre);
console.log(dona.precio);




if (dineroDisponible >= 1500) {
    console.log("Puedes comprar una dona.");
} else {
    console.log("No tienes suficiente dinero.");
}




function mostrarBienvenida() {
    alert("¡Bienvenido a Drag Donut!");
}



for (let i = 0; i < productos.length; i++) {
    console.log("Producto: " + productos[i]);
}



function comprar(nombre, precio) {

    if (dineroDisponible >= precio) {

        dineroDisponible -= precio;
        total += precio;

        let lista = document.getElementById("carrito");

        let elemento = document.createElement("li");

        elemento.textContent = nombre + " - $" + precio;

        lista.appendChild(elemento);

        document.getElementById("total").textContent =
            "Total: $" + total;

        document.getElementById("mensaje").textContent =
            "¡Gracias por tu compra!";

        console.log("Compraste: " + nombre);

    } else {

        alert("No tienes suficiente dinero.");

    }
}
