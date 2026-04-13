// ==================== THREE.JS BACKGROUND (Rotating Torus Knot) ====================
const canvas = document.getElementById('bg-canvas');
const scene = new THREE.Scene();
scene.background = null; // transparent to show dark bg

const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
camera.position.set(0, 0, 5);

const renderer = new THREE.WebGLRenderer({ canvas, alpha: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(window.devicePixelRatio);

// Create a glowing torus knot
const geometry = new THREE.TorusKnotGeometry(1.2, 0.3, 200, 32, 3, 4);
const material = new THREE.MeshStandardMaterial({
  color: 0x8b5cf6,
  emissive: 0x4c1d95,
  roughness: 0.3,
  metalness: 0.7,
  wireframe: false
});
const knot = new THREE.Mesh(geometry, material);
scene.add(knot);

// Add floating particles
const particlesGeometry = new THREE.BufferGeometry();
const particleCount = 1500;
const positions = new Float32Array(particleCount * 3);
for (let i = 0; i < particleCount; i++) {
  positions[i*3] = (Math.random() - 0.5) * 40;
  positions[i*3+1] = (Math.random() - 0.5) * 20;
  positions[i*3+2] = (Math.random() - 0.5) * 20 - 10;
}
particlesGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
const particlesMaterial = new THREE.PointsMaterial({ color: 0xa855f7, size: 0.05, transparent: true, opacity: 0.5 });
const particles = new THREE.Points(particlesGeometry, particlesMaterial);
scene.add(particles);

// Lighting
const ambientLight = new THREE.AmbientLight(0x404060);
scene.add(ambientLight);
const pointLight = new THREE.PointLight(0xffffff, 1);
pointLight.position.set(5, 5, 5);
scene.add(pointLight);
const secondLight = new THREE.PointLight(0xec4899, 0.6);
secondLight.position.set(-3, 2, 4);
scene.add(secondLight);

// Animation loop
let time = 0;
function animate() {
  requestAnimationFrame(animate);
  time += 0.008;
  knot.rotation.x = time * 0.5;
  knot.rotation.y = time * 0.8;
  knot.rotation.z = time * 0.3;
  particles.rotation.y = time * 0.05;
  particles.rotation.x = time * 0.02;
  renderer.render(scene, camera);
}
animate();

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

// ==================== SMOOTH SCROLLING & NAVBAR ====================
document.querySelectorAll('.nav-links a, .hero-buttons button').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    let targetId = this.getAttribute('href');
    if (this.id === 'hireMeBtn') targetId = '#contact';
    if (this.id === 'viewWorkBtn') targetId = '#portfolio';
    if (!targetId || targetId === '#') return;
    const target = document.querySelector(targetId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      if (document.querySelector('.nav-links.active')) {
        document.querySelector('.nav-links').classList.remove('active');
      }
    }
  });
});

// Hamburger menu
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');
if (hamburger) {
  hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
  });
}

// ==================== 3D TILT EFFECT (JavaScript) ====================
const tiltCards = document.querySelectorAll('.tilt-card');
tiltCards.forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = (y - centerY) / 20;
    const rotateY = (centerX - x) / 20;
    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)';
  });
});

// ==================== SCROLL REVEAL ANIMATION ====================
const revealElements = document.querySelectorAll('section, .service-card, .portfolio-card, .testimonial-card, .pricing-card, .about-grid');
revealElements.forEach(el => {
  el.classList.add('reveal');
});

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('active');
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

revealElements.forEach(el => revealObserver.observe(el));

// ==================== CONTACT FORM ALERT + WHATSAPP BUTTON ====================
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('name').value;
    if (name) {
      alert(`? Thanks ${name}! Your message has been sent. I'll reply within 24h.`);
      contactForm.reset();
    } else {
      alert('Please fill in your name.');
    }
  });
}

const whatsappBtn = document.getElementById('whatsappBtn');
if (whatsappBtn) {
  whatsappBtn.addEventListener('click', (e) => {
    e.preventDefault();
    const phoneNumber = '1234567890';
    const msg = encodeURIComponent('Hello! I am interested in your premium web development services.');
    window.open(`https://wa.me/${phoneNumber}?text=${msg}`, '_blank');
  });
}

// ==================== BUTTON GLOW EFFECT & ADDITIONAL ====================
const glowBtns = document.querySelectorAll('.glow-btn');
glowBtns.forEach(btn => {
  btn.addEventListener('mouseover', () => {
    btn.style.boxShadow = '0 0 20px rgba(139, 92, 246, 0.8)';
  });
  btn.addEventListener('mouseout', () => {
    btn.style.boxShadow = '0 4px 15px rgba(139, 92, 246, 0.4)';
  });
});

// Hover animation for portfolio cards
const portfolioCards = document.querySelectorAll('.portfolio-card');
portfolioCards.forEach(card => {
  card.addEventListener('mouseenter', () => {
    card.style.transform = 'translateY(-10px) scale(1.02)';
    card.style.transition = '0.3s';
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = 'translateY(0) scale(1)';
  });
});

// Pricing plan buttons
document.querySelectorAll('.btn-plan').forEach(btn => {
  btn.addEventListener('click', (e) => {
    e.preventDefault();
    alert('?? Thank you for your interest! This is a demo. Contact us for a custom quote.');
  });
});

// Close mobile menu on link click
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    if (navLinks.classList.contains('active')) navLinks.classList.remove('active');
  });
});

console.log('3D Portfolio Loaded — Premium Experience Ready');