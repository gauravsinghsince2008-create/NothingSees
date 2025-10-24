// ===== NOTHING SEES: Real-time pupil tracking =====
// Designed for hyper-minimal perfection — accurate, organic, and smooth.

const eyes = document.querySelectorAll('.eye');
const pupils = document.querySelectorAll('.pupil');

// Constants for smooth, human-like motion
const easing = 0.15; // lower = slower, smoother motion
const maxOffset = 3.2; // max distance pupils can move (vw units)

let targetX = 0;
let targetY = 0;

// Track mouse movement globally
window.addEventListener('mousemove', (e) => {
  const { innerWidth, innerHeight } = window;
  targetX = (e.clientX / innerWidth - 0.5) * 2; // range [-1, 1]
  targetY = (e.clientY / innerHeight - 0.5) * 2; // range [-1, 1]
});

// Store current position of pupils for smooth motion
let currentX = 0;
let currentY = 0;

function animate() {
  // Smoothly ease toward target position
  currentX += (targetX - currentX) * easing;
  currentY += (targetY - currentY) * easing;

  // Convert to vw units for responsive movement
  const moveX = currentX * maxOffset;
  const moveY = currentY * maxOffset;

  pupils.forEach((pupil) => {
    pupil.style.transform = `translate(${moveX}vw, ${moveY}vw)`;
  });

  requestAnimationFrame(animate);
}

animate();

// Optional subtle idle blink after long stillness
let lastMove = Date.now();
window.addEventListener('mousemove', () => lastMove = Date.now());

setInterval(() => {
  const now = Date.now();
  if (now - lastMove > 30000) { // 30 seconds of stillness
    eyes.forEach(eye => eye.style.transform = 'scaleY(0.2)');
    setTimeout(() => {
      eyes.forEach(eye => eye.style.transform = 'scaleY(1)');
    }, 120);
    lastMove = now;
  }
}, 1000);
