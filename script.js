// 벽돌깨기 썸네일: 색깔 벽돌 줄 그리기 (몇 칸은 깨진 상태)
(function () {
  const colors = ['#ff7a59', '#ffa94d', '#ffd36b', '#6fd3ca'];   // 코랄·주황·노랑·민트
  const gone = new Set([11, 12, 19, 20, 21, 27, 28, 29, 30]);
  const box = document.getElementById('brickThumb');
  for (let i = 0; i < 32; i++) {
    const b = document.createElement('i');
    b.style.background = colors[Math.floor(i / 8)];
    if (gone.has(i)) b.className = 'gone';
    box.appendChild(b);
  }
})();

// 후원하기: 100만원은 폭죽 + "거짓말!!" 창, 1만원·10만원은 "애걔.. 겨우?" 창
(function () {
  const form = document.getElementById('supportForm');
  const modal = document.getElementById('lieModal');
  const closeBtn = document.getElementById('lieClose');

  const mockModal = document.getElementById('mockModal');
  const mockBox = mockModal.querySelector('.mock');
  const MOCKS = {
    10000: {
      cls: 'm1', color: '#0f7069', face: '🤣',
      sub: '1만원이요? 떡볶이 1인분 값인데요…',
      lol: ['ㅋㅋㅋ', 'ㅋㅋ', '푸핫', 'ㅋㅋㅋㅋ', '풉']
    },
    100000: {
      cls: 'm10', color: '#a8500a', face: '😏',
      sub: '10만원? 에이~ 통 크게 가 보자고요.',
      lol: ['흥', '쯧쯧', '에휴', '흠~', '겨우?']
    }
  };

  function showMock(won) {
    const m = MOCKS[won];
    mockBox.className = 'modal mock ' + m.cls;
    mockBox.style.setProperty('--mc', m.color);
    document.getElementById('mockFace').textContent = m.face;
    document.getElementById('mockSub').textContent = m.sub;
    mockBox.querySelectorAll('.lol').forEach(el => el.remove());
    m.lol.forEach((word, i) => {
      const el = document.createElement('span');
      el.className = 'lol'; el.textContent = word; el.setAttribute('aria-hidden', 'true');
      const spots = [[5, 8], [80, 10], [4, 62], [82, 58], [76, 34]];   // 가장자리에서만 떠오르게
      el.style.left = spots[i % spots.length][0] + '%';
      el.style.top = spots[i % spots.length][1] + '%';
      el.style.animationDelay = (i * 0.35) + 's';
      el.style.setProperty('--r', ((i % 2 ? 1 : -1) * (6 + i * 3)) + 'deg');
      mockBox.appendChild(el);
    });
    // 창을 다시 열 때마다 애니메이션이 처음부터 나오도록
    mockBox.style.animation = 'none'; void mockBox.offsetWidth; mockBox.style.animation = '';
    mockModal.hidden = false;
    document.getElementById('mockUp').focus();
  }

  form.addEventListener('submit', ev => {
    ev.preventDefault();
    const won = Number(form.amount.value);
    if (MOCKS[won]) { showMock(won); return; }
    modal.hidden = false;
    closeBtn.focus();
    fireworks();
  });

  // 축하 폭죽: 여러 곳에서 펑펑 터지고 색종이가 흩날려요 (약 3.5초)
  function fireworks() {
    const cv = document.getElementById('fireworks');
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = cv.getContext('2d');
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const W = cv.width = innerWidth * dpr, H = cv.height = innerHeight * dpr;
    const colors = ['#ff6f91', '#2bb3a6', '#ffbf2e', '#6a7cf0', '#3fbf6b', '#ff7a3d', '#e0457b'];
    const parts = [];
    const burst = (x, y) => {
      const c = colors[Math.floor(Math.random() * colors.length)];
      for (let i = 0; i < 70; i++) {
        const a = Math.random() * Math.PI * 2, s = (2 + Math.random() * 6) * dpr;
        parts.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, life: 1, c: Math.random() < .75 ? c : '#ffbf2e', r: (1.5 + Math.random() * 2) * dpr, type: 'spark' });
      }
    };
    const confetti = () => {
      for (let i = 0; i < 120; i++) {
        parts.push({ x: Math.random() * W, y: -20 * dpr - Math.random() * H * .4, vx: (Math.random() - .5) * 2 * dpr, vy: (2 + Math.random() * 3) * dpr,
          life: 1, c: colors[i % colors.length], w: (6 + Math.random() * 6) * dpr, h: (3 + Math.random() * 4) * dpr, rot: Math.random() * 6.28, vr: (Math.random() - .5) * .3, type: 'paper' });
      }
    };
    // 0.35초 간격으로 7번 펑, 처음에 색종이
    confetti();
    for (let k = 0; k < 7; k++) setTimeout(() => burst(W * (.15 + Math.random() * .7), H * (.15 + Math.random() * .4)), k * 350);
    const start = performance.now();
    cancelAnimationFrame(fireworks.raf);
    (function tick(now) {
      ctx.clearRect(0, 0, W, H);
      for (let i = parts.length - 1; i >= 0; i--) {
        const p = parts[i];
        if (p.type === 'spark') {
          p.vx *= .97; p.vy = p.vy * .97 + .08 * dpr; p.life -= .014;
          ctx.globalAlpha = Math.max(p.life, 0); ctx.fillStyle = p.c;
          ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.283); ctx.fill();
        } else {
          p.rot += p.vr; p.vx += Math.sin(now / 300 + i) * .02 * dpr;
          if (now - start > 2600) p.life -= .02;
          ctx.globalAlpha = Math.max(p.life, 0); ctx.fillStyle = p.c;
          ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot); ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h); ctx.restore();
        }
        p.x += p.vx; p.y += p.vy;
        if (p.life <= 0 || p.y > H + 40 * dpr) parts.splice(i, 1);
      }
      ctx.globalAlpha = 1;
      if (parts.length || now - start < 2500) fireworks.raf = requestAnimationFrame(tick);
      else ctx.clearRect(0, 0, W, H);
    })(start);
  }

  // "100만원으로 올리기": 100만원을 골라 주고 반짝 강조
  document.getElementById('mockUp').addEventListener('click', () => {
    const vip = document.getElementById('vipAmount');
    vip.querySelector('input').checked = true;
    closeAll();
    vip.classList.remove('flash'); void vip.offsetWidth; vip.classList.add('flash');
    setTimeout(() => vip.classList.remove('flash'), 1600);
    form.querySelector('button[type="submit"]').focus();
  });
  document.getElementById('mockNo').addEventListener('click', closeAll);

  function closeAll() { modal.hidden = true; mockModal.hidden = true; }
  closeBtn.addEventListener('click', closeAll);
  [modal, mockModal].forEach(bg => bg.addEventListener('click', ev => { if (ev.target === bg) closeAll(); }));
  document.addEventListener('keydown', ev => { if (ev.key === 'Escape') closeAll(); });
})();
