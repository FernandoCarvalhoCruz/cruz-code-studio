// Contatos: edite só esta lista. Ela alimenta a section e a janela flutuante.
const INSTAGRAM_URL = 'https://www.instagram.com/cruzcodestudio/';
const INSTAGRAM_NAME = 'Cruz Code';

const contacts = [
  { icon: 'bi-linkedin', label: 'LinkedIn', value: 'fernando-cruz', href: 'https://www.linkedin.com/in/fernando-cruz-676006277/', external: true },
  { icon: 'bi-instagram', label: 'Instagram', value: 'Cruz Code', href: 'https://www.instagram.com/cruzcodestudio/', external: true },
  { icon: 'bi-envelope', label: 'Email', value: 'cruzcodestudioi@gmail.com', href: 'mailto:cruzcodestudioi@gmail.com' },
  { icon: 'bi-telephone', label: 'Phone (Australia)', value: '+61 481 701 526', href: 'tel:+61481701526' },
];

function renderContacts(listEl) {
  contacts.forEach((c) => {
    const li = document.createElement('li');
    const a = document.createElement('a');
    a.className = 'contact-link';
    a.href = c.href;
    if (c.external) {
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
    }

    const icon = document.createElement('i');
    icon.className = `bi ${c.icon}`;
    icon.setAttribute('aria-hidden', 'true');

    const text = document.createElement('span');
    const label = document.createElement('span');
    label.className = 'contact-label';
    label.textContent = c.label;
    const value = document.createElement('span');
    value.className = 'contact-value';
    value.textContent = c.value;
    text.append(label, value);

    a.append(icon, text);
    li.appendChild(a);
    listEl.appendChild(li);
  });
}

renderContacts(document.getElementById('contactList'));
renderContacts(document.getElementById('contactDialogList'));

// botão do topo abre a janela flutuante
const contactDialog = document.getElementById('contactDialog');
const openBtn = document.getElementById('openContact');

openBtn.addEventListener('click', () => contactDialog.showModal());
document.getElementById('contactClose').addEventListener('click', () => contactDialog.close());
contactDialog.addEventListener('click', (e) => { if (e.target === contactDialog) contactDialog.close(); });
contactDialog.addEventListener('close', () => openBtn.focus());

// formulário: abre o app de email com a mensagem já preenchida
const contactForm = document.getElementById('contactForm');
contactForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const data = new FormData(contactForm);
  const subject = encodeURIComponent(`Portfolio contact from ${data.get('name')}`);
  const body = encodeURIComponent(`${data.get('message')}\n\n${data.get('name')}\n${data.get('email')}`);
  window.location.href = `mailto:cruzcodestudioi@gmail.com?subject=${subject}&body=${body}`;
  document.getElementById('contactStatus').textContent = 'Your email app was requested. Send the message there. If it did not open, use the email link alongside this form.';
});
