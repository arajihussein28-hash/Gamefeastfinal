/**
 * ============================================
 * GAME FEAST — Express Backend Server
 * Proxies IGDB (Twitch) API requests
 * AI-assisted: Cascade helped set up the IGDB proxy server
 * ============================================
 */

require('dotenv').config();
const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;
const CLIENT_ID = process.env.TWITCH_CLIENT_ID;
const CLIENT_SECRET = process.env.TWITCH_CLIENT_SECRET;
const IGDB_BASE = 'https://api.igdb.com/v4';

// ---- OAuth Token Management ----
let accessToken = null;
let tokenExpiry = 0;

async function getAccessToken() {
  if (accessToken && Date.now() < tokenExpiry) return accessToken;

  const url = `https://id.twitch.tv/oauth2/token?client_id=${CLIENT_ID}&client_secret=${CLIENT_SECRET}&grant_type=client_credentials`;
  const resp = await fetch(url, { method: 'POST' });
  if (!resp.ok) {
    const err = await resp.text();
    throw new Error('OAuth failed: ' + err);
  }
  const data = await resp.json();
  accessToken = data.access_token;
  tokenExpiry = Date.now() + (data.expires_in - 60) * 1000;
  console.log('✔ IGDB OAuth token acquired');
  return accessToken;
}

// ---- IGDB Query Helper ----
async function igdbQuery(endpoint, body) {
  const token = await getAccessToken();
  const resp = await fetch(`${IGDB_BASE}/${endpoint}`, {
    method: 'POST',
    headers: {
      'Client-ID': CLIENT_ID,
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'text/plain'
    },
    body: body
  });
  if (!resp.ok) {
    const err = await resp.text();
    throw new Error(`IGDB ${endpoint} error (${resp.status}): ${err}`);
  }
  return resp.json();
}

// ---- IGDB → RAWG Format Transformers ----
function igdbImageUrl(url, size) {
  if (!url) return null;
  return 'https:' + url.replace('t_thumb', size || 't_720p');
}

function transformGame(g) {
  return {
    id: g.id,
    name: g.name || 'Unknown',
    background_image: g.cover ? igdbImageUrl(g.cover.url, 't_720p') : null,
    rating: g.total_rating ? +(g.total_rating / 20).toFixed(2) : null,
    ratings_count: g.total_rating_count || 0,
    released: g.first_release_date
      ? new Date(g.first_release_date * 1000).toISOString().split('T')[0]
      : null,
    metacritic: g.aggregated_rating ? Math.round(g.aggregated_rating) : null,
    genres: (g.genres || []).map(gr => ({ id: gr.id, name: gr.name })),
    platforms: (g.platforms || []).map(p => ({ platform: { id: p.id, name: p.name } })),
    description: g.summary || '',
    slug: g.slug || ''
  };
}

function transformGameDetail(g) {
  const base = transformGame(g);
  base.description_raw = g.summary || '';
  base.description = g.summary ? '<p>' + g.summary + '</p>' : '';
  if (g.storyline) {
    base.description += '<p>' + g.storyline + '</p>';
  }
  base.website = g.url || '';
  base.developers = (g.involved_companies || [])
    .filter(c => c.developer)
    .map(c => ({ id: c.company ? c.company.id : 0, name: c.company ? c.company.name : 'Unknown' }));
  base.publishers = (g.involved_companies || [])
    .filter(c => c.publisher)
    .map(c => ({ id: c.company ? c.company.id : 0, name: c.company ? c.company.name : 'Unknown' }));
  return base;
}

// ---- RAWG → IGDB slug mapping ----
const GENRE_MAP = {
  'action': '5,25,31',          // Shooter + Hack-and-slash + Adventure
  'role-playing-games-rpg': '12', // Role-playing (RPG)
  'rpg': '12',
  'strategy': '15,11',           // Strategy + RTS
  'shooter': '5',
  'adventure': '31',
  'puzzle': '9',
  'racing': '10',
  'sport': '14',
  'sports': '14',
  'fighting': '4',
  'indie': '32',
  'simulation': '13',
  'platformer': '8',
  'platform': '8'
};

const TAG_MAP = {
  'co-op': 'co-operative',
  'multiplayer': 'multiplayer',
  'singleplayer': 'single-player'
};

// ---- Build IGDB Sort/Filter from RAWG-style params ----
function buildGamesQuery(query) {
  const {
    search, page = 1, page_size = 20, ordering,
    genres, parent_platforms, metacritic, dates, tags
  } = query;

  const limit = Math.min(parseInt(page_size) || 20, 50);
  const offset = (Math.max(parseInt(page) || 1, 1) - 1) * limit;

  const fields = 'fields name,cover.url,total_rating,total_rating_count,aggregated_rating,first_release_date,genres.name,platforms.name,slug;';
  const parts = [fields];

  if (search) {
    parts.push(`search "${search.replace(/"/g, '')}";`);
  }

  // Where clauses
  const wheres = [];
  if (genres) {
    if (/^\d+(,\d+)*$/.test(genres)) {
      wheres.push(`genres = (${genres})`);
    } else {
      const mapped = GENRE_MAP[genres.toLowerCase()];
      if (mapped) {
        wheres.push(`genres = (${mapped})`);
      } else {
        wheres.push(`genres.slug = "${genres.replace(/"/g, '')}"`);
      }
    }
  }
  if (parent_platforms) {
    if (/^\d+(,\d+)*$/.test(parent_platforms)) {
      wheres.push(`platforms = (${parent_platforms})`);
    } else {
      wheres.push(`platforms.slug = "${parent_platforms.replace(/"/g, '')}"`);
    }
  }
  if (tags) {
    const tagSlug = TAG_MAP[tags.toLowerCase()] || tags.replace(/"/g, '');
    wheres.push(`game_modes.slug = "${tagSlug}"`);
  }
  if (metacritic) {
    const [min, max] = metacritic.split(',');
    if (min) wheres.push(`aggregated_rating >= ${min}`);
    if (max) wheres.push(`aggregated_rating <= ${max}`);
  }
  if (dates) {
    const [start, end] = dates.split(',');
    if (start) wheres.push(`first_release_date >= ${Math.floor(new Date(start).getTime() / 1000)}`);
    if (end) wheres.push(`first_release_date <= ${Math.floor(new Date(end).getTime() / 1000)}`);
  }

  // Always require a cover image for better results
  if (!search) {
    wheres.push('cover != null');
    wheres.push('total_rating_count > 5');
  }

  if (wheres.length) {
    parts.push(`where ${wheres.join(' & ')};`);
  }

  // Sorting
  if (!search) {
    let sort = 'total_rating desc';
    if (ordering) {
      if (ordering === '-rating') sort = 'total_rating desc';
      else if (ordering === 'rating') sort = 'total_rating asc';
      else if (ordering === '-added' || ordering === '-released') sort = 'first_release_date desc';
      else if (ordering === 'added' || ordering === 'released') sort = 'first_release_date asc';
      else if (ordering === '-name') sort = 'name desc';
      else if (ordering === 'name') sort = 'name asc';
      else if (ordering === '-metacritic') sort = 'aggregated_rating desc';
    }
    parts.push(`sort ${sort};`);
  }

  parts.push(`limit ${limit};`);
  parts.push(`offset ${offset};`);

  return { body: parts.join('\n'), limit, offset };
}

// Serve static files (HTML, CSS, JS)
app.use(express.static(path.join(__dirname)));

// ---- API Proxy Routes ----

// /api/games — search & browse games
app.get('/api/games', async (req, res) => {
  try {
    if (!CLIENT_ID || !CLIENT_SECRET) {
      return res.status(500).json({ error: 'Twitch credentials missing on server' });
    }

    const { body, limit, offset } = buildGamesQuery(req.query);
    const games = await igdbQuery('games', body);
    const results = games.map(transformGame);

    // Count query (estimate)
    let count = results.length + offset;
    if (results.length === limit) count += limit;

    res.json({
      count: count,
      next: results.length === limit ? 'yes' : null,
      results: results
    });
  } catch (err) {
    console.error('Games API Error:', err.message);
    res.status(500).json({ error: err.message });
  }
});

// /api/games/:id — single game detail
app.get('/api/games/:id', async (req, res) => {
  try {
    if (!CLIENT_ID || !CLIENT_SECRET) {
      return res.status(500).json({ error: 'Twitch credentials missing on server' });
    }

    const body = `fields name,cover.url,total_rating,total_rating_count,aggregated_rating,first_release_date,genres.name,platforms.name,slug,summary,storyline,url,involved_companies.developer,involved_companies.publisher,involved_companies.company.name,screenshots.url,artworks.url;
where id = ${parseInt(req.params.id)};`;

    const games = await igdbQuery('games', body);
    if (!games.length) {
      return res.status(404).json({ error: 'Game not found' });
    }

    const detail = transformGameDetail(games[0]);
    res.json(detail);
  } catch (err) {
    console.error('Game Detail Error:', err.message);
    res.status(500).json({ error: err.message });
  }
});

// /api/games/:id/screenshots — game screenshots
app.get('/api/games/:id/screenshots', async (req, res) => {
  try {
    if (!CLIENT_ID || !CLIENT_SECRET) {
      return res.status(500).json({ error: 'Twitch credentials missing on server' });
    }

    const body = `fields screenshots.url,artworks.url;
where id = ${parseInt(req.params.id)};`;

    const games = await igdbQuery('games', body);
    if (!games.length) {
      return res.json({ results: [] });
    }

    const game = games[0];
    const images = [];
    if (game.screenshots) {
      game.screenshots.forEach(s => {
        images.push({ id: s.id, image: igdbImageUrl(s.url, 't_screenshot_big') });
      });
    }
    if (game.artworks) {
      game.artworks.forEach(a => {
        images.push({ id: a.id, image: igdbImageUrl(a.url, 't_screenshot_big') });
      });
    }

    res.json({ results: images });
  } catch (err) {
    console.error('Screenshots Error:', err.message);
    res.status(500).json({ error: err.message });
  }
});

// /api/genres — list genres
app.get('/api/genres', async (req, res) => {
  try {
    if (!CLIENT_ID || !CLIENT_SECRET) {
      return res.status(500).json({ error: 'Twitch credentials missing on server' });
    }

    const body = 'fields name,slug; sort name asc; limit 50;';
    const genres = await igdbQuery('genres', body);
    res.json({
      results: genres.map(g => ({ id: g.id, name: g.name, slug: g.slug }))
    });
  } catch (err) {
    console.error('Genres Error:', err.message);
    res.status(500).json({ error: err.message });
  }
});

// /api/platforms — list platforms
app.get('/api/platforms', async (req, res) => {
  try {
    if (!CLIENT_ID || !CLIENT_SECRET) {
      return res.status(500).json({ error: 'Twitch credentials missing on server' });
    }

    const body = 'fields name,slug; sort name asc; limit 50;';
    const platforms = await igdbQuery('platforms', body);
    res.json({
      results: platforms.map(p => ({ id: p.id, name: p.name, slug: p.slug }))
    });
  } catch (err) {
    console.error('Platforms Error:', err.message);
    res.status(500).json({ error: err.message });
  }
});

// Start server
app.listen(PORT, async () => {
  console.log('');
  console.log('=== Game Feast Server Running (IGDB) ===');
  console.log(`Open http://localhost:${PORT} in your browser`);

  try {
    await getAccessToken();
    console.log('Twitch credentials verified ✔');
  } catch (err) {
    console.error('⚠ Twitch auth failed:', err.message);
    console.log('Fallback data will be used on the frontend.');
  }

  console.log('Press Ctrl+C to stop');
  console.log('');
});
