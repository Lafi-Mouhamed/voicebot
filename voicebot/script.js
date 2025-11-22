const userInputEl = document.getElementById('userInput');
const askBtn = document.getElementById('askBtn');
const responseEl = document.getElementById('response');
const faq = [
  { keyword: 'price', answer: 'You can find prices on the Offers page.' },
  { keyword: 'contact', answer: 'You can contact us through the Contact page.' },
  { keyword: 'ali', answer: 'Ali behi' },
  { keyword: 'nassim', answer: 'Nassim karini enterpreniarat' },
  { keyword: 'jihed', answer: 'Jihed ya kalb' },
  { keyword: 'sonia', answer: 'You are the best teacher!' }
];
function speak(text) {
  if (!window.speechSynthesis) {
    alert('Speech synthesis not supported on this browser.');
    return;
  }
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = 'en-US';
  window.speechSynthesis.speak(utterance);
}
function ask() {
  const input = userInputEl.value.trim().toLowerCase();
  if (!input) return;

  let reply = 'Sorry, I did not understand. Please try again.';
  for (const item of faq) {
    if (input.includes(item.keyword)) {
      reply = item.answer;
      break;
    }
  }
  responseEl.textContent = reply;
  speak(reply);
  userInputEl.value = '';
  userInputEl.focus();
}
askBtn.addEventListener('click', ask);
userInputEl.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') ask();
});
