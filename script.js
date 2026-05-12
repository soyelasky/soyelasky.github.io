// =======================================================
// Improved interaction script:
// - IntersectionObserver for reveals and nav active state
// - Robust showTab(event, id)
// - Safe scrollToContact prefill
// - Form handler (fetch POST to /api/contact) — replace endpoint as needed
// - Lightweight gallery lightbox supporting image / video / embed
// =======================================================

document.addEventListener('DOMContentLoaded', () => {
  // NAV scrolled class using a sentinel
  const nav = document.getElementById('nav');
  const sentinel = document.createElement('div');
  sentinel.style.position = 'absolute';
  sentinel.style.top = '1px';
  document.body.prepend(sentinel);

  const navObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      nav.classList.toggle('scrolled', !entry.isIntersecting);
    });
  }, { root: null, threshold: 0 });
  navObserver.observe(sentinel);

  // IntersectionObserver to reveal fade-in sections
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) entry.target.classList.add('visible');
    });
  }, { threshold: 0.08 });

  document.querySelectorAll('.fade-in').forEach(el => io.observe(el));

  // Observe sections to toggle active nav links
  const sections = Array.from(document.querySelectorAll('section[id]'));
  const navLinks = Array.from(document.querySelectorAll('.nav-links a'));
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      const id = entry.target.id;
      const link = document.querySelector(`.nav-links a[href="#${id}"]`);
      if (link) link.classList.toggle('active', entry.isIntersecting);
    });
  }, { threshold: 0.55 });
  sections.forEach(s => sectionObserver.observe(s));

  // Tabs: ensure onclick passes event, but also add fallback listeners
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const idx = Array.from(document.querySelectorAll('.tab-btn')).indexOf(btn);
      const panels = ['social','websites','video','design','addons'];
      // If button has a data-target we could use it, otherwise use order
      const target = btn.getAttribute('data-target') || panels[idx] || btn.textContent.trim().toLowerCase().split(' ')[0];
      showTab(e, target);
    });
  });

  // Portfolio gallery: attach click/keyboard handlers
  const gallery = document.getElementById('gallery');
  if (gallery) {
    gallery.addEventListener('click', galleryClick);
    gallery.addEventListener('keydown', (e) => {
      if ((e.key === 'Enter' || e.key === ' ') && e.target.closest('.port-item')) {
        e.preventDefault();
        openMedia(e.target.closest('.port-item'));
      }
    });
  }

  // Close modal with Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeMediaModal();
  });

  const closeBtn = document.getElementById('media-close');
  if (closeBtn) closeBtn.addEventListener('click', closeMediaModal);

  // Attach CTA tracking (keeps previous behaviour)
  document.querySelectorAll('.pkg-cta, .nav-cta, .btn-primary').forEach(btn => {
    btn.addEventListener('click', function() {
      console.log('CTA clicked:', this.textContent.trim());
      if (window.gtag) gtag('event', 'cta_click', { 'button_text': this.textContent.trim() });
    });
  });
});

// Tab switching — uses the provided event to mark the active button
function showTab(e, id) {
  if (e && e.preventDefault) e.preventDefault();
  document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
  document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
  const panel = document.querySelector('#tab-' + id);
  if (panel) panel.classList.add('active');

  // If called from a click handler, use event.currentTarget to mark the button active
  let btn = e && (e.currentTarget || e.target);
  if (!btn || !btn.classList || !btn.classList.contains('tab-btn')) {
    // find button that matches panel by index or text
    btn = Array.from(document.querySelectorAll('.tab-btn')).find(b => {
      // prefer data-target attribute if available
      const target = b.getAttribute('data-target');
      return (target && target === id) || b.textContent.trim().toLowerCase().includes(id.split('-')[0]);
    });
  }
  if (btn) btn.classList.add('active');
}

// Smooth scroll to contact and improved prefill matching
function scrollToContact(service) {
  const contact = document.getElementById('contact');
  if (!contact) return;
  contact.scrollIntoView({ behavior: 'smooth' });
  setTimeout(() => {
    const sel = document.getElementById('service');
    if (!sel || !service) return;
    const target = service.toLowerCase();
    for (let o of sel.options) {
      const text = (o.textContent || o.innerText || '').toLowerCase();
      if (text === target || text.includes(target) || target.includes(text) || text.includes(target.split(' ')[0])) {
        sel.value = o.value;
        break;
      }
    }
  }, 550);
}

// Form submit handler — posts JSON to /api/contact (change endpoint to your server or service)
async function handleSubmit(e) {
  e.preventDefault();
  const form = e.target;
  const data = Object.fromEntries(new FormData(form));
  // Basic validation
  if (!data.firstName && !data.firstName) {
    alert('Please enter your name and email.');
    return;
  }
  if (!data.email) {
    alert('Please enter an email address.');
    return;
  }

  // Show success quickly for UX while we attempt to send in background
  document.getElementById('form-wrap').style.display = 'none';
  document.getElementById('form-success').style.display = 'block';

  try {
    // Example POST to /api/contact — replace with your real endpoint or service
    const res = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...data, submittedAt: new Date().toISOString() })
    });
    if (!res.ok) {
      // Optionally show a failure state — here we fallback silently and keep the success UI
      console.warn('Contact POST failed, status:', res.status);
    }
  } catch (err) {
    console.warn('Contact POST error', err);
  }
  // Reset form after a delay (keeps the success message visible briefly)
  setTimeout(() => {
    form.reset();
    document.getElementById('form-wrap').style.display = 'block';
    document.getElementById('form-success').style.display = 'none';
  }, 6000);
}

// Small gallery / lightbox implementation
function galleryClick(e) {
  const item = e.target.closest('.port-item');
  if (!item) return;
  openMedia(item);
}

function openMedia(item) {
  const type = item.dataset.type || 'image';
  const src = item.dataset.src;
  const poster = item.dataset.poster;
  const caption = item.dataset.caption || '';

  const modal = document.getElementById('media-modal');
  const content = document.getElementById('media-content');
  const cap = document.getElementById('media-caption');
  content.innerHTML = ''; cap.textContent = '';

  if (!src) return;

  if (type === 'image') {
    const img = document.createElement('img');
    img.src = src;
    img.alt = caption || '';
    img.loading = 'lazy';
    content.appendChild(img);
  } else if (type === 'video') {
    const vid = document.createElement('video');
    vid.src = src;
    if (poster) vid.poster = poster;
    vid.controls = true;
    vid.autoplay = true;
    vid.playsInline = true;
    content.appendChild(vid);
    vid.focus();
  } else if (type === 'embed') {
    // for youtube/vimeo embed link — must be embed-friendly URL (iframe)
    const iframe = document.createElement('iframe');
    iframe.src = src;
    iframe.width = '100%';
    iframe.height = '560';
    iframe.frameBorder = '0';
    iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture';
    iframe.allowFullscreen = true;
    content.appendChild(iframe);
  }

  if (caption) cap.textContent = caption;
  modal.setAttribute('aria-hidden', 'false');
  modal.style.display = 'flex';
}

function closeMediaModal() {
  const modal = document.getElementById('media-modal');
  if (!modal) return;
  const content = document.getElementById('media-content');
  // pause any playing media
  const video = content.querySelector('video');
  if (video && !video.paused) video.pause();
  content.innerHTML = '';
  document.getElementById('media-caption').textContent = '';
  modal.setAttribute('aria-hidden', 'true');
  modal.style.display = 'none';
}
