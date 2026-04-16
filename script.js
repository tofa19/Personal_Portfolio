/* ============================================================
   TOUFIQUE AHAMED — AI PORTFOLIO SCRIPT
   ============================================================ */

/* ---- 1. PARTICLE CANVAS ---- */
(function initParticles() {
  const canvas = document.getElementById('particleCanvas');
  const ctx = canvas.getContext('2d');
  let particles = [];
  let animFrame;

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  class Particle {
    constructor() { this.reset(); }
    reset() {
      this.x = Math.random() * canvas.width;
      this.y = Math.random() * canvas.height;
      this.size = Math.random() * 1.8 + 0.4;
      this.speedX = (Math.random() - 0.5) * 0.35;
      this.speedY = (Math.random() - 0.5) * 0.35;
      this.opacity = Math.random() * 0.5 + 0.1;
      const palette = ['99,102,241', '34,211,238', '244,63,94', '245,158,11'];
      this.color = palette[Math.floor(Math.random() * palette.length)];
    }
    update() {
      this.x += this.speedX;
      this.y += this.speedY;
      if (this.x < 0 || this.x > canvas.width || this.y < 0 || this.y > canvas.height) this.reset();
    }
    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${this.color},${this.opacity})`;
      ctx.fill();
    }
  }

  function connectParticles() {
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 120) {
          ctx.beginPath();
          ctx.strokeStyle = `rgba(99,102,241,${0.08 * (1 - dist / 120)})`;
          ctx.lineWidth = 0.6;
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.stroke();
        }
      }
    }
  }

  function initParticleArray() {
    particles = [];
    const count = Math.min(Math.floor((canvas.width * canvas.height) / 14000), 100);
    for (let i = 0; i < count; i++) particles.push(new Particle());
  }

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => { p.update(); p.draw(); });
    connectParticles();
    animFrame = requestAnimationFrame(animate);
  }

  resize();
  initParticleArray();
  animate();

  window.addEventListener('resize', () => {
    cancelAnimationFrame(animFrame);
    resize();
    initParticleArray();
    animate();
  });
})();


/* ---- 2. NAVBAR ---- */
(function initNavbar() {
  const navbar = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');

  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
  });

  hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('open');
    const spans = hamburger.querySelectorAll('span');
    if (navLinks.classList.contains('open')) {
      spans[0].style.transform = 'rotate(45deg) translate(5px,5px)';
      spans[1].style.opacity = '0';
      spans[2].style.transform = 'rotate(-45deg) translate(5px,-5px)';
    } else {
      spans[0].style.transform = '';
      spans[1].style.opacity = '';
      spans[2].style.transform = '';
    }
  });

  // Close nav on link click
  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      const spans = hamburger.querySelectorAll('span');
      spans[0].style.transform = '';
      spans[1].style.opacity = '';
      spans[2].style.transform = '';
    });
  });

  // Active nav on scroll
  const sections = document.querySelectorAll('section[id]');
  const navLinkEls = document.querySelectorAll('.nav-link');

  const observerOptions = { rootMargin: '-40% 0px -55% 0px' };
  const sectionObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinkEls.forEach(l => l.classList.remove('active'));
        const active = document.querySelector(`.nav-link[href="#${entry.target.id}"]`);
        if (active) active.classList.add('active');
      }
    });
  }, observerOptions);

  sections.forEach(s => sectionObserver.observe(s));
})();


/* ---- 3. TYPEWRITER EFFECT ---- */
(function initTypewriter() {
  const roles = [
    'Ethical AI Systems',
    'Machine Learning Models',
    'Full-Stack Web Apps',
    'IoT Solutions',
    'Compiler Architectures',
    'Fair & Explainable AI',
  ];
  const el = document.getElementById('roleText');
  if (!el) return;

  let roleIdx = 0, charIdx = 0, deleting = false;

  function type() {
    const current = roles[roleIdx];
    if (deleting) {
      el.textContent = current.substring(0, charIdx--);
      if (charIdx < 0) {
        deleting = false;
        roleIdx = (roleIdx + 1) % roles.length;
        setTimeout(type, 400);
        return;
      }
      setTimeout(type, 50);
    } else {
      el.textContent = current.substring(0, charIdx++);
      if (charIdx > current.length) {
        deleting = true;
        setTimeout(type, 2000);
        return;
      }
      setTimeout(type, 80);
    }
  }
  type();
})();


/* ---- 4. COUNTER ANIMATION ---- */
(function initCounters() {
  const counters = document.querySelectorAll('.stat-num[data-target]');
  let animated = false;

  function animateCounters() {
    if (animated) return;
    const heroSection = document.getElementById('home');
    if (!heroSection) return;
    const rect = heroSection.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) {
      animated = true;
      counters.forEach(counter => {
        const target = parseInt(counter.dataset.target, 10);
        let current = 0;
        const step = target / 60;
        const timer = setInterval(() => {
          current = Math.min(current + step, target);
          counter.textContent = Math.floor(current);
          if (current >= target) clearInterval(timer);
        }, 25);
      });
    }
  }

  window.addEventListener('scroll', animateCounters, { passive: true });
  animateCounters();
})();


/* ---- 5. SCROLL ANIMATIONS ---- */
(function initScrollAnimations() {
  const targets = document.querySelectorAll(
    '.glass-card, .timeline-item, .achievement-card, .highlight-card, .contact-item'
  );

  targets.forEach(el => el.classList.add('animate-on-scroll'));

  const observer = new IntersectionObserver(entries => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => entry.target.classList.add('visible'), i * 80);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -60px 0px' });

  targets.forEach(el => observer.observe(el));
})();


/* ---- 6. SKILL BARS ---- */
(function initSkillBars() {
  const bars = document.querySelectorAll('.skill-fill[data-width]');
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const bar = entry.target;
        setTimeout(() => {
          bar.style.width = bar.dataset.width + '%';
        }, 200);
        observer.unobserve(bar);
      }
    });
  }, { threshold: 0.3 });
  bars.forEach(b => observer.observe(b));
})();


/* ---- 7. PROJECT FILTER ---- */
(function initProjectFilter() {
  const tabs = document.querySelectorAll('.filter-tab');
  const cards = document.querySelectorAll('.project-card[data-category]');

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      const filter = tab.dataset.filter;
      cards.forEach(card => {
        const show = filter === 'all' || card.dataset.category === filter;
        if (show) {
          card.classList.remove('hidden');
          card.style.animation = 'fadeIn 0.4s ease';
        } else {
          card.classList.add('hidden');
        }
      });
    });
  });
})();


/* ---- 8. CONTACT FORM ---- */
(function initContactForm() {
  const form = document.getElementById('contactForm');
  const sendBtn = document.getElementById('sendBtn');
  const success = document.getElementById('formSuccess');
  if (!form) return;

  form.addEventListener('submit', e => {
    e.preventDefault();
    const name = document.getElementById('contactName').value.trim();
    const email = document.getElementById('contactEmail').value.trim();
    const message = document.getElementById('contactMessage').value.trim();

    if (!name || !email || !message) {
      // Shake effect on empty fields
      [document.getElementById('contactName'), document.getElementById('contactEmail'), document.getElementById('contactMessage')]
        .forEach(el => {
          if (!el.value.trim()) {
            el.style.borderColor = '#f43f5e';
            el.style.boxShadow = '0 0 0 3px rgba(244,63,94,0.15)';
            setTimeout(() => { el.style.borderColor = ''; el.style.boxShadow = ''; }, 2000);
          }
        });
      return;
    }

    sendBtn.disabled = true;
    sendBtn.querySelector('span').textContent = 'Sending...';

    setTimeout(() => {
      form.reset();
      success.style.display = 'block';
      sendBtn.disabled = false;
      sendBtn.querySelector('span').textContent = 'Send Message';
      setTimeout(() => { success.style.display = 'none'; }, 5000);
    }, 1200);
  });
})();


/* ---- 9. AI CHAT WIDGET ---- */
(function initAIChat() {
  const aiBtn = document.getElementById('aiChatBtn');
  const container = document.getElementById('aiChatContainer');
  const closeBtn = document.getElementById('aiCloseBtn');
  const inputField = document.getElementById('aiInputField');
  const sendBtn = document.getElementById('aiSendBtn');
  const messagesContainer = document.getElementById('aiChatMessages');
  const quickBtns = document.querySelectorAll('.quick-q');

  // Knowledge base about Toufique
  const kb = {
    name: 'Toufique Ahamed',
    title: 'Computer Science & Engineering Graduate',
    location: 'Dhaka, Bangladesh',
    email: 'toufiqueahamed12@gmail.com',
    phone: '+880 1328925633',
    github: 'https://github.com/tofa19',
    linkedin: 'https://www.linkedin.com/in/toufique-ahamed-71402a312',
    education: [
      { degree: 'BSc in CSE', institution: 'Daffodil International University', period: '2022-2025', gpa: '3.83/4.00' },
      { degree: 'HSC', institution: 'Adamjee Cantonment College', period: '2017-2019', gpa: '5.00/5.00' },
      { degree: 'SSC', institution: 'Safiuddin Sarker Academy & College', period: '2015-2017', gpa: '5.00/5.00' },
    ],
    skills: {
      ai: ['Python', 'TensorFlow', 'Scikit-learn', 'SHAP', 'Fairlearn', 'XGBoost', 'Random Forest', 'KNN', 'SVC', 'NLP', 'Data Mining'],
      web: ['HTML5', 'CSS3', 'JavaScript', 'PHP', 'Django'],
      systems: ['C', 'C++', 'Java', 'Flex', 'Bison', 'Data Structures', 'Algorithms'],
      iot: ['ESP32', 'Arduino', 'IR Sensors', 'Servo Motors'],
    },
    projects: [
      { name: 'Ethical AI in Recruitment', type: 'ai', desc: 'Undergraduate thesis — developed a fair and explainable AI-based recruitment system. Used SHAP for model interpretability and Fairlearn for bias mitigation. Technologies: Python, TensorFlow, Scikit-learn, SHAP, Fairlearn.' },
      { name: 'Music Genre Classification', type: 'ai', desc: 'Compared Random Forest, KNN, XGBoost, SVC for audio classification. Achieved high accuracy through feature engineering and hyperparameter optimization.' },
      { name: 'MiniLang Compiler', type: 'systems', desc: 'Built a mini programming language compiler using Flex and Bison. Implemented AST (Abstract Syntax Tree) and Symbol Table for memory management.' },
      { name: 'Smart Parking IoT System', type: 'iot', desc: 'IoT solution using ESP32 and IR sensors for real-time parking slot monitoring. Automated gate control with servo motors and a centralized dashboard.' },
      { name: 'Capture the King (Board Game)', type: 'python', desc: 'Strategy board game in Python with OOP design, game logic, and turn management.' },
      { name: 'FitFusion Gym Website', type: 'web', desc: 'Responsive gym website with JavaScript, membership plans, and interactive UI.' },
      { name: 'Hospital Management System', type: 'web', desc: 'Web-based system for managing patients, appointments, and staff.' },
      { name: 'Matrimonial Bio Generator', type: 'web', desc: 'Dynamic form-based biodata generator with clean printable output.' },
      { name: 'DMML Projects (Jupyter)', type: 'ai', desc: 'Data Mining & Machine Learning Lab projects in Jupyter Notebook.' },
      { name: 'NLP Project', type: 'ai', desc: 'Natural Language Processing research project.' },
      { name: 'Recipe Generator', type: 'web', desc: 'AI-powered recipe generator web application built with HTML.' },
    ],
    achievements: [
      'Merit Scholarship in HSC (Dhaka Division)',
      'Merit Scholarship in SSC (Dhaka Division)',
      'Developed an ML framework for fairness in hiring',
      'Implemented IoT-based smart parking system',
      'Built a functional mini compiler with Flex & Bison',
    ],
    interests: ['Ethical AI', 'Machine Learning', 'Full-Stack Development', 'Compiler Design', 'IoT', 'Open Source'],
  };

  function buildResponse(query) {
    const q = query.toLowerCase();

    // Contact queries
    if (/contact|email|phone|reach|linkedin|facebook|social/.test(q)) {
      return `📬 Here's how to reach Toufique:\n\n` +
        `• **Email:** ${kb.email}\n` +
        `• **Phone:** ${kb.phone}\n` +
        `• **LinkedIn:** linkedin.com/in/toufique-ahamed-71402a312\n` +
        `• **GitHub:** github.com/tofa19\n• **Location:** ${kb.location}\n\n` +
        `He's actively looking for research and industry opportunities — don't hesitate to reach out! 🚀`;
    }

    // Education queries
    if (/educat|degree|university|college|school|gpa|study|academic/.test(q)) {
      return `🎓 **Toufique's Academic Journey:**\n\n` +
        `🏛️ **BSc in Computer Science & Engineering**\n   Daffodil International University (2022-2025)\n   GPA: 3.83 / 4.00\n\n` +
        `🏫 **HSC** — Adamjee Cantonment College (2017-2019)\n   GPA: 5.00/5.00 | 🏅 Merit Scholarship\n\n` +
        `🏫 **SSC** — Safiuddin Sarker Academy (2015-2017)\n   GPA: 5.00/5.00 | 🏅 Merit Scholarship\n\n` +
        `He's a double merit scholar from Dhaka Division! ✨`;
    }

    // Thesis / Ethical AI
    if (/thesis|ethical|bias|fair|recruit|hiring|shap|fairlearn/.test(q)) {
      return `🤖 **Ethical AI in Recruitment — Thesis Project:**\n\n` +
        `This is Toufique's most significant work. He built a **fair, explainable AI recruitment system** that:\n\n` +
        `✅ Detects & mitigates **algorithmic bias** in CV screening\n` +
        `✅ Uses **SHAP** for model interpretability & transparency\n` +
        `✅ Applies **Fairlearn** for fairness constraints\n` +
        `✅ Compares multiple ML algorithms (RF, SVM, XGBoost etc.)\n` +
        `✅ Evaluates fairness metrics to reduce discrimination\n\n` +
        `**Tech Stack:** Python, TensorFlow, Scikit-learn, SHAP, Fairlearn\n\n` +
        `📌 GitHub: github.com/tofa19/ethical-ai`;
    }

    // IoT & Smart Parking
    if (/iot|parking|esp32|arduino|sensor|embedded|hardware/.test(q)) {
      return `📡 **IoT Projects by Toufique:**\n\n` +
        `🅿️ **Smart Parking IoT System** (github.com/tofa19/smart_Parking_IoT)\n` +
        `• Real-time parking slot monitoring with ESP32 & IR sensors\n` +
        `• Automated gate control using servo motors\n` +
        `• Centralized monitoring dashboard\n` +
        `• Language: C++ | Updated Feb 2026\n\n` +
        `He also mentors others on Arduino — feel free to ask him about embedded systems! ⚡`;
    }

    // Compiler
    if (/compiler|flex|bison|ast|symbol|minilang|lexic|pars/.test(q)) {
      return `⚙️ **MiniLang Compiler Project:**\n` +
        `• Built a functional mini programming language compiler\n` +
        `• **Flex & Bison** for lexical analysis and parsing\n` +
        `• Implemented **Abstract Syntax Tree (AST)** for structure representation\n` +
        `• Built a **Symbol Table** for variable and memory management\n\n` +
        `📌 GitHub: github.com/tofa19/miniCompiler`;
    }

    // Skills
    if (/skill|tech|language|framework|tool|know|expert|proficien/.test(q)) {
      return `🔧 **Toufique's Technical Skills:**\n\n` +
        `🧠 **AI & ML:** ${kb.skills.ai.join(', ')}\n\n` +
        `🌐 **Web Dev:** ${kb.skills.web.join(', ')}\n\n` +
        `⚙️ **Systems:** ${kb.skills.systems.join(', ')}\n\n` +
        `📡 **IoT/Embedded:** ${kb.skills.iot.join(', ')}\n\n` +
        `His strongest domain is **Ethical AI & Machine Learning** — especially bias detection and model explainability.`;
    }

    // Projects overview
    if (/project|work|build|creat|develop|repositor|github/.test(q)) {
      return `🚀 **Featured Projects (18 repos on GitHub):**\n\n` +
        kb.projects.slice(0, 6).map(p => `• **${p.name}** — ${p.desc.split('.')[0]}`).join('\n') +
        `\n\n...and much more! Full list at: **github.com/tofa19**`;
    }

    // Music genre
    if (/music|genre|classif|audio|random forest|xgboost|knn/.test(q)) {
      return `🎵 **Music Genre Classification Project:**\n` +
        `• Compared **Random Forest, KNN, XGBoost, and SVC** algorithms\n` +
        `• Goal: optimal audio classification performance\n` +
        `• Achieved high accuracy through **feature engineering**\n` +
        `• Applied **hyperparameter optimization** on large audio datasets\n\n` +
        `📌 GitHub: github.com/tofa19/DMML-Project`;
    }

    // Achievements / scholarships
    if (/achiev|scholarship|award|merit|accomplish/.test(q)) {
      return `🏆 **Toufique's Key Achievements:**\n\n` +
        `🥇 **Merit Scholarship × 2** — HSC & SSC, Dhaka Division\n` +
        `🤖 Built ML framework for fairness in AI hiring\n` +
        `📡 Implemented Smart Parking IoT system\n` +
        `⚙️ Created a functional mini programming language compiler\n` +
        `🧠 Perfect 5.00 GPA in both SSC and HSC\n\n` +
        `Quite the track record! 🌟`;
    }

    // About / summary
    if (/about|who|summary|background|introduc|yourself|profile/.test(q)) {
      return `👋 **About Toufique Ahamed:**\n\n` +
        `I'm Toufique — a **CSE Graduate** from Daffodil International University, Dhaka, Bangladesh.\n\n` +
        `My passion lies at the intersection of **Ethical AI and real-world impact**. My thesis addressed algorithmic bias in recruitment systems using SHAP and Fairlearn.\n\n` +
        `Beyond AI, I love building across domains:\n` +
        `🌐 Full-Stack Web Apps\n` +
        `📡 IoT Systems (ESP32)\n` +
        `⚙️ Compilers (Flex & Bison)\n` +
        `🎮 Python Games\n\n` +
        `Fun fact: *I build, break, and rebuild — it's how I learn best!* ⚡`;
    }

    // Python / web game
    if (/game|chess|king|python game|board/.test(q)) {
      return `♚ **Capture the King — Strategy Board Game:**\n` +
        `• Python-based strategic board game\n` +
        `• Players aim to capture the opponent's king\n` +
        `• Features game logic, turn management & OOP design\n\n` +
        `📌 GitHub: github.com/tofa19/Python_game`;
    }

    // Hire / opportunity
    if (/hire|job|opportunit|work with|collaborat|open to|available|position/.test(q)) {
      return `💼 **Is Toufique open to opportunities?**\n\n` +
        `Absolutely! Toufique is actively seeking roles in:\n` +
        `🔬 AI/ML Research positions\n` +
        `💻 Software Development (Full-Stack)\n` +
        `🎓 Academic & Teaching roles in AI/CS\n` +
        `🚀 Tech startups working on impactful AI\n\n` +
        `📧 Reach him at: **toufiqueahamed12@gmail.com**\n` +
        `📱 Phone: **+880 1328925633**`;
    }

    // Default fallback
    const greetings = ['hello', 'hi', 'hey', 'good'];
    if (greetings.some(g => q.includes(g))) {
      return `Hello! 👋 I'm Toufique's AI Portfolio Assistant.\n\nYou can ask me about:\n• 🧠 Skills & Technologies\n• 🚀 Projects & GitHub repos\n• 🎓 Education & Achievements\n• 💼 Career & Opportunities\n• 📬 Contact Information\n\nWhat would you like to know?`;
    }

    return `I can tell you about Toufique's:\n\n• 🧠 **Skills** (AI, ML, Web, IoT, Systems)\n• 🚀 **Projects** (Ethical AI, Compilers, IoT, Games)\n• 🎓 **Education** (DIU, Merit Scholar)\n• 🏆 **Achievements**\n• 📬 **Contact Info**\n\nTry asking something like: *"What is his thesis about?"* or *"What IoT projects has he built?"*`;
  }

  function appendMessage(text, isUser = false) {
    const wrapper = document.createElement('div');
    wrapper.className = `ai-message ${isUser ? 'user-message' : 'bot-message'}`;

    if (!isUser) {
      const avatar = document.createElement('div');
      avatar.className = 'bot-avatar';
      avatar.textContent = '🤖';
      wrapper.appendChild(avatar);
    }

    const bubble = document.createElement('div');
    bubble.className = 'message-bubble';
    bubble.innerHTML = text.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>').replace(/\n/g, '<br>');
    wrapper.appendChild(bubble);

    messagesContainer.appendChild(wrapper);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
    return wrapper;
  }

  function showTyping() {
    const wrapper = document.createElement('div');
    wrapper.className = 'ai-message bot-message typing-wrapper';
    const avatar = document.createElement('div');
    avatar.className = 'bot-avatar';
    avatar.textContent = '🤖';
    const indicator = document.createElement('div');
    indicator.className = 'typing-indicator';
    for (let i = 0; i < 3; i++) {
      const dot = document.createElement('div');
      dot.className = 'typing-dot';
      indicator.appendChild(dot);
    }
    wrapper.appendChild(avatar);
    wrapper.appendChild(indicator);
    messagesContainer.appendChild(wrapper);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
    return wrapper;
  }

  function sendMessage(query) {
    if (!query.trim()) return;
    appendMessage(query, true);
    inputField.value = '';

    const typingEl = showTyping();
    const delay = 700 + Math.random() * 400;

    setTimeout(() => {
      typingEl.remove();
      appendMessage(buildResponse(query));
    }, delay);
  }

  // Open / Close
  aiBtn.addEventListener('click', () => {
    container.classList.toggle('active');
    if (container.classList.contains('active')) inputField.focus();
  });
  closeBtn.addEventListener('click', () => container.classList.remove('active'));

  // Send on button click
  sendBtn.addEventListener('click', () => sendMessage(inputField.value));

  // Send on Enter
  inputField.addEventListener('keydown', e => {
    if (e.key === 'Enter') sendMessage(inputField.value);
  });

  // Quick questions
  quickBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      sendMessage(btn.dataset.q);
      btn.closest('.quick-questions').style.display = 'none';
    });
  });
})();


/* ---- 10. SMOOTH SCROLL FOR ANCHOR LINKS ---- */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', e => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const offset = 80;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});


/* ---- 11. MOUSE PARALLAX ON HERO ---- */
(function initParallax() {
  const avatar = document.querySelector('.avatar-container');
  if (!avatar) return;

  document.addEventListener('mousemove', e => {
    const x = (e.clientX / window.innerWidth - 0.5) * 20;
    const y = (e.clientY / window.innerHeight - 0.5) * 20;
    avatar.style.transform = `translate(${x * 0.4}px, ${y * 0.4}px)`;
  });
})();


/* ---- 12. SECTION GRADIENTS (subtle background shift on scroll) ---- */
(function initBgShift() {
  const gradients = {
    home:      'radial-gradient(ellipse at 20% 50%, rgba(99,102,241,0.12) 0%, transparent 60%), radial-gradient(ellipse at 80% 20%, rgba(34,211,238,0.07) 0%, transparent 50%)',
    about:     'radial-gradient(ellipse at 80% 50%, rgba(99,102,241,0.1) 0%, transparent 60%)',
    skills:    'radial-gradient(ellipse at 50% 50%, rgba(34,211,238,0.06) 0%, transparent 60%)',
    projects:  'radial-gradient(ellipse at 30% 70%, rgba(244,63,94,0.07) 0%, transparent 50%)',
    education: 'radial-gradient(ellipse at 70% 30%, rgba(245,158,11,0.08) 0%, transparent 60%)',
    contact:   'radial-gradient(ellipse at 50% 80%, rgba(99,102,241,0.1) 0%, transparent 60%)',
  };

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        document.body.style.backgroundImage = gradients[entry.target.id] || '';
      }
    });
  }, { threshold: 0.4 });

  document.querySelectorAll('section[id]').forEach(s => observer.observe(s));
})();


/* ---- 13. CURSOR GLOW (desktop only) ---- */
(function initCursorGlow() {
  if (window.innerWidth < 768) return;
  
  const glow = document.createElement('div');
  glow.style.cssText = `
    position: fixed; pointer-events: none; z-index: 9999;
    width: 200px; height: 200px; border-radius: 50%;
    background: radial-gradient(circle, rgba(99,102,241,0.08) 0%, transparent 70%);
    transform: translate(-50%, -50%);
    transition: left 0.12s ease, top 0.12s ease;
    mix-blend-mode: screen;
  `;
  document.body.appendChild(glow);

  document.addEventListener('mousemove', e => {
    glow.style.left = e.clientX + 'px';
    glow.style.top = e.clientY + 'px';
  });
})();


/* ---- 14. PROJECT CARD TILT EFFECT ---- */
(function initTilt() {
  document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = `perspective(800px) rotateY(${x * 6}deg) rotateX(${-y * 6}deg) translateY(-8px)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });
})();


/* ---- 15. COPY EMAIL ON CLICK ---- */
(function initCopyEmail() {
  const emailLinks = document.querySelectorAll('a[href^="mailto"]');
  emailLinks.forEach(link => {
    link.addEventListener('click', e => {
      const email = link.getAttribute('href').replace('mailto:', '');
      if (navigator.clipboard) {
        navigator.clipboard.writeText(email).then(() => {
          const orig = link.textContent;
          link.textContent = '✅ Copied!';
          setTimeout(() => { link.textContent = orig; }, 2000);
        }).catch(() => {});
      }
    });
  });
})();


/* ---- 16. SECTION REVEAL (hero content) ---- */
(function initHeroReveal() {
  const badge = document.querySelector('.hero-badge');
  const title = document.querySelector('.hero-title');
  const roles = document.querySelector('.hero-roles');
  const desc = document.querySelector('.hero-description');
  const stats = document.querySelector('.hero-stats');
  const cta = document.querySelector('.hero-cta');

  [badge, title, roles, desc, stats, cta].forEach((el, i) => {
    if (!el) return;
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    setTimeout(() => {
      el.style.transition = '0.7s cubic-bezier(0.4,0,0.2,1)';
      el.style.opacity = '1';
      el.style.transform = 'translateY(0)';
    }, 200 + i * 120);
  });
})();
