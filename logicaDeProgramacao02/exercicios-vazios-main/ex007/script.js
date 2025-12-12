let valor1 = Number(prompt("Digite o valor 1:"));
let valor2 = Number(prompt("Digite o valor 2:"));
let valor3 = Number(prompt("Digite o valor 3:"));

let media = (valor1 + valor2 + valor3) / 3;

alert(`A média em Reais é: R$ ${media.toFixed(2).replace('.', ',')}`);