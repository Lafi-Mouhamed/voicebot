const quoteDiv = document.getElementById('quote');
const btn = document.getElementById('new-quote');

async function getQuote() {
  quoteDiv.textContent = 'Loading...';
  try {
    const response = await fetch('https://api.kanye.rest');
    const data = await response.json();
    quoteDiv.textContent = data.quote || 'No quote found.';
  } catch {
    quoteDiv.textContent = 'Failed to fetch a quote. Please try again.';
  }
}
btn.addEventListener('click', getQuote);
