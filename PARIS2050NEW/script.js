const places = [
  {
    id: 'bois',
    title: 'Bois de Boulogne',
    subtitle: 'Réhabiliter et révéler un espace sous-estimé',
    coords: [48.8623, 2.2488],
    tags: ['Biodiversité', 'Réappropriation citoyenne', 'Promenade'],
    images: ['./assets/bois-boulogne-lac.jpg','./assets/bois-boulogne-selfie.jpg'],
    intro: "Aujourd’hui, le Bois de Boulogne représente déjà un espace naturel important pour Paris. On y retrouve de grands espaces verts, un lac, des arbres et des zones de respiration au cœur de la ville. Cependant, ce lieu reste souvent associé à une image négative qui masque son potentiel écologique réel. Notre visite a permis de découvrir un espace calme, apaisant et naturel, très différent de l’image que nous avions avant de nous y rendre.",
    already: ['Présence importante de végétation et de biodiversité', 'Espaces de promenade et de détente', 'Un grand réservoir de fraîcheur pour la ville'],
    vision: 'Faire du Bois de Boulogne une infrastructure écologique majeure et un symbole de réappropriation citoyenne.',
    actions: ['Renforcer la protection de la biodiversité', 'Limiter davantage la circulation automobile autour du parc', 'Créer des activités écologiques et culturelles pour attirer les habitants', 'Développer des parcours pédagogiques sur l’environnement', 'Améliorer la sécurité et l’accessibilité du lieu'],
    impact: 'Transformer un espace parfois stigmatisé en un lieu central pour la transition écologique et sociale de Paris.'
  },
  {
    id: 'parc16',
    title: 'Petit parc du 16e',
    subtitle: 'Développer les refuges climatiques urbains',
    coords: [48.8585, 2.2716],
    tags: ['Refuge climatique', 'Vie de quartier', 'Micro-nature'],
    images: ['./assets/petite-ceinture-parc.jpg','./assets/petite-ceinture-pollinisateurs.jpg'],
    intro: "Les petits espaces verts présents dans les quartiers parisiens jouent déjà un rôle important dans le quotidien des habitants. Ils apportent de la fraîcheur, du calme et permettent de maintenir une présence de nature dans la ville.",
    already: ['Espaces accessibles aux habitants', 'Zones de repos et de promenade', 'Présence de végétation dans des quartiers urbains denses'],
    vision: 'Créer un véritable réseau de micro-refuges climatiques dans tout Paris.',
    actions: ['Transformer davantage d’espaces bétonnés en zones végétalisées', 'Créer des jardins partagés avec les habitants', 'Développer la végétalisation des façades et des toits', 'Favoriser des espaces de rencontre et d’échange entre citoyens'],
    impact: 'Réduction des îlots de chaleur, amélioration de la qualité de vie et renforcement du lien entre habitants et environnement.'
  },
  {
    id: 'academie',
    title: 'Académie du Climat',
    subtitle: 'Sensibiliser et mobiliser les citoyens',
    coords: [48.8563, 2.3572],
    tags: ['Sensibilisation', 'Jeunesse', 'Engagement citoyen'],
    images: ['./assets/academie-entree.jpg','./assets/academie-programme.jpg','./assets/academie-jardin.jpg'],
    intro: "L’Académie du Climat constitue déjà aujourd’hui un lieu d’échange, de sensibilisation et d’apprentissage autour des enjeux environnementaux.",
    already: ['Ateliers et formations sur les enjeux climatiques', 'Espaces d’échange entre citoyens', 'Projets liés à l’écologie et à la transition durable'],
    vision: 'Faire de ce lieu un moteur central de l’engagement citoyen à Paris.',
    actions: ['Rendre certaines formations accessibles à tous les quartiers', 'Impliquer davantage les jeunes dans les projets écologiques', 'Créer des programmes de participation citoyenne', 'Accompagner les habitants dans les actions locales contre les effets du changement climatique', 'Être plus présent sur les réseaux sociaux pour mieux cibler la jeunesse'],
    impact: 'Créer une population plus impliquée, consciente et active afin de prévenir les futurs dégâts environnementaux.'
  }
];

function list(items){ return `<ul>${items.map(i => `<li>${i}</li>`).join('')}</ul>`; }
function tags(items){ return `<div class="tag-row">${items.map(t => `<span class="tag">${t}</span>`).join('')}</div>`; }

function panel(place){
  return `${tags(place.tags)}<h3>${place.title}</h3><p><strong>${place.subtitle}</strong></p><img class="panel-img" src="${place.images[0]}" alt="${place.title}"><p>${place.vision}</p><div class="mini"><h4>Actions prioritaires</h4>${list(place.actions.slice(0,3))}</div>`;
}

function card(place){
  return `<article class="place-card" id="${place.id}">
    <div class="place-gallery">${place.images.slice(0,2).map((img,i)=>`<img src="${img}" alt="${place.title} photo ${i+1}">`).join('')}</div>
    <div class="place-content">
      ${tags(place.tags)}
      <h3>${place.title} — ${place.subtitle}</h3>
      <p>${place.intro}</p>
      <div class="columns">
        <div class="mini"><h4>Ce qui existe déjà</h4>${list(place.already)}</div>
        <div class="mini"><h4>Vision 2050</h4><p>${place.vision}</p></div>
      </div>
      <div class="columns">
        <div class="mini"><h4>Comment améliorer cet espace</h4>${list(place.actions)}</div>
        <div class="mini"><h4>Objectif / impact attendu</h4><p>${place.impact}</p></div>
      </div>
    </div>
  </article>`;
}

document.getElementById('placeList').innerHTML = places.map(card).join('');

const map = L.map('map', { scrollWheelZoom: false }).setView([48.858, 2.303], 12);
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
  maxZoom: 19,
  attribution: '&copy; OpenStreetMap'
}).addTo(map);

const icon = L.divIcon({
  className: 'custom-marker',
  html: '<span style="display:block;width:20px;height:20px;background:#1f7a4a;border:4px solid #dce96b;border-radius:50%;box-shadow:0 8px 20px rgba(0,0,0,.25)"></span>',
  iconSize: [28, 28], iconAnchor: [14, 14]
});

const markers = [];
places.forEach(place => {
  const marker = L.marker(place.coords, { icon }).addTo(map).bindPopup(`<strong>${place.title}</strong><br>${place.subtitle}`);
  marker.on('click', () => {
    document.getElementById('mapPanel').innerHTML = panel(place);
    document.getElementById(place.id).scrollIntoView({ behavior: 'smooth', block: 'center' });
  });
  markers.push(marker);
});

L.polyline(places.map(p => p.coords), { color: '#1f7a4a', weight: 3, opacity: .65, dashArray: '8 10' }).addTo(map);

setTimeout(() => map.invalidateSize(), 300);
