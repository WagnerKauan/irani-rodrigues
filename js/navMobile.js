document.addEventListener('DOMContentLoaded', () => {
      const mobileMenuOpen = document.getElementById('mobile-menu-open');
      const mobileMenuClose = document.getElementById('mobile-menu-close');
      const mobileMenu = document.getElementById('mobile-menu');
      const mobileOverlay = document.getElementById('mobile-overlay');
      const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

      function openMenu() {
        mobileOverlay.classList.remove('opacity-0', 'pointer-events-none');
        mobileOverlay.classList.add('opacity-100', 'pointer-events-auto');
        
        mobileMenu.classList.remove('opacity-0', 'pointer-events-none', 'translate-y-[-20px]');
        mobileMenu.classList.add('opacity-100', 'pointer-events-auto', 'translate-y-0');
      }

      function closeMenu() {
        mobileOverlay.classList.remove('opacity-100', 'pointer-events-auto');
        mobileOverlay.classList.add('opacity-0', 'pointer-events-none');
        
        mobileMenu.classList.remove('opacity-100', 'pointer-events-auto', 'translate-y-0');
        mobileMenu.classList.add('opacity-0', 'pointer-events-none', 'translate-y-[-20px]');
      }

      if (mobileMenuOpen) mobileMenuOpen.addEventListener('click', openMenu);
      if (mobileMenuClose) mobileMenuClose.addEventListener('click', closeMenu);
      if (mobileOverlay) mobileOverlay.addEventListener('click', closeMenu);

      mobileNavLinks.forEach(link => {
        link.addEventListener('click', closeMenu);
      });
    });