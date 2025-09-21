setInterval(() => {
  const heart = document.createElement('div');
  heart.className = 'heart';
  heart.textContent = '💖';
  heart.style.position = 'absolute';
  heart.style.left = `${Math.random() * window.innerWidth}px`;
  heart.style.top = `${window.innerHeight}px`;
  document.body.appendChild(heart);

  setTimeout(() => heart.remove(), 3000);
}, 800);
