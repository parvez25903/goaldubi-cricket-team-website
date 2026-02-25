// Countdown Timer
const matchDate = new Date("Mar 21, 2026 15:00:00").getTime();
const countdown = setInterval(() => {
  const now = new Date().getTime();
  const distance = matchDate - now;

  const days = Math.floor(distance / (1000 * 60 * 60 * 24));
  const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((distance % (1000 * 60)) / 1000);

  const countdownEl = document.getElementById("countdown");
  if(distance > 0){
    countdownEl.innerHTML = `${days}d ${hours}h ${minutes}m ${seconds}s`;
  } else {
    clearInterval(countdown);
    countdownEl.innerHTML = "Match Started!";
  }
}, 1000);

const btn = document.getElementById("menuBtn");
  const menu = document.getElementById("mobileMenu");

  btn.addEventListener("click", () => {
    menu.classList.toggle("hidden");


  })
  

  const players = [
    { name: "jahid", run: 450, wicket: 5, avg: 37.5, match: 20 },
    { name: "basar", run: 320, wicket: 12, avg: 28.4, match: 18 },
    { name: "faruk", run: 210, wicket: 8, avg: 21.0, match: 15 },
    { name: "anikul", run: 500, wicket: 2, avg: 41.6, match: 22 },
    { name: "tusar", run: 150, wicket: 15, avg: 18.7, match: 16 },
    { name: "ahsan", run: 75, wicket: 6, avg: 25.0, match: 14 },
    { name: "parvez", run: 390, wicket: 4, avg: 32.5, match: 19 },
    { name: "nadim", run: 180, wicket: 0, avg: 20.0, match: 17 },
    { name: "nahid", run: 260, wicket: 3, avg: 23.6, match: 16 },
    { name: "abdus", run: 310, wicket:0, avg: 29.1, match: 18 },
    { name: "khairul", run: 140, wicket: 00, avg: 17.5, match: 15 },
        { name: "Alamin", run: 111, wicket: 0, avg: 17.5, match: 15 }
  
  ];

  const container = document.getElementById("playersContainer");

  players.forEach(player => {
    const card = document.createElement("div");
    card.className = "bg-white rounded-lg shadow-lg p-4";

    card.innerHTML = `
      <img src="assets/${player.name}.jpg"
           alt="${player.name}"
           class="w-full h-48 object-contain rounded-md mb-4">

      <h3 class="text-xl font-semibold capitalize">${player.name}</h3>
      <p class="text-gray-600">Player</p>

      <p class="text-gray-500 text-sm mt-2">
        Runs: ${player.run} |
        Wickets: ${player.wicket} |
        Avg: ${player.avg} |
        Match: ${player.match}
      </p>
    `;

    container.appendChild(card);
  });
  
  
const letest_match = [
  {
    
    oposite:"Unmarride",
    result:"Upcomming",
    venue:"Goaldubi Scholl"
  },
  {
    oposite: "Alim Nogor",
    result: "Lost",
    venue: "Charbagdanga Eid-Ghah"
  },
  {
    oposite: "Bakher Ali",
    result: "Win",
    venue: "Charbagdanga High School"
  },
  {
    oposite: "Goaldubi Blue",
    result: "Win",
    venue: "Goaldubi School"
  }
];
const _container = document.getElementById("matchcontainer");
letest_match.forEach(match => {
    const card = document.createElement("div");
    card.className = "bg-white rounded-lg shadow-lg p-4";

    card.innerHTML = `
      <h3 class="text-xl font-semibold capitalize"> <span class="text-green"> VS </span>${match.oposite}</h3>
      <p class="text-gray-600">${match.venue}</p>

      <p class="text-red text-sm mt-2">
        ${match.result}
      </p>
    `;

    _container.appendChild(card);
  });
  
  
  
  const galleryGrid = document.getElementById("galleryGrid");

  for (let i = 1; i <= 13; i++) {
    const img = document.createElement("img");
    img.src = `assets/${i}.jpeg`;
    img.alt = "Match Photo";
    img.className = "rounded-lg shadow-lg h-60 w-72 hover:scale-105 transition duration-300";

    galleryGrid.appendChild(img);
  }
