document.addEventListener('DOMContentLoaded', () => {
  // 1. Mobile Navigation Toggle
  const menuToggle = document.getElementById('menu-toggle');
  const navLinks = document.getElementById('nav-links');

  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      navLinks.classList.toggle('active');
      
      // Animate hamburger lines
      const spans = menuToggle.querySelectorAll('span');
      if (navLinks.classList.contains('active')) {
        spans[0].style.transform = 'translateY(9px) rotate(45deg)';
        spans[1].style.opacity = '0';
        spans[2].style.transform = 'translateY(-9px) rotate(-45deg)';
      } else {
        spans[0].style.transform = 'none';
        spans[1].style.opacity = '1';
        spans[2].style.transform = 'none';
      }
    });

    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
      if (!navLinks.contains(e.target) && !menuToggle.contains(e.target)) {
        if (navLinks.classList.contains('active')) {
          navLinks.classList.remove('active');
          const spans = menuToggle.querySelectorAll('span');
          spans[0].style.transform = 'none';
          spans[1].style.opacity = '1';
          spans[2].style.transform = 'none';
        }
      }
    });
  }

  // 2. Active Link Highlighting
  const currentPath = window.location.pathname;
  const navAnchors = document.querySelectorAll('.nav-links a');
  
  navAnchors.forEach(anchor => {
    const href = anchor.getAttribute('href');
    if (!href) return;
    
    // Check if the current pathname matches or ends with the href attribute
    if (
      currentPath.endsWith(href) || 
      (currentPath.endsWith('/') && href === 'index.html') ||
      (currentPath === '' && href === 'index.html')
    ) {
      anchor.classList.add('active');
    } else {
      anchor.classList.remove('active');
    }
  });

  // 3. Wishlist Interactivity (Heart Toggle)
  document.addEventListener('click', (e) => {
    const wishlistBtn = e.target.closest('.btn-wishlist');
    if (wishlistBtn) {
      e.preventDefault();
      wishlistBtn.classList.toggle('active');
      
      // Simple visual toast indication
      const isActive = wishlistBtn.classList.contains('active');
      showToast(isActive ? 'Added to wishlist!' : 'Removed from wishlist!');
    }
  });

  // 4. Global Toast Notification System
  window.showToast = function(message) {
    // Check if toast container already exists, if not create one
    let toastContainer = document.getElementById('toast-container');
    if (!toastContainer) {
      toastContainer = document.createElement('div');
      toastContainer.id = 'toast-container';
      toastContainer.style.position = 'fixed';
      toastContainer.style.bottom = '24px';
      toastContainer.style.right = '24px';
      toastContainer.style.zIndex = '9999';
      toastContainer.style.display = 'flex';
      toastContainer.style.flexDirection = 'column';
      toastContainer.style.gap = '10px';
      document.body.appendChild(toastContainer);
    }

    const toast = document.createElement('div');
    toast.className = 'toast-notification';
    toast.innerHTML = `
      <div style="
        background-color: #0F172A; 
        color: #FFFFFF; 
        padding: 12px 24px; 
        border-radius: 8px; 
        font-family: 'Poppins', sans-serif;
        font-size: 13px; 
        font-weight: 500;
        box-shadow: 0 4px 12px rgba(15, 23, 42, 0.15);
        border: 1px solid #334155;
        display: flex;
        align-items: center;
        gap: 8px;
        transform: translateY(20px);
        opacity: 0;
        transition: transform 0.3s ease, opacity 0.3s ease;
      ">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#3B82F6" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <circle cx="12" cy="12" r="10"></circle>
          <line x1="12" y1="16" x2="12" y2="12"></line>
          <line x1="12" y1="8" x2="12.01" y2="8"></line>
        </svg>
        <span>${message}</span>
      </div>
    `;

    toastContainer.appendChild(toast);
    
    // Animate in
    setTimeout(() => {
      const innerToast = toast.firstElementChild;
      innerToast.style.transform = 'translateY(0)';
      innerToast.style.opacity = '1';
    }, 50);

    // Animate out and remove
    setTimeout(() => {
      const innerToast = toast.firstElementChild;
      if (innerToast) {
        innerToast.style.transform = 'translateY(20px)';
        innerToast.style.opacity = '0';
        setTimeout(() => {
          toast.remove();
        }, 300);
      }
    }, 3000);
  };

  // 5. Testimonials Slider Navigation Logic
  const track = document.getElementById('testimonials-track');
  const prevBtn = document.getElementById('testimonial-prev');
  const nextBtn = document.getElementById('testimonial-next');

  if (track && prevBtn && nextBtn) {
    const cards = track.querySelectorAll('.testimonial-card');
    let currentIndex = 0;

    function updateSlider() {
      if (cards.length === 0) return;
      
      const cardWidth = cards[0].offsetWidth;
      const style = window.getComputedStyle(track);
      const gap = parseFloat(style.gap) || 0;
      
      // Calculate translation offset
      const shift = currentIndex * (cardWidth + gap);
      track.style.transform = `translateX(-${shift}px)`;
      
      // Update buttons disabled states
      prevBtn.disabled = currentIndex === 0;
      
      // Calculate the boundary based on viewport visibility
      const container = track.parentElement;
      const containerWidth = container ? container.offsetWidth : window.innerWidth;
      const visibleCount = Math.floor(containerWidth / (cardWidth + gap));
      const maxVisibleIndex = cards.length - (visibleCount > 0 ? visibleCount : 1);
      const isAtEnd = currentIndex >= Math.max(0, maxVisibleIndex);
      
      nextBtn.disabled = isAtEnd;

      // Dynamic boundary classes for overlay fading masks
      if (container) {
        if (currentIndex === 0) {
          container.classList.add('at-start');
        } else {
          container.classList.remove('at-start');
        }
        
        if (isAtEnd) {
          container.classList.add('at-end');
        } else {
          container.classList.remove('at-end');
        }
      }
    }

    nextBtn.addEventListener('click', () => {
      const containerWidth = track.parentElement.offsetWidth;
      const cardWidth = cards[0].offsetWidth;
      const style = window.getComputedStyle(track);
      const gap = parseFloat(style.gap) || 0;
      const visibleCount = Math.floor(containerWidth / (cardWidth + gap));
      const maxVisibleIndex = cards.length - (visibleCount > 0 ? visibleCount : 1);
      
      if (currentIndex < maxVisibleIndex) {
        currentIndex++;
        updateSlider();
      }
    });

    prevBtn.addEventListener('click', () => {
      if (currentIndex > 0) {
        currentIndex--;
        updateSlider();
      }
    });

    // Debounced resize handler for premium performance
    let resizeTimeout;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimeout);
      resizeTimeout = setTimeout(() => {
        updateSlider();
      }, 100);
    });

    // Initial slider rendering
    updateSlider();
  }
});
