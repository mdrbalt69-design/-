// يجب أن تتواجد علامة <div id="messages"> و <input id="user-input"> و <button id="send-btn">
document.addEventListener('DOMContentLoaded', () => {
  const messages = document.getElementById('messages');
  const input = document.getElementById('user-input');
  const sendBtn = document.getElementById('send-btn');

  function addMessage(text, cls='bot') {
    const el = document.createElement('div');
    el.className = 'message ' + (cls==='user' ? 'user' : 'bot');
    el.textContent = text;
    messages.appendChild(el);
    messages.scrollTop = messages.scrollHeight;
  }

  async function send() {
    const text = input.value.trim();
    if (!text) return;
    addMessage(text, 'user');
    input.value = '';
    addMessage('جاري التفكير... ⏳', 'bot');
    // استدعاء الخادم
    try {
      const res = await fetch('/api/chat', {
        method:'POST',
        headers:{'Content-Type':'application/json'},
        body: JSON.stringify({ message: text })
      });
      const data = await res.json();
      // إزالة رسالة "جاري التفكير..."
      const last = messages.querySelectorAll('.message.bot');
      if (last.length) last[last.length-1].remove();
      addMessage(data.reply || 'لم أتلقَ ردًا. حاول ثانية.', 'bot');
    } catch (err) {
      // إزالة رسالة "جاري التفكير..."
      const last = messages.querySelectorAll('.message.bot');
      if (last.length) last[last.length-1].remove();
      addMessage('خطأ في الاتصال بالخادم. تحقق من الخادم.', 'bot');
      console.error(err);
    }
  }

  sendBtn.addEventListener('click', send);
  input.addEventListener('keydown', (e) => { if (e.key === 'Enter') send(); });
});
