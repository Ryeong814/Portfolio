new Swiper('.shortsSwiper', {
  slidesPerView: 1,
  spaceBetween: 20,
  pagination: {
    el: '.shortsSwiper .swiper-pagination',
    clickable: true
  },
  breakpoints: {
    640: { slidesPerView: 2.2, spaceBetween: 30 },
    1024: { slidesPerView: 3.5, spaceBetween: 40 },
    1600: { slidesPerView: 4.8, spaceBetween: 50 }
  }
});

const modal = document.getElementById('videoModal');
const container = document.getElementById('modalContainer');
const playerArea = document.getElementById('videoPlayerArea');

function getYoutubeId(url) {
  try {
    const urlObj = new URL(url);
    let id = urlObj.searchParams.get('v');

    if (!id && urlObj.hostname.includes('youtu.be')) {
      id = urlObj.pathname.slice(1);
    } else if (!id && urlObj.pathname.includes('/embed/')) {
      id = urlObj.pathname.split('/embed/')[1];
    }

    return id ? id.split('&')[0] : null;
  } catch {
    return null;
  }
}

document.querySelectorAll('.shortsSwiper .video-card').forEach(card => {
  card.addEventListener('click', function () {
    const url = this.getAttribute('data-video-url');
    const type = this.getAttribute('data-video-type');
    const youtubeId = getYoutubeId(url);

    if (type === 'vertical') {
      container.classList.add('vertical');
    } else {
      container.classList.remove('vertical');
    }

    if (youtubeId) {
      playerArea.innerHTML =
        `<iframe src="https://www.youtube.com/embed/${youtubeId}?autoplay=1&rel=0"
          frameborder="0" allow="autoplay; encrypted-media" allowfullscreen></iframe>`;
    } else {
      playerArea.innerHTML =
        `<video src="${url}" controls autoplay></video>`;
    }

    modal.classList.add('show');
    document.body.style.overflow = 'hidden';
  });
});

function closeModal() {
  modal.classList.remove('show');
  playerArea.innerHTML = '';
  document.body.style.overflow = 'auto';
}

modal.addEventListener('click', event => {
  if (event.target === modal) closeModal();
});

document.addEventListener('keydown', event => {
  if (event.key === 'Escape') closeModal();
});