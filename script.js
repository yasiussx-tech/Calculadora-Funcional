// Seleciona o visor
const display = document.getElementById('display');

// Funçãõ que adiciona o número ou operador no visor
function adicionar(valor) {
    display.value += valor;
}

// Função que limpa o visor
function limpar() {
    display.value = '';
}

// Função que calcula o resultado final 
function calcular() {
    try {
        // Pegamos o valor atual do visor 
        let expressao = display.value;
        // Calculamos o resultado usando a função 'eval' e exibimos no visor
        let resultado = eval(expressao);
        
        // Verificamos se a expressão é um número válido
        if (resultado === undefined) {
            display.value = '';
        } else {
            display.value = resultado;
        }
    } catch (error) {
        display.value = 'Erro';
    }
}