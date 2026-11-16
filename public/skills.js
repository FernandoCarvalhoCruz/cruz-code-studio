// Skills: para editar ou adicionar, mexa só nesta lista.
// Cada skill usa `img` (arquivo em Img/) ou `icon` (Bootstrap Icons).
const groups = [
  {
    title: 'Core',
    featured: true,
    items: [
      {
        name: 'Python',
        img: 'python.png',
        level: 'Strongest',
        note: 'My main language: automation, back-end and data work.',
        tags: ['Flask', 'FastAPI'],
      },
      {
        name: 'JavaScript',
        img: 'js.png',
        level: 'Strong',
        note: 'Interactive web apps and front-end logic.',
      },
      {
        name: 'React Native',
        img: 'physics.png',
        level: 'Strong',
        note: 'Mobile apps, at the same level as JavaScript.',
      },
    ],
  },
  {
    title: 'Front-end foundations',
    items: [
      { name: 'HTML5', img: 'html-5.png', note: 'Semantic, responsive layouts.' },
      { name: 'CSS3', img: 'css-3.png', note: 'Custom layouts, animations and responsive design.' },
    ],
  },
  {
    title: 'Back-end',
    items: [
      { name: 'PHP', img: 'php.png', note: 'Maintained and supported production systems at the bank.' },
      { name: 'Node.js', img: 'programing.png', note: 'Server-side JavaScript.' },
    ],
  },
  {
    title: 'Data & tools',
    items: [
      { name: 'MySQL', img: '[CITYPNG.COM]HD MySQL Logo Transparent Background - 2000x2000.png', note: 'Used in past projects.' },
      { name: 'GitHub', img: 'github-sign.png', note: 'Version control and collaboration.' },
    ],
  },
  {
    title: 'Currently studying',
    learning: true,
    items: [
      {
        name: 'Cybersecurity',
        icon: 'bi-shield-lock',
        level: 'Learning',
        note: 'Secure coding, vulnerability assessment and secure architecture.',
      },
    ],
  },
];

const IMG_PATH = 'Img/';

const el = (tag, className, text) => {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
};

function buildIcon(skill) {
  const fallback = () => {
    const i = el('i', 'bi bi-code-slash sk-icon');
    i.setAttribute('aria-hidden', 'true');
    return i;
  };

  if (skill.icon) {
    const i = el('i', `bi ${skill.icon} sk-icon`);
    i.setAttribute('aria-hidden', 'true');
    return i;
  }

  const img = el('img', 'sk-icon');
  img.src = IMG_PATH + skill.img;
  img.alt = '';
  // se a imagem ainda não existir, mostra um ícone no lugar
  img.addEventListener('error', () => img.replaceWith(fallback()));
  return img;
}

function buildCard(skill, group) {
  const card = el('article', 'sk-card');
  if (group.featured) card.classList.add('featured');
  if (group.learning) card.classList.add('learning');

  const body = el('div', 'sk-body');
  const top = el('div', 'sk-top');
  top.append(el('h3', 'sk-name', skill.name));
  if (skill.level) top.append(el('span', 'sk-level', skill.level));

  body.append(top, el('p', 'sk-note', skill.note));

  if (skill.tags) {
    const chips = el('ul', 'sk-chips');
    skill.tags.forEach((t) => chips.append(el('li', '', t)));
    body.append(chips);
  }

  card.append(buildIcon(skill), body);
  return card;
}

const root = document.getElementById('skillsRoot');

groups.forEach((group) => {
  const section = el('div', 'sk-group');
  section.append(el('h2', 'sk-group-title', group.title));

  const grid = el('div', group.featured ? 'sk-grid sk-grid-featured' : 'sk-grid');
  group.items.forEach((skill) => grid.append(buildCard(skill, group)));

  section.append(grid);
  root.append(section);
});