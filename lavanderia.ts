import * as readline from 'readline';

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});


const pregunta = (texto: string): Promise<string> => 
    new Promise((resolve) => rl.question(texto, resolve));

async function ejecutarLavanderia(): Promise<void> {
    const cantRespuesta = await pregunta("¿Cuántos clientes va a registrar en el día? ");
    const cantidadClientes: number = parseInt(cantRespuesta);
    
   
    if (isNaN(cantidadClientes)) {
        console.log("Cantidad inválida. Por favor, reinicie el programa.");
        rl.close();
        return;
    }

    let acumuladorIngresos: number = 0;
    let contadorDescuentos: number = 0;

    for (let i: number = 1; i <= cantidadClientes; i++) {
        console.log(`\n--- Registro Cliente #${i} ---`);

        const nombreCliente: string = await pregunta("Ingrese el nombre del cliente: ");
        const horasRespuesta: string = await pregunta(`¿Cuántas horas alquiló ${nombreCliente}? `);
        const horasAlquiler: number = parseInt(horasRespuesta);
        
        const COSTO_POR_HORA: number = 5000;
        const costoTotal: number = horasAlquiler * COSTO_POR_HORA;
        let descuento: number = 0;

        
        if (horasAlquiler > 12) {
            descuento = costoTotal * 0.30;
            contadorDescuentos++;
        }

        const totalPagar: number = costoTotal - descuento;
        const mensajeDescuento: string = (horasAlquiler > 12) ? "CON DESCUENTO" : "SIN DESCUENTO";

       
        console.log(`Cliente: ${nombreCliente}`);
        console.log(`Horas alquiladas: ${horasAlquiler}`);
        console.log(`Subtotal: $${costoTotal.toLocaleString()}`);
        console.log(`Descuento (30%): $${descuento.toLocaleString()}`);
        console.log(`${mensajeDescuento} - Total a pagar: $${totalPagar.toLocaleString()}`);

        acumuladorIngresos += totalPagar;
    }

    console.log("\n" + "=".repeat(26));
    console.log("=== RESUMEN DEL DÍA ===");
    console.log(`Clientes atendidos: ${cantidadClientes}`);
    console.log(`Ingreso total del día: $${acumuladorIngresos.toLocaleString()}`);
    console.log(`Clientes con descuento: ${contadorDescuentos}`);
    console.log("=".repeat(26) + "\n");

    rl.close();
}

ejecutarLavanderia();