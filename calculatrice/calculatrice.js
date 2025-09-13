// Récupérer l'écran et tous les boutons
const screen = document.querySelector('.screen');
const buttons = document.querySelectorAll('.calc-button');

let currentInput = '';
let previousInput = '';
let operator = '';

// Mettre à jour l'écran
function updateScreen() {
    screen.textContent = currentInput || '0';
}

// Ajouter un chiffre ou un point
function appendNumber(number) {
    if (number === '.' && currentInput.includes('.')) return;
    currentInput += number;
    updateScreen();
}

// Choisir un opérateur
function chooseOperator(op) {
    if (currentInput === '') return;
    if (previousInput !== '') calculate();
    operator = op;
    previousInput = currentInput;
    currentInput = '';
}

// Calculer le résultat
function calculate() {
    const prev = parseFloat(previousInput);
    const curr = parseFloat(currentInput);
    if (isNaN(prev) || isNaN(curr)) return;

    let result;
    switch (operator) {
        case '+':
            result = prev + curr;
            break;
        case '-':
            result = prev - curr;
            break;
        case '*':
            result = prev * curr;
            break;
        case '/':
            if (curr === 0) {
                alert("Erreur : division par zéro");
                clearAll();
                return;
            }
            result = prev / curr;
            break;
        default:
            return;
    }

    currentInput = result.toString();
    operator = '';
    previousInput = '';
    updateScreen();
}

// Réinitialiser la calculatrice
function clearAll() {
    currentInput = '';
    previousInput = '';
    operator = '';
    updateScreen();
}

// Effacer le dernier chiffre
function deleteLast() {
    currentInput = currentInput.slice(0, -1);
    updateScreen();
}

// Écouter tous les boutons
buttons.forEach(button => {
    button.addEventListener('click', () => {
        const value = button.textContent.trim();

        if (value === 'C') {
            clearAll();
        } else if (value === '←') {
            deleteLast();
        } else if (value === '+') {
            chooseOperator('+');
        } else if (value === '−') {
            chooseOperator('-');
        } else if (value === '×') {
            chooseOperator('*');
        } else if (value === '÷') {
            chooseOperator('/');
        } else if (value === '=') {
            calculate();
        } else {
            // Chiffres et point
            appendNumber(value);
        }
    });
});
