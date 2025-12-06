const canvas = document.getElementById('backgroundCanvas');
const ctx = canvas.getContext('2d');
let width, height;
let particles = [];

function init() {
  resize();
  createParticles(100);
  animate();
}

function resize() {
  width = window.innerWidth;
  height = window.innerHeight;
  canvas.width = width;
  canvas.height = height;
}

window.addEventListener('resize', resize);

function createParticles(num) {
  particles = [];
  for(let i=0; i<num; i++) {
    particles.push({
      x: Math.random() * width,
      y: Math.random() * height,
      radius: Math.random() * 2 + 1,
      speedX: (Math.random() - 0.5) * 0.7,
      speedY: (Math.random() - 0.5) * 0.7,
    });
  }
}

function animate() {
  ctx.clearRect(0, 0, width, height);
  ctx.fillStyle = 'rgba(0, 234, 255, 0.6)';
  ctx.strokeStyle = 'rgba(0, 234, 255, 0.2)';
  ctx.lineWidth = 1;

  // draw particles
  particles.forEach(p => {
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
    ctx.fill();
  });

  // draw lines
  for(let i=0; i < particles.length; i++) {
    for(let j=i+1; j < particles.length; j++) {
      let dx = particles[i].x - particles[j].x;
      let dy = particles[i].y - particles[j].y;
      let dist = Math.sqrt(dx*dx + dy*dy);
      if(dist < 120) {
        ctx.beginPath();
        ctx.moveTo(particles[i].x, particles[i].y);
        ctx.lineTo(particles[j].x, particles[j].y);
        ctx.stroke();
      }
    }
  }

  // move particles
  particles.forEach(p => {
    p.x += p.speedX;
    p.y += p.speedY;

    if(p.x < 0 || p.x > width) p.speedX *= -1;
    if(p.y < 0 || p.y > height) p.speedY *= -1;
  });

  requestAnimationFrame(animate);
}

init();
