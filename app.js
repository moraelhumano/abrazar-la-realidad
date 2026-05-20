const shows = [
  {
    date: '25 JUN',
    city: 'TEXCOCO',
    venue: 'THE BEER COMPANY',
    image: '/assets/img/texcoco-payaso.avif',
    link: 'https://www.ticketmania.mx/events/tio-rober-en-texcoco'

  },
  {
    date: '26 JUN',
    city: 'ATLACOMULCO',
    venue: 'MC CARTHYS',
    image: '/assets/img/atlaco.avif',
    link: 'https://www.ticketmania.mx/events/tio-rober-en-atlacomulco'

  },
    {
    date: '27 JUN',
    city: 'COACALCO',
    venue: 'LA CASA DE OSCAR BURGOS',
    image: '/assets/img/coachas-payaso.avif',
    link: 'https://www.ticketmania.mx/events/tio-rober-en-coacalco'

  },
    {
    date: '2 JUL',
    city: 'SATÉLITE',
    venue: 'LA CASA DE OSCAR BURGOS',
    image: '/assets/img/satelite-payaso.avif',
    link: 'https://www.ticketmania.mx/events/tio-rober-en-satelite'

  },
    {
    date: '3 JUL',
    city: 'ECATEPEC',
    venue: 'DONDE QUIERAS DRIKS',
    image: '/assets/img/ecatepec-payaso.avif',
    link: 'https://www.ticketmania.mx/events/tio-rober-en-ecatepec'

  },
    {
    date: '16 JUL',
    city: 'GUADALAJARA',
    venue: 'LA CASA DE OSCAR BURGOS',
    image: '/assets/img/guada-payaso.avif',
    link: 'https://www.ticketmania.mx/events/tio-rober-en-guadalajara'

  },
    {
    date: '17 JUL',
    city: 'QUERÉTARO',
    venue: 'LA CAJA POPULAR',
    image: '/assets/img/atlaco.avif',
    link: 'https://www.ticketmania.mx/events/tio-rober-en-satelite'

  },
    {
    date: '18 JUL',
    city: 'METEPEC',
    venue: 'LA CASA DE OSCAR BURGOS',
    image: '/assets/img/atlaco.avif'
  },
    {
    date: '23 JUL',
    city: 'PACHUCA',
    venue: 'LA CASA DE OSCAR BURGOS',
    image: '/assets/img/atlaco.avif'
  },  {
    date: '24 JUL',
    city: 'LEÓN',
    venue: 'CONTRAPUNTO',
    image: '/assets/img/atlaco.avif'
  },
    {
    date: '25 JUL',
    city: 'SAN LUIS',
    venue: 'ESTACIÓN WADLEY',
    image: '/assets/img/atlaco.avif'
  },
    {
    date: '07 AGO',
    city: 'CHIHUAHUA',
    venue: 'THE HUB CORNER',
    image: '/assets/img/atlaco.avif'
  },
    {
    date: '08 AGO',
    city: 'CD. JUÁREZ',
    venue: 'LA CASA DE OSCAR BURGOS',
    image: '/assets/img/atlaco.avif'
  },
    {
    date: '13 AGO',
    city: 'MEXICALI',
    venue: 'MALGRO CERVECERÍA',
    image: '/assets/img/atlaco.avif'
  },

      {
    date: '14 AGO',
    city: 'TIJUANA',
    venue: 'MARKO DISCO',
    image: '/assets/img/atlaco.avif'
  },

        {
    date: '15 AGO',
    city: 'ENSENADA',
    venue: 'LLEGRO',
    image: '/assets/img/atlaco.avif'
  },
        {
    date: '20 AGO',
    city: 'LOS MOCHIS',
    venue: 'ROCK CITY',
    image: '/assets/img/atlaco.avif'
  },
        {
    date: '21 AGO',
    city: 'OBREGÓN',
    venue: 'EL DESIERTO BAR',
    image: '/assets/img/atlaco.avif'
  },
          {
    date: '22 AGO',
    city: 'HERMOSILLO',
    venue: 'LONDON PUB',
    image: '/assets/img/atlaco.avif'
  },
          {
    date: '27 AGO',
    city: 'SALTILLO',
    venue: 'AS COMEDY BAR',
    image: '/assets/img/atlaco.avif'
  },
          {
    date: '29 AGO',
    city: 'MONTERREY',
    venue: 'LA CASA DE OSCAR BURGOS',
    image: '/assets/img/atlaco.avif'
  },
          {
    date: '10 SEP',
    city: 'XALAPA',
    venue: 'MARSHAL',
    image: '/assets/img/atlaco.avif'
  },
          {
    date: '11 SEP',
    city: 'VERACRUZ',
    venue: 'RUSH BAR',
    image: '/assets/img/atlaco.avif'
  },
          {
    date: '18 SEP',
    city: 'VILLAHERMOSA',
    venue: 'CARIÑITO BAR',
    image: '/assets/img/atlaco.avif'
  },
          {
    date: '19 SEP',
    city: 'TUXTLA  ',
    venue: 'LACANDONA',
    image: '/assets/img/atlaco.avif'
  },
          {
    date: '25 SEP',
    city: 'CANCÚN',
    venue: 'LA CASA DE OSCAR BURGOS',
    image: '/assets/img/atlaco.avif'
  },
          {
    date: '26 SEP',
    city: 'MÉRIDA',
    venue: 'HARVEST COMEDY',
    image: '/assets/img/atlaco.avif'
  },
  
 
];

const tourGrid = document.getElementById('tourGrid');

shows.forEach(show => {

  const card = document.createElement('article');

  card.className = 'tour-card';

  card.innerHTML = `
  
    <div class="card-image">
    
      <img
        src="${show.image}"
        alt="${show.city}"
        loading="lazy"
      />

    </div>

    <div class="card-content">

    
      <h3 class="card-city">
        ${show.city}
      </h3>

      <div class="card-date">
        ${show.date}
      </div>


      <p class="card-venue">
        ${show.venue}
      </p>
     <a 
        href="${show.link}" 
        class="ticket-button"
        target="_blank"
      >
        BOLETOS
      </a>
    </div>

  `;

  tourGrid.appendChild(card);

});