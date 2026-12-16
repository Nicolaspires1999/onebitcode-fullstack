// Exercício complementar criado com auxílio de IA.
const livros = []
while (true) {
  const opcao = prompt("1 - Cadastrar\n2 - Listar\n3 - Marcar como lido\n0 - Sair")
  if (opcao === null || opcao === "0") break
  if (opcao === "1") {
    const titulo = prompt("Título:")
    if (titulo === null) continue
    const autor = prompt("Autor:")
    if (autor === null) continue
    if (!titulo.trim() || !autor.trim()) {
      alert("Dados inválidos.")
      continue
    }
    livros.push({ titulo: titulo.trim(), autor: autor.trim(), lido: false })
    alert("Livro cadastrado.")
  } else if (opcao === "2") {
    let lista = ""
    for (let i = 0; i < livros.length; i++) {
      const livro = livros[i]
      lista += (i + 1) + " - " + livro.titulo + " / " + livro.autor +
        " - " + (livro.lido ? "Lido" : "Pendente") + "\n"
    }
    alert(lista || "Nenhum livro cadastrado.")
  } else if (opcao === "3") {
    const entrada = prompt("Número do livro (consulte a lista):")
    if (entrada === null) continue
    const indice = Number(entrada) - 1
    if (!entrada.trim() || !Number.isInteger(indice) || indice < 0 || indice >= livros.length) {
      alert("Livro inválido.")
      continue
    }
    livros[indice].lido = true
    alert("Leitura registrada.")
  } else alert("Opção inválida.")
}
