// Navegación móvil
const menuButton = document.getElementById('menuButton');
const navigation = document.getElementById('navigation');
menuButton.addEventListener('click', () => {
  const opened = navigation.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(opened));
  menuButton.textContent = opened ? '×' : '☰';
});
navigation.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  navigation.classList.remove('open');
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.textContent = '☰';
}));

// Aparición progresiva de las secciones al desplazarse
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in-view');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.appear').forEach(item => revealObserver.observe(item));

// Barra de progreso de lectura
const readingLine = document.getElementById('readingLine');
window.addEventListener('scroll', () => {
  const total = document.documentElement.scrollHeight - window.innerHeight;
  readingLine.style.width = `${total > 0 ? (window.scrollY / total) * 100 : 0}%`;
});

// Paneles desplegables para consultar el contenido completo de cada unidad
document.querySelectorAll('.expand-button').forEach(button => {
  button.addEventListener('click', () => {
    const panel = document.getElementById(button.dataset.panel);
    const opened = panel.classList.toggle('open');
    button.querySelector('b').textContent = opened ? '−' : '＋';
    button.firstChild.textContent = opened ? 'Ocultar contenido ' : 'Explorar contenido ';
  });
});
