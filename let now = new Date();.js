let now = new Date();

alert( now ); // muestra en pantalla la fecha y la hora actuales

console.log("Fecha y hora actuales: " + now);
console.log("Año: " + now.getFullYear());
console.log("Mes: " + (now.getMonth() + 1)); // Los meses van de 0 a 11
console.log("Día: " + now.getDate());
console.log("Hora: " + now.getHours());

console.log("Minutos: " + now.getMinutes());
console.log("Segundos: " + now.getSeconds());
console.log("Milisegundos: " + now.getMilliseconds());
console.log("Día de la semana: " + now.getDay()); // 0 es domingo, 1 es lunes, etc.
console.log("Timestamp (ms desde 1970): " + now.getTime());
console.log("Zona horaria: " + now.getTimezoneOffset() + " minutos desde UTC");
console.log("Fecha en formato local: " + now.toLocaleString());
console.log("Fecha en formato ISO: " + now.toISOString());
console.log("Fecha en formato UTC: " + now.toUTCString());
console.log("Fecha en formato cadena: " + now.toString());
console.log("Fecha en formato fecha corta: " + now.toDateString());
console.log("Hora en formato hora corta: " + now.toTimeString());
console.log("Hora en formato local: " + now.toLocaleTimeString());

