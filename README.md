Taller 5: Logica de Programacion con TypeScript
Este repositorio contiene una serie de ejercicios practicos desarrollados originalmente en JavaScript y migrados a TypeScript para aprovechar las ventajas del tipado estatico y mejorar la estructura del codigo.

Requisitos previos
Para ejecutar este proyecto, es necesario contar con:

Node.js (Version LTS recomendada)

npm (Gestor de paquetes de Node)

Instalacion y Configuracion
Clonar el repositorio:
git clone https://github.com/migcarodev/Typescript.git

Acceder al directorio del proyecto:
cd Typescript

Instalar las dependencias de desarrollo (Tipos de Node.js):
npm install --save-dev @types/node

Instrucciones de ejecucion
Para ejecutar los archivos de TypeScript directamente sin necesidad de generar archivos JavaScript intermedios, se utiliza el motor ts-node.

Comandos de ejecucion por ejercicio:

Gestion de Alcaldia (Subsidios):
npx ts-node alcaldia.ts

Sistema de Biblioteca (Multas):
npx ts-node biblioteca.ts

Burger Palace (Pedidos):
npx ts-node burgerPalace.ts

Registro de Lavanderia:
npx ts-node lavanderia.ts

Tecnologias y conceptos aplicados
TypeScript: Implementacion de interfaces para el modelado de datos.

Tipado Estatico: Declaracion explicita de tipos en variables y funciones para prevenir errores en tiempo de ejecucion.

Programacion Asincrona: Uso de promesas y estructuras Async/Await para la gestion de entradas por consola.

Node.js Readline: Utilizacion de la interfaz nativa para la interaccion con el usuario a traves de la terminal.
