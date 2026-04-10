/**
 * ============================================
 * GAME FEAST — Game Detail Page JavaScript
 * Fetches single game data + screenshots from RAWG
 * ============================================
 */

// AI-assisted: Claude helped write this fetch function and DOM rendering logic

(function loadGameDetail() {
  // Get game ID from URL
  var params = new URLSearchParams(window.location.search);
  var gameId = params.get('id');

  var loadingEl = document.getElementById('detailLoading');
  var errorEl = document.getElementById('detailError');
  var contentEl = document.getElementById('detailContent');

  if (!gameId) {
    loadingEl.style.display = 'none';
    errorEl.style.display = 'block';
    return;
  }

  // Fetch game details
  // Calls backend proxy (API key hidden on server)
  var gameUrl = API_BASE + '/games/' + gameId;
  var screenshotsUrl = API_BASE + '/games/' + gameId + '/screenshots';

  Promise.all([
    fetch(gameUrl).then(function (r) {
      if (!r.ok) throw new Error('Game not found');
      return r.json();
    }),
    fetch(screenshotsUrl).then(function (r) { return r.json(); }).catch(function () { return { results: [] }; })
  ])
    .then(function (results) {
      renderGameDetail(results[0], results[1]);
    })
    .catch(function (err) {
      console.warn('API unavailable, using fallback data:', err);
      // Try to find game in fallback data, otherwise use default detail
      var fallbackGame = FALLBACK_GAMES.find(function (g) { return g.id === parseInt(gameId); });
      if (fallbackGame) {
        // Merge with FALLBACK_GAME_DETAIL structure for the matched game
        var game = Object.assign({}, FALLBACK_GAME_DETAIL, fallbackGame, {
          description: '<p>' + fallbackGame.name + ' is a critically acclaimed game loved by millions of players worldwide. Explore an incredible world filled with action, adventure, and unforgettable moments.</p><p>This game features stunning visuals, engaging gameplay mechanics, and a rich narrative that keeps players coming back for more. Available across multiple platforms, it offers both single-player and multiplayer experiences.</p>'
        });
        renderGameDetail(game, { results: FALLBACK_SCREENSHOTS });
      } else {
        // Use default fallback game detail
        renderGameDetail(FALLBACK_GAME_DETAIL, { results: FALLBACK_SCREENSHOTS });
      }
    });

  // ---- Render Game Detail (reusable by API and fallback) ----
  function renderGameDetail(game, screenshots) {
    loadingEl.style.display = 'none';
    contentEl.style.display = 'block';

    document.title = game.name + ' — Game Feast';

    var heroBg = document.getElementById('heroBgImage');
    heroBg.src = game.background_image || '';
    heroBg.alt = game.name + ' background';

    document.getElementById('breadcrumbTitle').textContent = game.name;
    document.getElementById('gameTitle').textContent = game.name;

    var metaEl = document.getElementById('gameMeta');
    var metaItems = [];
    if (game.released) {
      metaItems.push('<div class="detail-meta-item"><span class="detail-meta-item__icon">📅</span>' + game.released + '</div>');
    }
    if (game.genres && game.genres.length) {
      var genreNames = game.genres.map(function (g) { return g.name; }).join(', ');
      metaItems.push('<div class="detail-meta-item"><span class="detail-meta-item__icon">🏷️</span>' + genreNames + '</div>');
    }
    if (game.playtime) {
      metaItems.push('<div class="detail-meta-item"><span class="detail-meta-item__icon">⏱️</span>' + game.playtime + ' hours avg play time</div>');
    }
    if (game.esrb_rating) {
      metaItems.push('<div class="detail-meta-item"><span class="detail-meta-item__icon">🔞</span>' + game.esrb_rating.name + '</div>');
    }
    metaEl.innerHTML = metaItems.join('');

    var descEl = document.getElementById('gameDescription');
    descEl.innerHTML = game.description || '<p>No description available.</p>';

    var ratingEl = document.getElementById('ratingDisplay');
    if (game.rating) {
      ratingEl.innerHTML =
        '<div class="rating-display__score">' + game.rating.toFixed(1) + '</div>' +
        '<div class="rating-display__details">' +
          '<span class="rating-display__label">out of 5.0</span>' +
          '<span class="rating-display__count">' + (game.ratings_count || 0).toLocaleString() + ' ratings</span>' +
        '</div>';
    } else {
      document.getElementById('ratingCard').style.display = 'none';
    }

    var infoRows = document.getElementById('gameInfoRows');
    var rows = [];
    if (game.released) rows.push(createInfoRow('Release Date', game.released));
    if (game.developers && game.developers.length) rows.push(createInfoRow('Developer', game.developers.map(function (d) { return d.name; }).join(', ')));
    if (game.publishers && game.publishers.length) rows.push(createInfoRow('Publisher', game.publishers.map(function (p) { return p.name; }).join(', ')));
    if (game.genres && game.genres.length) rows.push(createInfoRow('Genres', game.genres.map(function (g) { return g.name; }).join(', ')));
    if (game.metacritic) rows.push(createInfoRow('Metacritic', game.metacritic + '/100'));
    if (game.playtime) rows.push(createInfoRow('Avg Playtime', game.playtime + ' hours'));
    if (game.website) rows.push(createInfoRow('Website', '<a href="' + game.website + '" target="_blank" rel="noopener">Visit →</a>'));
    infoRows.innerHTML = rows.join('');

    var platformsEl = document.getElementById('platformTags');
    if (game.platforms && game.platforms.length) {
      platformsEl.innerHTML = game.platforms.map(function (p) {
        return '<span class="badge">' + simplifyPlatformName(p.platform.name) + '</span>';
      }).join('');
    } else {
      platformsEl.innerHTML = '<span class="badge badge--secondary">Unknown</span>';
    }

    var screenshotsGrid = document.getElementById('screenshotsGrid');
    var screenshotResults = screenshots.results || [];
    if (screenshotResults.length > 0) {
      screenshotsGrid.innerHTML = screenshotResults.slice(0, 6).map(function (ss) {
        return '<div class="screenshot-item" data-src="' + ss.image + '">' +
                 '<img src="' + ss.image + '" alt="Game screenshot" loading="lazy">' +
               '</div>';
      }).join('');
      initLightbox();
    } else {
      document.getElementById('screenshotsSection').style.display = 'none';
    }

    loadSimilarGames(game.genres);
  }

  function createInfoRow(label, value) {
    return '<div class="info-row">' +
             '<span class="info-row__label">' + label + '</span>' +
             '<span class="info-row__value">' + value + '</span>' +
           '</div>';
  }

  // ---- Lightbox ----
  function initLightbox() {
    var lightbox = document.getElementById('lightbox');
    var lightboxImg = document.getElementById('lightboxImage');
    var lightboxClose = document.getElementById('lightboxClose');
    var screenshots = document.querySelectorAll('.screenshot-item');

    screenshots.forEach(function (item) {
      item.addEventListener('click', function () {
        lightboxImg.src = this.getAttribute('data-src');
        lightboxImg.alt = 'Screenshot full view';
        lightbox.classList.add('active');
        lightbox.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
      });
    });

    if (lightboxClose) {
      lightboxClose.addEventListener('click', closeLightbox);
    }

    lightbox.addEventListener('click', function (e) {
      if (e.target === lightbox) closeLightbox();
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeLightbox();
    });

    function closeLightbox() {
      lightbox.classList.remove('active');
      lightbox.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    }
  }

  // ---- Load Similar Games ----
  function loadSimilarGames(genres) {
    if (!genres || !genres.length) {
      document.getElementById('similarSection').style.display = 'none';
      return;
    }

    var genreId = genres[0].id;
    var url = API_BASE + '/games?genres=' + genreId + '&page_size=4&ordering=-rating';

    fetch(url)
      .then(function (r) {
        if (!r.ok) throw new Error('API error ' + r.status);
        return r.json();
      })
      .then(function (data) {
        var grid = document.getElementById('similarGrid');
        var results = (data.results || []).filter(function (g) { return g.id !== parseInt(gameId); }).slice(0, 4);

        if (results.length === 0) {
          document.getElementById('similarSection').style.display = 'none';
          return;
        }

        grid.innerHTML = results.map(function (game) {
          var platforms = '';
          if (game.platforms) {
            platforms = game.platforms.slice(0, 3).map(function (p) {
              return '<span class="game-card__platform">' + simplifyPlatformName(p.platform.name) + '</span>';
            }).join('');
          }

          return '<a href="game-detail.html?id=' + game.id + '" class="game-card" aria-label="View ' + game.name + '">' +
                   '<div class="game-card__image-wrapper">' +
                     '<img src="' + (game.background_image || 'https://placehold.co/600x338/13131a/64748b?text=No+Image') + '" ' +
                          'alt="' + game.name + '" class="game-card__image" loading="lazy">' +
                     (game.rating ? '<div class="game-card__rating">⭐ ' + game.rating.toFixed(1) + '</div>' : '') +
                   '</div>' +
                   '<div class="game-card__body">' +
                     '<h3 class="game-card__title">' + game.name + '</h3>' +
                     '<div class="game-card__platforms">' + platforms + '</div>' +
                   '</div>' +
                 '</a>';
        }).join('');
      })
      .catch(function () {
        // Use fallback data for similar games
        var grid = document.getElementById('similarGrid');
        var similar = FALLBACK_GAMES.filter(function (g) { return g.id !== parseInt(gameId); }).slice(0, 4);
        if (similar.length > 0) {
          grid.innerHTML = similar.map(function (game) {
            var platforms = '';
            if (game.platforms) {
              platforms = game.platforms.slice(0, 3).map(function (p) {
                return '<span class="game-card__platform">' + simplifyPlatformName(p.platform.name) + '</span>';
              }).join('');
            }
            return '<a href="game-detail.html?id=' + game.id + '" class="game-card" aria-label="View ' + game.name + '">' +
                     '<div class="game-card__image-wrapper">' +
                       '<img src="' + (game.background_image || 'https://placehold.co/600x338/13131a/64748b?text=No+Image') + '" ' +
                            'alt="' + game.name + '" class="game-card__image" loading="lazy">' +
                       (game.rating ? '<div class="game-card__rating">⭐ ' + game.rating.toFixed(1) + '</div>' : '') +
                     '</div>' +
                     '<div class="game-card__body">' +
                       '<h3 class="game-card__title">' + game.name + '</h3>' +
                       '<div class="game-card__platforms">' + platforms + '</div>' +
                     '</div>' +
                   '</a>';
          }).join('');
        } else {
          document.getElementById('similarSection').style.display = 'none';
        }
      });
  }
})();
