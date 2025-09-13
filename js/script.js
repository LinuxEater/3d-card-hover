document.addEventListener("DOMContentLoaded", () => {
  const hoverElement = document.getElementById('myHoverElement');
  const sound = document.getElementById('mySoundEffect');

  // 🔓 desbloqueia áudio no primeiro clique em qualquer lugar da página
  const unlockAudio = () => {
    sound.play().then(() => {
      sound.pause();
      sound.currentTime = 0;
      console.log("Áudio liberado!");
      document.removeEventListener("click", unlockAudio); // remove depois
    }).catch(err => console.log("Erro ao liberar áudio:", err));
  };
  document.addEventListener("click", unlockAudio);

  // 🎵 efeito de hover + glow
  hoverElement.addEventListener('mouseenter', () => {
    sound.currentTime = 0;
    sound.play().catch(err => console.log("Erro ao tocar áudio:", err));
    hoverElement.classList.add('active'); // aqui ativa o glow
  });

  hoverElement.addEventListener('mouseleave', () => {
    sound.pause();
    sound.currentTime = 0;
    hoverElement.classList.remove('active'); // aqui remove o glow
  });
});


const button = document.querySelector('.button');
const container = document.querySelector('.container');
const card = document.querySelector('.card');
const goku = document.querySelector('.goku');


button.addEventListener('click', () => {
    container.classList.toggle('show');
    card.classList.toggle('show');
    goku.classList.toggle('show');  
})

// remove o botão após o clique
button.addEventListener('click', () => {
    button.style.display = 'none';
});
