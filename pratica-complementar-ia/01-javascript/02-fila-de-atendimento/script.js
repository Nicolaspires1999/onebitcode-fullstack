// Exercício complementar criado com auxílio de IA — não é exercício oficial da OneBitCode.
const fila = []
while (true) {
  const opcao = prompt("1 - Entrar na fila\n2 - Prioridade\n3 - Atender próximo\n4 - Cancelar posição\n5 - Listar\n0 - Sair")
  if (opcao === null || opcao === "0") break
  if (opcao === "1" || opcao === "2") {
    const nome = prompt("Nome:")
    if (nome === null || !nome.trim()) continue
    if (opcao === "1") fila.push(nome.trim())
    else fila.unshift(nome.trim())
  } else if (opcao === "3") {
    alert(fila.length ? "Atendido: " + fila.shift() : "Fila vazia.")
  } else if (opcao === "4") {
    const entrada = prompt("Posição para cancelar (começando em 1):")
    if (entrada === null) continue
    const posicao = Number(entrada)
    if (!Number.isInteger(posicao) || posicao < 1 || posicao > fila.length) {
      alert("Posição inválida.")
    } else {
      alert("Cancelado: " + fila.splice(posicao - 1, 1)[0])
    }
  } else if (opcao === "5") {
    let lista = "Total: " + fila.length
    for (let i = 0; i < fila.length; i++) lista += "\n" + (i + 1) + ". " + fila[i]
    alert(lista)
  } else alert("Opção inválida.")
}
