let saldo = Number(prompt("Informe o saldo inicial:"));
let opcao;
do {
  opcao = prompt("Saldo: R$ " + saldo.toFixed(2) + "\n1. Adicionar dinheiro\n2. Remover dinheiro\n3. Sair");
  switch (opcao) {
    case "1":
    case "2": {
      const valor = Number(prompt("Informe o valor:"));
      if (!Number.isFinite(valor) || valor <= 0) alert("Valor inválido.");
      else if (opcao === "1") saldo += valor;
      else if (valor <= saldo) saldo -= valor;
      else alert("Saldo insuficiente.");
      break;
    }
    case "3": case null: alert("Programa encerrado."); break;
    default: alert("Opção inválida.");
  }
} while (opcao !== "3" && opcao !== null);
