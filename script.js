/**
 * ウォーターサーバー Portfolio Script
 * スクロールのアニメーションと星空の背景キャンバスを描画します
 */

document.addEventListener('DOMContentLoaded', () => {
  // Intersection Observer for scroll animations (fade-in-up)
  const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
  };

  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  const animatedElements = document.querySelectorAll('.fade-in-up');
  animatedElements.forEach(el => observer.observe(el));

  // Stars Background Animation
  const canvas = document.getElementById('stars');
  const ctx = canvas.getContext('2d');
  
  let width, height, stars;

  function initStars() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
    stars = [];
    
    // 生成する星の数
    const numStars = Math.floor((width * height) / 3000);

    for (let i = 0; i < numStars; i++) {
      stars.push({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: Math.random() * 1.5,
        velocity: Math.random() * 0.5 + 0.1,
        opacity: Math.random(),
        glow: Math.random() > 0.8
      });
    }
  }

  function renderStars() {
    ctx.clearRect(0, 0, width, height);

    stars.forEach(star => {
      // 描画
      ctx.beginPath();
      ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
      
      const r = star.glow ? 0 : 255;
      const g = star.glow ? 242 : 255;
      const b = star.glow ? 254 : 255;
      
      ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${star.opacity})`;
      
      // グロウエフェクト
      if (star.glow) {
        ctx.shadowBlur = 10;
        ctx.shadowColor = `rgba(0, 242, 254, 0.8)`;
      } else {
        ctx.shadowBlur = 0;
      }

      ctx.fill();

      // 星を上へ移動させる (宇宙船の窓からのように)
      star.y -= star.velocity;

      // 画面外に出たら下から再出現
      if (star.y < 0) {
        star.y = height;
        star.x = Math.random() * width;
      }
    });

    requestAnimationFrame(renderStars);
  }

  // 初期化とリサイズイベント
  initStars();
  renderStars();

  window.addEventListener('resize', () => {
    initStars();
  });
});
