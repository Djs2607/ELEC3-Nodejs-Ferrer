// Name: Dan Justin C. Ferrer
// Section: IV-BSIT-B
// Activity: N2 - Modular Calculator
// Date: November 26, 2026

const path = require('path');

const operations = require(path.join(__dirname, 'operations'));
const formatter = require(path.join(__dirname, 'formatter'));


const operation = process.argv[2];
const num1 = Number(process.argv[3]);
const num2 = Number(process.argv[4]);

let result;
let symbol;

switch (operation) {
    case 'add':
        result = operations.add(num1, num2);
        symbol = '+';
        break;

    case 'subtract':
        result = operations.subtract(num1, num2);
        symbol = '-';
        break;

    case 'multiply':
        result = operations.multiply(num1, num2);
        symbol = '*';
        break;

    case 'divide':
        if (num2 === 0) {
            console.log('Error: Cannot divide by zero.');
            break;
        }
        result = operations.divide(num1, num2);
        symbol = '/';
        break;

    case 'average':
        result = operations.average(num1, num2);
        symbol = 'average';
        break;

    default:
        console.log('Error: Unknown operation.');
}

if (result !== undefined) {
    if (operation === 'average') {
        console.log(`Average of ${num1} and ${num2} = ${result}`);
    } else {
        console.log(formatter(symbol, num1, num2, result));
    }
}
