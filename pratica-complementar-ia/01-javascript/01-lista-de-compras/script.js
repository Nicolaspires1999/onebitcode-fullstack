// Exercício complementar criado com auxílio de IA — não é exercício oficial da OneBitCode.
const compras = []
while (true) {
  const opcao = prompt("1 - Adicionar\n2 - Remover último\n3 - Listar\n0 - Sair")
  if (opcao === null || opcao === "0") break
  if (opcao === "1") {
    const item = prompt("Nome do produto:")
    if (item !== null && item.trim() !== "") compras.push(item.trim())
  } else if (opcao === "2") {
    alert(compras.length ? "Removido: " + compras.pop() : "Lista vazia.")
  } else if (opcao === "3") {
    let lista = "Total: " + compras.length
    for (let i = 0; i < compras.length; i++) {
      lista += "\n" + (i + 1) + ". " + compras[i]
    }
    alert(lista)
  } else {
    alert("Opção inválida.")
  }
}
