/**
 * ============================================
 * GAME FEAST — Fallback Game Data
 * Uses Steam CDN images (always reliable, no API key needed)
 * ============================================
 */

// AI-assisted: ChatGPT helped build fallback data with Steam CDN image URLs
// Steam CDN format: https://cdn.cloudflare.steamstatic.com/steam/apps/{APPID}/header.jpg

const STEAM_CDN = 'https://cdn.cloudflare.steamstatic.com/steam/apps';

const FALLBACK_GAMES = [
  {
    id: 271590, name: "Grand Theft Auto V",
    background_image: STEAM_CDN + '/271590/header.jpg',
    rating: 4.47, ratings_count: 6739, released: "2013-09-17",
    genres: [{ id: 4, name: "Action" }, { id: 3, name: "Adventure" }],
    platforms: [{ platform: { id: 4, name: "PC" } }, { platform: { id: 187, name: "PlayStation 5" } }, { platform: { id: 1, name: "Xbox One" } }]
  },
  {
    id: 292030, name: "The Witcher 3: Wild Hunt",
    background_image: STEAM_CDN + '/292030/header.jpg',
    rating: 4.66, ratings_count: 6754, released: "2015-05-18",
    genres: [{ id: 4, name: "Action" }, { id: 5, name: "RPG" }],
    platforms: [{ platform: { id: 4, name: "PC" } }, { platform: { id: 187, name: "PlayStation 5" } }, { platform: { id: 7, name: "Nintendo Switch" } }]
  },
  {
    id: 620, name: "Portal 2",
    background_image: STEAM_CDN + '/620/header.jpg',
    rating: 4.61, ratings_count: 5523, released: "2011-04-18",
    genres: [{ id: 2, name: "Shooter" }, { id: 7, name: "Puzzle" }],
    platforms: [{ platform: { id: 4, name: "PC" } }, { platform: { id: 14, name: "Xbox 360" } }, { platform: { id: 16, name: "PlayStation 3" } }]
  },
  {
    id: 1174180, name: "Red Dead Redemption 2",
    background_image: STEAM_CDN + '/1174180/header.jpg',
    rating: 4.59, ratings_count: 5589, released: "2018-10-26",
    genres: [{ id: 4, name: "Action" }, { id: 3, name: "Adventure" }],
    platforms: [{ platform: { id: 4, name: "PC" } }, { platform: { id: 18, name: "PlayStation 4" } }, { platform: { id: 1, name: "Xbox One" } }]
  },
  {
    id: 1245620, name: "Elden Ring",
    background_image: STEAM_CDN + '/1245620/header.jpg',
    rating: 4.65, ratings_count: 7200, released: "2022-02-25",
    genres: [{ id: 4, name: "Action" }, { id: 5, name: "RPG" }],
    platforms: [{ platform: { id: 4, name: "PC" } }, { platform: { id: 187, name: "PlayStation 5" } }, { platform: { id: 186, name: "Xbox Series S/X" } }]
  },
  {
    id: 1593500, name: "God of War",
    background_image: STEAM_CDN + '/1593500/header.jpg',
    rating: 4.58, ratings_count: 5893, released: "2022-01-14",
    genres: [{ id: 4, name: "Action" }, { id: 3, name: "Adventure" }, { id: 5, name: "RPG" }],
    platforms: [{ platform: { id: 4, name: "PC" } }, { platform: { id: 18, name: "PlayStation 4" } }]
  },
  {
    id: 1091500, name: "Cyberpunk 2077",
    background_image: STEAM_CDN + '/1091500/header.jpg',
    rating: 4.15, ratings_count: 5870, released: "2020-12-10",
    genres: [{ id: 4, name: "Action" }, { id: 5, name: "RPG" }],
    platforms: [{ platform: { id: 4, name: "PC" } }, { platform: { id: 187, name: "PlayStation 5" } }, { platform: { id: 186, name: "Xbox Series S/X" } }]
  },
  {
    id: 489830, name: "The Elder Scrolls V: Skyrim",
    background_image: STEAM_CDN + '/489830/header.jpg',
    rating: 4.42, ratings_count: 5728, released: "2011-11-11",
    genres: [{ id: 4, name: "Action" }, { id: 5, name: "RPG" }],
    platforms: [{ platform: { id: 4, name: "PC" } }, { platform: { id: 187, name: "PlayStation 5" } }, { platform: { id: 7, name: "Nintendo Switch" } }]
  },
  {
    id: 374320, name: "Dark Souls III",
    background_image: STEAM_CDN + '/374320/header.jpg',
    rating: 4.40, ratings_count: 4890, released: "2016-04-12",
    genres: [{ id: 4, name: "Action" }, { id: 5, name: "RPG" }],
    platforms: [{ platform: { id: 4, name: "PC" } }, { platform: { id: 18, name: "PlayStation 4" } }, { platform: { id: 1, name: "Xbox One" } }]
  },
  {
    id: 814380, name: "Sekiro: Shadows Die Twice",
    background_image: STEAM_CDN + '/814380/header.jpg',
    rating: 4.50, ratings_count: 3200, released: "2019-03-22",
    genres: [{ id: 4, name: "Action" }, { id: 3, name: "Adventure" }],
    platforms: [{ platform: { id: 4, name: "PC" } }, { platform: { id: 18, name: "PlayStation 4" } }, { platform: { id: 1, name: "Xbox One" } }]
  },
  {
    id: 1145360, name: "Hades",
    background_image: STEAM_CDN + '/1145360/header.jpg',
    rating: 4.53, ratings_count: 4100, released: "2020-09-17",
    genres: [{ id: 4, name: "Action" }, { id: 51, name: "Indie" }, { id: 5, name: "RPG" }],
    platforms: [{ platform: { id: 4, name: "PC" } }, { platform: { id: 18, name: "PlayStation 4" } }, { platform: { id: 7, name: "Nintendo Switch" } }]
  },
  {
    id: 367520, name: "Hollow Knight",
    background_image: STEAM_CDN + '/367520/header.jpg',
    rating: 4.42, ratings_count: 3800, released: "2017-02-24",
    genres: [{ id: 4, name: "Action" }, { id: 51, name: "Indie" }, { id: 83, name: "Platformer" }],
    platforms: [{ platform: { id: 4, name: "PC" } }, { platform: { id: 18, name: "PlayStation 4" } }, { platform: { id: 7, name: "Nintendo Switch" } }]
  },
  {
    id: 413150, name: "Stardew Valley",
    background_image: STEAM_CDN + '/413150/header.jpg',
    rating: 4.44, ratings_count: 5200, released: "2016-02-26",
    genres: [{ id: 14, name: "Simulation" }, { id: 5, name: "RPG" }, { id: 51, name: "Indie" }],
    platforms: [{ platform: { id: 4, name: "PC" } }, { platform: { id: 18, name: "PlayStation 4" } }, { platform: { id: 7, name: "Nintendo Switch" } }]
  },
  {
    id: 782330, name: "DOOM Eternal",
    background_image: STEAM_CDN + '/782330/header.jpg',
    rating: 4.38, ratings_count: 3900, released: "2020-03-20",
    genres: [{ id: 4, name: "Action" }, { id: 2, name: "Shooter" }],
    platforms: [{ platform: { id: 4, name: "PC" } }, { platform: { id: 18, name: "PlayStation 4" } }, { platform: { id: 1, name: "Xbox One" } }]
  },
  {
    id: 1085660, name: "Destiny 2",
    background_image: STEAM_CDN + '/1085660/header.jpg',
    rating: 3.55, ratings_count: 3259, released: "2017-09-06",
    genres: [{ id: 4, name: "Action" }, { id: 2, name: "Shooter" }],
    platforms: [{ platform: { id: 4, name: "PC" } }, { platform: { id: 187, name: "PlayStation 5" } }, { platform: { id: 186, name: "Xbox Series S/X" } }]
  },
  {
    id: 730, name: "Counter-Strike 2",
    background_image: STEAM_CDN + '/730/header.jpg',
    rating: 3.95, ratings_count: 8200, released: "2023-09-27",
    genres: [{ id: 4, name: "Action" }, { id: 2, name: "Shooter" }],
    platforms: [{ platform: { id: 4, name: "PC" } }]
  },
  {
    id: 1551360, name: "Forza Horizon 5",
    background_image: STEAM_CDN + '/1551360/header.jpg',
    rating: 4.35, ratings_count: 2900, released: "2021-11-09",
    genres: [{ id: 1, name: "Racing" }, { id: 4, name: "Action" }],
    platforms: [{ platform: { id: 4, name: "PC" } }, { platform: { id: 186, name: "Xbox Series S/X" } }, { platform: { id: 1, name: "Xbox One" } }]
  },
  {
    id: 1222700, name: "A Way Out",
    background_image: STEAM_CDN + '/1222700/header.jpg',
    rating: 4.10, ratings_count: 1800, released: "2018-03-23",
    genres: [{ id: 4, name: "Action" }, { id: 3, name: "Adventure" }],
    platforms: [{ platform: { id: 4, name: "PC" } }, { platform: { id: 18, name: "PlayStation 4" } }, { platform: { id: 1, name: "Xbox One" } }]
  },
  {
    id: 1426210, name: "It Takes Two",
    background_image: STEAM_CDN + '/1426210/header.jpg',
    rating: 4.52, ratings_count: 2400, released: "2021-03-26",
    genres: [{ id: 4, name: "Action" }, { id: 3, name: "Adventure" }, { id: 83, name: "Platformer" }],
    platforms: [{ platform: { id: 4, name: "PC" } }, { platform: { id: 187, name: "PlayStation 5" } }, { platform: { id: 186, name: "Xbox Series S/X" } }]
  },
  {
    id: 105600, name: "Terraria",
    background_image: STEAM_CDN + '/105600/header.jpg',
    rating: 4.05, ratings_count: 3126, released: "2011-05-16",
    genres: [{ id: 4, name: "Action" }, { id: 3, name: "Adventure" }, { id: 51, name: "Indie" }],
    platforms: [{ platform: { id: 4, name: "PC" } }, { platform: { id: 18, name: "PlayStation 4" } }, { platform: { id: 7, name: "Nintendo Switch" } }]
  },
  {
    id: 400, name: "Portal",
    background_image: STEAM_CDN + '/400/header.jpg',
    rating: 4.51, ratings_count: 4620, released: "2007-10-09",
    genres: [{ id: 3, name: "Adventure" }, { id: 7, name: "Puzzle" }],
    platforms: [{ platform: { id: 4, name: "PC" } }, { platform: { id: 14, name: "Xbox 360" } }, { platform: { id: 16, name: "PlayStation 3" } }]
  },
  {
    id: 440, name: "Team Fortress 2",
    background_image: STEAM_CDN + '/440/header.jpg',
    rating: 3.67, ratings_count: 2860, released: "2007-10-10",
    genres: [{ id: 4, name: "Action" }, { id: 2, name: "Shooter" }],
    platforms: [{ platform: { id: 4, name: "PC" } }]
  },
  {
    id: 550, name: "Left 4 Dead 2",
    background_image: STEAM_CDN + '/550/header.jpg',
    rating: 4.09, ratings_count: 3421, released: "2009-11-17",
    genres: [{ id: 4, name: "Action" }, { id: 2, name: "Shooter" }],
    platforms: [{ platform: { id: 4, name: "PC" } }, { platform: { id: 14, name: "Xbox 360" } }]
  },
  {
    id: 220, name: "Half-Life 2",
    background_image: STEAM_CDN + '/220/header.jpg',
    rating: 4.49, ratings_count: 5100, released: "2004-11-16",
    genres: [{ id: 4, name: "Action" }, { id: 2, name: "Shooter" }],
    platforms: [{ platform: { id: 4, name: "PC" } }, { platform: { id: 14, name: "Xbox 360" } }]
  },
  {
    id: 1196590, name: "Resident Evil Village",
    background_image: STEAM_CDN + '/1196590/header.jpg',
    rating: 4.25, ratings_count: 2800, released: "2021-05-07",
    genres: [{ id: 4, name: "Action" }, { id: 3, name: "Adventure" }],
    platforms: [{ platform: { id: 4, name: "PC" } }, { platform: { id: 187, name: "PlayStation 5" } }, { platform: { id: 186, name: "Xbox Series S/X" } }]
  },
  {
    id: 1151640, name: "Horizon Zero Dawn",
    background_image: STEAM_CDN + '/1151640/header.jpg',
    rating: 4.30, ratings_count: 3400, released: "2020-08-07",
    genres: [{ id: 4, name: "Action" }, { id: 5, name: "RPG" }, { id: 3, name: "Adventure" }],
    platforms: [{ platform: { id: 4, name: "PC" } }, { platform: { id: 18, name: "PlayStation 4" } }]
  },
  {
    id: 1203220, name: "Naraka: Bladepoint",
    background_image: STEAM_CDN + '/1203220/header.jpg',
    rating: 3.45, ratings_count: 1500, released: "2021-08-12",
    genres: [{ id: 4, name: "Action" }, { id: 59, name: "Massively Multiplayer" }],
    platforms: [{ platform: { id: 4, name: "PC" } }, { platform: { id: 186, name: "Xbox Series S/X" } }]
  },
  {
    id: 49520, name: "Borderlands 2",
    background_image: STEAM_CDN + '/49520/header.jpg',
    rating: 4.02, ratings_count: 3744, released: "2012-09-18",
    genres: [{ id: 4, name: "Action" }, { id: 2, name: "Shooter" }, { id: 5, name: "RPG" }],
    platforms: [{ platform: { id: 4, name: "PC" } }, { platform: { id: 18, name: "PlayStation 4" } }, { platform: { id: 1, name: "Xbox One" } }]
  },
  {
    id: 8870, name: "BioShock Infinite",
    background_image: STEAM_CDN + '/8870/header.jpg',
    rating: 4.38, ratings_count: 4424, released: "2013-03-26",
    genres: [{ id: 4, name: "Action" }, { id: 2, name: "Shooter" }],
    platforms: [{ platform: { id: 4, name: "PC" } }, { platform: { id: 18, name: "PlayStation 4" } }, { platform: { id: 1, name: "Xbox One" } }]
  },
  {
    id: 203160, name: "Tomb Raider (2013)",
    background_image: STEAM_CDN + '/203160/header.jpg',
    rating: 4.05, ratings_count: 4154, released: "2013-03-05",
    genres: [{ id: 4, name: "Action" }, { id: 3, name: "Adventure" }],
    platforms: [{ platform: { id: 4, name: "PC" } }, { platform: { id: 18, name: "PlayStation 4" } }, { platform: { id: 1, name: "Xbox One" } }]
  },
  {
    id: 319630, name: "Life is Strange",
    background_image: STEAM_CDN + '/319630/header.jpg',
    rating: 4.11, ratings_count: 4625, released: "2015-01-29",
    genres: [{ id: 3, name: "Adventure" }],
    platforms: [{ platform: { id: 4, name: "PC" } }, { platform: { id: 18, name: "PlayStation 4" } }, { platform: { id: 1, name: "Xbox One" } }]
  },
  {
    id: 1293830, name: "Forza Horizon 4",
    background_image: STEAM_CDN + '/1293830/header.jpg',
    rating: 4.30, ratings_count: 2100, released: "2018-10-02",
    genres: [{ id: 1, name: "Racing" }, { id: 4, name: "Action" }],
    platforms: [{ platform: { id: 4, name: "PC" } }, { platform: { id: 1, name: "Xbox One" } }, { platform: { id: 186, name: "Xbox Series S/X" } }]
  },
  {
    id: 728880, name: "Overcooked! 2",
    background_image: STEAM_CDN + '/728880/header.jpg',
    rating: 4.05, ratings_count: 1200, released: "2018-08-07",
    genres: [{ id: 4, name: "Action" }, { id: 40, name: "Casual" }, { id: 51, name: "Indie" }],
    platforms: [{ platform: { id: 4, name: "PC" } }, { platform: { id: 18, name: "PlayStation 4" } }, { platform: { id: 7, name: "Nintendo Switch" } }]
  },
  {
    id: 1190460, name: "Death Stranding",
    background_image: STEAM_CDN + '/1190460/header.jpg',
    rating: 4.10, ratings_count: 2600, released: "2020-07-14",
    genres: [{ id: 4, name: "Action" }, { id: 3, name: "Adventure" }],
    platforms: [{ platform: { id: 4, name: "PC" } }, { platform: { id: 18, name: "PlayStation 4" } }]
  },
  {
    id: 870780, name: "Control",
    background_image: STEAM_CDN + '/870780/header.jpg',
    rating: 4.15, ratings_count: 2300, released: "2019-08-27",
    genres: [{ id: 4, name: "Action" }, { id: 3, name: "Adventure" }],
    platforms: [{ platform: { id: 4, name: "PC" } }, { platform: { id: 18, name: "PlayStation 4" } }, { platform: { id: 1, name: "Xbox One" } }]
  },
  {
    id: 570, name: "Dota 2",
    background_image: STEAM_CDN + '/570/header.jpg',
    rating: 3.70, ratings_count: 5000, released: "2013-07-09",
    genres: [{ id: 10, name: "Strategy" }, { id: 4, name: "Action" }],
    platforms: [{ platform: { id: 4, name: "PC" } }]
  },
  {
    id: 578080, name: "PUBG: Battlegrounds",
    background_image: STEAM_CDN + '/578080/header.jpg',
    rating: 3.40, ratings_count: 4500, released: "2017-12-21",
    genres: [{ id: 4, name: "Action" }, { id: 2, name: "Shooter" }, { id: 59, name: "Massively Multiplayer" }],
    platforms: [{ platform: { id: 4, name: "PC" } }, { platform: { id: 18, name: "PlayStation 4" } }, { platform: { id: 1, name: "Xbox One" } }]
  },
  {
    id: 252490, name: "Rust",
    background_image: STEAM_CDN + '/252490/header.jpg',
    rating: 3.60, ratings_count: 3800, released: "2018-02-08",
    genres: [{ id: 4, name: "Action" }, { id: 3, name: "Adventure" }, { id: 51, name: "Indie" }],
    platforms: [{ platform: { id: 4, name: "PC" } }, { platform: { id: 18, name: "PlayStation 4" } }, { platform: { id: 1, name: "Xbox One" } }]
  },
  {
    id: 892970, name: "Valheim",
    background_image: STEAM_CDN + '/892970/header.jpg',
    rating: 4.20, ratings_count: 2000, released: "2021-02-02",
    genres: [{ id: 4, name: "Action" }, { id: 3, name: "Adventure" }, { id: 51, name: "Indie" }],
    platforms: [{ platform: { id: 4, name: "PC" } }]
  },
  {
    id: 1172470, name: "Apex Legends",
    background_image: STEAM_CDN + '/1172470/header.jpg',
    rating: 3.65, ratings_count: 3200, released: "2020-11-04",
    genres: [{ id: 4, name: "Action" }, { id: 2, name: "Shooter" }],
    platforms: [{ platform: { id: 4, name: "PC" } }, { platform: { id: 18, name: "PlayStation 4" } }, { platform: { id: 1, name: "Xbox One" } }]
  },
  {
    id: 1172620, name: "Sea of Thieves",
    background_image: STEAM_CDN + '/1172620/header.jpg',
    rating: 3.85, ratings_count: 1800, released: "2020-06-03",
    genres: [{ id: 4, name: "Action" }, { id: 3, name: "Adventure" }],
    platforms: [{ platform: { id: 4, name: "PC" } }, { platform: { id: 1, name: "Xbox One" } }, { platform: { id: 186, name: "Xbox Series S/X" } }]
  }
];

// Fallback game detail (for game-detail page when API fails)
// AI-assisted: Detailed fallback game data structure
const FALLBACK_GAME_DETAIL = {
  id: 3498,
  name: "Grand Theft Auto V",
  name_original: "Grand Theft Auto V",
  description: "<p>Rockstar Games went bigger, bolder, and more ambitious than their previous games. The game takes the player across the fictional state of San Andreas, from the vast countryside to the bustling metropolis of Los Santos. You play as three protagonists — Michael, a retired bank robber seeking the quiet life; Franklin, a street hustler looking for real opportunities; and Trevor, a violent maniac motivated by cheap thrills.</p><p>Switching between characters is seamless and offers different perspectives on the game's sprawling narrative. Players can explore a massive open world filled with activities — tennis, golf, racing, heists, and more — or follow the main storyline through increasingly elaborate missions.</p><p>GTA Online takes the experience further with a constantly evolving multiplayer world where players can team up for cooperative missions, compete in races, or simply wreak havoc together across San Andreas.</p>",
  background_image: STEAM_CDN + '/271590/header.jpg',
  released: "2013-09-17",
  rating: 4.47,
  ratings_count: 6739,
  metacritic: 92,
  playtime: 74,
  genres: [{ id: 4, name: "Action" }, { id: 3, name: "Adventure" }],
  developers: [{ id: 3524, name: "Rockstar North" }],
  publishers: [{ id: 2155, name: "Rockstar Games" }],
  platforms: [
    { platform: { id: 4, name: "PC" } },
    { platform: { id: 187, name: "PlayStation 5" } },
    { platform: { id: 18, name: "PlayStation 4" } },
    { platform: { id: 186, name: "Xbox Series S/X" } },
    { platform: { id: 1, name: "Xbox One" } },
    { platform: { id: 14, name: "Xbox 360" } },
    { platform: { id: 16, name: "PlayStation 3" } }
  ],
  esrb_rating: { id: 4, name: "Mature" },
  website: "http://www.rockstargames.com/V/"
};

// AI-assisted: Fallback screenshot data
const FALLBACK_SCREENSHOTS = [
  { id: 1, image: STEAM_CDN + '/271590/header.jpg' },
  { id: 2, image: STEAM_CDN + '/292030/header.jpg' },
  { id: 3, image: STEAM_CDN + '/1174180/header.jpg' },
  { id: 4, image: STEAM_CDN + '/1245620/header.jpg' }
];

// AI-assisted: Fallback genre list
const FALLBACK_GENRES = [
  { id: 4, name: "Action" },
  { id: 51, name: "Indie" },
  { id: 3, name: "Adventure" },
  { id: 5, name: "RPG" },
  { id: 10, name: "Strategy" },
  { id: 2, name: "Shooter" },
  { id: 40, name: "Casual" },
  { id: 14, name: "Simulation" },
  { id: 7, name: "Puzzle" },
  { id: 11, name: "Arcade" },
  { id: 83, name: "Platformer" },
  { id: 1, name: "Racing" },
  { id: 59, name: "Massively Multiplayer" },
  { id: 15, name: "Sports" },
  { id: 6, name: "Fighting" }
];

// AI-assisted: Fallback platform list
const FALLBACK_PLATFORMS = [
  { id: 1, name: "PC" },
  { id: 2, name: "PlayStation" },
  { id: 3, name: "Xbox" },
  { id: 7, name: "Nintendo" },
  { id: 4, name: "iOS" },
  { id: 8, name: "Android" },
  { id: 5, name: "Apple Macintosh" },
  { id: 6, name: "Linux" }
];
