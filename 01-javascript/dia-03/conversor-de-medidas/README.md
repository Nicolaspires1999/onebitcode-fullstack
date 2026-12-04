# Dia 03 — Conversor de Medidas

Exercício 3 do módulo **JavaScript I**, da trilha Full Stack JavaScript da OneBitCode.

## Objetivo

Receber um valor em metros e converter para uma das seis unidades escolhidas pelo usuário:

| Opção | Unidade | Operação |
| --- | --- | --- |
| 1 | Milímetros (mm) | metros × 1000 |
| 2 | Centímetros (cm) | metros × 100 |
| 3 | Decímetros (dm) | metros × 10 |
| 4 | Decâmetros (dam) | metros ÷ 10 |
| 5 | Hectômetros (hm) | metros ÷ 100 |
| 6 | Quilômetros (km) | metros ÷ 1000 |

## Como executar

Abra o arquivo `index.html` em um navegador. O JavaScript usa `prompt()` para perguntar a medida e a unidade, e `alert()` para mostrar o resultado.

## Conceitos praticados

- Variáveis com `const`
- Conversão de texto em número com `parseFloat()`
- Entrada e saída de dados com `prompt()` e `alert()`
- Estrutura de seleção `switch / case`
- Operadores aritméticos e `break`

## Origem e correção

O HTML e o JavaScript foram fornecidos pelo estudante. Foi corrigida a sintaxe da chamada `prompt()` na variável `unidade`, além da formatação e da indicação de idioma no HTML. Não se trata de uma transcrição da solução oficial da OneBitCode.

## Desafio extra para praticar

Acrescente uma validação para impedir conversões quando o usuário digitar uma medida inválida. Experimente `Number.isNaN(medida)`.
