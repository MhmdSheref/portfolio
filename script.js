/* ============================================
   MOHAMED SHEREF — Portfolio Scripts
   Particle Canvas, Scroll Animations, Project Modal
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

  // ── Particle Canvas Background ──
  const canvas = document.getElementById('particle-canvas');
  const ctx = canvas.getContext('2d');
  let particles = [];
  let mouse = { x: null, y: null };
  let animationId;

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  class Particle {
    constructor() {
      this.reset();
    }
    reset() {
      this.x = Math.random() * canvas.width;
      this.y = Math.random() * canvas.height;
      this.size = Math.random() * 1.5 + 0.5;
      this.speedX = (Math.random() - 0.5) * 0.3;
      this.speedY = (Math.random() - 0.5) * 0.3;
      this.opacity = Math.random() * 0.5 + 0.1;
    }
    update() {
      this.x += this.speedX;
      this.y += this.speedY;
      if (this.x < 0 || this.x > canvas.width) this.speedX *= -1;
      if (this.y < 0 || this.y > canvas.height) this.speedY *= -1;
    }
    draw() {
      ctx.beginPath();
      ctx.fillStyle = `rgba(0, 212, 255, ${this.opacity})`;
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  function initParticles() {
    particles = [];
    const count = Math.min(Math.floor((canvas.width * canvas.height) / 12000), 120);
    for (let i = 0; i < count; i++) {
      particles.push(new Particle());
    }
  }

  function connectParticles() {
    for (let a = 0; a < particles.length; a++) {
      for (let b = a + 1; b < particles.length; b++) {
        const dx = particles[a].x - particles[b].x;
        const dy = particles[a].y - particles[b].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 120) {
          const opacity = (1 - dist / 120) * 0.12;
          ctx.strokeStyle = `rgba(0, 212, 255, ${opacity})`;
          ctx.lineWidth = 0.5;
          ctx.beginPath();
          ctx.moveTo(particles[a].x, particles[a].y);
          ctx.lineTo(particles[b].x, particles[b].y);
          ctx.stroke();
        }
      }
    }
  }

  function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => { p.update(); p.draw(); });
    connectParticles();
    animationId = requestAnimationFrame(animateParticles);
  }

  resizeCanvas();
  initParticles();
  animateParticles();

  window.addEventListener('resize', () => {
    resizeCanvas();
    initParticles();
  });

  // ── Navbar Scroll Effect ──
  const navbar = document.querySelector('.navbar');
  const navLinks = document.querySelectorAll('.nav-links a');
  const sections = document.querySelectorAll('section[id]');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    // Active nav link
    let current = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 120;
      if (window.scrollY >= sectionTop) {
        current = section.getAttribute('id');
      }
    });
    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  });

  // ── Mobile Nav ──
  const hamburger = document.querySelector('.nav-hamburger');
  const navMenu = document.querySelector('.nav-links');

  if (hamburger) {
    hamburger.addEventListener('click', () => {
      navMenu.classList.toggle('open');
    });

    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('open');
      });
    });
  }

  // ── Scroll Reveal ──
  const revealElements = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

  revealElements.forEach(el => observer.observe(el));

  // ── Project Modal ──
  const projectCards = document.querySelectorAll('.project-card');
  const modalOverlay = document.getElementById('project-modal-overlay');
  const modalClose = document.querySelector('.modal-close');

  const projectData = {
    notiva: {
      title: 'Notiva — AI Study Platform',
      category: 'Full-Stack AI',
      image: 'images/notiva.png',
      desc: 'The AI-powered all-in-one study platform. Upload once and get flashcards, songs, videos, infographics, exams, and intelligent file classification. Google Gemini sits at the center of every feature.',
      highlights: [
        'Upload course materials once, get 6 different study formats',
        'Gemini-powered flashcards, exams with STEM figure generation',
        'Song generation from course content via Suno integration',
        'Intelligent file classification and organization',
        'Visual dependency graph for prerequisite management',
        'Built with Next.js 16, TypeScript, and Supabase'
      ],
      tags: ['Next.js', 'TypeScript', 'Supabase', 'Gemini API', 'Manim'],
      link: 'https://notiva-eg.vercel.app/',
      github: 'https://github.com/Notivo-EG/Notivo'
    },
    supplychain: {
      title: 'StockOut — Supply Chain RL',
      category: 'Research / AI',
      image: 'images/supply-chain.png',
      desc: 'End-to-end research project addressing drug shortages in Egypt through deep reinforcement learning. Formulated supply chain dynamics as a Markov Decision Process and trained a PPO agent. Includes an interactive game where players compete against the AI.',
      highlights: [
        'Spearheaded all phases from mathematical modeling to implementation',
        'Formulated problem as a Markov Decision Process (MDP)',
        'Trained a Proximal Policy Optimization (PPO) agent',
        'Interactive "Supply Chain Commander" game with 3 difficulty levels',
        'Players compete against the AI to minimize total costs',
        '2nd Place Winner at 14th UG Engineering Mathematics Research Forum'
      ],
      tags: ['Python', 'Deep RL', 'PPO', 'React', 'Research'],
      link: 'https://stockout.vercel.app/',
      github: 'https://github.com/MhmdSheref/MDP'
    },
    mpr: {
      title: 'SBME-MPR Medical Viewer',
      category: 'Medical Imaging',
      image: 'images/mpr-viewer.png',
      desc: 'A comprehensive desktop application for robust 2D and 3D visualization and manipulation of NIfTI and DICOM volumetric medical data, with integrated AI models for automated spatial orientation detection.',
      highlights: [
        'Multi-Planar Reconstruction for volumetric medical data',
        'Supports NIfTI and DICOM formats',
        'TensorFlow AI for automated spatial orientation detection',
        'Custom oblique slicing and blood flow simulation',
        '3D volume rendering with PyVista'
      ],
      tags: ['Python', 'PyQt5', 'PyVista', 'TensorFlow', 'DICOM'],
      github: 'https://github.com/Medin-Egypt/SBME-MPR'
    },
    blog: {
      title: 'Personal Blog & Mind-Map',
      category: 'Creative Web',
      image: 'images/blog-mindmap.png',
      desc: 'A personal blog with a unique interactive mind-map homepage where each blog post is a node on a force-directed graph of connected thoughts. Built for exploring ideas in programming, design, game dev, and introspection.',
      highlights: [
        'Unique mind-map homepage using force-directed graph',
        'Blog posts as explorable, connected thought nodes',
        'Covers programming, design, game dev, and introspection',
        'Built with Next.js and force-graph library',
        'Includes The Lab™ — an interactive code playground'
      ],
      tags: ['Next.js', 'JavaScript', 'Force-Graph', 'Blog'],
      link: 'https://mhmdsheref.vercel.app/',
      github: 'https://github.com/MhmdSheref/personalpage'
    },
    medseg: {
      title: 'MEDSEG — Medical Segmentation',
      category: 'Machine Learning',
      image: 'images/medseg.png',
      desc: 'A medical segmentation and visualization utility for comparing the results of 3 different AI models on medical imaging data. Provides side-by-side comparisons with quantitative metrics.',
      highlights: [
        'Compares 3 different AI segmentation models',
        'Side-by-side visualization of results',
        'Quantitative metrics for model evaluation',
        'Interactive notebook-based workflow',
        '4 stars on GitHub'
      ],
      tags: ['Python', 'TensorFlow', 'Medical AI', 'Notebook'],
      github: 'https://github.com/MhmdSheref/MEDSEG'
    },
    pixelsorter: {
      title: 'Pixel Sorter — Glitch Art Tool',
      category: 'Creative Code',
      image: 'images/pixel-sorter.jpg',
      desc: 'A creative coding tool that produces stunning glitch art by algorithmically sorting pixels in photographs. Inspired by the philosophy that beauty can emerge from breaking the rules.',
      highlights: [
        'Algorithmic pixel sorting for glitch art effects',
        'Customizable sorting parameters and thresholds',
        'Inspired by "the freedom of breaking the rules"',
        'Produces unique, generative visual art'
      ],
      tags: ['Python', 'Image Processing', 'Generative Art'],
      github: 'https://github.com/MhmdSheref/Pixel-Sorter'
    }
  };

  function openModal(projectKey) {
    const data = projectData[projectKey];
    if (!data) return;

    document.getElementById('modal-img').src = data.image;
    document.getElementById('modal-img').alt = data.title;
    document.getElementById('modal-category').textContent = data.category;
    document.getElementById('modal-title').textContent = data.title;
    document.getElementById('modal-desc').textContent = data.desc;

    const highlightsList = document.getElementById('modal-highlights');
    highlightsList.innerHTML = data.highlights.map(h => `<li>${h}</li>`).join('');

    const tagsContainer = document.getElementById('modal-tags');
    tagsContainer.innerHTML = data.tags.map(t => `<span class="project-tag">${t}</span>`).join('');

    const linksContainer = document.getElementById('modal-links');
    let linksHTML = '';
    if (data.github) {
      linksHTML += `<a href="${data.github}" target="_blank" rel="noopener" class="project-link">
        <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
        GitHub
      </a>`;
    }
    if (data.link) {
      linksHTML += `<a href="${data.link}" target="_blank" rel="noopener" class="project-link">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>
        Live Demo
      </a>`;
    }
    linksContainer.innerHTML = linksHTML;

    modalOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    modalOverlay.classList.remove('active');
    document.body.style.overflow = '';
  }

  projectCards.forEach(card => {
    card.addEventListener('click', (e) => {
      if (e.target.closest('.project-link')) return;
      openModal(card.dataset.project);
    });
  });

  if (modalClose) modalClose.addEventListener('click', closeModal);
  if (modalOverlay) {
    modalOverlay.addEventListener('click', (e) => {
      if (e.target === modalOverlay) closeModal();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
  });

  // ── Typed Effect for Greeting ──
  const greetingEl = document.querySelector('.hero-greeting');
  if (greetingEl) {
    const text = greetingEl.textContent;
    greetingEl.textContent = '';
    let i = 0;
    function typeChar() {
      if (i < text.length) {
        greetingEl.textContent += text[i];
        i++;
        setTimeout(typeChar, 50);
      }
    }
    // wait for fade-in animation
    setTimeout(typeChar, 800);
  }

});
