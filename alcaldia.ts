import * as readline from 'readline';


interface Persona {
    nombre: string;
    edad: number;
    subsidio: number;
    categoria: string;
}

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});


const SALARIO_MINIMO: number = 1300000;
let presupuestoTotal: number = 0;
let contBeneficiarios60_80: number = 0;
let contBeneficiariosMayor80: number = 0;
let contNoAplica: number = 0;
let contador: number = 0;
let totalRegistros: number = 0;

rl.question("¿Cuántas personas va a registrar? ", (respuesta: string) => {
    totalRegistros = parseInt(respuesta);
    if (isNaN(totalRegistros) || totalRegistros <= 0) {
        console.log("Por favor, ingrese un número válido.");
        rl.close();
    } else {
        pedirDatos();
    }
});

function pedirDatos(): void {
    if (contador < totalRegistros) {
        contador++;
        console.log(`\n--- PERSONA ${contador} ---`);
        
        rl.question("Nombre: ", (nombre: string) => {
            rl.question("Edad: ", (edadStr: string) => {
                const edad: number = parseInt(edadStr);
                let porcentaje: number = 0;
                let subsidio: number = 0;

                if (edad >= 60 && edad <= 80) {
                    porcentaje = 0.12;
                    subsidio = SALARIO_MINIMO * porcentaje;
                    contBeneficiarios60_80++;
                } else if (edad > 80) {
                    porcentaje = 0.15;
                    subsidio = SALARIO_MINIMO * porcentaje;
                    contBeneficiariosMayor80++;
                } else {
                    contNoAplica++;
                }

                const categoria: string = (edad > 80) ? "Adulto Mayor Senior" : (edad >= 60) ? "Adulto Mayor" : "No aplica";
                presupuestoTotal += subsidio;

                console.log(`Categoría: ${categoria}`);
                if (subsidio > 0) {
                    console.log(`Subsidio asignado: $${subsidio.toLocaleString()}`);
                }

                pedirDatos(); 
            });
        });
    } else {
        rl.close();
        mostrarResumen();
    }
}

function mostrarResumen(): void {
    console.log("\n" + "=".repeat(30));
    console.log("=== INFORME ALCALDÍA DE ARMENIA ===");
    console.log(`Total registrados: ${totalRegistros}`);
    console.log(`Beneficiarios (60-80 años): ${contBeneficiarios60_80}`);
    console.log(`Beneficiarios (>80 años): ${contBeneficiariosMayor80}`);
    console.log(`No aplican: ${contNoAplica}`);
    console.log(`PRESUPUESTO TOTAL: $${presupuestoTotal.toLocaleString()}`);
    console.log("=".repeat(30));
}