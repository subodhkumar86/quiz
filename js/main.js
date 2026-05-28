// ===========================
//  ExamElite - Main JS
// ===========================

// Particle generator
(function() {
  const container = document.getElementById('particles');
  if (!container) return;
  for (let i = 0; i < 30; i++) {
    const p = document.createElement('div');
    const size = Math.random() * 3 + 1;
    p.style.cssText = `
      position:absolute;
      width:${size}px;height:${size}px;
      background:rgba(0,212,255,${Math.random()*0.4+0.1});
      border-radius:50%;
      left:${Math.random()*100}%;
      top:${Math.random()*100}%;
      animation: floatUp ${Math.random()*15+10}s linear infinite;
      animation-delay:${Math.random()*10}s;
    `;
    container.appendChild(p);
  }

  const style = document.createElement('style');
  style.textContent = `
    @keyframes floatUp {
      0% { transform: translateY(0) scale(1); opacity: 0; }
      10% { opacity: 1; }
      90% { opacity: 1; }
      100% { transform: translateY(-100vh) scale(0.5); opacity: 0; }
    }
  `;
  document.head.appendChild(style);
})();

// Toast notifications
function showToast(msg, type = 'info') {
  let container = document.querySelector('.toast-container');
  if (!container) {
    container = document.createElement('div');
    container.className = 'toast-container';
    document.body.appendChild(container);
  }

  const icons = { success: 'fa-check-circle', error: 'fa-times-circle', info: 'fa-info-circle' };
  const colors = { success: '#00e676', error: '#ff4444', info: '#00d4ff' };

  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = `<i class="fas ${icons[type]}" style="color:${colors[type]}"></i><span>${msg}</span>`;
  container.appendChild(toast);

  setTimeout(() => {
    toast.style.animation = 'slideOut 0.3s ease forwards';
    toast.addEventListener('animationend', () => toast.remove());
  }, 3000);
}

// Storage helpers
const Store = {
  get: (key, def = null) => {
    try { return JSON.parse(localStorage.getItem(key)) ?? def; } catch { return def; }
  },
  set: (key, val) => localStorage.setItem(key, JSON.stringify(val))
};

// Sample questions (pre-loaded for demo)
const SAMPLE_QUESTIONS = [
  {
    id: 1, subject: 'Physics',
    text: 'A body of mass 2 kg is thrown upward with velocity 20 m/s. What is the kinetic energy at the highest point? (g = 10 m/s²)',
    options: ['0 J', '200 J', '400 J', '100 J'], correct: 0
  },
  {
    id: 2, subject: 'Chemistry',
    text: 'Which of the following is the electronic configuration of Carbon (Z=6)?',
    options: ['1s² 2s² 2p²', '1s² 2s² 2p⁴', '1s² 2s¹ 2p³', '1s² 2s² 2p⁶'], correct: 0
  },
  {
    id: 3, subject: 'Maths',
    text: 'The value of ∫₀¹ x² dx is:',
    options: ['1/3', '1/2', '2/3', '1'], correct: 0
  },
  {
    id: 4, subject: 'Biology',
    text: 'The powerhouse of the cell is:',
    options: ['Nucleus', 'Mitochondria', 'Ribosome', 'Golgi Body'], correct: 1
  },
  {
    id: 5, subject: 'Physics',
    text: 'Newton\'s second law of motion states that force equals:',
    options: ['mass × velocity', 'mass × acceleration', 'mass × displacement', 'mass × time'], correct: 1
  },
  {
    id: 6, subject: 'Chemistry',
    text: 'What is the pH of pure water at 25°C?',
    options: ['6', '8', '7', '10'], correct: 2
  },
  {
    id: 7, subject: 'Maths',
    text: 'If sin θ = 3/5, then cos θ equals:',
    options: ['4/5', '3/4', '5/4', '5/3'], correct: 0
  },
  {
    id: 8, subject: 'GK',
    text: 'Who is known as the Father of the Indian Constitution?',
    options: ['Mahatma Gandhi', 'Jawaharlal Nehru', 'B.R. Ambedkar', 'Sardar Patel'], correct: 2
  },
];

// Initialize sample data if no questions exist
(function initData() {
  const existing = Store.get('examelite_questions', []);
  if (existing.length === 0) {
    Store.set('examelite_questions', SAMPLE_QUESTIONS);
  }
})();
