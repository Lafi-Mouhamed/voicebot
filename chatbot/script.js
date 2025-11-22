const messagesEl = document.getElementById('messages');
const userInputEl = document.getElementById('userInput');
const sendBtn = document.getElementById('sendBtn');
const faq = [
  { keyword: 'سلام', reply: 'وعليكم السلام! كيف حالك؟' },
  { keyword: 'كيفك', reply: 'بخير الحمد لله! وأنت؟' },
  { keyword: 'باي', reply: 'إلى اللقاء!' },
]
function addMessage(sender, text) {
  const div = document.createElement('div');
  div.classList.add('message', sender);
  div.textContent = text;
  messagesEl.appendChild(div);
  messagesEl.scrollTop = messagesEl.scrollHeight;
}
function sendMessage() {
  const userText = userInputEl.value.trim();
  if (!userText) return;
  addMessage('user', userText);
  const faqReply = faq.find(f => userText.includes(f.keyword));
  const botReply = faqReply ? faqReply.reply : 'عذرًا، لم أفهم سؤالك.';
  setTimeout(() => {
    addMessage('bot', botReply);
  }, 1000);
  userInputEl.value = '';
  userInputEl.focus();
}
sendBtn.addEventListener('click', sendMessage);
userInputEl.addEventListener('keydown', e => {
  if (e.key === 'Enter') sendMessage();
});
