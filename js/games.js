/**
 * ============================================
 * GAME FEAST — Games Catalog (Vue.js 3 App)
 * Search, filter, sort, and paginate games
 * ============================================
 */

// AI-assisted: Claude helped scaffold the Vue.js catalog application structure, data binding, and API integration

const { createApp, ref, computed, onMounted, watch } = Vue;

// API calls go through our backend proxy (API key hidden on server)

const GamesApp = createApp({
  setup() {
    // ---- Reactive State ----
    const games = ref([]);
    const searchQuery = ref('');
    const selectedGenre = ref('');
    const selectedPlatform = ref('');
    const ordering = ref('-rating');
    const loading = ref(true);
    const loadingMore = ref(false);
    const error = ref(null);
    const currentPage = ref(1);
    const totalResults = ref(0);
    const hasNextPage = ref(false);
    const genres = ref([]);
    const platforms = ref([]);

    // ---- Fetch Game Genres ----
    // AI-assisted: Genre fetching with fallback handling
    function fetchGenres() {
      fetch(API_BASE + '/genres')
        .then(function (res) {
          if (!res.ok) throw new Error('API error ' + res.status);
          return res.json();
        })
        .then(function (data) {
          genres.value = (data.results && data.results.length) ? data.results : FALLBACK_GENRES;
        })
        .catch(function (err) {
          console.warn('Genres API unavailable, using fallback');
          genres.value = FALLBACK_GENRES;
        });
    }

    // ---- Fetch Platforms ----
    // AI-assisted: Platform fetching with fallback handling
    function fetchPlatforms() {
      fetch(API_BASE + '/platforms')
        .then(function (res) {
          if (!res.ok) throw new Error('API error ' + res.status);
          return res.json();
        })
        .then(function (data) {
          platforms.value = (data.results && data.results.length) ? data.results : FALLBACK_PLATFORMS;
        })
        .catch(function (err) {
          console.warn('Platforms API unavailable, using fallback');
          platforms.value = FALLBACK_PLATFORMS;
        });
    }

    // ---- Fetch Games ----
    // AI-assisted: Main game fetching logic with pagination and filtering
    function fetchGames(page) {
      page = page || 1;

      if (page === 1) {
        loading.value = true;
        games.value = [];
      }
      error.value = null;
      currentPage.value = page;

      var params = new URLSearchParams({
        page: page,
        page_size: 40,
        ordering: ordering.value
      });

      if (searchQuery.value.trim()) {
        params.set('search', searchQuery.value.trim());
      }
      if (selectedGenre.value) {
        params.set('genres', selectedGenre.value);
      }
      if (selectedPlatform.value) {
        params.set('parent_platforms', selectedPlatform.value);
      }

      var url = API_BASE + '/games?' + params.toString();

      fetch(url)
        .then(function (res) {
          if (!res.ok) throw new Error('API request failed (' + res.status + ')');
          return res.json();
        })
        .then(function (data) {
          if (page === 1) {
            games.value = data.results || [];
          } else {
            games.value = games.value.concat(data.results || []);
          }
          totalResults.value = data.count || 0;
          hasNextPage.value = !!data.next;
          loading.value = false;
          loadingMore.value = false;
        })
        .catch(function (err) {
          console.warn('API unavailable, using fallback data', err);
          var filtered = fallbackSearchGames(FALLBACK_GAMES, searchQuery.value);
          games.value = filtered;
          totalResults.value = filtered.length;
          hasNextPage.value = false;
          error.value = null;
          loading.value = false;
          loadingMore.value = false;
        });
    }

    // ---- Load More ----
    // AI-assisted: Infinite scroll pagination
    function loadMore() {
      loadingMore.value = true;
      fetchGames(currentPage.value + 1);
    }

    // ---- Debounced Search ----
    // AI-assisted: Search debouncing for performance
    var debouncedSearch = debounce(function () {
      fetchGames(1);
    }, 400);

    // ---- Get simplified platform names ----
    // AI-assisted: Platform name simplification
    function getPlatformNames(platforms) {
      if (!platforms) return [];
      return platforms.slice(0, 3).map(function (p) {
        return simplifyPlatformName(p.platform.name);
      });
    }

    // ---- Get safe image URL ----
    function getSafeImageUrl(url) {
      if (!url || url === 'null' || url === '') {
        return 'https://via.placeholder.com/600x338/1a1a2e/4fc3f7?text=No+Image';
      }
      return url;
    }

    // ---- Lifecycle ----
    onMounted(function () {
      fetchGenres();
      fetchPlatforms();
      
      // Check for search query in URL
      var urlParams = new URLSearchParams(window.location.search);
      var searchParam = urlParams.get('search');
      if (searchParam) {
        searchQuery.value = searchParam;
        // Also update the search input field
        var searchInput = document.getElementById('gameSearch');
        if (searchInput) {
          searchInput.value = searchParam;
        }
      }
      
      fetchGames(1);
    });

    return {
      games: games,
      searchQuery: searchQuery,
      selectedGenre: selectedGenre,
      selectedPlatform: selectedPlatform,
      ordering: ordering,
      loading: loading,
      loadingMore: loadingMore,
      error: error,
      currentPage: currentPage,
      totalResults: totalResults,
      hasNextPage: hasNextPage,
      genres: genres,
      platforms: platforms,
      fetchGames: fetchGames,
      loadMore: loadMore,
      debouncedSearch: debouncedSearch,
      getPlatformNames: getPlatformNames,
      getSafeImageUrl: getSafeImageUrl
    };
  }
});

// Mount Vue app
GamesApp.mount('#gamesApp');
