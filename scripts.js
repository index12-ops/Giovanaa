var cancion = document.getElementById('cancion-cumple');
var selectorPlaylist = document.getElementById('selector-playlist');
var btnPlay = document.getElementById('btn-play');
var btnPrev = document.getElementById('btn-prev');
var btnNext = document.getElementById('btn-next');
var ledTexto = document.getElementById('led-texto');
var disco = document.querySelector('.vinilo-giratorio');
var brazo = document.querySelector('.brazo-aguja');


var playlists = {
    cumple: [
        { ruta: 'musica/Que los Cumpla Feliz.mp3', nombre: 'Que los Cumpla Feliz' }
    ],
    giovanaa: [
        { ruta: 'musica/giovanaa 1.mp3', nombre: 'I Just Threw Out The Love Of My Dreams' },
        { ruta: 'musica/BloodPop.mp3', nombre: '#BrooklynBloodPop!' },
        { ruta: 'musica/I Thought I Saw Your Face Today.mp3', nombre: 'I Thought I Saw Your Face Today' },
        { ruta: 'musica/Wet.mp3', nombre: 'Wet' },
        { ruta: 'musica/Raining Tacos.mp3', nombre: 'Raining Tacos' },
        { ruta: 'musica/Monster.mp3', nombre: 'Monster' },
        { ruta: 'musica/The Reason.mp3', nombre: 'The Reason' },
        { ruta: 'musica/Alone.mp3', nombre: 'Alone' },
        { ruta: 'musica/good riddance.mp3', nombre: 'good riddance' },
        { ruta: 'musica/Fine.mp3', nombre: 'Fine' },
        { ruta: 'musica/You re My Best Friend.mp3', nombre: 'You re My Best Friend' },
        { ruta: 'musica/My Best Friend.mp3', nombre: 'My Best Friend' },
        { ruta: 'musica/Alright.mp3', nombre: 'Alright' },
        { ruta: 'musica/You Get Me So High.mp3', nombre: 'You Get Me So High' }
        
        
    ],
    nightcore: [
        { ruta: 'musica/angel of darkness.mp3', nombre: 'Angel of Darkness' },
        { ruta: 'musica/GO GO GO.mp3', nombre: 'GO GO GO' },
        { ruta: 'musica/Bad boy.mp3', nombre: 'Bad boy' },
        { ruta: 'musica/Ievan PolkkaProject.mp3', nombre: '【初音ミク】Ievan Polkka【Project DIVA ドリーミーシアター' }
    ]
};


var playlistActual = selectorPlaylist.value;
var indiceCancionActual = 0;


function cargarCancion() {
    var lista = playlists[playlistActual];
    var track = lista[indiceCancionActual];
    cancion.src = track.ruta;
}

function actualizarReproductor() {
    var lista = playlists[playlistActual];
    var track = lista[indiceCancionActual];
    var numeroTrack = String(indiceCancionActual + 1).padStart(2, '0');

    if (!cancion.paused) {
        btnPlay.innerText = '⏸ STOP';
        ledTexto.innerText = 'TRK ' + numeroTrack + ': ' + track.nombre.toUpperCase();
        disco.style.animationPlayState = 'running';
        brazo.style.transform = 'rotate(45deg)';
    } else {
        btnPlay.innerText = '▶ PLAY';
        ledTexto.innerText = 'TRK ' + numeroTrack + ': PAUSED';
        disco.style.animationPlayState = 'paused';
        brazo.style.transform = 'rotate(15deg)';
    }
}


cargarCancion();

btnPlay.addEventListener('click', function() {
    if (cancion.paused) {
        cancion.play();
    } else {
        cancion.pause();
    }
    actualizarReproductor();
});

// Cuando cambia la playlist en el menú desplegable
selectorPlaylist.addEventListener('change', function() {
    var estabaReproduciendo = !cancion.paused;
    playlistActual = this.value;
    indiceCancionActual = 0; 

    cancion.pause();
    cargarCancion();
    
    if (estabaReproduciendo) {
        cancion.play();
    }
    actualizarReproductor();
});

btnNext.addEventListener('click', function() {
    var estabaReproduciendo = !cancion.paused;
    var lista = playlists[playlistActual];
    
    indiceCancionActual++;
    if (indiceCancionActual >= lista.length) {
        indiceCancionActual = 0; 
    }

    cancion.pause();
    cargarCancion();

    if (estabaReproduciendo) {
        cancion.play();
    }
    actualizarReproductor();
});

btnPrev.addEventListener('click', function() {
    var estabaReproduciendo = !cancion.paused;
    var lista = playlists[playlistActual];
    
    indiceCancionActual--;
    if (indiceCancionActual < 0) {
        indiceCancionActual = lista.length - 1; 
    }

    cancion.pause();
    cargarCancion();

    if (estabaReproduciendo) {
        cancion.play();
    }
    actualizarReproductor();
});

