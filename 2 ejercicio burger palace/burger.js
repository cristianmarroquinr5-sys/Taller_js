const prompt = require("prompt-sync")();

let opcion, totalCuenta = 0;
let contadorCombo1 = 0, contadorCombo2 = 0, contadorCombo3 = 0;

do {
    console.log("====== BURGER PALACE ======");
    console.log("1. Clásica - $15.000");
    console.log("2. Doble Poder - $22.000");
    console.log("3. Mega Fest - $35.000");
    console.log("4. Finalizar pedido");

    opcion = parseInt(prompt("Seleccione combo: "));

    if (opcion >= 1 && opcion <= 3) {
        let cantidad = parseInt(prompt("Cantidad: "));
        let precio = (opcion === 1) ? 15000 : (opcion === 2) ? 22000 : 35000;
        let subtotal = precio * cantidad;
        totalCuenta += subtotal;

        if (opcion === 1) contadorCombo1 += cantidad;
        else if (opcion === 2) contadorCombo2 += cantidad;
        else contadorCombo3 += cantidad;

        console.log(`Subtotal: $${subtotal} | Total acumulado: $${totalCuenta}`);
    } else if (opcion !== 4) {
        console.log("Opción no válida");
    }
} while (opcion !== 4);

console.log("=== CUENTA FINAL ===");
console.log(`Combos Clásica: ${contadorCombo1}`);
console.log(`Combos Doble Poder: ${contadorCombo2}`);
console.log(`Combos Mega Fest: ${contadorCombo3}`);
console.log(`TOTAL A PAGAR: $${totalCuenta}`);
