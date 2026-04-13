import * as readline from 'readline';


interface InfoLibro {
    multa: number;
    retraso: number;
    estado: "CON RETRASO" | "PUNTUAL";
}

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

let totalLibrosDevueltos: number = 0;
let totalLibrosConRetraso: number = 0;
let totalLibrosPuntuales: number = 0;
let multasRecaudadasTotales: number = 0;


function pregunta(texto: string): Promise<string> {
    return new Promise(resolve => rl.question(texto, resolve));
}

async function ejecutarBiblioteca(): Promise<void> {
    const respUsuarios = await pregunta("¿Cuántos usuarios van a realizar devoluciones hoy? ");
    let cantidadUsuarios: number = parseInt(respUsuarios);

    for (let u: number = 1; u <= cantidadUsuarios; u++) {
        console.log(`\n--- USUARIO ${u} ---`);
        let nombreUsuario: string = await pregunta("Nombre del usuario: ");
        
        const respLibros = await pregunta("Cantidad de libros a devolver (máx 3): ");
        let cantidadLibros: number = parseInt(respLibros);
        
        
        while (cantidadLibros > 3 || cantidadLibros < 0 || isNaN(cantidadLibros)) {
            const reintento = await pregunta("Cantidad inválida. Ingrese un número entre 0 y 3: ");
            cantidadLibros = parseInt(reintento);
        }

        let multaUsuarioTotal: number = 0;

        for (let l: number = 1; l <= cantidadLibros; l++) {
            const respDias = await pregunta(`Días de préstamo del libro ${l}: `);
            let diasPrestamo: number = parseInt(respDias);
            
            let diasRetraso: number = 0;
            let multaLibro: number = 0;
            
            
            if (diasPrestamo > 7) {
                diasRetraso = diasPrestamo - 7;
                multaLibro = diasRetraso * 1500;
                
                
                if (diasRetraso > 15) {
                    multaLibro += 10000;
                }
                totalLibrosConRetraso++;
            } else {
                totalLibrosPuntuales++;
            }

            multaUsuarioTotal += multaLibro;
            totalLibrosDevueltos++;
            
            const estadoLibro: string = (diasRetraso > 0) ? "CON RETRASO" : "PUNTUAL";
            console.log(`Libro ${l}: ${diasRetraso} días de retraso - Multa: $${multaLibro.toLocaleString()} (${estadoLibro})`);
        }
        
        console.log(`Total multa para ${nombreUsuario}: $${multaUsuarioTotal.toLocaleString()}`);
        multasRecaudadasTotales += multaUsuarioTotal;
    }

    mostrarInforme(cantidadUsuarios);
    rl.close();
}


function mostrarInforme(usuarios: number): void {
    console.log("\n" + "=".repeat(35));
    console.log("=== RESUMEN BIBLIOTECH ===");
    console.log(`Usuarios atendidos: ${usuarios}`);
    console.log(`Total libros devueltos: ${totalLibrosDevueltos}`);
    console.log(`Libros puntuales: ${totalLibrosPuntuales}`);
    console.log(`Libros con retraso: ${totalLibrosConRetraso}`);
    console.log(`MULTAS RECAUDADAS: $${multasRecaudadasTotales.toLocaleString()}`);
    console.log("=".repeat(35));
}


ejecutarBiblioteca();