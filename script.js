(() => {
  const nav = document.getElementById('siteNav');
  const navLinks = Array.from(document.querySelectorAll('.nav-link'));
  const sections = Array.from(document.querySelectorAll('main .section[id]'));
  const gnnGraph = document.getElementById('gnnGraph');
  const leetcodeRing = document.getElementById('leetcodeRing');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Set exact SVG line lengths so edges draw in smoothly
  if (gnnGraph) {
    gnnGraph.querySelectorAll('.graph-edge').forEach((line) => {
      const len = typeof line.getTotalLength === 'function' ? line.getTotalLength() : 260;
      line.style.setProperty('--edge-length', `${Math.ceil(len)}`);
    });
  }

  // Nav scrolled backdrop state
  const updateNavScrolled = () => {
    if (!nav) return;
    nav.classList.toggle('is-scrolled', window.scrollY > 24);
  };
  updateNavScrolled();
  window.addEventListener('scroll', updateNavScrolled, { passive: true });

  // Active nav highlight based on section currently in view
  const setActiveNav = (id) => {
    navLinks.forEach((link) => {
      const isActive = link.dataset.section === id;
      link.classList.toggle('is-active', isActive);
      if (isActive) {
        link.setAttribute('aria-current', 'page');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  };

  if ('IntersectionObserver' in window && sections.length) {
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        // Choose the most visible intersecting section
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length) {
          setActiveNav(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -35% 0px',
        threshold: [0.15, 0.35, 0.55, 0.75],
      }
    );

    sections.forEach((section) => sectionObserver.observe(section));
  }

  // Reveal SVG draw-in animations once
  const drawOnce = (el) => {
    if (!el) return;
    if (reducedMotion || !('IntersectionObserver' in window)) {
      el.classList.add('is-drawn');
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-drawn');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.3 }
    );

    observer.observe(el);
  };

  drawOnce(gnnGraph);
  drawOnce(leetcodeRing);
})();
