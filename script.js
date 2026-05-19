let galleryInterval;

function toggleEnvelope() {
    const container = document.querySelector('.container');
    const musica = document.getElementById('musica');

    container.classList.toggle('open');

    if (container.classList.contains('open')) {
        startGallery();

        musica.volume = 0.5;
        musica.play();
    } else {
        clearInterval(galleryInterval);
        musica.pause();
        musica.currentTime = 0;
    }
}

function mostrarPagina(numero) {
    const paginas = document.querySelectorAll('.pagina');

    paginas.forEach(pagina => {
        pagina.classList.remove('activa');
    });

    document.getElementById(`pagina${numero}`).classList.add('activa');
}

function startGallery() {
    const images = document.querySelectorAll('.photo-gallery img');
    let currentIndex = 0;

    clearInterval(galleryInterval);

    galleryInterval = setInterval(() => {
        images[currentIndex].classList.remove('active');
        currentIndex = (currentIndex + 1) % images.length;
        images[currentIndex].classList.add('active');
    }, 3000);
}

const fechaInicio = new Date(2026, 0, 17, 0, 0, 0);

function actualizarContador() {
    const ahora = new Date();
    const diferencia = ahora - fechaInicio;

    const dias = Math.floor(diferencia / (1000 * 60 * 60 * 24));
    const horas = Math.floor((diferencia % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutos = Math.floor((diferencia % (1000 * 60 * 60)) / (1000 * 60));

    document.getElementById('clock').innerHTML =
    `${dias} días ❤️ ${horas} horas ❤️ ${minutos} min`;
}

actualizarContador();
setInterval(actualizarContador, 1000);

function createHeart() {
    const heart = document.createElement('div');
    heart.classList.add('floating-heart');

    const size = Math.random() * 15 + 10;
    heart.style.width = `${size}px`;
    heart.style.height = `${size}px`;
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.animationDuration = Math.random() * 3 + 3 + 's';

    document.body.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 6000);
}

setInterval(createHeart, 300);

const container = document.querySelector('.container');

container.addEventListener('click', toggleEnvelope);

container.addEventListener('touchstart', function(e){
    e.preventDefault();
    toggleEnvelope();
});