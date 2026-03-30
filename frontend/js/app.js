
const API = '/api';


const Auth = {
  save(data) {
    localStorage.setItem('cj_token', data.token);
    localStorage.setItem('cj_user',  JSON.stringify(data.user));
  },
  clear() {
    localStorage.removeItem('cj_token');
    localStorage.removeItem('cj_user');
  },
  token() { return localStorage.getItem('cj_token'); },
  user()  {
    const u = localStorage.getItem('cj_user');
    return u ? JSON.parse(u) : null;
  },
  isAdmin() { const u = this.user(); return u && u.role === 'admin'; },
  isLoggedIn() { return !!this.token(); },
};

async function api(path, options = {}) {
  const headers = { 'Content-Type': 'application/json', ...options.headers };
  const token   = Auth.token();
  if (token) headers['Authorization'] = `Bearer ${token}`;

  const res  = await fetch(API + path, { ...options, headers });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || 'Request failed');
  return data;
}


function showToast(message, type = 'success') {

  const old = document.querySelector('.toast');
  if (old) old.remove();

  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.textContent = message;
  document.body.appendChild(toast);

  requestAnimationFrame(() => toast.classList.add('show'));
  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 400);
  }, 3500);
}


function renderNav() {
  const nav  = document.getElementById('navbar');
  if (!nav) return;

  const user = Auth.user();
  const page = window.location.pathname;

  const links = [
    { href: '/pages/index.html',  label: 'Home' },
    { href: '/pages/jobs.html',   label: 'Browse Jobs' },
    { href: '/pages/post-job.html', label: 'Post a Job' },
  ];

  const linkHTML = links.map(l =>
    `<a href="${l.href}" class="${page.endsWith(l.href.replace('/pages','')) ? 'active' : ''}">${l.label}</a>`
  ).join('');

  let actionsHTML;
  if (user) {
    actionsHTML = `
      <span style="font-size:14px;color:var(--text-mid)">Hi, <strong>${user.name.split(' ')[0]}</strong></span>
      ${user.role === 'admin' ? `<a href="/pages/admin.html" class="btn btn-outline btn-sm">Dashboard</a>` : ''}
      <button onclick="logout()" class="btn btn-secondary btn-sm">Logout</button>
    `;
  } else {
    actionsHTML = `
      <a href="/pages/login.html"    class="btn btn-outline btn-sm">Login</a>
      <a href="/pages/register.html" class="btn btn-primary btn-sm">Sign Up</a>
    `;
  }

  nav.innerHTML = `
    <nav class="nav">
      <div class="container nav-inner">
        <a href="/pages/index.html" class="nav-logo">
          <div class="nav-logo-icon">🎓</div>
          Campus<span>Job</span>
        </a>
        <div class="nav-links" id="navLinks">${linkHTML}</div>
        <div class="nav-actions">${actionsHTML}</div>
        <button class="hamburger" id="hamburger" onclick="toggleMobileNav()">
          <span></span><span></span><span></span>
        </button>
      </div>
    </nav>
  `;
}

function toggleMobileNav() {
  document.getElementById('navLinks')?.classList.toggle('mobile-open');
}

function logout() {
  Auth.clear();
  showToast('Logged out successfully');
  setTimeout(() => { window.location.href = '/pages/index.html'; }, 800);
}


function renderFooter() {
  const f = document.getElementById('footer');
  if (!f) return;
  f.innerHTML = `
    <footer class="footer">
      <div class="container">
        <div class="footer-grid">
          <div class="footer-brand">
            <h3>Campus<span>Job</span></h3>
            <p>Connecting students with part-time jobs, internships, and campus opportunities. Your career starts here.</p>
          </div>
          <div class="footer-col">
            <h4>Quick Links</h4>
            <ul>
              <li><a href="/pages/index.html">Home</a></li>
              <li><a href="/pages/jobs.html">Browse Jobs</a></li>
              <li><a href="/pages/post-job.html">Post a Job</a></li>
            </ul>
          </div>
          <div class="footer-col">
            <h4>Categories</h4>
            <ul>
              <li><a href="/pages/jobs.html?category=Tutoring">Tutoring</a></li>
              <li><a href="/pages/jobs.html?category=Research">Research</a></li>
              <li><a href="/pages/jobs.html?category=IT">IT</a></li>
              <li><a href="/pages/jobs.html?category=Library">Library</a></li>
            </ul>
          </div>
          <div class="footer-col">
            <h4>Contact</h4>
            <ul>
              <li><a href="mailto:support@campusjob.edu">support@campusjob.edu</a></li>
              <li><a href="#">Campus Career Centre</a></li>
              <li><a href="#">Admin Building, Room 102</a></li>
            </ul>
          </div>
        </div>
        <div class="footer-bottom">
          <span>© ${new Date().getFullYear()} CampusJob. Built for students, by students.</span>
         
        </div>
      </div>
    </footer>
  `;
}


const CATEGORY_ICONS = {
  'Tutoring':       '📚',
  'Research':       '🔬',
  'IT':             '💻',
  'Library':        '📖',
  'Administration': '🏛️',
  'Food Services':  '🍽️',
  'Sports':         '⚽',
  'Default':        '💼',
};

function getCategoryIcon(cat) {
  return CATEGORY_ICONS[cat] || CATEGORY_ICONS['Default'];
}


function getTypeBadgeClass(type) {
  const map = {
    'Part-time':  'tag-teal',
    'Internship': 'tag-navy',
    'Full-time':  'tag-yellow',
    'Volunteer':  'tag-coral',
  };
  return map[type] || 'tag-navy';
}


function formatDate(iso) {
  if (!iso) return 'Open';
  return new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
}

//JOB*******************CARD****************
function buildJobCard(job) {
  return `
    <div class="job-card" onclick="window.location='/pages/job-detail.html?id=${job._id}'">
      <div class="job-card-header">
        <div>
          <div class="job-card-title">${job.title}</div>
          <div class="job-card-company">${job.company}</div>
        </div>
        <div class="job-card-logo">${getCategoryIcon(job.category)}</div>
      </div>
      <div class="job-card-meta">
        <span>📍 ${job.location}</span>
        <span>🗂️ ${job.category}</span>
      </div>
      <div class="job-card-desc">${job.description}</div>
      <div class="job-card-footer">
        <div>
          <span class="tag ${getTypeBadgeClass(job.type)}">${job.type}</span>
        </div>
        <div class="job-salary">${job.salary}</div>
      </div>
    </div>
  `;
}


document.addEventListener('DOMContentLoaded', () => {
  renderNav();
  renderFooter();
});
