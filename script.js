const input = document.querySelector('#display');

function appendValue(value) {
  input.value += value;
}

function clearAll() {
  input.value = '';
}

function deleteLast() {
  input.value = input.value.slice(0, -1);
}

function calculate() {
  try {
    let expression = input.value
      .replace(/x/g, '*')
      .replace(/÷/g, '/')
      .replace(/,/g, '.');

    // Tangani logika persen
    // Contoh: 20 + 100% → 20 + (20 * 100 / 100)
    expression = expression.replace(/(\d+(\.\d+)?)([+\-*/])(\d+(\.\d+)?)%/g, (match, a, _, op, b) => {
      return `${a}${op}(${a}*${b}/100)`;
    });

    // Kalau cuma "50%" saja → 0.5
    expression = expression.replace(/(\d+(\.\d+)?)%/g, '($1/100)');

    const result = eval(expression);
    input.value = parseFloat(result.toFixed(6)).toString();
  } catch (error) {
    input.value = 'Error';
  }
}
