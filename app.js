/**
 * GK Edu Tech - Main Application Script
 */

// --- 1. COURSES DATABASE (With high-resolution real coding images) ---
const coursesData = [
  {
    id: 'job-generator',
    title: 'Job Generator Program',
    category: 'Coding Basics',
    image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=600&q=80',
    rating: 5,
    duration: '12 Weeks',
    lessons: 48,
    instructor: 'Dean Bheemaneni',
    price: 'Free Preview',
    desc: 'Our flagship placement-readiness program. Specifically designed to transform students from absolute basics into core software developer candidates suitable for recruitment drives.',
    syllabus: [
      'Foundations of Logic & Pseudo-coding',
      'Core Programming Syntax (Java/Python/C++)',
      'Debugging Techniques & Interactive Environments',
      'Resume Development & Personal Coding Portfolios',
      'Mock Technical Panels & Technical Writing'
    ]
  },
  {
    id: 'dsa-solving',
    title: 'Data Structures with Problem Solving',
    category: 'Adv Coding',
    image: 'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=600&q=80',
    rating: 5,
    duration: '10 Weeks',
    lessons: 40,
    instructor: 'Sanjay Reddy',
    price: 'Free Preview',
    desc: 'Unlock intermediate algorithmic capabilities. Dive deep into standard computer science concepts, memory layouts, complexity optimizations, and coding patterns.',
    syllabus: [
      'Complexity Analysis (Big O Notation)',
      'Arrays, Linked Lists, Stack & Queues',
      'Trees, BST, & Graph Implementations',
      'Sorting and Searching Algorithmic Designs',
      'Recursion & Backtracking Algorithms'
    ]
  },
  {
    id: 'dynamic-prog',
    title: 'Dynamic Programming Masterclass',
    category: 'Programmer',
    image: 'https://images.unsplash.com/photo-1605379399642-870262d3d051?auto=format&fit=crop&w=600&q=80',
    rating: 5,
    duration: '8 Weeks',
    lessons: 32,
    instructor: 'Amit Verma',
    price: 'Free Preview',
    desc: 'Take your technical interview performance to absolute peak levels. Master dynamic programming paradigms, recursion trees, and dynamic optimization matrices.',
    syllabus: [
      'Recursion Refactoring & Memoization',
      'Tabulation (Bottom-Up) Techniques',
      '1D and 2D DP Array Optimization Problems',
      'Knapsack & LCS Subproblem Variants',
      'Bitmasking & Dynamic Grid Puzzles'
    ]
  },
  {
    id: 'greedy-method',
    title: 'Greedy Method & Optimizations',
    category: 'Programmer',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=600&q=80',
    rating: 5,
    duration: '6 Weeks',
    lessons: 24,
    instructor: 'Amit Verma',
    price: 'Free Preview',
    desc: 'Learn greedy heuristics, fractional knapsacks, interval partitioning, and graph optimization algorithms to crack top-tier tech placement evaluations.',
    syllabus: [
      'Greedy choice property & Optimal substructure',
      'Activity Selection & Interval Scheduling',
      'Kruskal’s and Prim’s Minimum Spanning Trees',
      'Huffman Coding and Data Compressions',
      'Dijkstra’s Shortest Path Formulations'
    ]
  },
  {
    id: 'python-basics',
    title: 'Python Coding Foundations',
    category: 'Coding Basics',
    image: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=600&q=80',
    rating: 4.8,
    duration: '6 Weeks',
    lessons: 30,
    instructor: 'Kiran Kumar',
    price: 'Free Preview',
    desc: 'The perfect launchpad for beginners. Build simple automation scripts, parse file lines, and understand object-oriented programming concepts using Python.',
    syllabus: [
      'Variables, Conditions & Loops',
      'Functions and Modular Structures',
      'Data Structures (Lists, Tuples, Dictionaries)',
      'File Handling & Exception Controls',
      'Introduction to Object Oriented Programming'
    ]
  },
  {
    id: 'java-development',
    title: 'Advanced Java Programming',
    category: 'Adv Coding',
    image: 'https://images.unsplash.com/photo-1573164713988-8665fc963095?auto=format&fit=crop&w=600&q=80',
    rating: 4.9,
    duration: '8 Weeks',
    lessons: 36,
    instructor: 'Sanjay Reddy',
    price: 'Free Preview',
    desc: 'Deep dive into concurrent execution models, streams, garbage collections, and architectural frameworks inside the enterprise-ready Java ecosystem.',
    syllabus: [
      'OOP Deep Dive & Design Patterns',
      'Java Collections Framework & Generics',
      'Multi-threading & Concurrent APIs',
      'Java Lambda Expressions & Streams API',
      'Unit Testing with JUnit and Mockito'
    ]
  }
];

// --- 2. DOM CONTENT LOADING & ROUTING ---
document.addEventListener('DOMContentLoaded', () => {
  initApp();
});

function initApp() {
  // Navigation elements
  const header = document.getElementById('site-header');
  const navLinks = document.querySelectorAll('.nav-link-trigger');
  const viewSections = document.querySelectorAll('.view-section');
  const mobileToggle = document.getElementById('mobile-menu-toggle');
  
  // Carousel elements
  const slides = document.querySelectorAll('.slide');
  const dots = document.querySelectorAll('.dot');
  
  // Modal elements
  const modal = document.getElementById('course-detail-modal');
  const modalClose = document.getElementById('modal-close-btn');
  
  // Track scroll for sticky navbar
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('header-scrolled');
    } else {
      header.classList.remove('header-scrolled');
    }
  });

  // Mobile menu toggle click
  mobileToggle.addEventListener('click', () => {
    document.body.classList.toggle('mobile-menu-active');
  });

  // SPA View Switcher
  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const targetView = link.getAttribute('data-target');
      const filterCategory = link.getAttribute('data-filter');

      // Close mobile menu if active
      document.body.classList.remove('mobile-menu-active');

      switchView(targetView);

      // Active state styling on nav items
      navLinks.forEach(item => item.classList.remove('active'));
      const matchingNav = document.querySelector(`.nav-links a[data-target="${targetView}"]`);
      if (matchingNav) matchingNav.classList.add('active');

      // Apply course filters if switching to Courses via category card clicks
      if (targetView === 'courses') {
        const filterVal = filterCategory || 'All';
        const filterBtn = document.querySelector(`.filter-btn[data-filter="${filterVal}"]`);
        if (filterBtn) {
          filterBtn.click();
        }
      }
    });
  });

  function switchView(viewId) {
    viewSections.forEach(section => {
      section.classList.remove('view-active');
    });

    const targetSection = document.getElementById(`${viewId}-view`);
    if (targetSection) {
      targetSection.classList.add('view-active');
      window.scrollTo(0, 0);

      // Trigger counter animation if entering the About view
      if (viewId === 'about') {
        triggerStatsCounter();
      }
    }
  }

  // --- 3. HERO SLIDER LOGIC ---
  let currentSlide = 0;
  let slideInterval = setInterval(nextSlide, 5000);

  function nextSlide() {
    goToSlide(currentSlide + 1);
  }

  function goToSlide(n) {
    slides[currentSlide].classList.remove('active');
    dots[currentSlide].classList.remove('active');
    currentSlide = (n + slides.length) % slides.length;
    slides[currentSlide].classList.add('active');
    dots[currentSlide].classList.add('active');
  }

  dots.forEach(dot => {
    dot.addEventListener('click', () => {
      clearInterval(slideInterval);
      const slideIndex = parseInt(dot.getAttribute('data-slide'));
      goToSlide(slideIndex);
      slideInterval = setInterval(nextSlide, 5000);
    });
  });

  // --- 4. RENDER COURSES ---
  const featuredTrack = document.getElementById('featured-courses-track');
  const allCoursesGrid = document.getElementById('all-courses-grid');
  
  renderFeaturedCourses();
  renderAllCourses(coursesData);

  function renderFeaturedCourses() {
    if (!featuredTrack) return;
    featuredTrack.innerHTML = '';
    // Show first 4 courses on Home featured track
    coursesData.slice(0, 4).forEach(course => {
      featuredTrack.appendChild(createCourseCard(course));
    });
  }

  function renderAllCourses(coursesList) {
    if (!allCoursesGrid) return;
    allCoursesGrid.innerHTML = '';
    
    if (coursesList.length === 0) {
      allCoursesGrid.innerHTML = `
        <div style="grid-column: 1/-1; text-align: center; padding: 40px; color: var(--text-muted);">
          <i class="fa-solid fa-folder-open" style="font-size: 3rem; margin-bottom: 15px; color: var(--purple);"></i>
          <h3>No courses match your search keywords</h3>
        </div>
      `;
      return;
    }

    coursesList.forEach(course => {
      allCoursesGrid.appendChild(createCourseCard(course));
    });
  }

  function createCourseCard(course) {
    const card = document.createElement('div');
    card.className = `course-card`;
    card.setAttribute('data-category', course.category);
    
    let starsHtml = '';
    const fullStars = Math.floor(course.rating);
    for (let i = 0; i < 5; i++) {
      if (i < fullStars) {
        starsHtml += '<i class="fa-solid fa-star" style="color: var(--accent);"></i>';
      } else {
        starsHtml += '<i class="fa-regular fa-star" style="color: var(--accent);"></i>';
      }
    }

    card.innerHTML = `
      <div class="course-img-wrapper">
        <img src="${course.image}" alt="${course.title}">
        <span class="course-tag">${course.category}</span>
      </div>
      <div class="course-info">
        <h3>${course.title}</h3>
        <div style="display: flex; align-items: center; gap: 5px; margin-bottom: 10px; font-size: 0.85rem;">
          ${starsHtml} <span style="color: var(--text-muted); margin-left: 5px;">(${course.rating})</span>
        </div>
        <p style="color: var(--text-muted); font-size: 0.88rem; line-height: 1.5; margin-bottom: 20px; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden;">
          ${course.desc}
        </p>
        <div class="course-meta">
          <span><i class="fa-solid fa-clock" style="margin-right: 5px; color: var(--primary);"></i> ${course.duration}</span>
          <span><i class="fa-solid fa-book" style="margin-right: 5px; color: var(--primary);"></i> ${course.lessons} Lessons</span>
        </div>
        <a href="#" class="course-preview-btn" data-id="${course.id}">Preview Syllabus</a>
      </div>
    `;

    // Click to open preview modal
    card.querySelector('.course-preview-btn').addEventListener('click', (e) => {
      e.preventDefault();
      openCourseModal(course);
    });

    return card;
  }

  // --- 5. COURSE FILTERING AND SEARCH ---
  const filterButtons = document.querySelectorAll('.filter-btn');
  const searchInput = document.getElementById('courses-search-input');
  let activeFilter = 'All';
  let activeSearch = '';

  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      filterButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeFilter = btn.getAttribute('data-filter');
      applyFilters();
    });
  });

  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      activeSearch = e.target.value.toLowerCase().trim();
      applyFilters();
    });
  }

  function applyFilters() {
    let filtered = coursesData;
    
    // Apply Category Filter
    if (activeFilter !== 'All') {
      filtered = filtered.filter(c => c.category === activeFilter);
    }

    // Apply Search Filter
    if (activeSearch !== '') {
      filtered = filtered.filter(c => 
        c.title.toLowerCase().includes(activeSearch) || 
        c.desc.toLowerCase().includes(activeSearch)
      );
    }

    renderAllCourses(filtered);
  }

  // --- 6. COURSE DETAIL MODAL ---
  function openCourseModal(course) {
    const modalBody = document.getElementById('modal-card-body');
    if (!modalBody) return;

    let syllabusLiHtml = '';
    course.syllabus.forEach(item => {
      syllabusLiHtml += `<li><i class="fa-solid fa-circle-play"></i> ${item}</li>`;
    });

    modalBody.innerHTML = `
      <img src="${course.image}" alt="${course.title}" class="modal-header-img">
      <h3>${course.title}</h3>
      
      <div class="modal-meta-grid">
        <div class="modal-meta-item">
          <strong>Duration</strong>
          <span>${course.duration}</span>
        </div>
        <div class="modal-meta-item">
          <strong>Curriculum</strong>
          <span>${course.lessons} Lessons</span>
        </div>
        <div class="modal-meta-item">
          <strong>Instructor</strong>
          <span>${course.instructor}</span>
        </div>
      </div>

      <h4>Course Overview</h4>
      <p>${course.desc}</p>

      <h4>Syllabus Content</h4>
      <ul class="syllabus-list">
        ${syllabusLiHtml}
      </ul>

      <button class="btn btn-primary" id="enroll-modal-btn" style="width: 100%;">Enroll in Free Trial</button>
    `;

    modal.classList.add('active');
    document.body.style.overflow = 'hidden';

    // Enroll from modal action
    document.getElementById('enroll-modal-btn').addEventListener('click', () => {
      modal.classList.remove('active');
      document.body.style.overflow = '';
      switchView('contact');
      showToast('Redirected to enrollment request. Fill out the contact form to confirm your seat!');
    });
  }

  // Close modal click
  modalClose.addEventListener('click', () => {
    modal.classList.remove('active');
    document.body.style.overflow = '';
  });

  // Close modal when clicking outside card
  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      modal.classList.remove('active');
      document.body.style.overflow = '';
    }
  });
  // --- 7. COUNTDOWN TIMER (Removed) ---
  
  // --- 8. STATS COUNTER ANIMATION ---
  let statsTriggered = false;

  function triggerStatsCounter() {
    if (statsTriggered) return;
    statsTriggered = true;

    const counterElements = document.querySelectorAll('.stat-num');
    counterElements.forEach(counter => {
      const target = parseInt(counter.getAttribute('data-val'));
      const duration = 1500; // 1.5 seconds animation
      const steps = 60;
      const stepTime = duration / steps;
      let currentVal = 0;
      const increment = target / steps;

      const timer = setInterval(() => {
        currentVal += increment;
        if (currentVal >= target) {
          clearInterval(timer);
          counter.innerText = target + (target === 90 ? '%' : '+');
        } else {
          counter.innerText = Math.floor(currentVal) + '+';
        }
      }, stepTime);
    });
  }

  // --- 9. FORM VALIDATIONS & TOASTS ---
  const contactForm = document.getElementById('contact-us-form');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const name = document.getElementById('contact-name').value.trim();
      const email = document.getElementById('contact-email').value.trim();
      const subject = document.getElementById('contact-subject').value.trim();
      const message = document.getElementById('contact-message').value.trim();

      if (!name || !email || !subject || !message) {
        showToast('Please fill out all fields inside the enquiry form!', 'warning');
        return;
      }

      // Success
      showToast(`Thank you, ${name}! Your enquiry message has been received. Our HR team will contact you shortly.`);
      contactForm.reset();
    });
  }

  // Toast Functionality
  function showToast(text, type = 'success') {
    const area = document.getElementById('toast-notification-area');
    if (!area) return;

    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    
    let icon = '<i class="fa-solid fa-circle-check"></i>';
    if (type === 'warning') {
      icon = '<i class="fa-solid fa-triangle-exclamation"></i>';
    }

    toast.innerHTML = `${icon} <span>${text}</span>`;
    area.appendChild(toast);

    // Trigger animation
    setTimeout(() => {
      toast.classList.add('active');
    }, 10);

    // Remove toast after 4 seconds
    setTimeout(() => {
      toast.classList.remove('active');
      setTimeout(() => {
        toast.remove();
      }, 500);
    }, 4000);
  }
}
