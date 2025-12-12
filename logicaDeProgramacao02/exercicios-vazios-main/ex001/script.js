let valor = Number(prompt("Digite um valor numérico:"));

alert(`O valor formatado é: R$ ${valor.toFixed(2).replace('.', ',')}`);