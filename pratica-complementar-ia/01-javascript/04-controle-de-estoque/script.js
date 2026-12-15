// Exercício complementar criado com auxílio de IA.
const estoque = [["Cabo", 5], ["Conector", 2]]
while (true) {
  const opcao = prompt("1 - Listar\n2 - Cadastrar\n3 - Atualizar quantidade\n0 - Sair")
  if (opcao === null || opcao === "0") break
  if (opcao === "1") {
    let lista = ""
    for (let i = 0; i < estoque.length; i++) {
      lista += (i + 1) + " - " + estoque[i][0] + ": " + estoque[i][1] + "\n"
    }
    alert(lista || "Estoque vazio.")
  } else if (opcao === "2" || opcao === "3") {
    let nome = ""
    let indice = -1
    if (opcao === "2") {
      const entrada = prompt("Nome do produto:")
      if (entrada === null) continue
      nome = entrada.trim()
      if (!nome) { alert("Nome inválido."); continue }
    } else {
      const entrada = prompt("Número do produto (consulte a lista):")
      if (entrada === null) continue
      indice = Number(entrada) - 1
      if (!entrada.trim() || !Number.isInteger(indice) || indice < 0 || indice >= estoque.length) {
        alert("Produto inválido."); continue
      }
    }
    const entrada = prompt("Quantidade total:")
    if (entrada === null) continue
    const quantidade = Number(entrada)
    if (!entrada.trim() || !Number.isSafeInteger(quantidade) || quantidade < 0) {
      alert("Quantidade inválida."); continue
    }
    if (opcao === "2") estoque.push([nome, quantidade])
    else estoque[indice][1] = quantidade
    alert("Estoque atualizado.")
  } else alert("Opção inválida.")
}
