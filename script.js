const cursorBubu = document.getElementById('cursorBubu');
const openHeartBtn = document.getElementById('openHeartBtn');
const openingSection = document.getElementById('openingSection');
const mainContent = document.getElementById('mainContent');
const heartButton = document.getElementById('heartButton');
const heartMessage = document.getElementById('heartMessage');
const siyaHeart = document.getElementById('siyaHeart');
const heartExplosion = document.getElementById('heartExplosion');

// Walking gif follows cursor
let cursorX = window.innerWidth / 2;
let cursorY = window.innerHeight / 2;
let bubuX = cursorX;
let bubuY = cursorY;

document.addEventListener('mousemove', (e) => {
  cursorX = e.clientX;
  cursorY = e.clientY;
});

function followCursor() {
  if (!cursorBubu) {
    requestAnimationFrame(followCursor);
    return;
  }
  const smooth = 0.35;
  bubuX += (cursorX - bubuX) * smooth;
  bubuY += (cursorY - bubuY) * smooth;
  cursorBubu.style.left = bubuX + 'px';
  cursorBubu.style.top = bubuY + 'px';
  requestAnimationFrame(followCursor);
}
followCursor();

// Siya: word travels through pulse path (animate textPath startOffset)
const siyaTextPath = document.querySelector('textPath[href="#siyaPulsePath"]');
if (siyaTextPath) {
  const duration = 1400;
  const start = performance.now();
  function animateSiyaPath(now) {
    const elapsed = (now - start) % duration;
    const t = elapsed / duration;
    const ease = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
    siyaTextPath.setAttribute('startOffset', (ease * 66) + '%');
    requestAnimationFrame(animateSiyaPath);
  }
  requestAnimationFrame(animateSiyaPath);
}

// Envelope: click to open, then letter + Open My Heart
const envelope = document.getElementById('envelope');
const letter = document.getElementById('letter');
const envelopeContainer = document.getElementById('envelopeContainer');

if (envelopeContainer && envelope && letter) {
  envelopeContainer.addEventListener('click', (e) => {
    if (envelope.classList.contains('open')) return;
    envelope.classList.add('open');
    setTimeout(() => letter.classList.add('visible'), 600);
  });
}

if (openHeartBtn && openingSection) {
  openHeartBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    openingSection.classList.add('hidden');
    setTimeout(() => {
      mainContent.classList.add('visible');
      mainContent.scrollIntoView({ behavior: 'smooth' });
    }, 500);
  });
}

heartButton.addEventListener('click', () => {
  const button = heartButton.querySelector('.heart-icon');
  button.style.animation = 'beat 0.5s ease 3';

  heartMessage.classList.add('visible');

  createHeartExplosion(heartButton.getBoundingClientRect());

  setTimeout(() => {
    button.style.animation = '';
  }, 1500);
});

function createHeartExplosion(rect) {
  const centerX = rect.left + rect.width / 2;
  const centerY = rect.top + rect.height / 2;

  for (let i = 0; i < 15; i++) {
    const heart = document.createElement('div');
    heart.textContent = '❤️';
    heart.className = 'exploding-heart';

    const angle = (Math.PI * 2 * i) / 15;
    const distance = 150 + Math.random() * 100;
    const tx = Math.cos(angle) * distance;
    const ty = Math.sin(angle) * distance;

    heart.style.left = centerX + 'px';
    heart.style.top = centerY + 'px';
    heart.style.setProperty('--tx', tx + 'px');
    heart.style.setProperty('--ty', ty + 'px');

    heartExplosion.appendChild(heart);

    setTimeout(() => {
      heart.remove();
    }, 2000);
  }
}

const siyaHeartWrap = document.getElementById('siyaHeartWrap');
if (siyaHeart && (siyaHeartWrap || siyaHeart)) {
  (siyaHeartWrap || siyaHeart).addEventListener('click', () => {
  const heartSvg = siyaHeart.querySelector('.heart-svg');
  if (heartSvg) heartSvg.style.animation = 'beat 0.3s ease 5';

  createHeartExplosion(siyaHeart.getBoundingClientRect());

  const bubuReaction = document.createElement('img');
  bubuReaction.src = 'GIFs/bubu-bubu-dudu.webp';
  bubuReaction.style.position = 'fixed';
  bubuReaction.style.bottom = '120px';
  bubuReaction.style.right = '30px';
  bubuReaction.style.width = '100px';
  bubuReaction.style.zIndex = '10001';
  bubuReaction.style.animation = 'fadeInOut 3s ease';
  document.body.appendChild(bubuReaction);

  setTimeout(() => {
    bubuReaction.remove();
    if (heartSvg) heartSvg.style.animation = '';
  }, 3000);
  });
}

const fadeInElements = document.querySelectorAll('.fade-in');

const observerOptions = {
  threshold: 0.3,
  rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, observerOptions);

fadeInElements.forEach(element => {
  observer.observe(element);
});

const shayariVerses = document.querySelectorAll('.shayari-verse');
shayariVerses.forEach((verse, index) => {
  setTimeout(() => {
    observer.observe(verse);
  }, index * 200);
});

const style = document.createElement('style');
style.textContent = `
  @keyframes fadeInOut {
    0% { opacity: 0; transform: scale(0); }
    20% { opacity: 1; transform: scale(1); }
    80% { opacity: 1; transform: scale(1); }
    100% { opacity: 0; transform: scale(0); }
  }
`;
document.head.appendChild(style);

let bubuCount = 0;
setInterval(() => {
  if (bubuCount < 5 && Math.random() > 0.5) {
    createRandomBubu();
    bubuCount++;
  }
}, 5000);

function createRandomBubu() {
  const bubuGifs = [
    'GIFs/bubu-dudu.webp',
    'GIFs/bubu-bubu-dudu.webp',
    'GIFs/kiss.gif',
    'GIFs/dudu-hug-bubu-dudu-kiss.gif',
    'GIFs/bubududumassage.webp',
    'GIFs/ridingcute.webp',
    'GIFs/sseeyall-bubu-dudu.webp',
    'GIFs/dudu-sleeping-bubu-awake.webp',
    'GIFs/dudu-eating-bubu-dudu-bubu.webp',
    'GIFs/dudu-bubu-camping-dudu.webp',
    'GIFs/bubududukiwi-twitter.webp',
    'GIFs/twitter-cute.webp',
    'GIFs/bubu-dudu-sseeyall.webp',
    'GIFs/bubu-dudu-sseeyall (1).webp',
    'GIFs/bubu-dudu-sseeyall (2).webp'
  ];

  const bubu = document.createElement('img');
  bubu.src = bubuGifs[Math.floor(Math.random() * bubuGifs.length)];
  bubu.style.position = 'fixed';
  bubu.style.width = '80px';
  bubu.style.zIndex = '1000';
  bubu.style.pointerEvents = 'none';

  const side = Math.random() > 0.5 ? 'left' : 'right';
  bubu.style[side] = '-100px';
  bubu.style.top = Math.random() * window.innerHeight + 'px';

  document.body.appendChild(bubu);

  const distance = window.innerWidth + 200;
  const translateX = side === 'left' ? distance : -distance;

  bubu.animate([
    { transform: 'translateX(0px)' },
    { transform: `translateX(${translateX}px)` }
  ], {
    duration: 8000,
    easing: 'linear'
  });

  setTimeout(() => {
    bubu.remove();
    bubuCount--;
  }, 8000);
}

const iloveyouSection = document.querySelector('.iloveyou-section');
const iloveyouObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const letters = entry.target.querySelectorAll('.letter-word');
      letters.forEach((letterEl, index) => {
        letterEl.style.animationDelay = (index * 0.2) + 's';
      });
    }
  });
}, { threshold: 0.5 });

iloveyouObserver.observe(iloveyouSection);

/* Proposal: runaway No button + Yes celebration */
const proposalNo = document.getElementById('proposalNo');
const proposalYes = document.getElementById('proposalYes');
const proposalStageQuestion = document.getElementById('proposalStageQuestion');
const proposalStageYes = document.getElementById('proposalStageYes');

if (proposalNo && proposalYes && proposalStageQuestion && proposalStageYes) {
  let noBtnX = 0, noBtnY = 0;
  const runRadius = 120;
  const runSpeed = 18;

  function updateNoButtonPosition() {
    if (!proposalNo.offsetParent) return;
    const rect = proposalNo.getBoundingClientRect();
    const btnCenterX = rect.left + rect.width / 2;
    const btnCenterY = rect.top + rect.height / 2;
    const dx = cursorX - btnCenterX;
    const dy = cursorY - btnCenterY;
    const dist = Math.sqrt(dx * dx + dy * dy);
    if (dist < runRadius && dist > 5) {
      const angle = Math.atan2(dy, dx);
      noBtnX -= Math.cos(angle) * runSpeed;
      noBtnY -= Math.sin(angle) * runSpeed;
      proposalNo.style.transform = `translate(${noBtnX}px, ${noBtnY}px)`;
    }
    requestAnimationFrame(updateNoButtonPosition);
  }
  updateNoButtonPosition();

  proposalYes.addEventListener('click', () => {
    proposalStageQuestion.classList.add('proposal-hidden');
    proposalStageYes.classList.remove('proposal-hidden');
    createHeartExplosion(proposalYes.getBoundingClientRect());
    for (let i = 0; i < 25; i++) {
      setTimeout(() => {
        createHeartExplosion({
          left: proposalStageYes.offsetLeft + Math.random() * 300,
          top: proposalStageYes.offsetTop + 100,
          width: 0,
          height: 0
        });
      }, i * 80);
    }
  });
}
