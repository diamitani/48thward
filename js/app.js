/* ================================================================
   your48.com — app.js
================================================================ */

// Nav scroll
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 20);
});

// Mobile menu
const burger = document.getElementById('burger');
const navLinks = document.getElementById('navLinks');

burger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

document.querySelectorAll('.nav__link').forEach(link => {
  link.addEventListener('click', () => navLinks.classList.remove('open'));
});

// Smooth scroll for all in-page anchors
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', e => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const offset = 80;
      const y = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  });
});

// Example questions → populate chat input
document.querySelectorAll('.ask-examples li').forEach(li => {
  li.addEventListener('click', () => {
    const input = document.getElementById('chatInput');
    const text = li.textContent.replace(/[""]/g, '').trim();
    input.value = text;
    input.focus();
  });
});

// Chat widget (Phase 1: canned responses, Phase 2: real API)
const chatInput  = document.getElementById('chatInput');
const chatSend   = document.getElementById('chatSend');
const chatMessages = document.getElementById('chatMessages');

const CANNED = [
  {
    keys: ['pothole', 'street', 'road', 'sidewalk'],
    reply: "To report a pothole or street issue in Chicago, call 311 or visit 311.chicago.gov. You can also use the CHI311 app. Your request will be routed to the Dept. of Streets & Sanitation (DSS)."
  },
  {
    keys: ['housing', 'rent', 'apartment', 'affordable'],
    reply: "Chicago's Dept. of Housing (DOH) offers rental assistance, emergency housing help, and affordable unit listings. Visit chicago.gov/doh or call the housing hotline at 312-744-5000. The Green Social Housing Ordinance — championed by Alderwoman Manaa-Hoppenworth — also created new affordable housing tools."
  },
  {
    keys: ['ward night', 'alderwoman', 'office', 'contact'],
    reply: "The 48th Ward office holds monthly ward nights for constituent services. You can reach the office at 773-784-5277 or info@the48thward.org. Check the48thward.org for the current schedule."
  },
  {
    keys: ['vote', 'register', 'election', 'registration'],
    reply: "To register to vote in Chicago, visit chicagoelections.gov or Illinois.gov/services/service.register-to-vote. You can also register in person at City Hall. Early voting locations are listed on the Chicago Board of Elections website."
  },
  {
    keys: ['green social housing', 'ordinance', 'legislation'],
    reply: "The Green Social Housing Ordinance, led by Alderwoman Leni Manaa-Hoppenworth, creates the Community Investment Trust — a new financial mechanism for Chicago to build permanently affordable housing. It passed the City Council in 2023."
  },
  {
    keys: ['snap', 'food', 'nutrition', 'benefit'],
    reply: "SNAP (food assistance) applications in Illinois are handled by the Dept. of Human Services. Apply at dhs.state.il.us or call 800-843-6154. You can also apply in person at local DHS offices."
  }
];

function addMessage(text, type) {
  const msg = document.createElement('div');
  msg.className = `chat-msg chat-msg--${type}`;
  msg.textContent = text;
  chatMessages.appendChild(msg);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

function getBotReply(input) {
  const lower = input.toLowerCase();
  for (const item of CANNED) {
    if (item.keys.some(k => lower.includes(k))) return item.reply;
  }
  return "Great question! The full AI assistant is coming soon. In the meantime, try calling the 48th Ward office at 773-784-5277 or emailing info@the48thward.org — they can help with most ward-related questions.";
}

function handleSend() {
  const val = chatInput.value.trim();
  if (!val) return;
  addMessage(val, 'user');
  chatInput.value = '';

  setTimeout(() => {
    addMessage(getBotReply(val), 'bot');
  }, 600);
}

chatSend.addEventListener('click', handleSend);
chatInput.addEventListener('keydown', e => {
  if (e.key === 'Enter') handleSend();
});
