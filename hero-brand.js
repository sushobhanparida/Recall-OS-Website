(function () {
  function updateTagline() {
    document.querySelectorAll('.framer-yidxpp p').forEach(function (copy) {
      if (copy.textContent === 'Capture, organize, and instantly find any screenshot. Powered by AI to understand your screen.') {
        copy.textContent = 'Save, group, and find screenshots from your phone with RecallOS, an AI screenshot organizer.';
      }
    });
    document.querySelectorAll('h1').forEach(function (heading) {
      if (heading.classList.contains('recallos-tagline') &&
          heading.textContent === 'Find the screenshots you saved.' &&
          heading.querySelector('.recallos-saved')) return;
      heading.classList.add('recallos-tagline');
      heading.setAttribute('aria-label', 'Find the screenshots you saved.');
      heading.innerHTML = '<span>Find the screenshots</span> <span>you <strong class="recallos-saved">saved.</strong></span>';
    });
  }

  updateTagline();
  new MutationObserver(updateTagline).observe(document.body, {
    childList: true,
    subtree: true
  });
})();
