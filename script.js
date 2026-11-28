const display = document.getElementById('display');

function appendNumber(number) {
    if (display.value === 'Error') {
        display.value = '';
    }
    display.value += number;
}

function appendOperator(operator) {
    if (display.value === '' || display.value === 'Error') return;

    const lastChar = display.value.slice(-1);
    if (['+', '-', '*', '/', '%'].includes(lastChar)) {
        display.value = display.value.slice(0, -1) + operator;
    } else {
        display.value += operator;
    }
}

function clearDisplay() {
    display.value = '';
}

function deleteLast() {
    if (display.value === 'Error') {
        display.value = '';
    } else {
        display.value = display.value.slice(0, -1);
    }
}

function calculate() {
    if (display.value === '') return;

    try {
       
        let expression = display.value.replace(/%/g, '/100');
        let result = Function('"use strict";return (' + expression + ')')();
        
        if (!isFinite(result)) {
            display.value = 'Error';
        } else {
            display.value = Number(result.toFixed(8));
        }
    } catch (error) {
        display.value = 'Error';
    }
}