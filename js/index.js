const title = document.querySelector('.title')
const text = `I have something to tell u`.split('')

// Create container for better responsive layout
title.style.display = 'flex'
title.style.flexWrap = 'wrap'
title.style.justifyContent = 'center'
title.style.gap = '0.5rem'

for (let index = 0; index < text.length; index++) {
  if (text[index] !== ' ') {
    title.innerHTML += `<span>${text[index]}</span>`
  } else {
    title.innerHTML += `<span style='width: 1rem'></span>`
  }
}

const textElements = document.querySelectorAll('.title span');
textElements.forEach((element) => {
  const randomDelay = Math.random() * 3;
  element.style.animationDelay = `${randomDelay}s`;
});

// Musik
const music = document.getElementById('linkmp3');
music.volume = 0.5;
music.loop = true;

// Coba autoplay langsung
music.play().catch(() => {
  // Kalau browser blokir autoplay, tunggu klik pertama
  document.addEventListener('click', function() {
    music.play();
  }, { once: true });
});

// Transisi keluar
document.querySelector('.btn').addEventListener('click', function(e) {
  e.preventDefault();
  document.body.style.transition = 'opacity 0.8s ease';
  document.body.style.opacity = '0';
  setTimeout(() => {
    window.location.href = 'flower.html';
  }, 800);
});
