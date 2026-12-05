const entrada = prompt("Digite uma palavra:");
if (entrada !== null) {
  const palavra = entrada.trim().toLowerCase();
  let invertida = "";
  for (let i = palavra.length - 1; i >= 0; i--) {
    invertida += palavra[i];
  }
  if (palavra !== "" && palavra === invertida) {
    alert(palavra + " é um palíndromo!");
  } else {
    alert("Não é um palíndromo. Palavra invertida: " + invertida);
  }
}
