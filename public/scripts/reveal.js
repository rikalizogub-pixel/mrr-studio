if (typeof window !== 'undefined') {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.1,
      rootMargin: '0px 0px -80px 0px'
    }
  );

  function initReveal() {
    const elements = document.querySelectorAll('.sec, .case-hero, .case-body, .case-flow, .case-day-strip, .case-grid-y, .case-pillars, .case-transitions, .case-ctx-grid, .hc, .gc, .pi, .fg');
    elements.forEach((el) => {
      el.classList.add('reveal');
      observer.observe(el);
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initReveal);
  } else {
    initReveal();
  }
}
