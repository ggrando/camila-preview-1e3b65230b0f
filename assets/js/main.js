/* Camila — interações mínimas: menu, linha do cabeçalho, botão de WhatsApp no mobile. Sem dependências. */
(() => {
  const $ = (s) => document.querySelector(s);
  const header = $('#header'), btn = $('#menu-btn'), nav = $('#nav'), fab = $('#fab');

  if (btn && nav) {
    const set = (open) => {
      nav.classList.toggle('is-open', open);
      btn.setAttribute('aria-expanded', String(open));
      btn.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
      document.documentElement.style.overflow = open ? 'hidden' : '';
    };
    btn.addEventListener('click', () => set(btn.getAttribute('aria-expanded') !== 'true'));
    nav.addEventListener('click', (e) => { if (e.target.closest('a')) set(false); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && btn.getAttribute('aria-expanded') === 'true') { set(false); btn.focus(); } });
    matchMedia('(min-width: 62.01rem)').addEventListener('change', (e) => e.matches && set(false));
  }

  const onScroll = () => {
    const y = window.scrollY;
    header && header.classList.toggle('is-stuck', y > 8);
    fab && fab.classList.toggle('is-visible', y > 480);
  };
  onScroll();
  addEventListener('scroll', onScroll, { passive: true });

  if (/[?&]static=1/.test(location.search)) document.documentElement.classList.add('static'); // capturas de tela sem animação
  const items = document.querySelectorAll('.glance li, .social__card, .idea, .mode, .step, .topics li, .facts > div, .area');
  if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    }), { rootMargin: '0px 0px -8% 0px' });
    items.forEach((el) => {
      el.classList.add('rv');
      el.style.setProperty('--i', [...el.parentNode.children].indexOf(el));
      io.observe(el);
    });
  }
})();
