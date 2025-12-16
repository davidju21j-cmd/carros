let numeros = [];

for (let i = 0; i < 20; i++) {
  let num = parseInt(prompt(`Ingrese los número ${i + 1}:`));
  numeros.push(num);
}

console.log("Los números menores o iguales a 25:");
document.writeln("<h3>Los números menores o iguales a 25:</h3>");

numeros.forEach((n) => {
  if (n <= 25) {
    console.log(n);
    document.writeln(n + "<br>");
  }
});

