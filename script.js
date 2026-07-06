document.addEventListener('DOMContentLoaded', () => {

  // ==========================================
  // 1. EFECTO TRANSPARENCIA NAVBAR AL HACER SCROLL
  // ==========================================
  const header = document.getElementById('header');

  const handleScroll = () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  };

  // Ejecutar al cargar por si el usuario recarga a mitad de página
  handleScroll();
  window.addEventListener('scroll', handleScroll);


  // ==========================================
  // 2. INTERSECTION OBSERVER (Animaciones al hacer scroll)
  // ==========================================
  const observerOptions = {
    root: null,
    rootMargin: '0px 0px -10% 0px', // Dispara la animación un poco antes de que toque el fondo
    threshold: 0.1
  };

  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        // Añade la clase que activa el CSS (opacity: 1, translate: 0)
        entry.target.classList.add('is-visible');
        
        // Dejar de observar una vez que ya apareció
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  // Seleccionar todos los elementos con la clase base de animación
  const animElements = document.querySelectorAll('.animate-on-scroll');
  animElements.forEach(el => observer.observe(el));


  // ==========================================
  // 3. MENÚ MOBILE SIMPLE (Toggle)
  // ==========================================
  // Para mantener el código limpio sin librerías, implementamos un toggle básico
  const mobileBtn = document.getElementById('mobile-menu-btn');
  const nav = document.querySelector('.header__nav');
  const headerBtn = document.querySelector('.header .btn');

  if(mobileBtn) {
    mobileBtn.addEventListener('click', () => {
      // Toggle visual básico cambiando display por CSS inline para móviles
      const isHidden = window.getComputedStyle(nav).display === 'none';
      if (isHidden) {
        nav.style.display = 'flex';
        nav.style.flexDirection = 'column';
        nav.style.position = 'absolute';
        nav.style.top = '100%';
        nav.style.left = '0';
        nav.style.width = '100%';
        nav.style.background = 'rgba(26, 24, 24, 0.98)';
        nav.style.padding = '20px 5%';
        nav.style.gap = '20px';
        
        if(headerBtn) {
          headerBtn.style.display = 'inline-flex';
          headerBtn.style.marginTop = '20px';
        }
      } else {
        nav.style.display = '';
        if(headerBtn) headerBtn.style.display = '';
      }
    });
  }

});