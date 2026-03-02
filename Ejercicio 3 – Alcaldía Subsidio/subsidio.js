const prompt = require("prompt-sync")();

let cantidadPersonas = parseInt(prompt("¿Cuántas personas vas a registrar? "));
let salarioMinimo = 1300000;
let presupuestoTotal = 0;

for (let i = 1; i <= cantidadPersonas; i++) {
    let nombre = prompt(`Nombre de la persona ${i}: `);
    let edad = parseInt(prompt("Edad: "));
    let subsidio = 0;

    if (edad >= 60 && edad <= 80) {
        subsidio = salarioMinimo * 0.12;
    } else if (edad > 80) {
        subsidio = salarioMinimo * 0.15;
    }

    presupuestoTotal += subsidio;

    console.log(`--- ${nombre} --- Edad: ${edad} | Subsidio: $${subsidio}`);
}

console.log("=== INFORME ALCALDÍA ===");
console.log(`Total registrados: ${cantidadPersonas}`);
console.log(`Presupuesto total: $${presupuestoTotal}`);