// Shared header + footer, injected on every page so nav/footer only
// need to be maintained in one place. window.currentPage controls the
// active nav-link highlight.
(function(){
  var page = window.currentPage || '';
  var progCurrent = (page === 'program' || page === 'java' || page === 'csih') ? 'current' : '';

  var headerHTML = `
  <div class="notice-bar">Free Java &amp; CSIH training under TESDA's TWSP — <a href="contact.html">reserve a slot &rarr;</a></div>
  <header class="site">
    <nav class="nav">
      <a class="brand" href="index.html">
        <img class="brand-mark" src="images/Joysis-Logo-Transparent-DarkText.png" alt="Joysis Tech Voc Inc.">
      </a>
      <button class="nav-toggle" aria-label="Toggle menu" onclick="document.querySelector('.nav-links').classList.toggle('open')">&#9776;</button>
      <ul class="nav-links">
        <li class="${page==='home'?'current':''}"><a class="top-link" href="index.html">Home</a></li>
        <li class="has-dropdown ${progCurrent}">
          <a class="top-link" href="#" aria-haspopup="true" aria-expanded="false" onclick="event.preventDefault(); var item=this.parentElement; var opened=item.classList.toggle('open'); this.setAttribute('aria-expanded', opened)">Program</a>
          <div class="dropdown">
            <a href="java.html">Programming Java NCIII</a>
            <a href="csih.html">CSIH Level 1</a>
          </div>
        </li>
        <li class="${page==='team'?'current':''}"><a class="top-link" href="team.html">Our Team</a></li>
        <li class="${page==='about'?'current':''}"><a class="top-link" href="about.html">About us</a></li>
        <li class="${page==='contact'?'current':''}"><a class="top-link" href="contact.html">Contact</a></li>
        <li><a class="top-link" href="https://www.tesda.gov.ph" target="_blank" rel="noopener">TESDA</a></li>
        <li><a class="nav-cta" href="contact.html">Register now</a></li>
      </ul>
    </nav>
  </header>`;

  var footerHTML = `
  <footer class="site">
    <div class="wrap">
      <div class="footer-grid footer-simple-grid">
        <div class="footer-brand">
          <a class="footer-logo" href="index.html" aria-label="Joysis Tech Voc home">
            <img src="images/Joysis-Logo-Transparent-WhiteText.png" alt="Joysis Tech Voc Inc.">
          </a>
          <p>Free, TESDA-supported training<br>for practical technology skills.</p>
          <div class="footer-socials" aria-label="Social media links">
            <a class="footer-social-link" href="https://facebook.com/joysistvi" target="_blank" rel="noopener" aria-label="Facebook"><span class="footer-social-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M13.4 21v-8h2.7l.4-3.1h-3.1v-2c0-.9.3-1.5 1.6-1.5h1.7V3.6c-.3 0-1.3-.1-2.4-.1-2.4 0-4.1 1.5-4.1 4.2v2.3H7.5V13h2.7v8h3.2Z"/></svg></span></a>
            <a class="footer-social-link" href="https://instagram.com/joysistechvoc" target="_blank" rel="noopener" aria-label="Instagram"><span class="footer-social-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle class="footer-social-dot" cx="17.7" cy="6.7" r="1"/></svg></span></a>
            <a class="footer-social-link" href="https://www.linkedin.com/company/joysis-tech-voc-inc/about/" target="_blank" rel="noopener" aria-label="LinkedIn"><span class="footer-social-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M6.5 8.7H3.4V20h3.1V8.7ZM4.95 3.5a1.8 1.8 0 1 0 0 3.6 1.8 1.8 0 0 0 0-3.6ZM20.6 13.5c0-3.4-1.8-5-4.2-5a3.7 3.7 0 0 0-3.3 1.8V8.7H10V20h3.1v-5.6c0-1.5.3-3 2.2-3 1.8 0 1.9 1.7 1.9 3.1V20h3.1l.3-6.5Z"/></svg></span></a>
          </div>
        </div>
        <div class="footer-contact-info">
          <p>No. 1 Inda Maria Rd., Potrero, Malabon City 1475</p>
          <p><a href="tel:+639567331509">0956-733-1509</a></p>
          <p><a href="tel:+639219841638">0921-984-1638</a></p>
          <p><a href="mailto:info@joysistvi.edu.ph">info@joysistvi.edu.ph</a></p>
          <p><a href="mailto:joysistechvoc@gmail.com">joysistechvoc@gmail.com</a></p>
        </div>
        <div class="footer-mark" aria-hidden="true">
          <img src="images/J-transpareng-bg.png" alt="">
        </div>
      </div>
      <div class="footer-bottom">
        <span>&copy; 2026 Joysis Tech Voc Inc. &mdash; No. 1 Inda Maria Rd., Potrero, Malabon City</span>
        <a href="https://www.tesda.gov.ph" target="_blank" rel="noopener">TESDA-accredited TVI <span aria-hidden="true">&nearr;</span></a>
      </div>
    </div>
  </footer>
  <div class="footer-legal-bar">
    <span>Terms of Service</span>
    <span class="footer-legal-divider" aria-hidden="true"></span>
    <span>Privacy Policy</span>
    <span class="footer-legal-divider" aria-hidden="true"></span>
    <span>&copy; 2017&ndash;2026 Joysis Tech Voc Inc. All Rights Reserved.</span>
  </div>`;

  function inject(){
    var headerSlot = document.getElementById('site-header');
    var footerSlot = document.getElementById('site-footer');
    if (headerSlot) headerSlot.innerHTML = headerHTML;
    if (footerSlot) footerSlot.innerHTML = footerHTML;
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', inject);
  } else {
    inject();
  }
})();
