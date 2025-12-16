let actividades = []; 

actividades.push(parseFloat(prompt("Ingresar la nota del Taller 1:")));
actividades.push(parseFloat(prompt("Ingresar la nota del Taller 2:")));
actividades.push(parseFloat(prompt("Ingresar la nota del Quiz:")));

let examen = parseFloat(prompt("Ingresar la  nota del Examen Parcial:"));

let promedioActividades = (actividades[0] + actividades[1] + actividades[2]) / 3;
let notaFinal = promedioActividades * 0.3 + examen * 0.7;

console.log("La nota final es de:", notaFinal);
document.writeln("La nota final es de:", notaFinal)