// Crear un programa que identifique cuantos multiplos de 3 hay en un rango del 0 al 100 y que los imprima en consola
// for (let i = 0; i <= 100; i++) {
//     if (i % 3 == 0) {
//         console.log(i);
//     }}
import os from "os"
console.log(os)
function datosOS() {
    const memory01 = (os.freemem / 1024) //Devuelve la cantidad de memoria libre del sistema en bytes.
console.log(memory01 / 1024);

const memory02 = (os.arch()) //Devuelve la arquitectura del procesador.
console.log(memory02)

const memory1 = (os.cpus()) //Devuelve información detallada de cada núcleo del CPU
console.log(memory1)
const memory2 = (os.endianness()) //Devuelve el orden de bytes de la arquitectura del CPU (Solo muestra BE o LE)
console.log(memory2)
const memory3 = (os.getPriority()) //Devuelve la prioridad de proceso actual del programa Node.js. Sirve para saber qué tan priorizado está el proceso frente a otros.
console.log(memory3)
const memory4 = (os.homedir()) //Devuelve la ruta del directorio del usuario actual
console.log(memory4)
const memory5 = (os.hostname()) //Devuelve el nombre del dispositivo (nombre del equipo o del host)
console.log(memory5)
const memory6 = (os.loadavg()) //Devuelve un arreglo con los promedios de carga del sistema en los últimos 1, 5 y 15 minutos. En Windows siempre devuelve [0, 0, 0] (solo funciona en Unix/Linux/Mac).
console.log(memory6)
const memory7 = (os.networkInterfaces()) //Devuelve un objeto con la información de las interfaces de red: IPs locales, Direcciones MAC, Familia (IPv4, IPv6)
console.log(memory7)
const memory8 = (os.platform()) //Devuelve el sistema operativo sobre el que corre Node.js
console.log(memory8)
const memory9 = (os.release()) //Devuelve la versión del sistema operativo
console.log(memory9)
const memory10 = (os.setPriority()) //Permite establecer la prioridad de proceso del programa.
console.log(memory10)
const memory11 = (os.tmpdir()) //Devuelve la carpeta temporal del sistema
console.log(memory11)
const memory12 = (os.totalmem()) //Devuelve la memoria total del sistema (RAM) en bytes.
console.log(memory12)
const memory13 = (os.type()) //Devuelve el nombre del sistema operativo
console.log(memory13)
const memory14 = (os.userInfo()) //Devuelve información del usuario actual del sistema
console.log(memory14)
const memory15 = (os.uptime()) //Devuelve el tiempo en segundos que lleva encendido el sistema
console.log(memory15)
const memory16 = (os.version()) //Devuelve la versión del sistema operativo en formato legible (más detallado que os.release())
console.log(memory16)
const memory17 = (os.machine()) //Devuelve la arquitectura del hardware..
console.log(memory17)
}






