// Nav scroll effects
window.addEventListener('scroll', () => {
  document.getElementById('nav').classList.toggle('scrolled', window.scrollY > 40);
  
  // Update active nav links based on scroll position
  document.querySelectorAll('.nav-links a').forEach(a => {
    const sec = document.querySelector(a.getAttribute('href'));
    if (sec) {
      const r = sec.getBoundingClientRect();
      a.classList.toggle('active', r.top <= 80 && r.bottom > 80);
    }
  });
  
  // Fade in sections on scroll
  document.querySelectorAll('.fade-in').forEach(el => {
    if (el.getBoundingClientRect().top < window.innerHeight - 80) {
      el.classList.add('visible');
    }
  });
});

// Trigger scroll on page load
window.dispatchEvent(new Event('scroll'));

// Tab switching
function showTab(id) {
  document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
  document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
  document.querySelector('#tab-' + id).classList.add('active');
  event.target.classList.add('active');
}

// Scroll to contact and prefill service
function scrollToContact(service) {
  document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
  setTimeout(() => {
    const sel = document.getElementById('service');
    for (let o of sel.options) {
      if (o.text === service || o.text.includes(service.split(' ')[0])) {
        sel.value = o.value;
        break;
      }
    }
  }, 600);
}

// Form validation and submission
function submitForm() {
  const fname = document.getElementById('fname').value.trim();
  const lname = document.getElementById('lname').value.trim();
  const email = document.getElementById('email').value.trim();
  const service = document.getElementById('service').value;
  const message = document.getElementById('message').value.trim();
  
  // Validation
  if (!fname) {
    showFormError('Please enter your first name.');
    return;
  }
  
  if (!lname) {
    showFormError('Please enter your last name.');
    return;
  }
  
  if (!email) {
    showFormError('Please enter your email address.');
    return;
  }
  
  // Email validation using regex
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    showFormError('Please enter a valid email address.');
    return;
  }
  
  if (!message) {
    showFormError('Please tell us about your project.');
    return;
  }
  
  // Form data object
  const formData = {
    firstName: fname,
    lastName: lname,
    email: email,
    businessName: document.getElementById('biz').value.trim(),
    interestedIn: service,
    projectMessage: message,
    submittedAt: new Date().toISOString()
  };
  
  // Log submission (for debugging/analytics)
  console.log('Form Submission:', formData);
  
  // Track analytics event
  if (window.gtag) {
    gtag('event', 'form_submit', {
      'service': service,
      'email': email
    });
  }
  
  // Show success state
  document.getElementById('form-wrap').style.display = 'none';
  document.getElementById('form-success').style.display = 'block';
  
  // Optional: Reset form and show wrap after 5 seconds
  setTimeout(() => {
    resetForm();
  }, 5000);
}

// Show form error
function showFormError(message) {
  alert(message); // Simple alert - replace with better UX if desired
  console.error('Form Error:', message);
}

// Reset form
function resetForm() {
  document.getElementById('form-wrap').style.display = 'block';
  document.getElementById('form-success').style.display = 'none';
  document.getElementById('fname').value = '';
  document.getElementById('lname').value = '';
  document.getElementById('email').value = '';
  document.getElementById('biz').value = '';
  document.getElementById('service').value = '';
  document.getElementById('message').value = '';
}

// CTA button tracking
document.querySelectorAll('.pkg-cta, .nav-cta, .btn-primary').forEach(btn => {
  btn.addEventListener('click', function() {
    const service = this.getAttribute('onclick');
    console.log('CTA clicked:', service || this.textContent);
    
    if (window.gtag) {
      gtag('event', 'cta_click', {
        'button_text': this.textContent
      });
    }
  });
});

// Service card hover tracking
document.querySelectorAll('.service-card').forEach(card => {
  card.addEventListener('mouseenter', function() {
    const serviceName = this.querySelector('.service-name').textContent;
    console.log('Service viewed:', serviceName);
  });
});