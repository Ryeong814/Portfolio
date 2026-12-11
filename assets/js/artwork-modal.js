(() => {
  const modal = document.getElementById('artworkModal');
  const wrapper = modal.querySelector('.swiper-wrapper');
  let swiper;
  let lastTrigger;

  const close = () => {
    if (!modal.classList.contains('is-open')) return;
    modal.classList.remove('is-open', 'artwork-modal--single');
    modal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('artwork-modal-open');
    if (swiper) { swiper.destroy(true, true); swiper = null; }
    wrapper.replaceChildren();
    if (lastTrigger) lastTrigger.focus();
  };

  document.querySelectorAll('#one .artwork-open').forEach(trigger => {
    trigger.addEventListener('click', event => {
      event.preventDefault();
      lastTrigger = trigger;
      const gallery = trigger.dataset.gallery;
      const itemLinks = gallery
        ? [...trigger.parentElement.querySelectorAll(`[data-gallery-item="${gallery}"]`)]
        : [];
      const images = [trigger, ...itemLinks].map(link => ({
        src: link.getAttribute('href'),
        alt: trigger.textContent.trim()
      }));

      wrapper.replaceChildren(...images.map(image => {
        const slide = document.createElement('div');
        slide.className = 'swiper-slide';
        const img = document.createElement('img');
        img.src = image.src;
        img.alt = image.alt;
        slide.append(img);
        return slide;
      }));

      const single = images.length === 1;
      const largeArtwork = gallery === 'poster' || gallery === 'book-cover';
      modal.classList.toggle('artwork-modal--single', single);
      modal.classList.add('is-open');
      modal.setAttribute('aria-hidden', 'false');
      document.body.classList.add('artwork-modal-open');
      swiper = new Swiper('.artworkSwiper', {
        initialSlide: 0,
        slidesPerView: single ? 1 : (largeArtwork ? 1.35 : 2.2),
        centeredSlides: true,
        spaceBetween: 12,
        speed: 650,
        loop: false,
        grabCursor: !single,
        breakpoints: {
          640: {
            slidesPerView: single ? 1 : (largeArtwork ? 1.5 : 2.55),
            spaceBetween: 20
          },
          1024: {
            slidesPerView: single ? 1 : (largeArtwork ? 1.6 : 3.25),
            spaceBetween: 28
          }
        }
      });
    });
  });

  wrapper.addEventListener('click', event => {
    const slide = event.target.closest('.swiper-slide');
    if (!slide || !swiper) return;
    const index = Number(slide.dataset.swiperSlideIndex ?? Array.from(swiper.slides).indexOf(slide));
    if (Number.isFinite(index) && index !== swiper.realIndex) swiper.slideTo(index);
  });

  modal.addEventListener('click', event => {
    if (!event.target.closest('.swiper-slide')) close();
  });
})();

