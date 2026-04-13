import * as readline from 'readline';


const rl =readline.createInterface({
    input: process.stdin,
    output: process.stdout
});


const pregunta = (texto: string): Promise<string> => 
    new Promise((resolve) => rl.question(texto, resolve));

async function ejecutarBurgerPalace(): Promise<void> {
  
    let totalCuenta: number = 0;
    let totalCombos: number = 0;
    let contadorCombo1: number = 0;
    let contadorCombo2: number = 0;
    let contadorCombo3: number = 0;
    let opcion: number = 0;

    while (opcion !== 4) {
        console.log("\n--- MENU BURGER PALACE ---");
        console.log("1. Combo 1 - Clásica ($15.000)");
        console.log("2. Combo 2 - Doble Poder ($22.000)");
        console.log("3. Combo 3 - Mega Fest ($35.000)");
        console.log("4. Finalizar pedido");
        
        const respuestaOpcion = await pregunta("Seleccione una opción: ");
        opcion = parseInt(respuestaOpcion);

        if (opcion >= 1 && opcion <= 3) {
            const respuestaCantidad = await pregunta("Cantidad de combos: ");
            let cantidad: number = parseInt(respuestaCantidad);
            
            
            if (isNaN(cantidad) || cantidad < 0) {
                console.log("Cantidad no válida. Se registrará como 0.");
                cantidad = 0;
            }

            let precioCombo: number = 0;

           
            switch (opcion) {
                case 1:
                    precioCombo = 15000;
                    contadorCombo1 += cantidad;
                    break;
                case 2:
                    precioCombo = 22000;
                    contadorCombo2 += cantidad;
                    break;
                case 3:
                    precioCombo = 35000;
                    contadorCombo3 += cantidad;
                    break;
            }

            let subtotal: number = precioCombo * cantidad;
            totalCuenta += subtotal;
            totalCombos += cantidad;

            console.log(`Subtotal por este combo: $${subtotal.toLocaleString()}`);
            console.log(`Total acumulado: $${totalCuenta.toLocaleString()}`);

        } else if (opcion === 4) {
            console.log("\nGenerando factura final...");
        } else {
            console.log("Opción no válida, intente de nuevo.");
        }
    }

    console.log("\n" + "=".repeat(26));
    console.log("=== RESUMEN DE PEDIDO ===");
    console.log(`Total combos pedidos: ${totalCombos}`);
    console.log(`Desglose:`);
    console.log(`- Combos Clásicos: ${contadorCombo1}`);
    console.log(`- Combos Doble Poder: ${contadorCombo2}`);
    console.log(`- Combos Mega Fest: ${contadorCombo3}`);
    console.log(`TOTAL A PAGAR: $${totalCuenta.toLocaleString()}`);
    console.log("=".repeat(26) + "\n");

    rl.close();
}


ejecutarBurgerPalace();