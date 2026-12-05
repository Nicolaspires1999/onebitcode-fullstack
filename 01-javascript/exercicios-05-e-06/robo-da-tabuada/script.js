const numero = Number(prompt("Digite um número:"));
let resultado = "";
for (let i = 1; i <= 20; i++) {
  resultado += numero + " x " + i + " = " + (numero * i) + "\n";
}
alert(resultado);
