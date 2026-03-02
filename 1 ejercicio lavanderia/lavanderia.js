const prompt = require("prompt-sync")();

let cantidadClientes = parseInt(prompt("¿Cuántos clientes vas a registrar hoy? "));
let costoPorHora = 5000;
let acumuladorIngresos = 0;
let contadorDescuentos = 0;

for (let i = 1; i <= cantidadClientes; i++) {
    let nombreCliente = prompt(`Nombre del cliente ${i}: `);
    let horasAlquiler = parseInt(prompt("¿Cuántas horas desea alquilar la lavadora? "));

    let costoTotal = horasAlquiler * costoPorHora;
    let descuento = (horasAlquiler > 12) ? costoTotal * 0.30 : 0;
    let totalPagar = costoTotal - descuento;

    if (horasAlquiler > 12) contadorDescuentos++;
    acumuladorIngresos += totalPagar;

    let mensajeDescuento = (horasAlquiler > 12) ? "CON DESCUENTO" : "SIN DESCUENTO";

    console.log(`--- CLIENTE ${i}: ${nombreCliente} ---`);
    console.log(`Horas alquiladas: ${horasAlquiler}`);
    console.log(`Subtotal: $${costoTotal}`);
    console.log(`Descuento: $${descuento} - ${mensajeDescuento}`);
    console.log(`Total a pagar: $${totalPagar}`);
    console.log("-----------------------------------");
}

console.log("=== RESUMEN DEL DÍA ===");
console.log(`Clientes atendidos: ${cantidadClientes}`);
console.log(`Ingreso total: $${acumuladorIngresos}`);
console.log(`Clientes con descuento: ${contadorDescuentos}`);