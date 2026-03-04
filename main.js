/**
 * Golf 1 Academy - Web Components & Interaction
 */

// 1. Philosophy Card Component
class PhilosophyCard extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
  }

  connectedCallback() {
    const title = this.getAttribute('title') || '';
    const description = this.getAttribute('description') || '';
    const icon = this.getAttribute('icon') || '⛳️';

    this.shadowRoot.innerHTML = `
      <style>
        :host {
          display: block;
          background: #fff;
          padding: 2rem;
          border-radius: 12px;
          box-shadow: 0 10px 30px -10px rgba(0,0,0,0.1);
          border-left: 4px solid oklch(65% 0.2 150);
          transition: transform 0.3s ease;
        }
        :host(:hover) {
          transform: translateY(-5px);
        }
        .icon { font-size: 2.5rem; margin-bottom: 1rem; display: block; }
        h3 { margin: 0 0 1rem 0; font-size: 1.25rem; color: oklch(35% 0.05 240); }
        p { margin: 0; font-size: 0.95rem; color: #555; line-height: 1.6; }
      </style>
      <div class="icon">${icon}</div>
      <h3>${title}</h3>
      <p>${description}</p>
    `;
  }
}
customElements.define('philosophy-card', PhilosophyCard);

// 2. Expertise Section Component
class ExpertiseItem extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
  }

  connectedCallback() {
    const label = this.getAttribute('label') || '';
    const value = this.getAttribute('value') || '';

    this.shadowRoot.innerHTML = `
      <style>
        :host {
          display: flex;
          flex-direction: column;
          padding: 1.5rem;
          background: oklch(94% 0.02 150 / 0.1);
          border-radius: 8px;
          border: 1px solid oklch(0% 0 0 / 0.05);
        }
        .label { font-size: 0.8rem; font-weight: 700; color: oklch(65% 0.2 150); text-transform: uppercase; margin-bottom: 0.5rem; }
        .value { font-size: 1.1rem; font-weight: 600; color: oklch(35% 0.05 240); }
      </style>
      <span class="label">${label}</span>
      <span class="value">${value}</span>
    `;
  }
}
customElements.define('expertise-item', ExpertiseItem);

// Smooth scrolling for navigation links
document.querySelectorAll('nav a').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href').substring(1);
        const targetElement = document.getElementById(targetId);
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});

// Intersection Observer for fade-in animations
const observerOptions = {
  threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, observerOptions);

document.querySelectorAll('section').forEach(section => {
  section.style.opacity = '0';
  section.style.transform = 'translateY(20px)';
  section.style.transition = 'all 0.6s ease-out';
  observer.observe(section);
});
