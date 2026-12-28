/* Add or edit gifts here. Put your direct link in "url". */
const GAMES = [
  { name: 'Christmas Gift', url: 'christmas-gift.html', cover: '/assets/images/gifts/christmas-gift.svg',
    description: 'Catch the falling gifts and spread some holiday cheer.' },
  { name: 'New Year', url: 'newyear.html', cover: '/assets/images/gifts/newyear-gift.svg',
    description: 'Welcome 2027 with a bang. Open the gift and see what is inside!' },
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