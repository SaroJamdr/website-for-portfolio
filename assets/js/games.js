/* Add or edit games here. Put your direct link in "url". */
const GAMES = [
  //   { name: 'Tic-Tac-Toe', url: '#', cover: '/assets/images/ttt.svg',
  //     description: 'Play X against the computer. It is good, but not perfect.', addedAt: '2026-11-01' },
  {
    name: 'Gully Dash', url: 'https://gully-dash.ai.studio/', cover: '/assets/images/games/gully.svg',
    description: 'Run the gully, rule the gully!'
  },
  {
    name: 'Chicken Delivery', url: 'https://chicken-delivery.ai.studio', cover: '/assets/images/games/kukhura.gif',
    description: 'अण्डा जोगाऊ, घर पुर्‍याऊ! (Save the eggs, get them home!).'
  },
  {
    name: 'Last Page', url: 'https://last-page.ai.studio/', cover: '/assets/images/games/last_page_cover.gif',
    description: 'A puzzle adventure where every line counts.'
  },
  {
    name: 'Dandi Bio Championship', url: 'https://dandi-biyo-championship.ai.studio', cover: '/assets/images/games/dandi_cover.gif',
    description: 'Flip it. Hit it. Rule the village!'
  },
  {
    name: 'Yatra Nepal', url: 'https://yatra-nepal-52516636941.asia-southeast1.run.app', cover: '/assets/images/games/jatra.gif',
    description: 'घुमौँ, सिकौँ, नेपाल चिनौँ! (Let\'s travel, learn, and explore Nepal!)'
  },
  {
    name: 'दशैंको पिङ', url: 'https://dashain-ko-ping.ai.studio', cover: '/assets/images/games/dashain_ping.gif',
    description: 'जति माथि, उति रमाइलो! (The higher you go, the more fun!) '
  },
  {
    name: 'चङ्गा चेट!', url: 'https://changa-chet.ai.studio', cover: '/assets/images/games/changa.gif',
    description: 'डोरी तान, आकाश जित! (Pull the string, win the sky!)'
  },
  {
    name: 'डोको डेलिभरी', url: 'https://doko-delivery.ai.studio', cover: '/assets/images/games/doko_delivery.gif',
    description: 'जति माथि, उति रमाइलो! (भारी ठूलो, हिम्मत झन् ठूलो!) '
  },
  {
    name: 'हजुरआमाको Wi-Fi', url: 'https://grandmas-wifi.ai.studio', cover: '/assets/images/games/grandmas.gif',
    description: 'नेट थोरै, खाजा धेरै! (Little internet, lots of snacks!).'
  },
  {
    name: 'Rumor Mill', url: 'https://rumor-mill.ai.studio', cover: '/assets/images/games/rumor_mill.gif',
    description: 'Spread the latest gossip and rumors!'
  },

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
