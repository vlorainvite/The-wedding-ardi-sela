
// ELEMENTS
const intro = document.getElementById('intro');
const envelope = document.getElementById('envelope');
const audio = document.getElementById('bgMusic');
const musicBtn = document.getElementById('musicBtn');

let opened = false;

// PETAL ANIMATION
function makePetals() {

  if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return;
  }

  for (let i = 0; i < 24; i++) {

    const e = document.createElement('i');

    e.className = 'petal';

    e.style.setProperty('--x', Math.random() * 100 + 'vw');
    e.style.setProperty('--w', (7 + Math.random() * 10) + 'px');
    e.style.setProperty('--t', (10 + Math.random() * 13) + 's');
    e.style.setProperty('--d', (-Math.random() * 20) + 's');
    e.style.setProperty('--s', (Math.random() * 150 - 75) + 'px');

    document.body.appendChild(e);

  }

}

// SCROLL ANIMATION
const observer = new IntersectionObserver(entries => {

  entries.forEach(x => {

    if (x.isIntersecting) {

      x.target.classList.add('visible');

      observer.unobserve(x.target);

    }

  });

}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach(x => {
  observer.observe(x);
});

// PLAY MUSIC
async function playMusic() {

  try {

    await audio.play();

    musicBtn.classList.add('playing');

    musicBtn.setAttribute('aria-label', 'Jeda musik');

    musicBtn.title = 'Jeda musik';

  } catch (error) {

    musicBtn.classList.remove('playing');

    musicBtn.setAttribute(
      'aria-label',
      'Musik gagal diputar. Tekan untuk mencoba lagi.'
    );

    musicBtn.title = 'Musik gagal diputar. Tekan untuk mencoba lagi.';

    console.error('Gagal memutar musik undangan:', error);

  }

}

// PAUSE MUSIC
function pauseMusic() {

  audio.pause();

  musicBtn.classList.remove('playing');

  musicBtn.setAttribute('aria-label', 'Putar atau jeda musik');

  musicBtn.title = 'Putar musik';

}

// OPEN INVITATION
function openInvitation() {

  if (opened) return;

  opened = true;

  envelope.classList.add('open');

  envelope.setAttribute('aria-label', 'Amplop sedang terbuka');

  setTimeout(() => {

    intro.classList.add('dismiss');

    makePetals();

    musicBtn.classList.add('show');

    playMusic();

  }, 1900);

}

// ENVELOPE INTERACTION
envelope.addEventListener('click', openInvitation);

envelope.addEventListener('keydown', e => {

  if (e.key === 'Enter' || e.key === ' ') {

    e.preventDefault();

    openInvitation();

  }

});

envelope.setAttribute('role', 'button');

envelope.setAttribute('tabindex', '0');

envelope.setAttribute(
  'aria-label',
  'Klik amplop untuk membuka undangan'
);

// MUSIC BUTTON
musicBtn.addEventListener('click', () => {

  if (audio.paused) {

    playMusic();

  } else {

    pauseMusic();

  }

});

// COUNTDOWN
// 20 Desember 2026 pukul 08.30 WIB

const target = Date.parse('2026-12-20T01:30:00Z');

function tick() {

  const n = target - Date.now();

  if (n <= 0) {

    ['days', 'hours', 'minutes', 'seconds'].forEach(x => {

      document.getElementById(x).textContent = '00';

    });

    document.getElementById('countdownMessage').textContent =
      'Hari akad nikah telah tiba.';

    return;

  }

  document.getElementById('days').textContent =
    Math.floor(n / 86400000);

  document.getElementById('hours').textContent =
    String(Math.floor(n % 86400000 / 3600000)).padStart(2, '0');

  document.getElementById('minutes').textContent =
    String(Math.floor(n % 3600000 / 60000)).padStart(2, '0');

  document.getElementById('seconds').textContent =
    String(Math.floor(n % 60000 / 1000)).padStart(2, '0');

}

tick();

setInterval(tick, 1000);
