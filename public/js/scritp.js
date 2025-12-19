// console.log("cargado");

let producto_array = [
    {
        nombre: "cuaderno",
        precio: 2.00,
        categoria: "Utiles"
    }
    ,
    {
        nombre: "Lapiz",
        precio: 0.50,
        categoria: "Utiles"
    }
    ,
    {
        nombre: "mochila",
        precio: 15.00,
        categoria: "accesorios"
    }
];

var columna_nombre = document.getElementById("columna_nombre");
var columna_precio = document.getElementById("columna_precio");
var columna_categoria = document.getElementById("columna_categoria");
var btn_calcularTotal = document.getElementById("btn_calcularTotal");
var sumaTotal = 0;

function mostrarProductos() {

    producto_array.forEach()

}

function calcularTotal() {

    sumaTotal = producto_array[0].precio + producto_array[1].precio +producto_array[2].precio ;

    console.log(sumaTotal);
}

btn_calcularTotal.addEventListener('click', function (event) {
    calcularTotal();

})




calcularTotal();