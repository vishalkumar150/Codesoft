
const display = document.getElementById('display');
const buttons = document.querySelectorAll('.btn');

let currentInput = '';

buttons.forEach(button => {
    button.addEventListener('click', () => {
        const value = button.textContent;

        if (button.classList.contains('clear')) {
            currentInput = '';
            display.value = '';
        } 
        else if (button.classList.contains('del')) {
            currentInput = currentInput.slice(0, -1);
            display.value = currentInput;
        } 
        else if (button.classList.contains('equal')) {
            try {
                currentInput = eval(currentInput).toString();
                display.value = currentInput;
            } catch (error) {
                display.value = 'Error';
                currentInput = '';
            }
        } 
        else {
            currentInput += value;
            display.value = currentInput;
        }
    });
});
