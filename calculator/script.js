const display = document.getElementById('display');
const buttons = document.querySelectorAll('#buttons button');
const clearBtn = document.getElementById('clear');
buttons.forEach(button => {
  button.onclick = () => {
    if (button.textContent === '=') {
      try {
        display.value = eval(display.value) || '';
      } catch {
        display.value = '';
      }
    } else {
      display.value += button.textContent;
    }
  };
});
clearBtn.onclick = () => display.value = '';
