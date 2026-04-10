/**
 * ============================================
 * GAME FEAST — News Page JavaScript (news.js)
 * Loads articles from news.json, category filtering
 * ============================================
 */

(function initNewsPage() {
  var newsGrid = document.getElementById('newsGrid');
  var featuredSection = document.getElementById('newsFeatured');
  var tabsContainer = document.getElementById('newsTabs');
  var allArticles = [];
  var activeCategory = 'all';

  if (!newsGrid) return;

  // ---- Fetch news data from local JSON ----
  fetch('data/news.json')
    .then(function (res) { return res.json(); })
    .then(function (articles) {
      allArticles = articles;
      renderFeatured(articles[0]);
      renderArticles(articles.slice(1));
    })
    .catch(function (err) {
      console.error('Error loading news:', err);
      newsGrid.innerHTML =
        '<div class="empty-state" style="grid-column: 1/-1;">' +
          '<div class="empty-state__icon">📰</div>' +
          '<h3 class="empty-state__title">Couldn\'t load articles</h3>' +
          '<p>Please try refreshing the page.</p>' +
        '</div>';
    });

  // ---- Render Featured Article ----
  function renderFeatured(article) {
    if (!article || !featuredSection) return;

    featuredSection.innerHTML =
      '<article class="glass-card news-featured-card">' +
        '<div class="news-featured-card__image-wrapper">' +
          '<img src="' + article.image + '" alt="' + article.title + '" class="news-featured-card__image" loading="lazy">' +
        '</div>' +
        '<div class="news-featured-card__body">' +
          '<div class="news-featured-card__category">' + article.category + '</div>' +
          '<h2 class="news-featured-card__title">' + article.title + '</h2>' +
          '<p class="news-featured-card__excerpt">' + article.excerpt + '</p>' +
          '<div class="news-featured-card__footer">' +
            '<span>By ' + article.author + '</span>' +
            '<span>·</span>' +
            '<span>' + formatDate(article.date) + '</span>' +
          '</div>' +
        '</div>' +
      '</article>';
  }

  // ---- Render Article Cards ----
  function renderArticles(articles) {
    newsGrid.innerHTML = '';

    if (articles.length === 0) {
      newsGrid.innerHTML =
        '<div class="empty-state" style="grid-column: 1/-1;">' +
          '<div class="empty-state__icon">📭</div>' +
          '<h3 class="empty-state__title">No articles in this category</h3>' +
          '<p>Check back later for more content.</p>' +
        '</div>';
      return;
    }

    articles.forEach(function (article) {
      var card = document.createElement('article');
      card.className = 'glass-card news-card reveal';
      card.innerHTML =
        '<div class="news-card__image-wrapper">' +
          '<img src="' + article.image + '" alt="' + article.title + '" class="news-card__image" loading="lazy">' +
        '</div>' +
        '<div class="news-card__body">' +
          '<div class="news-card__category">' + article.category + '</div>' +
          '<h3 class="news-card__title">' + article.title + '</h3>' +
          '<p class="news-card__excerpt">' + article.excerpt + '</p>' +
          '<div class="news-card__footer">' +
            '<span>' + formatDate(article.date) + ' · ' + article.author + '</span>' +
            '<button class="news-card__read-more" data-id="' + article.id + '" aria-label="Read full article: ' + article.title + '">Read More</button>' +
          '</div>' +
        '</div>' +
        '<div class="news-card__full-content" id="article-content-' + article.id + '">' +
          '<p>' + article.content + '</p>' +
        '</div>';

      newsGrid.appendChild(card);
    });

    // ---- Read More toggle ----
    newsGrid.querySelectorAll('.news-card__read-more').forEach(function (btn) {
      btn.addEventListener('click', function (e) {
        e.preventDefault();
        var id = this.getAttribute('data-id');
        var content = document.getElementById('article-content-' + id);
        var isVisible = content.classList.contains('visible');

        content.classList.toggle('visible');
        this.textContent = isVisible ? 'Read More' : 'Read Less';
      });
    });

    // ---- Scroll reveal ----
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });

    newsGrid.querySelectorAll('.reveal').forEach(function (el) { observer.observe(el); });
  }

  // ---- Category Tab Filtering ----
  if (tabsContainer) {
    tabsContainer.addEventListener('click', function (e) {
      var tab = e.target.closest('.news-tab');
      if (!tab) return;

      // Update active tab
      tabsContainer.querySelectorAll('.news-tab').forEach(function (t) {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');

      activeCategory = tab.getAttribute('data-category');

      // Filter articles
      if (activeCategory === 'all') {
        renderFeatured(allArticles[0]);
        renderArticles(allArticles.slice(1));
      } else {
        var filtered = allArticles.filter(function (a) {
          return a.category.toLowerCase() === activeCategory;
        });

        if (filtered.length > 0) {
          renderFeatured(filtered[0]);
          renderArticles(filtered.slice(1));
        } else {
          featuredSection.innerHTML = '';
          renderArticles([]);
        }
      }
    });
  }

  // ---- Format Date Helper ----
  function formatDate(dateStr) {
    var options = { year: 'numeric', month: 'short', day: 'numeric' };
    return new Date(dateStr).toLocaleDateString('en-US', options);
  }
})();
