// Career timeline: para editar ou adicionar etapas, mexa só nesta lista.
// `start` (AAAA-MM) é usado para calcular o tempo entre um ponto e o próximo.
(() => {
const events = [
  {
    date: 'Mar 2023',
    start: '2023-03',
    title: 'Academic Background & First Steps',
    summary: 'Began studying Systems Analysis and Development and Computer Science at UFABC.',
    meta: ['Federal University of ABC (UFABC), Brazil', 'Systems Analysis and Development & Computer Science'],
    points: [
      'In 2023, I began my academic journey studying Systems Analysis and Development, alongside Computer Science at the Federal University of ABC (UFABC), Brazil.',
      'During this period, I developed my first programming skills and gained hands-on experience with technologies such as HTML, CSS, JavaScript, React, React Native, and Python. This was where my interest in software engineering and problem-solving began to take shape.',
    ],
    tags: ['HTML', 'CSS', 'JavaScript', 'React', 'React Native', 'Python'],
  },
  {
    date: 'Jan 2024',
    start: '2024-01',
    title: 'First Professional Experience',
    summary: 'Started as a Strategic Planning Intern, building a training website and my first Python automations.',
    meta: ['Strategic Planning Intern', 'Jan 2024 – Nov 2024 (11 mos)'],
    points: [
      'In January 2024, I started my first professional role as a Strategic Planning Intern.',
      'One of my main responsibilities was developing a training website designed to support both internal employees and users. During this period, I also began developing my first Python automation projects, focusing on streamlining repetitive tasks and improving operational efficiency.',
    ],
    tags: ['HTML5', 'CSS3', 'JavaScript', 'Python'],
  },
  {
    date: 'Nov 2024',
    start: '2024-11',
    title: 'Promotion to Junior Developer',
    summary: "Promoted to Junior Developer in the bank's Payments department.",
    meta: ["Junior Developer, bank's Payments department", 'Nov 2024 – Dec 2025 (1 yr 2 mos)'],
    points: [
      "In November 2024, I was promoted to Junior Developer within the bank's Payments department. My main projects and responsibilities included:",
      "Financial Automation System: Developed a Python-based system to automate the allocation of supplier expenses across the bank's internal cost centres.",
      'Platform Maintenance: Contributed to the maintenance and improvement of a PHP-based management platform.',
      'Interactive Web Game: Designed and developed a custom Tetris-themed web game for a corporate event using HTML5, CSS3, and JavaScript.',
      'These experiences strengthened my software development skills and gave me valuable exposure to real-world business systems, automation, and application development.',
    ],
    tags: ['Python', 'PHP', 'HTML5', 'CSS3', 'JavaScript'],
  },
  {
    date: 'Jan 2026',
    start: '2026-01',
    title: 'International Experience & Career Development',
    summary: 'Moved to Australia to study and improve my English, focusing on Full-Stack and Cybersecurity.',
    meta: ['Australia', 'International study experience'],
    points: [
      'In January 2026, I began a new chapter in my professional journey by moving to Australia to pursue an international study experience and improve my English proficiency.',
      'My goal is to expand my technical expertise, specialising in Full-Stack Development and Cybersecurity, while further developing my skills in mobile application development using React Native.',
      'I see this experience as an opportunity to broaden my perspective, explore new technologies, and develop solutions that meet international standards.',
    ],
    tags: ['Full-Stack', 'Cybersecurity', 'React Native'],
  },
  {
    date: 'Oct 2026',
    start: '2026-10',
    title: 'Specialisation in Cybersecurity',
    summary: 'Began studying Cybersecurity, focused on secure software development in the age of AI.',
    meta: ['Cybersecurity', 'Ongoing'],
    points: [
      'In October 2026, I began my studies in Cybersecurity, driven by a growing interest in the relationship between software development, artificial intelligence, and information security.',
      'I believe the rapid advancement of AI will fundamentally transform the software development landscape. As AI-powered tools make application development increasingly accessible, more developers will be able to build and deploy complex systems without necessarily having a solid foundation in secure coding practices.',
      'This creates a significant challenge for the future of cybersecurity: the growing gap between the speed of software development and the implementation of effective security practices.',
      'My focus is to understand and address this challenge by combining software engineering principles with security-oriented development, vulnerability assessment, and secure application architecture.',
      'I believe security should not be treated as an afterthought or an additional layer, but as a fundamental part of the entire software development lifecycle.',
    ],
    tags: ['Cybersecurity', 'Secure Coding', 'AI'],
  },
];

const el = (tag, className, text) => {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
};

// Tempo entre duas datas "AAAA-MM": "10 mos", "1 yr 2 mos", "1 yr"...
function formatGap(from, to) {
  const [y1, m1] = from.split('-').map(Number);
  const [y2, m2] = to.split('-').map(Number);
  const total = (y2 - y1) * 12 + (m2 - m1);
  const years = Math.floor(total / 12);
  const months = total % 12;
  const parts = [];
  if (years) parts.push(`${years} yr${years > 1 ? 's' : ''}`);
  if (months) parts.push(`${months} mo${months > 1 ? 's' : ''}`);
  return parts.join(' ') || '< 1 mo';
}

const endpointsEl = document.getElementById('endpoints');
const dialog = document.getElementById('timelineDialog');
const dTitle = document.getElementById('tlTitle');
const dMeta = document.getElementById('tlMeta');
const dBody = document.getElementById('tlBody');
const dTags = document.getElementById('tlTags');
let lastTrigger = null;

events.forEach((ev, i) => {
  const li = el('li', i % 2 ? 'right' : 'left');

  const card = el('button', 'tl-card');
  card.type = 'button';
  card.setAttribute('aria-haspopup', 'dialog');
  card.append(el('span', 'tl-date', ev.date), el('span', 'tl-name', ev.title), el('span', 'tl-sum', ev.summary));
  card.addEventListener('click', () => openDialog(ev, card));

  const axis = el('span', 'axis');
  axis.setAttribute('aria-hidden', 'true');

  li.append(card, axis);
  endpointsEl.appendChild(li);

  // rótulo de tempo entre este ponto e o próximo
  const next = events[i + 1];
  if (next) {
    const gapItem = el('li', 'gap-item');
    gapItem.setAttribute('aria-hidden', 'true');
    gapItem.appendChild(el('span', 'gap-label', formatGap(ev.start, next.start)));
    endpointsEl.appendChild(gapItem);
  }
});

function openDialog(ev, trigger) {
  lastTrigger = trigger;
  dTitle.textContent = ev.title;
  dMeta.replaceChildren(...ev.meta.map((line) => el('span', '', line)));
  dBody.replaceChildren(...ev.points.map((p) => el('li', '', p)));
  dTags.replaceChildren(...(ev.tags || []).map((t) => el('li', '', t)));
  dialog.showModal();
}

document.getElementById('tlClose').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', (e) => { if (e.target === dialog) dialog.close(); });
dialog.addEventListener('close', () => lastTrigger?.focus());
})();