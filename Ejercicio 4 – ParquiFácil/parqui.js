const prompt = require("prompt-sync")();

let opcionMenu = 1;
let ingresoTotal = 0, sumaHoras = 0, totalVehiculos = 0;

while (opcionMenu !== 2) {
    console.log("1. Registrar vehículo");
    console.log("2. Cerrar jornada");
    opcionMenu = parseInt(prompt("Seleccione opción: "));

    if (opcionMenu === 1) {
        let tipoVehiculo = parseInt(prompt("Tipo (1=Moto, 2=Carro, 3=Camioneta): "));
        let horas = parseInt(prompt("Horas de permanencia: "));
        let tarifa = (tipoVehiculo === 1) ? 2000 : (tipoVehiculo === 2) ? 4000 : 6000;
        let costoTotal = tarifa * horas;
        let descuento = (horas > 8) ? costoTotal * 0.20 : 0;
        let totalPagar = costoTotal - descuento;

        ingresoTotal += totalPagar;
        sumaHoras += horas;
        totalVehiculos++;

        console.log(`Total a pagar: $${totalPagar}`);
    }
}

console.log("=== CIERRE DE JORNADA ===");
console.log(`Total vehículos: ${totalVehiculos}`);
console.log(`Ingreso total: $${ingresoTotal}`);
console.log(`Promedio horas: ${(sumaHoras / totalVehiculos).toFixed(2)}`);
