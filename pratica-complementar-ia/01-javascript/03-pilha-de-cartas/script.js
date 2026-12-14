// Prática complementar criada com auxílio de IA.
const cartas = []
while (true) {
  const opcao = prompt("Cartas na pilha: " + cartas.length + "\n1 - Empilhar\n2 - Retirar\n3 - Ver topo\n0 - Sair")
  if (opcao === null || opcao === "0") break
  if (opcao === "1") {
    const carta = prompt("Nome da carta:")
    if (carta !== null && carta.trim()) cartas.push(carta.trim())
  } else if (opcao === "2") {
    alert(cartas.length ? "Retirada: " + cartas.pop() : "Pilha vazia.")
  } else if (opcao === "3") {
    alert(cartas.length ? "Topo: " + cartas[cartas.length - 1] : "Pilha vazia.")
  } else {
    alert("Opção inválida.")
  }
}
