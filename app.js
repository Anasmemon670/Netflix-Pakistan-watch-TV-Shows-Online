function scrollTrending(direction) {
        const container = document.getElementById('trending-cards');
        const cardWidth = container.querySelector('div').offsetWidth + 32; // card width + gap
        const visibleCards = Math.floor(container.offsetWidth / cardWidth);
        container.scrollBy({ left: direction * cardWidth * visibleCards, behavior: 'smooth' });
        setTimeout(updateTrendingButtons, 400);
      }

      function updateTrendingButtons() {
        const container = document.getElementById('trending-cards');
        const leftBtn = document.getElementById('trending-left-btn');
        const rightBtn = document.getElementById('trending-right-btn');
        const maxScroll = container.scrollWidth - container.offsetWidth;
        leftBtn.classList.toggle('hidden', container.scrollLeft <= 0);
        rightBtn.classList.toggle('hidden', container.scrollLeft >= maxScroll - 10);
      }

      document.addEventListener('DOMContentLoaded', updateTrendingButtons);
      document.getElementById('trending-cards').addEventListener('scroll', updateTrendingButtons);