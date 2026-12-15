const leads = [
  'Anonymous note: “Watch the light, not the sea.”',
  'Archive memo: “Every call begins with a curtain rising.”',
  'Field report: “The footsteps stop whenever someone whispers back.”',
  'Recovered clue: “4:12 is not a time. It is a room number.”'
];

function trackEvent(name, params = {}) {
  if (typeof gtag === 'function') {
    gtag('event', name, params);
  }
}

window.addEventListener('load', () => {
  const page = document.body.dataset.page || 'unknown';
  trackEvent('page_loaded_custom', { page_name: page });
});

document.querySelectorAll('.track-click').forEach((element) => {
  element.addEventListener('click', () => {
    trackEvent(element.dataset.event || 'button_click', {
      button_label: element.dataset.label || element.textContent.trim(),
      page_name: document.body.dataset.page || 'unknown'
    });
  });
});

const surpriseBtn = document.getElementById('surprise-btn');
if (surpriseBtn) {
  surpriseBtn.addEventListener('click', () => {
    const randomLead = leads[Math.floor(Math.random() * leads.length)];
    const leadBox = document.getElementById('lead-box');
    leadBox.classList.remove('hidden');
    leadBox.textContent = randomLead;
    trackEvent('lead_revealed', { lead_text: randomLead });
  });
}

document.querySelectorAll('.reveal-btn').forEach((button) => {
  button.addEventListener('click', () => {
    const targetId = button.dataset.target;
    const target = document.getElementById(targetId);
    const isHidden = target.classList.contains('hidden');
    target.classList.toggle('hidden');
    button.textContent = isHidden ? 'Hide Evidence' : 'Reveal Evidence';
    trackEvent('evidence_toggle', {
      case_name: button.dataset.label || 'Unknown case',
      state: isHidden ? 'opened' : 'closed'
    });
  });
});

const newsletterForm = document.getElementById('newsletter-form');
if (newsletterForm) {
  newsletterForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const email = document.getElementById('newsletter-email').value.trim();
    document.getElementById('newsletter-message').textContent = 'Subscription recorded. Check your field notes soon.';
    trackEvent('newsletter_signup', { signup_email_domain: email.split('@')[1] || 'unknown' });
    newsletterForm.reset();
  });
}

const theoryForm = document.getElementById('theory-form');
if (theoryForm) {
  theoryForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const name = document.getElementById('visitor-name').value.trim();
    const email = document.getElementById('visitor-email').value.trim();
    const caseName = document.getElementById('case-select').value;
    const theoryText = document.getElementById('visitor-theory').value.trim();

    const submission = {
      name,
      email,
      caseName,
      theoryText,
      submittedAt: new Date().toISOString()
    };

    const existing = JSON.parse(localStorage.getItem('archive_theories') || '[]');
    existing.push(submission);
    localStorage.setItem('archive_theories', JSON.stringify(existing));

    document.getElementById('theory-message').textContent = 'Theory submitted. The archives have logged your statement.';
    trackEvent('theory_submitted', {
      case_name: caseName,
      theory_length: theoryText.length,
      email_domain: email.split('@')[1] || 'unknown'
    });

    theoryForm.reset();
  });
}
