onload = () => {
  const c = setTimeout(() => {
    document.body.classList.remove("not-loaded");

    const titles = ('I LOVE U').split('')
    const titleElement = document.getElementById('title');
    let index = 0;

    function appendTitle() {
      if (index < titles.length) {
        titleElement.innerHTML += titles[index];
        index++;
        setTimeout(appendTitle, 300);
      }
    }

    appendTitle();

    clearTimeout(c);
  }, 1000);

  // Musik
  const music = document.getElementById('linkmp3');
  music.volume = 0.5;

  document.addEventListener('click', function() {
    music.play();
  }, { once: true });
};
onload = () => {
  const c = setTimeout(() => {
    document.body.classList.remove("not-loaded");

    const titles = ('I LOVE U').split('')
    const titleElement = document.getElementById('title');
    let index = 0;

    function appendTitle() {
      if (index < titles.length) {
        titleElement.innerHTML += titles[index];
        index++;
        setTimeout(appendTitle, 300);
      }
    }

    appendTitle();
    clearTimeout(c);
  }, 1000);

  // Musik otomatis nyala
  const music = document.getElementById('linkmp3');
  music.loop = true;
  music.volume = 0.5;
  music.muted = true;

  music.play().then(() => {
    music.muted = false;
  }).catch(() => {
    document.addEventListener('click', function() {
      music.muted = false;
      music.play();
    }, { once: true });
  });
};
