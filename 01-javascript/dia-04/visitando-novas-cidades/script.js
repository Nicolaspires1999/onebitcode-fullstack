// Exemplo original preparado com auxílio de IA; não é solução oficial.
let quantidade = 0
let lista = ""
let cidade = prompt("Digite uma cidade visitada ou deixe vazio para finalizar:")

while (cidade !== null && cidade.trim() !== "") {
  quantidade++
  lista += quantidade + ". " + cidade.trim() + "\n"
  cidade = prompt("Digite outra cidade ou deixe vazio para finalizar:")
}

if (quantidade === 0) {
  alert("Nenhuma cidade registrada.")
} else {
  alert("Total de cidades: " + quantidade + "\n\n" + lista)
}
