import { init3DCanvas } from './3d-canvas.js';
import { portfolioProjects } from './portfolio-data.js';
document.addEventListener('DOMContentLoaded', () => {
  // 1. Initialize 3D Canvas
  init3DCanvas('bg-3d-canvas');
  // 2. Header scroll effect
  const header = document.getElementById('site-header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      header?.classList.add('scrolled');
    } else {
      header?.classList.remove('scrolled');
    }
  });
  // 3. Dynamic typing text effect
  initTypingEffect();
  // 4. 3D Perspective Tilt on Hover
  init3DTiltEffects();
  // 5. Render Portfolio & Category Filter
  renderPortfolio('all');
  initPortfolioFilters();
  // 6. Stats Animated Counter
  initStatsCounter();
  // 7. Blog Section & Reader Modal
  initBlogSection();
  // 8. Contact Form API Handler
  initContactForm();
  // 9. Admin Inbox Modal Handler
  initAdminInbox();
  // 10. Quick Quote Modal Handler
  initQuickQuoteModal();
});
/* Typing Effect */
function initTypingEffect() {
  const typingEl = document.getElementById('typing-text');
  if (!typingEl) return;
  const phrases = [
    "Full Stack Web Developer",
    "Modern 3D UI/UX Specialist",
    "WordPress & CMS Architect",
    "Custom Node.js & PHP Expert"
  ];
  let phraseIdx = 0;
  let charIdx = 0;
  let isDeleting = false;
  function typeStep() {
    const currentPhrase = phrases[phraseIdx];
    if (isDeleting) {
      typingEl.textContent = currentPhrase.substring(0, charIdx - 1);
      charIdx--;
    } else {
      typingEl.textContent = currentPhrase.substring(0, charIdx + 1);
      charIdx++;
    }
    let typeSpeed = isDeleting ? 40 : 80;
    if (!isDeleting && charIdx === currentPhrase.length) {
      typeSpeed = 2200; // Pause at end of phrase
      isDeleting = true;
    } else if (isDeleting && charIdx === 0) {
      isDeleting = false;
      phraseIdx = (phraseIdx + 1) % phrases.length;
      typeSpeed = 400;
    }
    setTimeout(typeStep, typeSpeed);
  }
  typeStep();
}
/* 3D Perspective Tilt Effect */
function init3DTiltEffects() {
  const tiltableCards = document.querySelectorAll('.tilt-3d');
  tiltableCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = ((y - centerY) / centerY) * -12;
      const rotateY = ((x - centerX) / centerX) * 12;
      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
    });
  });
}
/* Render Portfolio */
function renderPortfolio(categoryFilter = 'all') {
  const grid = document.getElementById('portfolio-grid');
  if (!grid) return;
  const filtered = categoryFilter === 'all'
    ? portfolioProjects
    : portfolioProjects.filter(p => p.category.toLowerCase() === categoryFilter.toLowerCase());
  grid.innerHTML = filtered.map(p => `
    <div class="portfolio-card tilt-3d" data-id="${p.id}">
      <div class="portfolio-preview-screen" style="background: ${p.imageBg};">
        <div class="mock-browser-bar">
          <div class="browser-dot red"></div>
          <div class="browser-dot yellow"></div>
          <div class="browser-dot green"></div>
          <div class="browser-url">https://${p.client.toLowerCase().replace(/[^a-z0-9]/g, '')}.com</div>
        </div>
        <div class="mock-content-body">
          <div class="mock-content-header">${p.screenshotMockup.header}</div>
          <div class="mock-content-sub">${p.screenshotMockup.bannerText}</div>
        </div>
      </div>
      <div class="portfolio-info">
        <div class="portfolio-category-badge">${p.categoryLabel}</div>
        <h3 class="portfolio-project-title">${p.title}</h3>
        <p class="portfolio-project-desc">${p.description}</p>
        <div class="portfolio-tech-list">
          ${p.tech.map(t => `<span class="portfolio-tech-tag">${t}</span>`).join('')}
        </div>
        <div class="portfolio-actions">
          <button class="btn btn-outline btn-demo-view" data-id="${p.id}">
            <i class="fa-solid fa-eye"></i> Live Project Details
          </button>
        </div>
      </div>
    </div>
  `).join('');
  // Re-attach 3D tilt for newly rendered cards
  init3DTiltEffects();
  // Attach live demo click handlers
  document.querySelectorAll('.btn-demo-view').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const projId = btn.getAttribute('data-id');
      const proj = portfolioProjects.find(p => p.id === projId);
      if (proj) openProjectModal(proj);
    });
  });
}
function initPortfolioFilters() {
  const tabs = document.querySelectorAll('.filter-tab');
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      const cat = tab.getAttribute('data-category');
      renderPortfolio(cat);
    });
  });
}
/* Open Project Lightbox Modal */
function openProjectModal(project) {
  const overlay = document.getElementById('project-modal-overlay');
  const content = document.getElementById('project-modal-content');
  if (!overlay || !content) return;
  content.innerHTML = `
    <div style="background: ${project.imageBg}; padding: 2rem; border-radius: 12px; margin-bottom: 1.5rem; text-align: center; border: 1px solid rgba(255,255,255,0.15);">
      <div style="font-size: 0.85rem; color: #ffb347; text-transform: uppercase; font-weight: 700; margin-bottom: 0.5rem;">${project.categoryLabel}</div>
      <h2 style="font-family: var(--font-heading); font-size: 2rem; margin-bottom: 0.75rem; color: #fff;">${project.title}</h2>
      <p style="font-size: 1.1rem; color: rgba(255,255,255,0.9); font-weight: 500;">"${project.tagline}"</p>
    </div>
    
    <div style="margin-bottom: 1.5rem;">
      <h4 style="color: var(--primary-cyan); font-weight: 700; margin-bottom: 0.5rem;">Project Overview</h4>
      <p style="color: var(--text-muted); line-height: 1.7; font-size: 1rem;">${project.description}</p>
    </div>
    <div style="background: rgba(0,0,0,0.4); padding: 1.5rem; border-radius: 12px; border: 1px solid var(--border-glass); margin-bottom: 1.5rem;">
      <h4 style="color: var(--accent-gold); font-size: 0.95rem; text-transform: uppercase; margin-bottom: 0.75rem;">Screenshot Highlight Details</h4>
      <p style="color: #fff; font-weight: 600; margin-bottom: 0.4rem;">${project.screenshotMockup.header}</p>
      <p style="color: var(--primary-cyan); margin-bottom: 0.4rem;">${project.screenshotMockup.subBannerText}</p>
      <div style="background: rgba(255,255,255,0.05); padding: 0.75rem; border-radius: 6px; font-size: 0.9rem; color: var(--text-muted);">
        <strong>Feature Highlights:</strong> ${project.screenshotMockup.highlightBox}
      </div>
    </div>
    <div style="margin-bottom: 2rem;">
      <h4 style="color: var(--primary-cyan); font-weight: 700; margin-bottom: 0.75rem;">Technologies Utilized</h4>
      <div style="display: flex; flex-wrap: wrap; gap: 0.5rem;">
        ${project.tech.map(t => `<span style="background: rgba(0, 242, 254, 0.1); border: 1px solid rgba(0, 242, 254, 0.3); color: var(--primary-cyan); padding: 0.4rem 1rem; border-radius: 20px; font-size: 0.85rem; font-weight: 600;">${t}</span>`).join('')}
      </div>
    </div>
    <div style="display: flex; gap: 1rem; flex-wrap: wrap;">
      <a href="https://wa.me/919942454107?text=Hi%20Sayed%20Amir,%20I%20saw%20your%20project%20${encodeURIComponent(project.title)}%20and%20want%20to%20discuss%20a%20similar%20website." target="_blank" class="btn btn-primary" style="flex: 1;">
        <i class="fa-brands fa-whatsapp"></i> Order Similar Project
      </a>
      <button class="btn btn-outline modal-close-trigger" style="flex: 0.5;">Close</button>
    </div>
  `;
  overlay.classList.add('active');
  content.querySelector('.modal-close-trigger')?.addEventListener('click', () => {
    overlay.classList.remove('active');
  });
}
// Close modals on backdrop click or close button
document.querySelectorAll('.modal-close-btn, .modal-overlay').forEach(el => {
  el.addEventListener('click', (e) => {
    if (e.target === el || e.target.classList.contains('modal-close-btn') || e.target.closest('.modal-close-btn')) {
      document.querySelectorAll('.modal-overlay').forEach(m => m.classList.remove('active'));
    }
  });
});
/* Animated Counter for Stats */
function initStatsCounter() {
  const statNumbers = document.querySelectorAll('.stat-number');
  if (!statNumbers.length) return;
  let counted = false;
  window.addEventListener('scroll', () => {
    const banner = document.querySelector('.stats-banner-section');
    if (!banner) return;
    const rect = banner.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom >= 0 && !counted) {
      counted = true;
      statNumbers.forEach(num => {
        const target = parseInt(num.getAttribute('data-target') || '100', 10);
        let count = 0;
        const speed = target / 50;
        const updateCount = () => {
          count += speed;
          if (count < target) {
            num.innerText = Math.ceil(count) + '+';
            setTimeout(updateCount, 30);
          } else {
            num.innerText = target + '+';
          }
        };
        updateCount();
      });
    }
  });
}
/* Blog Section */
async function initBlogSection() {
  const container = document.getElementById('blog-grid');
  if (!container) return;
  try {
    const res = await fetch('/api/blogs');
    const data = await res.json();
    if (data.success && data.data) {
      container.innerHTML = data.data.map(b => `
        <div class="blog-card tilt-3d">
          <div class="blog-meta">
            <span class="blog-category">${b.category}</span>
            <span><i class="fa-regular fa-clock"></i> ${b.readTime}</span>
          </div>
          <h3 class="blog-title">${b.title}</h3>
          <p class="blog-excerpt">${b.excerpt}</p>
          <div class="blog-read-btn" data-id="${b.id}">
            Read Article <i class="fa-solid fa-arrow-right"></i>
          </div>
        </div>
      `).join('');
      init3DTiltEffects();
      document.querySelectorAll('.blog-read-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          const blogId = btn.getAttribute('data-id');
          const blog = data.data.find(x => x.id === blogId);
          if (blog) openBlogModal(blog);
        });
      });
    }
  } catch (err) {
    console.error('Failed to load blog data', err);
  }
}
function openBlogModal(blog) {
  const overlay = document.getElementById('blog-modal-overlay');
  const content = document.getElementById('blog-modal-content');
  if (!overlay || !content) return;
  content.innerHTML = `
    <div style="margin-bottom: 1.5rem;">
      <span class="section-tag">${blog.category}</span>
      <h2 style="font-family: var(--font-heading); font-size: 2.2rem; margin: 0.75rem 0; color: #fff;">${blog.title}</h2>
      <div style="color: var(--text-dim); font-size: 0.9rem; display: flex; gap: 1.5rem;">
        <span><i class="fa-regular fa-user"></i> ${blog.author}</span>
        <span><i class="fa-regular fa-calendar"></i> ${blog.date}</span>
        <span><i class="fa-regular fa-clock"></i> ${blog.readTime}</span>
      </div>
    </div>
    <div style="border-top: 1px solid var(--border-glass); padding-top: 1.5rem; color: var(--text-muted); line-height: 1.8;">
      ${blog.content}
    </div>
    <div style="margin-top: 2rem; text-align: right;">
      <button class="btn btn-primary modal-close-trigger">Close Article</button>
    </div>
  `;
  overlay.classList.add('active');
  content.querySelector('.modal-close-trigger')?.addEventListener('click', () => {
    overlay.classList.remove('active');
  });
}
/* Contact Form API Submission */
function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const btn = form.querySelector('button[type="submit"]');
    const origText = btn.innerHTML;
    btn.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> Sending...`;
    btn.disabled = true;
    const formData = {
      name: document.getElementById('form-name').value,
      email: document.getElementById('form-email').value,
      phone: document.getElementById('form-phone').value,
      service: document.getElementById('form-service').value,
      message: document.getElementById('form-message').value
    };
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      const result = await res.json();
      if (result.success) {
        showToast("Success! Your message has been sent to Sayed Amir Sumro.");
        form.reset();
      } else {
        showToast("Error: " + (result.error || "Could not send message"), "error");
      }
    } catch (err) {
      showToast("Server connection error. Please try again.", "error");
    } finally {
      btn.innerHTML = origText;
      btn.disabled = false;
    }
  });
}
/* Admin Inbox Drawer */
function initAdminInbox() {
  const trigger = document.getElementById('btn-admin-inbox');
  const overlay = document.getElementById('admin-modal-overlay');
  const tableBody = document.getElementById('inbox-table-body');
  if (!trigger || !overlay || !tableBody) return;
  trigger.addEventListener('click', async () => {
    overlay.classList.add('active');
    loadInboxMessages();
  });
  async function loadInboxMessages() {
    tableBody.innerHTML = `<tr><td colspan="6" style="text-align:center;"><i class="fa-solid fa-spinner fa-spin"></i> Loading client messages...</td></tr>`;
    try {
      const res = await fetch('/api/contact');
      const data = await res.json();
      if (data.success && data.data) {
        if (data.data.length === 0) {
          tableBody.innerHTML = `<tr><td colspan="6" style="text-align:center; color: var(--text-dim);">No inquiries in database yet.</td></tr>`;
          return;
        }
        tableBody.innerHTML = data.data.map(item => `
          <tr>
            <td><strong>${item.name}</strong></td>
            <td><a href="mailto:${item.email}" style="color:var(--primary-cyan);">${item.email}</a><br><small style="color:var(--text-dim);">${item.phone || 'N/A'}</small></td>
            <td><span class="badge-new">${item.service}</span></td>
            <td style="max-width:250px; font-size:0.85rem;">${item.message}</td>
            <td><small style="color:var(--text-dim);">${new Date(item.date).toLocaleDateString()}</small></td>
            <td>
              <button class="btn btn-outline delete-inquiry-btn" data-id="${item.id}" style="padding:0.25rem 0.5rem; font-size:0.75rem; color:#ff5f56; border-color:rgba(255,95,86,0.4);">
                <i class="fa-solid fa-trash"></i> Delete
              </button>
            </td>
          </tr>
        `).join('');
        // Attach delete action
        document.querySelectorAll('.delete-inquiry-btn').forEach(btn => {
          btn.addEventListener('click', async () => {
            const id = btn.getAttribute('data-id');
            if (confirm("Are you sure you want to delete this inquiry?")) {
              await fetch(`/api/contact/${id}`, { method: 'DELETE' });
              showToast("Inquiry deleted.");
              loadInboxMessages();
            }
          });
        });
      }
    } catch (err) {
      tableBody.innerHTML = `<tr><td colspan="6" style="text-align:center; color:#ff5f56;">Error loading messages from database.</td></tr>`;
    }
  }
}
/* Quick Quote Modal */
function initQuickQuoteModal() {
  document.querySelectorAll('.btn-quick-quote').forEach(btn => {
    btn.addEventListener('click', () => {
      const serviceName = btn.getAttribute('data-service') || 'Website Design';
      const serviceSelect = document.getElementById('form-service');
      if (serviceSelect) serviceSelect.value = serviceName;
      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
    });
  });
}
/* Toast System */
function showToast(message, type = 'success') {
  let container = document.getElementById('toast-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toast-container';
    container.className = 'toast-container';
    document.body.appendChild(container);
  }
  const toast = document.createElement('div');
  toast.className = 'toast-msg';
  toast.style.borderColor = type === 'error' ? '#ff5f56' : 'var(--primary-cyan)';
  toast.innerHTML = `
    <i class="fa-solid ${type === 'error' ? 'fa-circle-xmark' : 'fa-circle-check'}" style="color:${type === 'error' ? '#ff5f56' : 'var(--accent-green)'}"></i>
    <span>${message}</span>
  `;
  container.appendChild(toast);
  setTimeout(() => {
    toast.remove();
  }, 4500);
}
