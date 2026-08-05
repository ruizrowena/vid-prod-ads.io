document.addEventListener('DOMContentLoaded', function () {
  var sidebar = document.querySelector('.sidebar');
  var main = document.querySelector('.main');
  var footer = document.querySelector('footer.site');
  var toggleBtn = document.querySelector('.sidebar-toggle');
  var isMobile = function () { return window.innerWidth <= 980; };

  if (toggleBtn && sidebar) {
    toggleBtn.addEventListener('click', function () {
      if (isMobile()) {
        sidebar.classList.toggle('open');
      } else {
        sidebar.classList.toggle('collapsed');
        main.classList.toggle('full');
        if (footer) footer.classList.toggle('full');
      }
    });
  }

  // category pill filter
  var pills = document.querySelectorAll('.pill[data-filter]');
  var cards = document.querySelectorAll('.v-card[data-cat]');
  function applyFilter(cat) {
    cards.forEach(function (card) {
      var show = cat === 'all' || card.getAttribute('data-cat') === cat;
      card.style.display = show ? '' : 'none';
    });
  }
  pills.forEach(function (pill) {
    pill.addEventListener('click', function () {
      pills.forEach(function (p) { p.classList.remove('is-active'); });
      pill.classList.add('is-active');
      applyFilter(pill.getAttribute('data-filter'));
    });
  });

  // search by title
  var searchForm = document.querySelector('.search-wrap form');
  var searchInput = document.querySelector('.search-wrap input');
  if (searchForm && searchInput) {
    searchForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var q = searchInput.value.trim().toLowerCase();
      pills.forEach(function (p) { p.classList.remove('is-active'); });
      cards.forEach(function (card) {
        var title = card.getAttribute('data-title') || '';
        var show = !q || title.toLowerCase().indexOf(q) !== -1;
        card.style.display = show ? '' : 'none';
      });
    });
  }

  // watch modal: click a video card to play it inline
  var modal = document.getElementById('watchModal');
  var modalIframe = document.getElementById('modalIframe');
  var modalTitle = document.getElementById('modalTitle');
  var modalSub = document.getElementById('modalSub');
  var closeBtn = document.querySelector('.modal-close');

  function openModal(embedUrl, title, sub) {
    if (!embedUrl) return; // placeholder cards with no real video yet
    modalIframe.src = embedUrl + '?autoplay=1';
    modalTitle.textContent = title;
    modalSub.textContent = sub;
    modal.classList.add('open');
  }
  function closeModal() {
    modal.classList.remove('open');
    modalIframe.src = '';
  }

  cards.forEach(function (card) {
    card.addEventListener('click', function () {
      openModal(card.getAttribute('data-embed'), card.getAttribute('data-title'), card.getAttribute('data-sub'));
    });
  });
  if (closeBtn) closeBtn.addEventListener('click', closeModal);
  if (modal) modal.addEventListener('click', function (e) { if (e.target === modal) closeModal(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeModal(); });
});
