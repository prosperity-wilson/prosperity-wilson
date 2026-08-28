(() => {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const nav = document.getElementById('navbar');
  const toggle = document.getElementById('menu-toggle');
  const menu = document.getElementById('mobile-menu');

  const updateNav = () => nav?.classList.toggle('scrolled', window.scrollY > 24);
  window.addEventListener('scroll', updateNav, {passive:true});
  updateNav();

  function closeMenu(){
    menu?.classList.remove('open');
    toggle?.classList.remove('open');
    toggle?.setAttribute('aria-expanded','false');
    menu?.setAttribute('aria-hidden','true');
  }
  toggle?.addEventListener('click', () => {
    const open = !menu.classList.contains('open');
    menu.classList.toggle('open', open);
    toggle.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', String(open));
    menu.setAttribute('aria-hidden', String(!open));
  });
  menu?.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMenu));
  document.addEventListener('keydown', e => { if(e.key === 'Escape') closeMenu(); });

  const reveal = document.querySelectorAll('[data-reveal]');
  if(reduce || !('IntersectionObserver' in window)){
    reveal.forEach(el => el.classList.add('revealed'));
  } else {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if(!entry.isIntersecting) return;
        const delay = Number(entry.target.dataset.delay || 0);
        setTimeout(() => entry.target.classList.add('revealed'), delay);
        observer.unobserve(entry.target);
      });
    }, {threshold:.12, rootMargin:'0px 0px -45px'});
    reveal.forEach(el => observer.observe(el));
  }

  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', e => {
      const id = link.getAttribute('href');
      if(id === '#') return;
      const target = document.querySelector(id);
      if(!target) return;
      e.preventDefault();
      const top = target.getBoundingClientRect().top + window.scrollY - (nav?.offsetHeight || 0);
      window.scrollTo({top, behavior: reduce ? 'auto' : 'smooth'});
    });
  });

  const year = document.getElementById('year');
  if(year) year.textContent = new Date().getFullYear();
})();