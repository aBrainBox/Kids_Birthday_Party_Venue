document.addEventListener('DOMContentLoaded', () => {
  /* =========================================
     Theme Toggle (Dark/Light)
     ========================================= */
  const themeToggles = document.querySelectorAll('.theme-toggle');
  const htmlEl = document.documentElement;
  
  // Check local storage or system preference
  const currentTheme = localStorage.getItem('theme');
  if (currentTheme === 'dark') {
    htmlEl.classList.add('dark-mode');
  } else if (currentTheme === 'light') {
    htmlEl.classList.remove('dark-mode');
  } else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
    htmlEl.classList.add('dark-mode');
  }

  function updateThemeIcons() {
    const isDark = htmlEl.classList.contains('dark-mode');
    themeToggles.forEach(toggle => {
      const icon = toggle.querySelector('i');
      if (icon) {
        icon.className = isDark ? 'bi bi-sun' : 'bi bi-moon-stars';
      }
    });
  }
  
  // Set initial icons
  updateThemeIcons();

  themeToggles.forEach(toggle => {
    toggle.addEventListener('click', () => {
      htmlEl.classList.toggle('dark-mode');
      const isDark = htmlEl.classList.contains('dark-mode');
      localStorage.setItem('theme', isDark ? 'dark' : 'light');
      updateThemeIcons();
    });
  });

  /* =========================================
     RTL Toggle
     ========================================= */
  const rtlToggles = document.querySelectorAll('.rtl-toggle');
  const bsLink = document.querySelector('link[href*="bootstrap.min.css"]');
  
  function updateRTL(isRtl) {
    if (isRtl) {
      htmlEl.setAttribute('dir', 'rtl');
      if (bsLink && !bsLink.href.includes('bootstrap.rtl.min.css')) {
        bsLink.href = 'https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/css/bootstrap.rtl.min.css';
      }
    } else {
      htmlEl.setAttribute('dir', 'ltr');
      if (bsLink && bsLink.href.includes('bootstrap.rtl.min.css')) {
        bsLink.href = 'https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/css/bootstrap.min.css';
      }
    }
  }

  // Check local storage for RTL preference
  const currentDir = localStorage.getItem('dir');
  updateRTL(currentDir === 'rtl');

  rtlToggles.forEach(toggle => {
    toggle.addEventListener('click', () => {
      const isRtl = htmlEl.getAttribute('dir') === 'rtl';
      if (isRtl) {
        updateRTL(false);
        localStorage.setItem('dir', 'ltr');
      } else {
        updateRTL(true);
        localStorage.setItem('dir', 'rtl');
      }
    });
  });

  /* =========================================
     Mobile Sidebar
     ========================================= */
  const hamburger = document.querySelector('.hamburger');
  const sidebar = document.querySelector('.mobile-sidebar');
  const overlay = document.querySelector('.sidebar-overlay');
  const closeSidebarBtn = document.querySelector('.close-sidebar');

  function openSidebar() {
    if (sidebar && overlay) {
      sidebar.classList.add('open');
      overlay.classList.add('open');
      document.body.classList.add('lock-scroll');
    }
  }

  function closeSidebar() {
    if (sidebar && overlay) {
      sidebar.classList.remove('open');
      overlay.classList.remove('open');
      document.body.classList.remove('lock-scroll');
    }
  }

  if (hamburger) {
    hamburger.addEventListener('click', openSidebar);
  }
  
  if (closeSidebarBtn) {
    closeSidebarBtn.addEventListener('click', closeSidebar);
  }
  
  if (overlay) {
    overlay.addEventListener('click', closeSidebar);
  }

  /* =========================================
     Scroll Animations
     ========================================= */
  const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.15
  };

  const scrollObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  const animatedElements = document.querySelectorAll('.animate-fade-up, .animate-fade-left, .animate-scale');
  animatedElements.forEach(el => {
    el.classList.add('animate-on-scroll');
    scrollObserver.observe(el);
  });

  /* =========================================
     Active Navigation Link
     ========================================= */
  const currentLocation = window.location.pathname;
  const navLinks = document.querySelectorAll('.nav-link, .mobile-nav-link');
  
  navLinks.forEach(link => {
    const href = link.getAttribute('href');
    if (href && (currentLocation.includes(href) || (currentLocation.endsWith('/') && href === 'index.html'))) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });
});

// Global toggle password function
window.togglePasswordVisibility = function(inputId, iconSpan) {
  const input = document.getElementById(inputId);
  if (!input) return;
  const icon = iconSpan.querySelector('i');
  
  if (input.type === 'password') {
    input.type = 'text';
    icon.classList.remove('bi-eye');
    icon.classList.add('bi-eye-slash');
  } else {
    input.type = 'password';
    icon.classList.remove('bi-eye-slash');
    icon.classList.add('bi-eye');
  }
};
