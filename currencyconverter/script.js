const amountInput = document.getElementById('amount');
const fromCurrency = document.getElementById('fromCurrency');
const toCurrency = document.getElementById('toCurrency');
const convertBtn = document.getElementById('convertBtn');
const resultDiv = document.getElementById('result');
const errorDiv = document.getElementById('error');
async function convert() {
  const amount = parseFloat(amountInput.value);
  const from = fromCurrency.value;
  const to = toCurrency.value;
  resultDiv.textContent = '';
  errorDiv.textContent = '';
  if (isNaN(amount) || amount <= 0) {
    errorDiv.textContent = 'Please enter a valid amount greater than zero.';
    return;
  }
  if (from === to) {
    errorDiv.textContent = 'Please choose two different currencies.';
    return;
  }
  const url = `https://open.er-api.com/v6/latest/${from}`;
  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error('Network response was not ok');
    const data = await res.json();
    if (!data.rates || !data.rates[to]) {
      errorDiv.textContent = 'Currency not supported.';
      return;
    }
    const rate = data.rates[to];
    const converted = (amount * rate).toFixed(4);
    resultDiv.textContent = `${amount} ${from} = ${converted} ${to}`;
  } catch (err) {
    errorDiv.textContent = 'Could not get conversion. Try again later.';
  }
}
convertBtn.addEventListener('click', convert);
