// Mock Data for the application
const movies = [
  { id: 1, title: "The Summer I Turned Pretty", image: "assets/images/image1.jpg", duration: "2:10", trailerUrl: "https://www.youtube.com/embed/FfAfsGAAJ30" },
  { id: 2, title: "Star Wars: The Last Jedi", image: "assets/images/image2.jpg", duration: "2:32", trailerUrl: "https://www.youtube.com/embed/Q0CbN8sfihY" },
  { id: 3, title: "In Your Dreams", image: "assets/images/image3.jpg", duration: "1:45", trailerUrl: "https://www.youtube.com/embed/8oERu2PXYb0" }
];

const streamingMovies = {
  prime: [
    { id: 101, title: "The Boys", image: "https://image.tmdb.org/t/p/w500/mY7SeH4HFFxW1hiI6cWuwCRKptN.jpg", rating: "8.6", rank: "", trailerUrl: "https://www.youtube.com/embed/M1bhOaLV4FU" },
    { id: 102, title: "Invincible", image: "https://image.tmdb.org/t/p/w500/yF1eOkaYvwiORauRCPWznV9xVvi.jpg", rating: "8.7", rank: "#4", trailerUrl: "https://www.youtube.com/embed/-bfAVpuko5o" },
    { id: 103, title: "From", image: "https://image.tmdb.org/t/p/w500/kA1H3Bza0w9D8tH3KstN2tA3P1H.jpg", rating: "7.8", rank: "#8", trailerUrl: "https://www.youtube.com/embed/pDHqFtxx00A" },
    { id: 104, title: "Fallout", image: "https://image.tmdb.org/t/p/w500/vE180XFv9xG0O8x0w1o0O1o0O1.jpg", rating: "8.5", rank: "#1", trailerUrl: "https://www.youtube.com/embed/V-mugKDQDlg" },
  ],
  apple: [
    { id: 111, title: "Ted Lasso", image: "https://image.tmdb.org/t/p/w500/5nZJiXhqn8S1o9FzWb8zU2dZbP.jpg", rating: "8.8", rank: "#1", trailerUrl: "https://www.youtube.com/embed/3u7EIioepWg" },
    { id: 112, title: "Severance", image: "https://image.tmdb.org/t/p/w500/zX7A5X3G8M0a4b7F2F1e5H9J6P2.jpg", rating: "8.7", rank: "#2", trailerUrl: "https://www.youtube.com/embed/xEQP4VVukv8" },
    { id: 113, title: "Silo", image: "https://image.tmdb.org/t/p/w500/1X6k0Y1Z3N7P6A7n2x6S3b4b5s6A.jpg", rating: "8.1", rank: "#5", trailerUrl: "https://www.youtube.com/embed/8ZYhvgLxM44" },
    { id: 114, title: "The Morning Show", image: "https://image.tmdb.org/t/p/w500/8tS2Dq0zT6tSrdm2hF9Aoz0E5I8.jpg", rating: "8.2", rank: "", trailerUrl: "https://www.youtube.com/embed/eA7D4_qU9jo" },
  ],
  netflix: [
    { id: 121, title: "Stranger Things", image: "https://image.tmdb.org/t/p/w500/49WJfeN0mOXnHAHXKQwD2F6K7b1.jpg", rating: "8.7", rank: "#1", trailerUrl: "https://www.youtube.com/embed/b9EkMc79ZSU" },
    { id: 122, title: "The Witcher", image: "https://image.tmdb.org/t/p/w500/3oWEuo0e8Vx8Am81vP7X8p9G7QZ.jpg", rating: "8.0", rank: "#3", trailerUrl: "https://www.youtube.com/embed/ndl1W4ltcmg" },
    { id: 123, title: "Wednesday", image: "https://image.tmdb.org/t/p/w500/9PFonBhy4cQy7Jz20NpMygczY0U.jpg", rating: "8.1", rank: "#6", trailerUrl: "https://www.youtube.com/embed/Di310WS8zLk" },
    { id: 124, title: "Squid Game", image: "https://image.tmdb.org/t/p/w500/dDlEmu3EZ0Pgg93K2SVNlcjCSvE.jpg", rating: "8.0", rank: "#2", trailerUrl: "https://www.youtube.com/embed/oqxAJKy0ii4" },
  ]
};

const fanFavorites = [
  { id: 201, title: "Michael", image: "https://image.tmdb.org/t/p/w500/h25Q5x77kofAOMZgS0n88gPzLqJ.jpg", rating: "7.7", trailerUrl: "https://www.youtube.com/embed/M1bhOaLV4FU" },
  { id: 202, title: "Dhurandhar: The Revenge", image: "https://image.tmdb.org/t/p/w500/wTNpVIl0KGcsZE1gdsg12hXzXWp.jpg", rating: "8.5", trailerUrl: "https://www.youtube.com/embed/TLkA0RELQ1g" },
  { id: 203, title: "Project Hail Mary", image: "https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg", rating: "8.3", trailerUrl: "https://www.youtube.com/embed/R6MlUcmOul8" },
  { id: 204, title: "Raakaasa", image: "https://image.tmdb.org/t/p/w500/kDp1vUBnMpe8ak4rjgl3cLELqjU.jpg", rating: "8.9", trailerUrl: "https://www.youtube.com/embed/YE7VzlLtp-4" }
];

const celebrities = [
  { 
    id: "penelope", 
    name: "Penélope Cruz", 
    age: 50, 
    image: "assets/images/image1.jpg",
    roles: "Actress • Producer • Director",
    bio: `Known outside her native country as the "Spanish enchantress," Penélope Cruz Sánchez was born in Madrid to Eduardo Cruz, a retailer, and Encarna Sánchez, a hairdresser. As a toddler, she was already a compulsive performer, re-enacting TV commercials for her family's amusement, but she decided to focus her energies on dance.`,
    bornDate: "April 28, 1974",
    starmeter: "Top 5,000",
    heroVideo: "https://www.youtube.com/embed/0B293T8jYyk",
    heroPoster: "assets/images/image1.jpg",
    heroTitle: "BROKEN EMBRACES (2009)",
    photos: [
      "assets/images/image1.jpg",
      "https://image.tmdb.org/t/p/original/fl0Mx91l950V5qKfX1nhNgxaVwP.jpg",
      "https://image.tmdb.org/t/p/original/4etspxiOqhoIrlVuLmMrt6z17AL.jpg",
      "https://media.themoviedb.org/t/p/w500/eZDxWKfCYxUE53Ke02AE5yjU1o0.jpg",
      "https://www.themoviedb.org/t/p/w600_and_h900_bestv2/tU2ATiHHBAKn4SHqKOagYqdpHiy.jpg"
    ],
    knownFor: [
      { title: "Vicky Cristina Barcelona", role: "Maria Elena", year: "2008", rating: "7.1", image: "https://image.tmdb.org/t/p/w500/e9o1yL9h0A6a1J6mJv3m9M7aA0L.jpg" },
      { title: "Vanilla Sky", role: "Sofia Serrano", year: "2001", rating: "6.9", image: "https://image.tmdb.org/t/p/w500/n5A7brJCjev2LZa12XJ1o0q6Z9X.jpg" },
      { title: "Volver", role: "Raimunda", year: "2006", rating: "7.6", image: "https://image.tmdb.org/t/p/w500/zX7A5X3G8M0a4b7F2F1e5H9J6P2.jpg" }
    ]
  },
  { 
    id: "ana", 
    name: "Ana de Armas", 
    age: 35, 
    image: "assets/images/armas.png",
    roles: "Actress • Producer",
    bio: "Ana Celia de Armas Caso is a Cuban and Spanish actress. She began her career in Cuba and had a starring role in the romantic drama Una rosa de Francia (2006). She starred in Blade Runner 2049, Knives Out, and No Time to Die.",
    bornDate: "April 30, 1988",
    starmeter: "Top 500",
    heroVideo: "https://www.youtube.com/embed/qGQIOTJ5Ols",
    heroPoster: "assets/images/armas.png",
    heroTitle: "KNIVES OUT (2019)",
    photos: [
      "assets/images/armas.png",
      "https://image.tmdb.org/t/p/original/8F6ziFZaK71L3rFeDIc4aAkPZPv.jpg",
      "https://image.tmdb.org/t/p/original/bDV6fIgZptJYXfcBWXkgFniB41.jpg",
      "https://image.tmdb.org/t/p/original/oNrJt9NZ1JBCLwG76Lj8L01a3Bn.jpg",
      "https://media.themoviedb.org/t/p/w500/3vxvsmYLTf4jnr163SUlBIw51ee.jpg",
      "https://image.tmdb.org/t/p/original/nEacV1wuUHV6eUyErGBhniJ85JY.jpg"
    ],
    knownFor: [
      { title: "Knives Out", role: "Marta Cabrera", year: "2019", rating: "7.9", image: "assets/images/armas.png" },
      { title: "Blade Runner 2049", role: "Joi", year: "2017", rating: "8.0", image: "https://image.tmdb.org/t/p/w500/gajva2L0rPYkEWjzgFlBXCAVBE5.jpg" }
    ]
  },
  { 
    id: "tom", 
    name: "Tom Holland", 
    age: 27, 
    image: "assets/images/tom.png",
    roles: "Actor",
    bio: "Thomas Stanley Holland is an English actor. His accolades include a British Academy Film Award, three Saturn Awards, a Guinness World Record and an appearance on the Forbes 30 Under 30 Europe list.",
    bornDate: "June 1, 1996",
    starmeter: "Top 100",
    heroVideo: "https://www.youtube.com/embed/JfVOs4VSpmA",
    heroPoster: "assets/images/tom.png",
    heroTitle: "SPIDER-MAN: NO WAY HOME (2021)",
    photos: [
      "assets/images/tom.png",
      "https://www.themoviedb.org/t/p/original/l6zPRmg8NI7Y65G5GUqwvjxFdsx.jpg",
      "https://www.themoviedb.org/t/p/w300_and_h450_bestv2/l6zPRmg8NI7Y65G5GUqwvjxFdsx.jpg",
      "https://www.themoviedb.org/t/p/original/ip7aXVH8s6wXv8cY6KI14OZgCI8.jpg",
      "https://image.tmdb.org/t/p/original/mBGcYEyDjK8oBqvyKwBv0Y88jIe.jpg",
      "https://image.tmdb.org/t/p/original/bBRlrpJm9XkNSg0YT5LCaxqoFMX.jpg"
    ],
    knownFor: [
      { title: "Spider-Man: No Way Home", role: "Peter Parker", year: "2021", rating: "8.2", image: "assets/images/tom.png" },
      { title: "Uncharted", role: "Nathan Drake", year: "2022", rating: "6.3", image: "https://image.tmdb.org/t/p/w500/rJHC1RUORcgJZIRCRCGpm3IvRZA.jpg" }
    ]
  },
  { 
    id: "sydney", 
    name: "Sydney Sweeney", 
    age: 26, 
    image: "assets/images/sweeney.png",
    roles: "Actress • Producer",
    bio: "Sydney Bernice Sweeney is an American actress. She first gained attention for her appearances in the television series Everything Sucks! and The Handmaid's Tale, and the miniseries Sharp Objects.",
    bornDate: "September 12, 1997",
    starmeter: "Top 50",
    heroVideo: "https://www.youtube.com/embed/1L6lC5I8WJQ",
    heroPoster: "assets/images/sweeney.png",
    heroTitle: "EUPHORIA (2019)",
    photos: [
      "assets/images/sweeney.png",
      "https://image.tmdb.org/t/p/original/k9IIQOvktdzUx1St25W8Cdld4Oc.jpg",
      "https://media.themoviedb.org/t/p/w500/uDnIdU4KGjQg7liFvb9wnALvg95.jpg",
      "https://media.themoviedb.org/t/p/w138_and_h175_face/lkEC9xM133h2f8wmp8CpyLr3JNq.jpg",
      "https://media.themoviedb.org/t/p/w138_and_h175_face/uDnIdU4KGjQg7liFvb9wnALvg95.jpg"
    ],
    knownFor: [
      { title: "Euphoria", role: "Cassie Howard", year: "2019", rating: "8.3", image: "assets/images/sweeney.png" },
      { title: "The White Lotus", role: "Olivia Mossbacher", year: "2021", rating: "7.9", image: "https://image.tmdb.org/t/p/w500/gO9ZKwKhdHofkS5L126L87Xk20K.jpg" }
    ]
  },
  { 
    id: "dakota", 
    name: "Dakota Johnson", 
    age: 34, 
    image: "assets/images/dakota.jpg",
    roles: "Actress • Producer",
    bio: "Dakota Mayi Johnson is an American actress. The daughter of actors Don Johnson and Melanie Griffith, she made her film debut at age ten with a minor role in Crazy in Alabama.",
    bornDate: "October 4, 1989",
    starmeter: "Top 200",
    heroVideo: "https://www.youtube.com/embed/SceZQhQ7tFk",
    heroPoster: "assets/images/dakota.jpg",
    heroTitle: "FIFTY SHADES OF GREY (2015)",
    photos: [
      "assets/images/dakota.jpg",
      "https://www.themoviedb.org/t/p/w600_and_h900_bestv2/vxtcQpC6ru8uWkse6LegBQjk4zT.jpg",
      "https://image.tmdb.org/t/p/original/qFek0KqpaPV5mVyHHNfAapDE9Tj.jpg",
      "https://image.tmdb.org/t/p/original/rtxJfCCLdp1oi7bQ1ENVZRRkrJ5.jpg",
      "https://www.themoviedb.org/t/p/w300_and_h450_bestv2/oIvZ7a9BDYlDyDSomHMFsU3Xoyi.jpg"
    ],
    knownFor: [
      { title: "Fifty Shades of Grey", role: "Anastasia Steele", year: "2015", rating: "4.2", image: "assets/images/dakota.jpg" }
    ]
  }
];

document.addEventListener('DOMContentLoaded', () => {
  
  // Elements
  const upNextList = document.getElementById('up-next-list');
  const streamingList = document.getElementById('streaming-list');
  const favoritesList = document.getElementById('favorites-list');
  const celebList = document.getElementById('celeb-list');
  
  const homeView = document.getElementById('home-view');
  const celebDetailView = document.getElementById('celeb-detail-view');
  const backBtn = document.getElementById('back-btn');

  const modal = document.getElementById('trailer-modal');
  const modalImage = document.getElementById('modal-image');
  const iframeContainer = document.querySelector('.iframe-container');
  const closeModalBtn = document.getElementById('close-modal');
  const fallbackTrailerBtn = document.getElementById('fallback-trailer-btn');
  
  const heroMain = document.getElementById('hero-main');
  const modeToggle = document.getElementById('mode-toggle');
  const searchInput = document.getElementById('search-input');
  const searchResults = document.getElementById('search-results');

  // fallback image logic
  const handleImageError = (e) => {
    e.target.src = 'data:image/gif;base64,R0lGODlhAQABAIAAAMLCwgAAACH5BAAAAAAALAAAAAABAAEAAAICRAEAOw=='; // Solid grey fallback
  };

  // --- 1. Render Up Next Movies ---
  movies.forEach(movie => {
    const item = document.createElement('div');
    item.classList.add('up-next-item');
    item.innerHTML = `
      <div class="up-next-img" style="background-image: url('${movie.image}');"></div>
      <div class="up-next-info">
        <i class="fa-regular fa-circle-play item-play-icon"></i>
        <span class="duration">${movie.duration}</span>
        <h4>${movie.title}</h4>
      </div>
    `;
    item.addEventListener('click', () => openVideoModal(movie.trailerUrl));
    upNextList.appendChild(item);
  });
  
  // Add left/right scrolling to Up Next
  const upNextContainer = document.querySelector('.up-next-content');
  document.getElementById('up-next-left')?.addEventListener('click', () => {
    upNextContainer.scrollBy({ left: -300, behavior: 'smooth' });
  });
  document.getElementById('up-next-right')?.addEventListener('click', () => {
    upNextContainer.scrollBy({ left: 300, behavior: 'smooth' });
  });

  // --- 2. Render Streaming Movies (with tabs) ---
  const renderStreamingList = (platform) => {
    streamingList.innerHTML = '';
    const platformMovies = streamingMovies[platform] || streamingMovies.prime;
    platformMovies.forEach(movie => {
      const card = createMovieCard(movie);
      streamingList.appendChild(card);
    });
  };

  const tabs = document.querySelectorAll('.tabs .tab');
  const streamingSubtitle = document.getElementById('streaming-subtitle');
  
  tabs.forEach(tab => {
    tab.addEventListener('click', (e) => {
      tabs.forEach(t => t.classList.remove('active'));
      e.target.classList.add('active');
      const platform = e.target.dataset.platform;
      if (platform === 'prime') streamingSubtitle.innerText = 'included with Prime';
      if (platform === 'apple') streamingSubtitle.innerText = 'included with Apple TV+';
      if (platform === 'netflix') streamingSubtitle.innerText = 'included with Netflix';
      renderStreamingList(platform);
    });
  });

  renderStreamingList('prime');


  // --- 3. Render Fan Favorites ---
  fanFavorites.forEach(movie => {
    const card = createMovieCard(movie);
    favoritesList.appendChild(card);
  });

  function createMovieCard(movie) {
    const card = document.createElement('div');
    card.classList.add('movie-card');
    
    let rankHtml = movie.rank ? `<div class="movie-card-rank">${movie.rank}</div>` : '';
    
    card.innerHTML = `
      <div class="movie-card-img-wrapper">
        <img src="${movie.image}" class="movie-card-img" alt="${movie.title}" onerror="this.src='data:image/gif;base64,R0lGODlhAQABAIAAAMLCwgAAACH5BAAAAAAALAAAAAABAAEAAAICRAEAOw=='">
        ${rankHtml}
        <div class="movie-card-add"><i class="fa-solid fa-plus"></i></div>
      </div>
      <div class="movie-card-info">
        <div class="mc-rating"><i class="fa-solid fa-star mc-star"></i> ${movie.rating} <i class="fa-regular fa-star" style="color:#5799ef; margin-left:10px;"></i></div>
        <div class="mc-title">${movie.title}</div>
        <button class="mc-watch-btn">Watch now <i class="fa-solid fa-square-arrow-up-right"></i></button>
        <button class="mc-trailer-btn" data-url="${movie.trailerUrl}"><i class="fa-solid fa-play"></i> Trailer</button>
      </div>
    `;

    card.querySelector('.mc-trailer-btn').addEventListener('click', (e) => {
      openVideoModal(e.currentTarget.dataset.url);
    });

    return card;
  }

  // --- 4. Render Celebrities (Home Page) ---
  celebrities.forEach(celeb => {
    const card = document.createElement('div');
    card.classList.add('celeb-card');
    card.innerHTML = `
      <div class="celeb-img" style="background-image: url('${celeb.image}');"></div>
      <div class="celeb-name">${celeb.name}</div>
      <div class="celeb-age">${celeb.age}</div>
    `;
    
    card.addEventListener('click', () => {
      openCelebDetail(celeb);
    });

    celebList.appendChild(card);
  });

  // --- 5. Celebrity Detail View Logic ---
  function openCelebDetail(celeb) {
    document.getElementById('cd-name').innerText = celeb.name;
    document.getElementById('cd-roles').innerText = celeb.roles;
    document.getElementById('cd-bio').innerText = celeb.bio;
    document.getElementById('cd-born-date').innerText = celeb.bornDate;
    
    const heroImg = document.getElementById('cd-hero-img');
    heroImg.src = celeb.heroPoster;
    heroImg.onerror = handleImageError;

    document.getElementById('cd-hero-video-title').innerText = celeb.heroTitle;
    
    const heroVideoBox = document.getElementById('cd-hero-video-box');
    heroVideoBox.onclick = () => openVideoModal(celeb.heroVideo);

    const photosList = document.getElementById('cd-photos-list');
    photosList.innerHTML = '';
    celeb.photos.forEach(photoUrl => {
      const img = document.createElement('img');
      img.src = photoUrl;
      img.onerror = handleImageError;
      img.addEventListener('click', () => {
        openPhotoModal(photoUrl);
      });
      photosList.appendChild(img);
    });

    const knownForList = document.getElementById('cd-knownfor-list');
    knownForList.innerHTML = '';
    celeb.knownFor.forEach(kf => {
      const card = document.createElement('div');
      card.classList.add('known-for-card');
      card.innerHTML = `
        <img src="${kf.image}" class="kf-img" onerror="this.src='data:image/gif;base64,R0lGODlhAQABAIAAAMLCwgAAACH5BAAAAAAALAAAAAABAAEAAAICRAEAOw=='" />
        <div class="kf-info">
          <div class="kf-title">${kf.title}</div>
          <div class="mc-rating"><i class="fa-solid fa-star mc-star"></i> ${kf.rating}</div>
          <div class="kf-role">${kf.role}</div>
          <div class="kf-year">${kf.year}</div>
        </div>
      `;
      knownForList.appendChild(card);
    });

    homeView.style.display = 'none';
    celebDetailView.style.display = 'block';
    window.scrollTo(0, 0);
  }

  backBtn.addEventListener('click', () => {
    celebDetailView.style.display = 'none';
    homeView.style.display = 'block';
    window.scrollTo(0, 0);
  });

  // --- 6. Modal Logic (Video + Photo) ---
  const openVideoModal = (url) => {
    modalImage.style.display = 'none';
    iframeContainer.style.display = 'flex';

    
    // Set up the fallback button if the browser blocks the iframe
    if (fallbackTrailerBtn) {
      fallbackTrailerBtn.style.display = 'block';
      // Convert embed URL to standard watch URL for the fallback button
      let watchUrl = url;
      if (url.includes('/embed/')) {
        const videoId = url.split('/embed/')[1].split('?')[0];
        watchUrl = `https://www.youtube.com/watch?v=${videoId}`;
      }
      fallbackTrailerBtn.href = watchUrl;
    }
    
    modal.classList.add('show');
    document.body.style.overflow = 'hidden'; 
  };
  
  const openPhotoModal = (url) => {
    iframeContainer.style.display = 'none';
    if (fallbackTrailerBtn) fallbackTrailerBtn.style.display = 'none';
    modalImage.style.display = 'block';
    modalImage.src = url;
    modal.classList.add('show');
    document.body.style.overflow = 'hidden'; 
  };

  const closeModalFunc = () => {
    modal.classList.remove('show');
    modalImage.src = '';
    document.body.style.overflow = 'auto';
  };

  heroMain.addEventListener('click', () => {
    openVideoModal(heroMain.dataset.trailer);
  });

  closeModalBtn.addEventListener('click', closeModalFunc);

  modal.addEventListener('click', (e) => {
    if (e.target === modal || e.target === modalImage) {
      closeModalFunc();
    }
  });

  // --- 7. Light/Dark Mode Toggle ---
  if (localStorage.getItem('theme') === 'light') {
    document.body.classList.add('light-mode');
    modeToggle.innerHTML = '<i class="fa-solid fa-sun"></i>';
  }

  modeToggle.addEventListener('click', () => {
    document.body.classList.toggle('light-mode');
    if (document.body.classList.contains('light-mode')) {
      localStorage.setItem('theme', 'light');
      modeToggle.innerHTML = '<i class="fa-solid fa-sun"></i>';
    } else {
      localStorage.setItem('theme', 'dark');
      modeToggle.innerHTML = '<i class="fa-solid fa-moon"></i>';
    }
  });

  // --- 8. Search Logic ---
  searchInput.addEventListener('input', (e) => {
    const query = e.target.value.toLowerCase();
    searchResults.innerHTML = '';
    
    if (query.trim() === '') {
      searchResults.style.display = 'none';
      return;
    }

    const allStreaming = [
      ...streamingMovies.prime,
      ...streamingMovies.apple,
      ...streamingMovies.netflix
    ];
    
    const filtered = movies.concat(allStreaming, fanFavorites).filter(m => m.title.toLowerCase().includes(query));
    
    if (filtered.length > 0) {
      searchResults.style.display = 'flex';
      filtered.forEach(m => {
        const div = document.createElement('div');
        div.classList.add('search-result-item');
        div.innerHTML = `
          <img src="${m.image}" alt="${m.title}" onerror="this.src='data:image/gif;base64,R0lGODlhAQABAIAAAMLCwgAAACH5BAAAAAAALAAAAAABAAEAAAICRAEAOw=='">
          <span>${m.title}</span>
        `;
        div.addEventListener('click', () => {
           openVideoModal(m.trailerUrl);
           searchResults.style.display = 'none';
           searchInput.value = '';
        });
        searchResults.appendChild(div);
      });
    } else {
      searchResults.style.display = 'flex';
      searchResults.innerHTML = '<div style="padding: 10px;">No results found</div>';
    }
  });

  document.addEventListener('click', (e) => {
    if (!e.target.closest('.nav-search')) {
      searchResults.style.display = 'none';
    }
  });

});