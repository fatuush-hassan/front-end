<script>
document.addEventListener('DOMContentLoaded', function () {
  const bars = document.querySelectorAll('.progress div');

  function fillBar(bar) {
    const raw = bar.getAttribute('data-progress') || '0%';
    let value = String(raw).trim();

    // Normalize value to a percentage string
    if (!value.endsWith('%')) {
      const n = parseFloat(value);
      value = isNaN(n) ? '0%' : n + '%';
    }

    // Ensure a starting state + smooth transition
    if (!bar.style.transition) bar.style.transition = 'width 1.5s ease';
    bar.style.width = '0%';
    requestAnimationFrame(() => {
      bar.style.width = value;
    });
  }

  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          fillBar(entry.target);
          obs.unobserve(entry.target); // animate once
        }
      });
    }, { threshold: 0.3 });

    bars.forEach(bar => io.observe(bar));
  } else {
    // Fallback for older browsers
    const onScroll = () => {
      const vh = window.innerHeight || document.documentElement.clientHeight;
      bars.forEach(bar => {
        const rect = bar.getBoundingClientRect();
        if (!bar.dataset.filled && rect.top < vh * 0.75) {
          fillBar(bar);
          bar.dataset.filled = '1';
        }
      });

      // remove listener after all filled
      if ([...bars].every(b => b.dataset.filled)) {
        window.removeEventListener('scroll', onScroll, { passive: true });
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll(); // run once on load
  }
});
</script>
