/**
 * ============================================
 * GAME FEAST — Shared JavaScript (app.js)
 * Navigation, scroll animations, back-to-top
 * ============================================
 */

// AI-assisted: Claude helped structure the IntersectionObserver scroll reveal pattern

// ---- API Configuration (calls our backend proxy — key is hidden on server) ----
const API_BASE = '/api';

// ---- Mobile Navigation ----
// AI-assisted: Mobile navigation toggle functionality
(function initNavigation() {
  const hamburger = document.getElementById('navHamburger');
  const navLinks = document.getElementById('navLinks');
  const overlay = document.getElementById('navOverlay');

  if (!hamburger || !navLinks) return;

  function toggleNav() {
    const isOpen = navLinks.classList.toggle('open');
    hamburger.classList.toggle('active');
    hamburger.setAttribute('aria-expanded', isOpen);
    if (overlay) overlay.classList.toggle('show', isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';
  }

  function closeNav() {
    navLinks.classList.remove('open');
    hamburger.classList.remove('active');
    hamburger.setAttribute('aria-expanded', 'false');
    if (overlay) overlay.classList.remove('show');
    document.body.style.overflow = '';
  }

  hamburger.addEventListener('click', toggleNav);
  if (overlay) overlay.addEventListener('click', closeNav);

  // Close nav when a link is clicked
  navLinks.querySelectorAll('.navbar__link').forEach(function (link) {
    link.addEventListener('click', closeNav);
  });

  // Close on Escape key
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && navLinks.classList.contains('open')) {
      closeNav();
    }
  });
})();

// ---- Scroll Reveal Animations ----
// AI-assisted: IntersectionObserver-based scroll reveal
(function initScrollReveal() {
  const reveals = document.querySelectorAll('.reveal');
  if (!reveals.length) return;

  const observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
  );

  reveals.forEach(function (el) {
    observer.observe(el);
  });
})();

// ---- Back to Top Button ----
// AI-assisted: Back to top button visibility and scroll
(function initBackToTop() {
  const btn = document.getElementById('backToTop');
  if (!btn) return;

  window.addEventListener('scroll', function () {
    if (window.scrollY > 500) {
      btn.classList.add('visible');
    } else {
      btn.classList.remove('visible');
    }
  });

  btn.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
})();

// ---- Navbar Search ----
// AI-assisted: Search redirect to games page
(function initNavSearch() {
  var searchForm = document.querySelector('.navbar__search');
  var searchInput = document.getElementById('navSearch');
  
  if (!searchInput || !searchForm) return;
  
  function doSearch(e) {
    if (e) e.preventDefault();
    var query = searchInput.value.trim();
    if (query) {
      window.location.href = 'games.html?search=' + encodeURIComponent(query);
    }
  }
  
  searchForm.addEventListener('submit', doSearch);
})();

// ---- Active Nav Link Highlight ----
// AI-assisted: Automatic active link highlighting
(function highlightActiveLink() {
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  const links = document.querySelectorAll('.navbar__link');

  links.forEach(function (link) {
    const href = link.getAttribute('href');
    if (href === currentPage) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });
})();

// ---- Hero Particles (home page only) ----
// AI-assisted: Animated particle background effect
(function initParticles() {
  const container = document.getElementById('heroParticles');
  if (!container) return;

  for (var i = 0; i < 30; i++) {
    var particle = document.createElement('div');
    particle.classList.add('hero__particle');
    particle.style.left = Math.random() * 100 + '%';
    particle.style.animationDuration = (Math.random() * 8 + 6) + 's';
    particle.style.animationDelay = (Math.random() * 10) + 's';
    particle.style.width = (Math.random() * 3 + 1) + 'px';
    particle.style.height = particle.style.width;

    // Vary particle colors - Steam/Roblox theme
    var colors = [
      'rgba(102, 192, 244, 0.5)',
      'rgba(0, 210, 106, 0.4)',
      'rgba(26, 159, 255, 0.3)'
    ];
    particle.style.background = colors[Math.floor(Math.random() * colors.length)];
    container.appendChild(particle);
  }
})();

// ---- Toast Notification Helper ----
// AI-assisted: Toast notification system
function showToast(message, type) {
  type = type || 'success';
  // Remove existing toast
  var existing = document.querySelector('.toast');
  if (existing) existing.remove();

  var toast = document.createElement('div');
  toast.className = 'toast toast--' + type;
  toast.textContent = message;
  toast.setAttribute('role', 'alert');
  document.body.appendChild(toast);

  // Trigger show
  requestAnimationFrame(function () {
    toast.classList.add('show');
  });

  // Auto-hide
  setTimeout(function () {
    toast.classList.remove('show');
    setTimeout(function () { toast.remove(); }, 300);
  }, 3000);
}

// ---- Utility: Debounce ----
// AI-assisted: Debounce utility function
function debounce(fn, delay) {
  var timer;
  return function () {
    var context = this;
    var args = arguments;
    clearTimeout(timer);
    timer = setTimeout(function () {
      fn.apply(context, args);
    }, delay);
  };
}

// ---- Utility: Smart fallback game search ----
// AI-assisted: Fuzzy search that handles abbreviations, words, and genres
function fallbackSearchGames(games, query) {
  if (!query) return games;
  var q = query.trim().toLowerCase();
  if (!q) return games;

  // Score each game and return those with score > 0, sorted by score
  var scored = [];
  for (var i = 0; i < games.length; i++) {
    var game = games[i];
    var score = 0;
    var name = game.name.toLowerCase();

    // 1. Exact substring match (highest priority)
    if (name.indexOf(q) !== -1) {
      score += 100;
    }

    // 2. Abbreviation match: "gta" matches "Grand Theft Auto"
    var words = game.name.split(/[\s:.\-]+/).filter(function (w) { return w.length > 0; });
    var initials = words.map(function (w) { return w[0].toLowerCase(); }).join('');
    if (initials.indexOf(q) !== -1) {
      score += 80;
    }

    // 3. All query words found in game name
    var queryWords = q.split(/\s+/);
    var allFound = true;
    for (var j = 0; j < queryWords.length; j++) {
      if (name.indexOf(queryWords[j]) === -1) {
        allFound = false;
        break;
      }
    }
    if (allFound && queryWords.length > 0) {
      score += 60;
    }

    // 4. Genre match
    if (game.genres) {
      for (var k = 0; k < game.genres.length; k++) {
        if (game.genres[k].name.toLowerCase().indexOf(q) !== -1) {
          score += 30;
          break;
        }
      }
    }

    if (score > 0) {
      scored.push({ game: game, score: score });
    }
  }

  // Sort by score descending
  scored.sort(function (a, b) { return b.score - a.score; });
  return scored.map(function (s) { return s.game; });
}

// ---- Utility: Simplify platform names ----
// AI-assisted: Platform name simplification utility
function simplifyPlatformName(name) {
  if (name.includes('PC')) return 'PC';
  if (name.includes('PlayStation 5')) return 'PS5';
  if (name.includes('PlayStation 4')) return 'PS4';
  if (name.includes('PlayStation 3')) return 'PS3';
  if (name.includes('Xbox Series')) return 'Xbox X|S';
  if (name.includes('Xbox One')) return 'Xbox One';
  if (name.includes('Xbox 360')) return 'Xbox 360';
  if (name.includes('Nintendo Switch')) return 'Switch';
  if (name.includes('iOS')) return 'iOS';
  if (name.includes('Android')) return 'Android';
  if (name.includes('macOS')) return 'Mac';
  if (name.includes('Linux')) return 'Linux';
  return name;
}
