//putting navbar links in an element ([0] means we only have one, so we're getting the first link only? Research!!)
const navBarLinks = document.getElementsByClassName('navbar-links')[0]

document.addEventListener('DOMContentLoaded', () => {
  // Gallery elements
  const slides = Array.from(document.querySelectorAll('.gallery-slide'));
  const prevBtn = document.querySelector('.prev-btn');
  const nextBtn = document.querySelector('.next-btn');
  const dotsContainer = document.querySelector('.gallery-dots');

  let currentIndex = 0;

  // Set initial state
  function updateActiveSlide(index) {
    slides.forEach((slide, i) => {
      if (i === index) {
        slide.classList.add('active');
      } else {
        slide.classList.remove('active');
      }
    });
  }

  updateActiveSlide(currentIndex);

  // Create dots
  slides.forEach((_, index) => {
    const dot = document.createElement('div');
    dot.classList.add('dot');
    if (index === 0) dot.classList.add('active');
    dot.addEventListener('click', () => goToSlide(index));
    dotsContainer.appendChild(dot);
  });

  function goToSlide(index) {
    currentIndex = index;
    updateActiveSlide(currentIndex);
    updateDots(currentIndex);
  }

  function updateDots(index) {
    const dots = document.querySelectorAll('.dot');
    dots.forEach((dot, i) => {
      if (i === index) {
        dot.classList.add('active');
      } else {
        dot.classList.remove('active');
      }
    });
  }

  // Modal setup
  const modal = document.createElement('div');
  modal.className = 'modal';
  document.body.appendChild(modal);

  const modalContent = document.createElement('div');
  modalContent.className = 'modal-content';
  modal.appendChild(modalContent);

  const closeBtn = document.createElement('button');
  closeBtn.className = 'modal-close';
  closeBtn.innerHTML = '×';
  modal.appendChild(closeBtn);

  // Create modal navigation buttons
  const modalPrevBtn = document.createElement('button');
  modalPrevBtn.className = 'modal-nav-btn prev';
  modalPrevBtn.innerHTML = '&lt;';
  modal.appendChild(modalPrevBtn);

  const modalNextBtn = document.createElement('button');
  modalNextBtn.className = 'modal-nav-btn next';
  modalNextBtn.innerHTML = '&gt;';
  modal.appendChild(modalNextBtn);

  let modalCurrentIndex = 0;

  // Modal functionality
  function showModal() {
    // Always use the current visible slide as the starting point
    modalCurrentIndex = currentIndex;
    const imgSrc = slides[modalCurrentIndex].querySelector('img').src;
    modalContent.innerHTML = `<img src="${imgSrc}" alt="Enlarged view">`;
    modal.classList.add('active');
  }

  // Add click event to the entire gallery container
  const galleryContainer = document.querySelector('.gallery-container');
  galleryContainer.addEventListener('click', (e) => {
    // Only trigger if clicking on the track or a slide, not the navigation buttons
    if (!e.target.classList.contains('gallery-btn')) {
      showModal();
    }
  });

  // Navigation buttons
  prevBtn.addEventListener('click', (e) => {
    e.stopPropagation(); // Prevent gallery click
    const newIndex = (currentIndex - 1 + slides.length) % slides.length;
    goToSlide(newIndex);
  });

  nextBtn.addEventListener('click', (e) => {
    e.stopPropagation(); // Prevent gallery click
    const newIndex = (currentIndex + 1) % slides.length;
    goToSlide(newIndex);
  });

  // Modal navigation
  modalPrevBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    modalCurrentIndex = (modalCurrentIndex - 1 + slides.length) % slides.length;
    const imgSrc = slides[modalCurrentIndex].querySelector('img').src;
    modalContent.innerHTML = `<img src="${imgSrc}" alt="Enlarged view">`;
  });

  modalNextBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    modalCurrentIndex = (modalCurrentIndex + 1) % slides.length;
    const imgSrc = slides[modalCurrentIndex].querySelector('img').src;
    modalContent.innerHTML = `<img src="${imgSrc}" alt="Enlarged view">`;
  });

  // Keyboard navigation
  document.addEventListener('keydown', (e) => {
    if (modal.classList.contains('active')) {
      if (e.key === 'ArrowLeft') {
        modalCurrentIndex = (modalCurrentIndex - 1 + slides.length) % slides.length;
        const imgSrc = slides[modalCurrentIndex].querySelector('img').src;
        modalContent.innerHTML = `<img src="${imgSrc}" alt="Enlarged view">`;
      } else if (e.key === 'ArrowRight') {
        modalCurrentIndex = (modalCurrentIndex + 1) % slides.length;
        const imgSrc = slides[modalCurrentIndex].querySelector('img').src;
        modalContent.innerHTML = `<img src="${imgSrc}" alt="Enlarged view">`;
      } else if (e.key === 'Escape') {
        modal.classList.remove('active');
      }
    }
  });

  // Close modal handlers
  closeBtn.addEventListener('click', () => {
    modal.classList.remove('active');
  });

  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      modal.classList.remove('active');
    }
  });
});

const hamburgerButton = document.querySelector('.navbar-toggle');
const navbarLinks = document.querySelector('.navbar-links');

if (hamburgerButton) {
  hamburgerButton.addEventListener('click', () => {
    hamburgerButton.classList.toggle('active');
    navbarLinks.classList.toggle('active');
  });

  // Close menu when a link is clicked
  const menuLinks = document.querySelectorAll('.navbar-links li a');
  menuLinks.forEach(link => {
    link.addEventListener('click', () => {
      hamburgerButton.classList.remove('active');
      navbarLinks.classList.remove('active');
    });
  });
}