let preciosDolares = [];
let tasaCambio = 5000;

for (let i = 0; i < 5; i++) {
  let precio = parseFloat(prompt(`Ingresar el precio de cada camisa ${i + 1} en dólares:`));
  preciosDolares.push(precio);
}

let totalDolares = preciosDolares.reduce((suma, precio) => suma + precio, 0);
let totalPesos = totalDolares * tasaCambio;

console.log("El total en pesos es :", totalPesos);
document.writeln("El total en pesos es :", totalPesos);
