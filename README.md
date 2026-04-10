# Game Feast — Video Game Discovery Website

## Team Members

| Name | Student Number |
|------|---------------|
| Hussein Araji | 101304329 |

*Note: I am working on this project alone. I tried my best to complete everything by myself.*

## About the Project

### What is Game Feast?

**Game Feast** is a video game discovery website where you can browse, search, and learn about games from all platforms. The site pulls real game data from the **IGDB (Internet Game Database)** API which is powered by Twitch.

### Why the name "Game Feast"?

I chose the name **Game Feast** because:
- **"Game"** = obviously it's about video games
- **"Feast"** = like a feast of food, there's SO many games to discover and explore. It's like a buffet of games where you can find whatever you're hungry for — action, RPG, racing, whatever you want to play

I thought it was a cool name because when you come to the site, you get to "feast" on all the different games and discover new ones you might want to play. It's like having a huge meal of gaming options in front of you lol.

### Who is it for?

The site is for gamers who want to:
- Find new games to play
- See what games are popular right now
- Look up information about games (ratings, platforms, genres)
- Browse games by category

### Problem Statement

Finding new games to play is honestly really annoying. You have to check Steam, then PlayStation Store, then Xbox, then Nintendo... it's a lot. I wanted to make ONE place where you can see games from everywhere and just browse easily without jumping between different stores.

## Design Choices

For the design, I tried to make it look like **Steam and Roblox at the same time**. I took inspiration from Steam's dark theme and how they show featured games with a big spotlight banner, and from Roblox's clean layout and how they organize game categories. I wanted to combine the best of both.

I started with a colorful dark theme with purple and green colors, but then I changed my mind and went with a **pure black and white** color scheme. I thought it would look more clean and professional. The black background makes the game images really stand out because they're the only colorful thing on the page.

For the **search icon**, I originally had it with a colored background but I thought it would work better as just a simple magnifying glass that **grows when you hover over it**. I thought that would work better than having a big colored button because it looks cleaner.

I also added some subtle floating effects in the background to make it feel more alive, and the spotlight banner shows the game name right on the image so you know what game you're looking at.

## How to Run the Project

1. Make sure you have **Node.js** installed
2. Open terminal in the project folder
3. Run `npm install`
4. Create a `.env` file with your Twitch API credentials (I can provide mine if needed for testing)
5. Run `node server.js`
6. Open `http://localhost:3000` in your browser

The server hides the API keys so they don't show up in the browser (I learned this is important for security).

## How to Navigate the Site

| Page | What it does |
|------|-------------|
| **Store (Home)** | Main page with featured games carousel, game sections, and categories |
| **Games** | Browse all games with search, filters, and sorting (this uses Vue.js!) |
| **Game Details** | Click any game to see more info, screenshots, ratings, etc. |
| **News** | Gaming news articles (these are from a JSON file) |
| **About** | About page with FAQ and contact form |

## What I Worked On (Since I'm Working Alone)

Since I had to do everything myself:

- **All 5 HTML pages** — I wrote all the HTML structure
- **All the CSS styling** — The black and white theme, responsive design, animations
- **JavaScript functionality** — Navigation, search, carousel, Vue.js catalog
- **Backend server** — The Node.js server that talks to the API
- **Design decisions** — Colors, layout, logo, everything visual

## Problems I Faced (and how I fixed them)

### The API Didn't Work At First

This was SO frustrating. I originally tried to use the RAWG API because everyone said it was good for game data. But I couldn't get it to work — kept getting errors. I spent like hours trying to fix it and nothing worked. I was honestly about to give up.

Then I found the **IGDB API** (owned by Twitch) and it actually worked! But it was way more complicated — you need OAuth tokens and stuff. ChatGPT helped me understand how to set that up. Thank God it worked in the end because I really thought my project was going to fail.

### Search Wasn't Finding Games

When I searched "gta" it wouldn't find Grand Theft Auto because it was looking for the exact letters "gta" in the name. I had to write a smarter search that checks abbreviations. ChatGPT helped me with the algorithm for that.

### Hiding the API Key

I learned you're not supposed to put API keys in your JavaScript because anyone can see them. So I made a backend server that hides the keys. This was confusing at first but ChatGPT explained how to do it.

## What I Learned

Honestly I learned a lot more than I expected:

- **How APIs work** — Different APIs work differently. Some use simple GET requests, some need OAuth tokens. It was confusing but I get it now.
- **Backend servers** — I never made a Node.js server before. Now I know how to use Express to make API routes.
- **Vue.js** — This was new to me. It's actually really cool how the page updates automatically when data changes.
- **CSS animations** — I learned how to make things move and glow with `@keyframes`. It makes the site feel more alive.
- **Responsive design** — Making things work on mobile was harder than I thought. Had to use a lot of media queries.

## Technologies I Used

- **HTML5** — Semantic tags, ARIA attributes for accessibility
- **CSS3** — Flexbox, Grid, animations, responsive design
- **JavaScript** — Fetch API, DOM manipulation
- **Vue.js 3** — For the games catalog page (bonus points!)
- **Node.js + Express** — Backend server
- **IGDB / Twitch API** — Game data
- **Google Fonts** — Inter and Outfit fonts

## AI Usage (Being Honest)

I used ChatGPT a lot for this project. Since I'm working alone, I needed help understanding some of the harder stuff. I would say maybe 40% of the code was written with AI help, and 60% was me doing it myself or adapting what I learned in class.

### What ChatGPT helped me with:

1. **Vue.js** — I never used it before so ChatGPT explained how `ref()` and `computed()` work
2. **The backend server** — Setting up Express and making API routes
3. **OAuth authentication** — The Twitch token stuff was really confusing
4. **The search function** — Making it find abbreviations like "gta"
5. **CSS animations** — The floating background effects
6. **Responsive design** — Fixing things that broke on mobile

### What I did myself:

- Decided on the design and colors
- Wrote all the HTML structure
- Made all the design decisions
- Debugged stuff when it didn't work
- Tested everything
- Chose to switch from RAWG to IGDB when RAWG didn't work
- Made the logo

### AI Comments in Code

All the code that ChatGPT helped with has comments like:
```javascript
// AI-assisted: ChatGPT helped with this function
```

So you can see exactly what was AI-generated.

## Vue.js Bonus

I used Vue.js for the games catalog page (`games.html`). It handles:
- Search with live filtering
- Genre and platform filters
- Sorting options
- Pagination

I think it counts for the bonus points because it's actually doing reactive stuff, not just imported and doing nothing.

## Project Files

```
├── index.html          — Home page
├── games.html          — Games catalog (Vue.js)
├── game-detail.html    — Individual game info
├── news.html           — News articles
├── about.html          — About and FAQ
├── server.js           — Backend server
├── css/                — All the stylesheets
├── js/                 — All the JavaScript
└── images/             — Logo and stuff
```

## Final Thoughts

This project was really hard, especially doing it alone. There were times I thought it wasn't going to work (especially when the API kept failing). But I'm happy with how it turned out. I learned a lot about APIs, backend servers, and Vue.js. ChatGPT helped me a lot but I also had to do a lot of debugging and problem-solving on my own because the AI code doesn't always work on the first try.

I tried to reach out to you about an extension but you told me it was already extended, and I felt crushed. But thank God everything went well in the end and I finally finished the project.

I hope you will give me a fair mark. I probably can't do the presentation because my dad is in Lebanon and he is getting bombed 24/7. At first I thought they would not bomb our side where we live because they were only targeting Shia Muslims, but now they are bombing everyone — Shia, Sunni, all Muslims and Christians. It's really hard for my dad and we are calling every day to check on him and see if he is okay, and my cousins and uncles too. So it's really rough right now.

I hope you can understand what's going on. I hope I can get a good mark only on the website and what I prepared, but for the presentation I will not get its mark because I will not do it. I'm not in a good shape to even talk or present — I was barely able to finish the website.

Please and thank you. It was a really fun class and I had a really good time with you teacher. Thank you so much for all your teachings. I hope if you can pray for our people in Lebanon just to be safe. 🙏

Thank you for reading! 🎮
