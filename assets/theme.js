/* Shared theme + behavior — PTCB prep portfolio (red theme) */
/* Loaded AFTER the Tailwind Play CDN script. */

tailwind.config = {
  theme: {
    extend: {
      colors: {
        surface: {
          DEFAULT: '#0B1220',
          card: '#111A2C',
          raised: '#16223A',
        },
        accent: {
          DEFAULT: '#F87171',
          dim: '#7F1D1D',
        },
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
        serif: ['Merriweather', 'ui-serif', 'Georgia', 'serif'],
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        'fade-up': 'fade-up .6s ease-out both',
      },
    },
  },
};

/* ---------- Active nav link (set data-page on <body>) ---------- */
(() => {
  const page = document.body.dataset.page;
  document.querySelectorAll('[data-nav]').forEach(a => {
    if (a.dataset.nav === page) a.classList.add('text-accent');
  });
})();

/* ---------- Mobile menu ---------- */
(() => {
  const btn = document.getElementById('menuBtn');
  if (!btn) return;
  const menu = document.getElementById('mobileMenu');
  const iconOpen = document.getElementById('iconOpen');
  const iconClose = document.getElementById('iconClose');
  btn.addEventListener('click', () => {
    const open = menu.classList.toggle('hidden') === false;
    iconOpen.classList.toggle('hidden', open);
    iconClose.classList.toggle('hidden', !open);
    btn.setAttribute('aria-expanded', String(open));
  });
  menu.querySelectorAll('a').forEach(a =>
    a.addEventListener('click', () => {
      menu.classList.add('hidden');
      iconOpen.classList.remove('hidden');
      iconClose.classList.add('hidden');
      btn.setAttribute('aria-expanded', 'false');
    })
  );
})();

/* ---------- Contact form (contact.html) — delivers to marcailagan21@gmail.com ---------- */
(() => {
  const form = document.getElementById('contactForm');
  if (!form) return;

  const btn = document.getElementById('sendBtn');
  const status = document.getElementById('formStatus');
  const ENDPOINT = 'https://formsubmit.co/ajax/marcailagan21@gmail.com';

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    // Honeypot: bots fill _honey; humans never see it.
    if (form.elements['_honey'] && form.elements['_honey'].value) {
      status.textContent = '✓ Sent.';
      form.reset();
      return;
    }

    btn.disabled = true;
    status.textContent = '…';
    status.className = 'font-mono text-xs text-slate-400';

    try {
      const res = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify({
          _subject: 'Portfolio contact: ' + (form.elements['subject'].value || 'New message'),
          _template: 'box',
          _captcha: 'false',
          name: form.elements['name'].value,
          email: form.elements['email'].value,
          subject: form.elements['subject'].value,
          message: form.elements['message'].value,
        }),
      });

      if (res.ok) {
        status.textContent = '✓ Message sent — talk soon!';
        status.className = 'font-mono text-xs text-red-300';
        form.reset();
      } else {
        throw new Error('HTTP ' + res.status);
      }
    } catch (err) {
      status.textContent = '✗ Send failed — email marcailagan21@gmail.com directly.';
      status.className = 'font-mono text-xs text-amber-300';
    } finally {
      btn.disabled = false;
    }
  });
})();

/* ---------- Animated terminal (home page only) ---------- */
(() => {
  const body = document.getElementById('termBody');
  if (!body) return;

  const SCRIPT = [
    { cmd: 'cat resume.md', out: [
      'Marc Anthony Ilagan',
      'Inland Empire',
      '',
      'OBJECTIVE',
      '  Pharmacy-technician student ready to apply classroom knowledge',
      '  and technical skills in a hands-on clinical setting.',
      '',
      'EDUCATION',
      '  Pharmacy Technology Training Program, ASHP Accredited',
      '  San Bernardino Valley College — completion 06/2027',
      '    coursework: outpatient/inpatient pharmacy practice,',
      '    pharmacology, drug dosage calculations',
      '  Business Administration (Info Systems concentration)',
      '  University of California, Riverside — completed 09/2022',
      '',
      'SKILLS',
      '  Pharmacy operations: prescription processing, reconstitution,',
      '  unit-dose packaging, non-sterile compounding, aseptic technique',
      '  Clinical readiness: communication, professional behavior, time mgmt',
      '  Calculations: oral & IV admixture calculations',
      '  Technology: QS/1 NRx Pharmacy Management, Canvas LMS, MS Office',
      '  Other: typing 64 WPM',
      '',
      'EXPERIENCE',
      '  Shift Supervisor — Office Depot, Ontario CA (Nov/2025–Aug/2026)',
      '    Secured a $30k B2B bulk-book sale; when in-store fulfillment',
      '    fell through, arranged store credit to preserve the sale and the',
      '    client relationship. Primary escalation point for customer',
      '    concerns; supervised a 10-person team and drove consistent',
      '    service and operational targets.',
      '  Print Associate — Office Depot, Rancho Cucamonga CA (Feb/2025–Nov/2025)',
      '    Managed 75+ business and retail client orders per week under tight',
      '    deadlines; troubleshot software and equipment in real time to keep',
      '    workflow efficient; built long-term client relationships that drove',
      '    repeat business and retention.',
      '',
      'CERTIFICATIONS',
      '  CPR / Basic Life Support — American Heart Association',
      '  References available upon request',
    ] },
    { cmd: 'status --availability', out: [] },
  ];

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function autoScroll() {
    // Keep the caret in view while typing, but only if the user hasn't scrolled up to read
    const dist = body.scrollHeight - body.scrollTop - body.clientHeight;
    if (dist < 80) body.scrollTop = body.scrollHeight;
  }

  function addLine(text, cls) {
    const div = document.createElement('div');
    div.className = cls;
    div.textContent = text;
    body.appendChild(div);
    autoScroll();
    return div;
  }

  async function typeCommand(cmd) {
    const line = addLine('', 'flex gap-2');
    const prompt = document.createElement('span');
    prompt.className = 'text-accent shrink-0';
    prompt.textContent = '➜ ~';
    const typed = document.createElement('span');
    const caret = document.createElement('span');
    caret.className = 'caret';
    line.append(prompt, typed, caret);

    if (reduceMotion) {
      typed.textContent = cmd;
      caret.remove();
      return;
    }
    for (const ch of cmd) {
      typed.textContent += ch;
      await new Promise(r => setTimeout(r, 45 + Math.random() * 60));
    }
    await new Promise(r => setTimeout(r, 350));
    caret.remove();
  }

  async function playScript() {
    await new Promise(r => setTimeout(r, 600));

    for (const step of SCRIPT) {
      await typeCommand(step.cmd);

      if (step.out.length) {
        for (const o of step.out) {
          if (reduceMotion) {
            addLine(o, 'text-slate-300');
          } else {
            await new Promise(r => setTimeout(r, 250));
            addLine(o, 'text-slate-300');
          }
        }
      }
      if (!reduceMotion) await new Promise(r => setTimeout(r, 500));
    }

    await typeCommand('status --availability');
    addLine('  available: yes  ·  notice: 2 weeks  ·  shifts: PT/FT + weekends', 'text-slate-300');
    addLine('', '');
  }

  playScript();
})();
