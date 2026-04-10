/**
 * ============================================
 * GAME FEAST — Home Page JavaScript (home.js)
 * Steam-style layout with spotlight, sections
 * ============================================
 */

// AI-assisted: Steam-style featured spotlight carousel
var spotlightGames = [];
var currentSpotlight = 0;

(function loadSpotlight() {
  var mainEl = document.getElementById('spotlightMain');
  var titleEl = document.getElementById('spotlightTitle');
  var screenshotsEl = document.getElementById('spotlightScreenshots');
  var tagsEl = document.getElementById('spotlightTags');
  var dotsEl = document.getElementById('spotlightDots');
  
  if (!mainEl) return;

  // Fetch famous recent games (2024-2025) from backend proxy
  fetch(API_BASE + '/games?ordering=-rating&page_size=10&dates=2024-01-01,2025-12-31')
    .then(function (res) {
      if (!res.ok) throw new Error('API error ' + res.status);
      return res.json();
    })
    .then(function (data) {
      spotlightGames = (data.results && data.results.length) ? data.results : FALLBACK_GAMES.slice(0, 10);
      renderSpotlight(0);
      createDots();
      startAutoRotate();
    })
    .catch(function () {
      spotlightGames = FALLBACK_GAMES.slice(0, 10);
      renderSpotlight(0);
      createDots();
      startAutoRotate();
    });

  function renderSpotlight(index) {
    var game = spotlightGames[index];
    if (!game) return;

    // Better image fallback
    var imageUrl = game.background_image;
    if (!imageUrl || imageUrl === 'null') {
      imageUrl = 'https://via.placeholder.com/800x450/1a1a2e/4fc3f7?text=' + encodeURIComponent(game.name);
    }

    var imgHtml = '<a href="game-detail.html?id=' + game.id + '" class="spotlight__link">' +
      '<img src="' + imageUrl + '" alt="' + game.name + '" ' +
      'onerror="this.src=\'https://via.placeholder.com/800x450/08080f/6c63ff?text=No+Image\'">' +
      '<div class="spotlight__overlay"><h3 class="spotlight__overlay-title">' + game.name + '</h3></div>' +
      '</a>';
    
    mainEl.innerHTML = imgHtml;
    titleEl.textContent = game.name;
    
    // Screenshots removed — only tags shown
    screenshotsEl.innerHTML = '';
    
    // Tags/genres
    tagsEl.innerHTML = '';
    if (game.genres) {
      game.genres.slice(0, 4).forEach(function (g) {
        var tag = document.createElement('span');
        tag.className = 'spotlight__tag';
        tag.textContent = g.name;
        tagsEl.appendChild(tag);
      });
    }

    // Make badge clickable to current game
    var badgeEl = document.getElementById('spotlightBadge');
    if (badgeEl) {
      badgeEl.onclick = function() {
        window.location.href = 'game-detail.html?id=' + game.id;
      };
      badgeEl.style.cursor = 'pointer';
    }

    updateDots(index);
  }

  function createDots() {
    dotsEl.innerHTML = '';
    spotlightGames.forEach(function (_, i) {
      var dot = document.createElement('div');
      dot.className = 'spotlight__dot' + (i === 0 ? ' active' : '');
      dot.addEventListener('click', function () {
        currentSpotlight = i;
        renderSpotlight(i);
      });
      dotsEl.appendChild(dot);
    });
  }

  function updateDots(index) {
    var dots = dotsEl.querySelectorAll('.spotlight__dot');
    dots.forEach(function (d, i) {
      d.classList.toggle('active', i === index);
    });
  }

  function startAutoRotate() {
    setInterval(function () {
      currentSpotlight = (currentSpotlight + 1) % spotlightGames.length;
      renderSpotlight(currentSpotlight);
    }, 6000);
  }

  // Navigation buttons
  var prevBtn = document.getElementById('spotlightPrev');
  var nextBtn = document.getElementById('spotlightNext');
  
  if (prevBtn) {
    prevBtn.addEventListener('click', function () {
      currentSpotlight = (currentSpotlight - 1 + spotlightGames.length) % spotlightGames.length;
      renderSpotlight(currentSpotlight);
    });
  }
  
  if (nextBtn) {
    nextBtn.addEventListener('click', function () {
      currentSpotlight = (currentSpotlight + 1) % spotlightGames.length;
      renderSpotlight(currentSpotlight);
    });
  }
})();

// AI-assisted: Load Featured Games via backend proxy
(function loadFeaturedGames() {
  var grid = document.getElementById('featuredGrid');
  if (!grid) return;

  fetch(API_BASE + '/games?ordering=-rating&page_size=4&metacritic=80,100')
    .then(function (res) {
      if (!res.ok) throw new Error('API error ' + res.status);
      return res.json();
    })
    .then(function (data) {
      var results = (data.results && data.results.length) ? data.results : FALLBACK_GAMES.slice(0, 4);
      renderGameCards(grid, results);
    })
    .catch(function () { renderGameCards(grid, FALLBACK_GAMES.slice(0, 4)); });
})();

// AI-assisted: Load Discount/Special Offers Games via backend proxy
(function loadDiscountGames() {
  var grid = document.getElementById('discountGrid');
  if (!grid) return;

  fetch(API_BASE + '/games?ordering=-added&page_size=4&dates=2023-01-01,2024-12-31')
    .then(function (res) {
      if (!res.ok) throw new Error('API error ' + res.status);
      return res.json();
    })
    .then(function (data) {
      var results = (data.results && data.results.length) ? data.results : FALLBACK_GAMES.slice(4, 8);
      renderGameCards(grid, results);
    })
    .catch(function () { renderGameCards(grid, FALLBACK_GAMES.slice(4, 8)); });
})();

// AI-assisted: Load Top Sellers via backend proxy
(function loadTopSellers() {
  var grid = document.getElementById('topSellersGrid');
  if (!grid) return;

  fetch(API_BASE + '/games?ordering=-added&page_size=4')
    .then(function (res) {
      if (!res.ok) throw new Error('API error ' + res.status);
      return res.json();
    })
    .then(function (data) {
      var results = (data.results && data.results.length) ? data.results : FALLBACK_GAMES.slice(8, 12);
      renderGameCards(grid, results);
    })
    .catch(function () { renderGameCards(grid, FALLBACK_GAMES.slice(8, 12)); });
})();

// AI-assisted: Load Category Backgrounds via backend proxy
(function loadCategoryBackgrounds() {
  fetch(API_BASE + '/games?tags=co-op&page_size=1')
    .then(function (res) {
      if (!res.ok) throw new Error('API error');
      return res.json();
    })
    .then(function (data) {
      var bg = document.getElementById('categoryCoOpBg');
      if (bg && data.results && data.results[0]) bg.style.backgroundImage = 'url(' + data.results[0].background_image + ')';
    })
    .catch(function () {
      var bg = document.getElementById('categoryCoOpBg');
      if (bg && FALLBACK_GAMES[0]) bg.style.backgroundImage = 'url(' + FALLBACK_GAMES[0].background_image + ')';
    });

  fetch(API_BASE + '/games?genres=racing&page_size=1')
    .then(function (res) {
      if (!res.ok) throw new Error('API error');
      return res.json();
    })
    .then(function (data) {
      var bg = document.getElementById('categoryRacingBg');
      if (bg && data.results && data.results[0]) bg.style.backgroundImage = 'url(' + data.results[0].background_image + ')';
    })
    .catch(function () {
      var bg = document.getElementById('categoryRacingBg');
      if (bg && FALLBACK_GAMES[1]) bg.style.backgroundImage = 'url(' + FALLBACK_GAMES[1].background_image + ')';
    });

  fetch(API_BASE + '/games?genres=role-playing-games-rpg&page_size=1')
    .then(function (res) {
      if (!res.ok) throw new Error('API error');
      return res.json();
    })
    .then(function (data) {
      var bg = document.getElementById('categoryRPGBg');
      if (bg && data.results && data.results[0]) bg.style.backgroundImage = 'url(' + data.results[0].background_image + ')';
    })
    .catch(function () {
      var bg = document.getElementById('categoryRPGBg');
      if (bg && FALLBACK_GAMES[2]) bg.style.backgroundImage = 'url(' + FALLBACK_GAMES[2].background_image + ')';
    });

  fetch(API_BASE + '/games?genres=action&page_size=1')
    .then(function (res) {
      if (!res.ok) throw new Error('API error');
      return res.json();
    })
    .then(function (data) {
      var bg = document.getElementById('categoryActionBg');
      if (bg && data.results && data.results[0]) bg.style.backgroundImage = 'url(' + data.results[0].background_image + ')';
    })
    .catch(function () {
      var bg = document.getElementById('categoryActionBg');
      if (bg && FALLBACK_GAMES[3]) bg.style.backgroundImage = 'url(' + FALLBACK_GAMES[3].background_image + ')';
    });
})();

// ---- Render game cards helper ----
// AI-assisted: Game card rendering with image error handling
function renderGameCards(grid, games) {
  grid.innerHTML = '';
  games.forEach(function (game) {
    var platforms = '';
    if (game.platforms) {
      var names = game.platforms.slice(0, 3).map(function (p) {
        return simplifyPlatformName(p.platform.name);
      });
      platforms = names.map(function (n) {
        return '<span class="game-card__platform">' + n + '</span>';
      }).join('');
    }

    var genres = '';
    if (game.genres) {
      genres = game.genres.map(function (g) {
        return '<span class="game-card__genre">' + g.name + '</span>';
      }).join('');
    }

    // Better image handling
    var imageUrl = game.background_image;
    if (!imageUrl || imageUrl === 'null') {
      imageUrl = 'https://via.placeholder.com/600x338/1a1a2e/4fc3f7?text=' + encodeURIComponent(game.name);
    }

    var card = document.createElement('a');
    card.href = 'game-detail.html?id=' + game.id;
    card.className = 'game-card';
    card.setAttribute('aria-label', 'View details for ' + game.name);
    card.innerHTML =
      '<div class="game-card__image-wrapper">' +
        '<img src="' + imageUrl + '" ' +
             'alt="' + game.name + ' cover art" class="game-card__image" loading="lazy" ' +
             'onerror="this.src=\'https://via.placeholder.com/600x338/1a1a2e/4fc3f7?text=No+Image\'">' +
        (game.rating ? '<div class="game-card__rating">' + game.rating.toFixed(1) + '</div>' : '') +
      '</div>' +
      '<div class="game-card__body">' +
        '<h3 class="game-card__title">' + game.name + '</h3>' +
        '<div class="game-card__platforms">' + platforms + '</div>' +
        '<div class="game-card__genres">' + genres + '</div>' +
      '</div>';

    grid.appendChild(card);
  });
}

// ---- Load News Preview (from news.json) ----
// AI-assisted: News preview loading from JSON
(function loadNewsPreview() {
  var grid = document.getElementById('newsPreviewGrid');
  if (!grid) return;

  fetch('data/news.json')
    .then(function (res) { return res.json(); })
    .then(function (articles) {
      grid.innerHTML = '';
      // Show first 3 articles
      var preview = articles.slice(0, 3);

      preview.forEach(function (article) {
        var card = document.createElement('a');
        card.href = 'news.html';
        card.className = 'glass-card news-preview-card reveal';
        card.innerHTML =
          '<img src="' + article.image + '" alt="' + article.title + '" class="news-preview-card__image" loading="lazy">' +
          '<div class="news-preview-card__body">' +
            '<div class="news-preview-card__category">' + article.category + '</div>' +
            '<h3 class="news-preview-card__title">' + article.title + '</h3>' +
            '<p class="news-preview-card__excerpt">' + article.excerpt + '</p>' +
          '</div>';
        grid.appendChild(card);
      });

      // Observe for reveal animation
      var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.1 });

      grid.querySelectorAll('.reveal').forEach(function (el) { observer.observe(el); });
    })
    .catch(function () {
      grid.innerHTML = '<p style="grid-column:1/-1; text-align:center; color:var(--color-text-dim);">News unavailable.</p>';
    });
})();

// ---- Newsletter Form Validation ----
// AI-assisted: Newsletter form validation and feedback
(function initNewsletter() {
  var form = document.getElementById('newsletterForm');
  var feedback = document.getElementById('newsletterFeedback');
  if (!form) return;

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var emailInput = document.getElementById('newsletterEmail');
    var email = emailInput.value.trim();
    var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!email) {
      feedback.textContent = 'Please enter your email address.';
      feedback.className = 'form-error visible';
      feedback.style.color = 'var(--color-accent)';
      return;
    }

    if (!emailRegex.test(email)) {
      feedback.textContent = 'Please enter a valid email address.';
      feedback.className = 'form-error visible';
      feedback.style.color = 'var(--color-accent)';
      return;
    }

    // Simulate success
    feedback.textContent = '🎉 Thanks for subscribing! You\'ll receive our next update.';
    feedback.className = 'form-error visible';
    feedback.style.color = 'var(--color-success)';
    emailInput.value = '';
    showToast('Successfully subscribed!', 'success');
  });
})();
