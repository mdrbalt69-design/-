document.addEventListener('DOMContentLoaded', () => {
  // Scroll reveal for cards and hero content
  const items = document.querySelectorAll('.card, .hero h1, .hero p, .section-title');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = 1;
        entry.target.style.transform = "translateY(0)";
        entry.target.style.transition = "all 700ms cubic-bezier(.2,.9,.2,1)";
        observer.unobserve(entry.target);
      }
    });
  }, {threshold: 0.18});

  items.forEach(el => {
    el.style.opacity = 0;
    el.style.transform = "translateY(30px)";
    observer.observe(el);
  });

  // Simple floating glow on CTA
  const cta = document.querySelectorAll('.btn');
  cta.forEach(btn => {
    btn.addEventListener('mouseenter', () => btn.style.transform='translateY(-6px) scale(1.02)');
    btn.addEventListener('mouseleave', () => btn.style.transform='translateY(0) scale(1)');
  });
});
