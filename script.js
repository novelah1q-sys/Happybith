// DOM Elements
const recipientEl = document.getElementById('recipient-name');
const statNameEl = document.getElementById('stat-name');
const ticketNameEl = document.getElementById('ticket-name');
const messageEl = document.getElementById('birthday-message');
const senderEl = document.getElementById('sender-signature');
const vipCard = document.getElementById('vip-card');
const candlesEl = document.getElementById('candles');
const candleGlowEl = document.getElementById('candle-glow');
const cakeEl = document.getElementById('cake');
const cakeHintEl = document.getElementById('cake-hint');
const blowBtn = document.getElementById('blow-btn');
const giftBtn = document.getElementById('gift-btn');
const giftReveal = document.getElementById('gift-reveal');
const giftQuoteEl = document.getElementById('gift-quote');
const heartBtn = document.getElementById('heart-btn');
const heartCountEl = document.getElementById('heart-count');
const heartsLayer = document.getElementById('hearts-layer');
const musicBtn = document.getElementById('music-btn');
const themeBtn = document.getElementById('theme-btn');
const fireworkBtn = document.getElementById('firework-btn');
const customizeBtn = document.getElementById('customize-btn');
const modal = document.getElementById('customize-modal');
const modalBackdrop = document.getElementById('modal-backdrop');
const closeModalX = document.getElementById('close-modal-x');
const inputName = document.getElementById('input-name');
const inputSender = document.getElementById('input-sender');
const inputMessage = document.getElementById('input-message');
const cancelModalBtn = document.getElementById('cancel-modal');
const saveModalBtn = document.getElementById('save-modal');
const copyLinkBtn = document.getElementById('copy-link-btn');
const shareLinkInfo = document.getElementById('share-link-info');
const wishCards = document.querySelectorAll('.wish-card');
const wishToast = document.getElementById('wish-toast');
const sparklesLayer = document.getElementById('sparkles-layer');

function syncRecipientName(name) {
  recipientEl.textContent = name;
  statNameEl.textContent = name;
  ticketNameEl.textContent = name.toUpperCase();
}

// Load URL Params
const params = new URLSearchParams(window.location.search);
if (params.get('name')) syncRecipientName(params.get('name'));
if (params.get('msg')) messageEl.textContent = params.get('msg');
if (params.get('from')) senderEl.textContent = params.get('from');

// 3D Card Tilt & Mouse Spotlight
vipCard.addEventListener('mousemove', (e) => {
  const rect = vipCard.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;
  const px = (x / rect.width) * 100;
  const py = (y / rect.height) * 100;

  vipCard.style.setProperty('--mx', `${px}%`);
  vipCard.style.setProperty('--my', `${py}%`);

  const rotateY = ((x / rect.width) - 0.5) * 6;
  const rotateX = ((y / rect.height) - 0.5) * -5;
  vipCard.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
});

vipCard.addEventListener('mouseleave', () => {
  vipCard.style.transform = 'rotateX(0deg) rotateY(0deg)';
});

// Generate Ambient Sparkles
function createSparkles(count = 36) {
  for (let i = 0; i < count; i++) {
    const dot = document.createElement('span');
    dot.className = 'sparkle-dot';
    const size = Math.random() * 5 + 2.5;
    dot.style.width = `${size}px`;
    dot.style.height = `${size}px`;
    dot.style.left = `${Math.random() * 100}%`;
    dot.style.top = `${Math.random() * 100}%`;
    dot.style.setProperty('--dur', `${(Math.random() * 2.5 + 1.6).toFixed(2)}s`);
    dot.style.animationDelay = `${(Math.random() * 3).toFixed(2)}s`;
    sparklesLayer.appendChild(dot);
  }
}
createSparkles();

// Canvas FX: Multi-shape Confetti + Rocket Fireworks
const canvas = document.getElementById('fx-canvas');
const ctx = canvas.getContext('2d');
let confetti = [];
let sparks = [];
let rockets = [];
let animating = false;

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

const palette = ['#ff5c8a', '#ffd166', '#8ecae6', '#ff85a1', '#c77dff', '#2ec4b6', '#fff1b8'];

function launchConfetti(count = 120) {
  for (let i = 0; i < count; i++) {
    confetti.push({
      x: Math.random() * canvas.width,
      y: Math.random() * -canvas.height * 0.4,
      w: Math.random() * 10 + 5,
      h: Math.random() * 6 + 4,
      color: palette[Math.floor(Math.random() * palette.length)],
      vx: (Math.random() - 0.5) * 4.5,
      vy: Math.random() * 3.8 + 2.2,
      rot: Math.random() * 360,
      vRot: (Math.random() - 0.5) * 9,
      isStar: Math.random() > 0.72,
    });
  }
  startLoop();
}

function launchFirework(x, y, count = 54, withSound = false) {
  if (withSound) playFireworkBurstSfx();
  const baseColor = palette[Math.floor(Math.random() * palette.length)];
  for (let i = 0; i < count; i++) {
    const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.18;
    const speed = Math.random() * 5.5 + 1.8;
    sparks.push({
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      alpha: 1,
      decay: Math.random() * 0.016 + 0.012,
      size: Math.random() * 3.2 + 1.6,
      color: Math.random() > 0.32 ? baseColor : '#ffd166',
    });
  }
  startLoop();
}

function launchRocket(targetX, targetY) {
  rockets.push({
    x: targetX + (Math.random() - 0.5) * 60,
    y: canvas.height + 10,
    tx: targetX,
    ty: targetY,
    vx: (targetX - (targetX + (Math.random() - 0.5) * 60)) * 0.04,
    vy: -Math.random() * 4 - 11,
    color: palette[Math.floor(Math.random() * palette.length)],
  });
  startLoop();
}

function launchFireworkShow() {
  for (let i = 0; i < 5; i++) {
    setTimeout(() => {
      const fx = canvas.width * (0.16 + Math.random() * 0.68);
      const fy = canvas.height * (0.14 + Math.random() * 0.32);
      launchRocket(fx, fy);
    }, i * 240);
  }
}

function startLoop() {
  if (!animating) {
    animating = true;
    requestAnimationFrame(tickFX);
  }
}

function drawStar(cx, cy, radius) {
  ctx.beginPath();
  for (let i = 0; i < 5; i++) {
    const angle = (i * 4 * Math.PI) / 5 - Math.PI / 2;
    const x = cx + Math.cos(angle) * radius;
    const y = cy + Math.sin(angle) * radius;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.closePath();
  ctx.fill();
}

function tickFX() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Rockets rising
  rockets = rockets.filter((r) => {
    r.x += r.vx;
    r.y += r.vy;
    r.vy += 0.16;

    ctx.save();
    ctx.fillStyle = '#fff1b8';
    ctx.beginPath();
    ctx.arc(r.x, r.y, 3, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    if (r.y <= r.ty || r.vy >= -1.5) {
      launchFirework(r.x, r.y, 62, true);
      return false;
    }
    return true;
  });

  // Confetti falling
  confetti = confetti.filter((p) => p.y < canvas.height + 24);
  for (const p of confetti) {
    p.x += p.vx;
    p.y += p.vy;
    p.rot += p.vRot;
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate((p.rot * Math.PI) / 180);
    ctx.fillStyle = p.color;
    if (p.isStar) {
      drawStar(0, 0, p.w * 0.6);
    } else {
      ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
    }
    ctx.restore();
  }

  // Firework sparks
  sparks = sparks.filter((s) => s.alpha > 0.02);
  for (const s of sparks) {
    s.x += s.vx;
    s.y += s.vy;
    s.vy += 0.055;
    s.vx *= 0.985;
    s.alpha -= s.decay;
    ctx.save();
    ctx.globalAlpha = Math.max(s.alpha, 0);
    ctx.fillStyle = s.color;
    ctx.beginPath();
    ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  if (confetti.length > 0 || sparks.length > 0 || rockets.length > 0) {
    requestAnimationFrame(tickFX);
  } else {
    animating = false;
  }
}

// Initial VIP celebration
launchConfetti(70);
setTimeout(() => launchFirework(canvas.width * 0.22, canvas.height * 0.24, 42), 300);
setTimeout(() => launchFirework(canvas.width * 0.78, canvas.height * 0.22, 42), 650);

// Interactive Candles
let blown = false;
function toggleCandles() {
  ensureAudioReady();
  blown = !blown;
  if (blown) {
    candlesEl.classList.add('blown');
    candleGlowEl.classList.add('off');
    cakeHintEl.textContent = '✨ Điều ước tuyệt đẹp đã được gửi lên bầu trời! Chúc em mọi sự như ý 🎉';
    blowBtn.querySelector('span').textContent = '🕯️ Thắp lại nến';
    playBlowCandlesSfx();
    setTimeout(playCelebrationFanfareSfx, 280);
    launchConfetti(150);
    launchFireworkShow();
  } else {
    candlesEl.classList.remove('blown');
    candleGlowEl.classList.remove('off');
    cakeHintEl.textContent = 'Nhắm mắt lại, ước một điều thật đẹp rồi nhấn để thổi nến nhé ✨';
    blowBtn.querySelector('span').textContent = '🎂 Thổi nến & Ước nguyện';
    playSparkleChimeSfx(660);
  }
}

cakeEl.addEventListener('click', toggleCandles);
cakeEl.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' || e.key === ' ') {
    e.preventDefault();
    toggleCandles();
  }
});
blowBtn.addEventListener('click', toggleCandles);

// Surprise VIP Gift Ticket
const giftQuotes = [
  'Món quà lớn nhất hôm nay là nụ cười rạng rỡ của em. Chúc tuổi mới của em là hành trình tuyệt vời nhất từ trước đến nay!',
  'Chúc em một năm mới rực rỡ: tiền vào như nước, niềm vui nhân đôi, nỗi buồn chia nửa và luôn được yêu thương hết mực!',
  'Tuổi mới hãy cứ mạnh dạn tỏa sáng theo cách riêng của em — thế giới này luôn đẹp hơn vì có sự hiện diện của em!'
];
let giftIndex = 0;

giftBtn.addEventListener('click', () => {
  ensureAudioReady();
  playCelebrationFanfareSfx();
  giftQuoteEl.textContent = giftQuotes[giftIndex % giftQuotes.length];
  giftIndex++;
  giftReveal.classList.remove('hidden');
  launchConfetti(85);
  const rect = giftBtn.getBoundingClientRect();
  launchFirework(rect.left + rect.width / 2, rect.top, 46, true);
});

// Floating Hearts Button
let heartCount = 99;
const heartEmojis = ['💖', '💝', '✨', '🌸', '💛'];

function spawnHeart(x, y) {
  const el = document.createElement('span');
  el.className = 'floating-heart';
  el.textContent = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
  el.style.left = `${x}px`;
  el.style.top = `${y}px`;
  el.style.setProperty('--dx', `${(Math.random() - 0.5) * 60}px`);
  el.style.setProperty('--dx2', `${(Math.random() - 0.5) * 100}px`);
  heartsLayer.appendChild(el);
  setTimeout(() => el.remove(), 1800);
}

heartBtn.addEventListener('click', () => {
  ensureAudioReady();
  playHeartPopSfx();
  heartCount++;
  heartCountEl.textContent = heartCount;
  const rect = heartBtn.getBoundingClientRect();
  for (let i = 0; i < 4; i++) {
    setTimeout(() => {
      spawnHeart(
        rect.left + rect.width * (0.2 + Math.random() * 0.6),
        rect.top - 6
      );
    }, i * 70);
  }
  if (heartCount % 10 === 0) {
    launchFireworkShow();
  }
});

// Fireworks Button & Background Tap Fireworks
fireworkBtn.addEventListener('click', () => {
  ensureAudioReady();
  launchFireworkShow();
});
document.addEventListener('click', (e) => {
  if (e.target === document.body || e.target.classList.contains('aurora-bg')) {
    ensureAudioReady();
    launchFirework(e.clientX, e.clientY, 38, true);
  }
});

// Theme Toggle (Midnight Royal Night <-> Pearl Champagne Day)
let isNight = true;
themeBtn.addEventListener('click', () => {
  isNight = !isNight;
  document.body.classList.toggle('theme-night', isNight);
  themeBtn.querySelector('.btn-icon').textContent = isNight ? '☀️' : '🌙';
  themeBtn.querySelector('.btn-label').textContent = isNight ? 'Ngọc trai' : 'Hoàng gia';
});

// Interactive Wish Cards
wishCards.forEach((card, idx) => {
  card.addEventListener('click', () => {
    ensureAudioReady();
    playSparkleChimeSfx(523.25 + idx * 65);
    wishCards.forEach((c) => c.classList.remove('active'));
    card.classList.add('active');
    wishToast.textContent = card.dataset.wish;
    wishToast.classList.remove('hidden');
  });
});

// Web Audio API: Happy Birthday Song (Polyphonic Music Box + Chords) & Interactive SFX
let audioCtx = null;
let isPlayingMusic = false;
let userMuted = false;
let musicTimeout = null;
let sfxEnabled = true;

function initAudioContext() {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  }
  if (audioCtx.state === 'suspended') {
    return audioCtx.resume();
  }
  return Promise.resolve();
}

function updateMusicButtonUI() {
  const label = musicBtn.querySelector('.btn-label');
  musicBtn.classList.remove('music-waiting', 'music-playing');
  if (isPlayingMusic) {
    label.textContent = 'Nhạc: Đang phát';
    musicBtn.classList.add('music-playing');
  } else if (userMuted) {
    label.textContent = 'Nhạc: Đã tắt';
  } else {
    label.textContent = 'Bật nhạc sinh nhật';
    musicBtn.classList.add('music-waiting');
  }
}

function startBirthdayMusic() {
  if (isPlayingMusic) return;
  isPlayingMusic = true;
  sfxEnabled = true;
  updateMusicButtonUI();
  clearTimeout(musicTimeout);
  initAudioContext().then(() => {
    if (isPlayingMusic) {
      playMelody(0);
    }
  });
}

function stopBirthdayMusic() {
  isPlayingMusic = false;
  clearTimeout(musicTimeout);
  updateMusicButtonUI();
}

function ensureAudioReady() {
  initAudioContext();
  if (!isPlayingMusic && !userMuted) {
    startBirthdayMusic();
  }
}

// Auto-start Happy Birthday music on the user's first interaction anywhere
document.addEventListener('pointerdown', (e) => {
  if (e.target.closest('#music-btn')) return;
  if (!isPlayingMusic && !userMuted) {
    startBirthdayMusic();
  }
}, { once: true });

// Melody in F Major: [freq, durationSeconds, optionalChordFrequencies]
const melody = [
  [261.63, 0.36], [261.63, 0.24], [293.66, 0.60, [174.61, 220.00]], [261.63, 0.60], [349.23, 0.60], [329.63, 1.05, [130.81, 196.00, 233.08]],
  [261.63, 0.36], [261.63, 0.24], [293.66, 0.60, [130.81, 196.00]], [261.63, 0.60], [392.00, 0.60], [349.23, 1.05, [174.61, 220.00, 261.63]],
  [261.63, 0.36], [261.63, 0.24], [523.25, 0.60, [174.61, 261.63]], [440.00, 0.60], [349.23, 0.60, [116.54, 174.61]], [329.63, 0.60], [293.66, 0.90],
  [466.16, 0.36], [466.16, 0.24], [440.00, 0.60, [174.61, 220.00]], [349.23, 0.60, [130.81, 196.00]], [392.00, 0.60], [349.23, 1.25, [174.61, 220.00, 261.63]],
];

function playNote(freq, dur, chord = null) {
  if (!audioCtx) return;
  const now = audioCtx.currentTime;

  // Celesta / Music Box main tone
  const osc = audioCtx.createOscillator();
  const harmonic = audioCtx.createOscillator();
  const filter = audioCtx.createBiquadFilter();
  const gain = audioCtx.createGain();

  osc.type = 'triangle';
  osc.frequency.value = freq;
  harmonic.type = 'sine';
  harmonic.frequency.value = freq * 2;

  filter.type = 'lowpass';
  filter.frequency.setValueAtTime(2400, now);
  filter.frequency.exponentialRampToValueAtTime(900, now + dur);

  const harmGain = audioCtx.createGain();
  harmGain.gain.setValueAtTime(0.05, now);
  harmGain.gain.exponentialRampToValueAtTime(0.0005, now + dur * 0.75);

  gain.gain.setValueAtTime(0.001, now);
  gain.gain.linearRampToValueAtTime(0.15, now + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.001, now + dur * 0.96);

  osc.connect(filter);
  harmonic.connect(harmGain);
  harmGain.connect(filter);
  filter.connect(gain);
  gain.connect(audioCtx.destination);

  osc.start(now);
  harmonic.start(now);
  osc.stop(now + dur);
  harmonic.stop(now + dur);

  // Warm Harmony Chord Pad
  if (chord && chord.length) {
    chord.forEach((cFreq) => {
      const pad = audioCtx.createOscillator();
      const padGain = audioCtx.createGain();
      pad.type = 'sine';
      pad.frequency.value = cFreq;
      padGain.gain.setValueAtTime(0.001, now);
      padGain.gain.linearRampToValueAtTime(0.038, now + 0.04);
      padGain.gain.exponentialRampToValueAtTime(0.0008, now + dur * 1.15);
      pad.connect(padGain);
      padGain.connect(audioCtx.destination);
      pad.start(now);
      pad.stop(now + dur * 1.2);
    });
  }
}

function playMelody(index = 0) {
  if (!isPlayingMusic) return;
  if (index >= melody.length) {
    musicTimeout = setTimeout(() => playMelody(0), 900);
    return;
  }
  const [freq, dur, chord] = melody[index];
  playNote(freq, dur, chord);
  musicTimeout = setTimeout(() => playMelody(index + 1), dur * 780);
}

// Celebratory Sound Effects (SFX)
function playSparkleChimeSfx(baseFreq = 587.33) {
  if (!sfxEnabled || !audioCtx) return;
  const now = audioCtx.currentTime;
  [1, 1.25, 1.5].forEach((mult, i) => {
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = 'sine';
    osc.frequency.value = baseFreq * mult;
    gain.gain.setValueAtTime(0.001, now + i * 0.05);
    gain.gain.linearRampToValueAtTime(0.07, now + i * 0.05 + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0008, now + i * 0.05 + 0.35);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start(now + i * 0.05);
    osc.stop(now + i * 0.05 + 0.38);
  });
}

function playCelebrationFanfareSfx() {
  if (!sfxEnabled || !audioCtx) return;
  const now = audioCtx.currentTime;
  const notes = [523.25, 659.25, 783.99, 1046.50, 1318.51];
  notes.forEach((f, i) => {
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = 'triangle';
    osc.frequency.value = f;
    const t = now + i * 0.065;
    gain.gain.setValueAtTime(0.001, t);
    gain.gain.linearRampToValueAtTime(0.08, t + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0008, t + 0.55);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start(t);
    osc.stop(t + 0.58);
  });
}

function playHeartPopSfx() {
  if (!sfxEnabled || !audioCtx) return;
  const now = audioCtx.currentTime;
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(420, now);
  osc.frequency.exponentialRampToValueAtTime(880, now + 0.09);
  gain.gain.setValueAtTime(0.1, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.14);
  osc.connect(gain);
  gain.connect(audioCtx.destination);
  osc.start(now);
  osc.stop(now + 0.15);
}

function playNoiseBurst(duration, filterType, startFreq, endFreq, volume) {
  if (!audioCtx) return;
  const now = audioCtx.currentTime;
  const bufferSize = Math.floor(audioCtx.sampleRate * duration);
  const buffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < bufferSize; i++) {
    data[i] = Math.random() * 2 - 1;
  }
  const src = audioCtx.createBufferSource();
  src.buffer = buffer;

  const filter = audioCtx.createBiquadFilter();
  filter.type = filterType;
  filter.frequency.setValueAtTime(startFreq, now);
  filter.frequency.exponentialRampToValueAtTime(endFreq, now + duration);

  const gain = audioCtx.createGain();
  gain.gain.setValueAtTime(volume, now);
  gain.gain.exponentialRampToValueAtTime(0.0008, now + duration);

  src.connect(filter);
  filter.connect(gain);
  gain.connect(audioCtx.destination);
  src.start(now);
  src.stop(now + duration);
}

function playBlowCandlesSfx() {
  if (!sfxEnabled) return;
  playNoiseBurst(0.45, 'bandpass', 1100, 320, 0.16);
}

function playFireworkBurstSfx() {
  if (!sfxEnabled) return;
  playNoiseBurst(0.38, 'lowpass', 1800, 240, 0.1);
}

musicBtn.addEventListener('click', () => {
  initAudioContext();
  if (isPlayingMusic) {
    userMuted = true;
    sfxEnabled = false;
    stopBirthdayMusic();
  } else {
    userMuted = false;
    startBirthdayMusic();
    playSparkleChimeSfx(523.25);
  }
});

// Customize Modal
function openModal() {
  inputName.value = recipientEl.textContent;
  inputSender.value = senderEl.textContent;
  inputMessage.value = messageEl.textContent.trim();
  shareLinkInfo.classList.add('hidden');
  copyLinkBtn.classList.add('hidden');
  modal.classList.remove('hidden');
}

function closeModal() {
  modal.classList.add('hidden');
}

customizeBtn.addEventListener('click', openModal);
cancelModalBtn.addEventListener('click', closeModal);
closeModalX.addEventListener('click', closeModal);
modalBackdrop.addEventListener('click', closeModal);

saveModalBtn.addEventListener('click', () => {
  const name = inputName.value.trim() || 'Tú An';
  const from = inputSender.value.trim() || '— Với tất cả yêu thương 💖';
  const msg = inputMessage.value.trim() || messageEl.textContent;

  syncRecipientName(name);
  senderEl.textContent = from;
  messageEl.textContent = msg;

  const url = new URL(window.location.href);
  url.searchParams.set('name', name);
  url.searchParams.set('from', from);
  url.searchParams.set('msg', msg);
  window.history.replaceState({}, '', url);

  shareLinkInfo.textContent = 'Đã cập nhật thiệp! Bạn có thể bấm "Sao chép link" để gửi ngay cho người nhận.';
  shareLinkInfo.classList.remove('hidden');
  copyLinkBtn.classList.remove('hidden');
});

copyLinkBtn.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(window.location.href);
    shareLinkInfo.textContent = '✅ Đã sao chép đường dẫn thiệp vào bộ nhớ tạm!';
  } catch {
    shareLinkInfo.textContent = 'Hãy sao chép đường dẫn trên thanh địa chỉ trình duyệt nhé!';
  }
});
