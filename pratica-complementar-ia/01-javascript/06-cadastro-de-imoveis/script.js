// Prática complementar criada com auxílio de IA.
const imoveis = []
while (true) {
  const opcao = prompt("1 - Cadastrar imóvel\n2 - Listar imóveis\n3 - Consultar disponíveis\n0 - Sair")
  if (opcao === null || opcao === "0") break
  if (opcao === "1") {
    const bairro = prompt("Bairro:")
    if (bairro === null) continue
    const entrada = prompt("Área em m² (ex.: 75):")
    if (entrada === null) continue
    const area = Number(entrada.replace(",", "."))
    if (!bairro.trim() || !entrada.trim() || !Number.isFinite(area) || area <= 0) {
      alert("Dados inválidos.")
      continue
    }
    const disponivel = confirm("O imóvel está disponível?")
    imoveis.push({ bairro: bairro.trim(), area, disponivel })
    alert("Imóvel cadastrado.")
  } else if (opcao === "2" || opcao === "3") {
    let lista = ""
    for (let i = 0; i < imoveis.length; i++) {
      const imovel = imoveis[i]
      if (opcao === "3" && !imovel.disponivel) continue
      lista += imovel.bairro + " - " + imovel.area + " m² - " +
        (imovel.disponivel ? "Disponível" : "Indisponível") + "\n"
    }
    alert(lista || "Nenhum imóvel encontrado.")
  } else alert("Opção inválida.")
}
