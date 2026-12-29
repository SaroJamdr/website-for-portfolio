/* Add or edit games here. Put your direct link in "url". */
const GAMES = [
//   { name: 'Tic-Tac-Toe', url: '#', cover: '/assets/images/ttt.svg',
//     description: 'Play X against the computer. It is good, but not perfect.', addedAt: '2026-11-01' },
  { name: 'Gully Dash', url: 'https://gully-dash.ai.studio/', cover: '/assets/images/games/gully.svg',
    description: 'Endless 3-lane runner. Switch lanes, jump low barriers, dodge crates, and collect coins.' },
    { name: 'Chicken Delivery', url: 'https://chicken-delivery.ai.studio', cover: '/assets/images/games/kukhura.gif',
      description: 'अण्डा जोगाऊ, घर पुर्‍याऊ! (Save the eggs, get them home!).' }, 
    { name: 'Last Page', url: 'https://last-page.ai.studio/', cover: '/assets/images/games/last_page_cover.gif',
    description: 'A puzzle adventure where every line counts.' },
    { name: 'दशैंको पिङ', url: 'https://dashain-ko-ping.ai.studio', cover: '/assets/images/games/dashain_ping.gif',
      description: 'जति माथि, उति रमाइलो! (The higher you go, the more fun!) ' },
    { name: 'चङ्गा चेट!', url: 'https://changa-chet.ai.studio', cover: '/assets/images/games/changa.gif',
      description: 'डोरी तान, आकाश जित! (Pull the string, win the sky!)' },
      { name: 'हजुरआमाको Wi-Fi', url: 'https://grandmas-wifi.ai.studio', cover: '/assets/images/games/grandmas.gif',
      description: 'नेट थोरै, खाजा धेरै! (Little internet, lots of snacks!).' },
    { name: 'Rumor Mill', url: 'https://rumor-mill.ai.studio', cover: '/assets/images/games/rumor_mill.gif',
        description: 'Spread the latest gossip and rumors!' },
    
//   { name: 'Snake', url: '#', cover: '/assets/images/snake.svg',
//     description: 'Eat, grow, and avoid the walls.', addedAt: '2026-12-18' }
];

const formatDate = (d) =>
  new Date(d).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });

/* "New" badge shows for 30 days */
const isNew = (d) => (Date.now() - new Date(d)) / 864e5 <= 30;

document.getElementById('games-grid').innerHTML = GAMES.map((game, i) => `
  <a class="game-card" href="${game.url}" style="--i:${i}">
    <span class="game-cover"><img src="${game.cover}" alt="${game.name} cover" width="400" height="260"></span>
    <span class="game-info">
      <h2>${game.name}${isNew(game.addedAt) ? '<span class="g-new">New</span>' : ''}</h2>
      <p>${game.description}</p>
    </span>
  </a>`).join('');  
  
  
  // <small>Added ${formatDate(game.addedAt)}</small>
