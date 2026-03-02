const prompt = require("prompt-sync")();

let cantidadUsuarios = parseInt(prompt("¿Cuántos usuarios harán devoluciones hoy? "));
let totalMultas = 0;

for (let i = 1; i <= cantidadUsuarios; i++) {
    let nombreUsuario = prompt(`Nombre del usuario ${i}: `);
    let cantidadLibros = parseInt(prompt("Cantidad de libros a devolver (máx 3): "));
    while (cantidadLibros > 3) {
        cantidadLibros = parseInt(prompt("Máximo 3 libros. Ingrese nuevamente: "));
    }

    let multaUsuario = 0;

    for (let j = 1; j <= cantidadLibros; j++) {
        let diasPrestamo = parseInt(prompt(`Libro ${j}: ¿Cuántos días tuvo el libro? `));
        let diasRetraso = diasPrestamo - 7;
        let multaLibro = 0;

        if (diasRetraso <= 0) {
            multaLibro = 0;
        } else if (diasRetraso <= 15) {
            multaLibro = diasRetraso * 1500;
        } else {
            multaLibro = (diasRetraso * 1500) + 10000;
        }

        multaUsuario += multaLibro;
        console.log(`Libro ${j}: Retraso ${diasRetraso > 0 ? diasRetraso : 0} días | Multa: $${multaLibro}`);
    }

    totalMultas += multaUsuario;
    let estadoUsuario = (multaUsuario === 0) ? "PUNTUAL" : "CON RETRASO";

    console.log(`Multa total usuario: $${multaUsuario} - ${estadoUsuario}`);
}

console.log("=== RESUMEN DEL DÍA ===");
console.log(`Total multas recaudadas: $${totalMultas}`);