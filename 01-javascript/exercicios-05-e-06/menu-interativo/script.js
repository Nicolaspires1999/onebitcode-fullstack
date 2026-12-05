let opcao;
do {
  opcao = prompt("1. Opção 1\n2. Opção 2\n3. Opção 3\n4. Opção 4\n5. Encerrar");
  switch (opcao) {
    case "1": case "2": case "3": case "4":
      alert("Você escolheu a opção " + opcao);
      break;
    case "5": case null:
      alert("Programa encerrado.");
      break;
    default: alert("Opção inválida.");
  }
} while (opcao !== "5" && opcao !== null);
