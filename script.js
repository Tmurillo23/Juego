const jugador1 = {
    nombre: "Héroe",
    vida: 100,
    elementoVida: document.getElementById('vida-heroe'),
    botonAtaque: document.getElementById('ataque-heroe')
};

const jugador2 = {
    nombre: "Villano",
    vida: 100,
    elementoVida: document.getElementById('vida-villano'),
    botonAtaque: document.getElementById('ataque-villano')
};

let turnoDelHeroe; 
const mensajeVictoria = document.getElementById('victory-message');
const botonReiniciar = document.getElementById('reiniciar');

function inicializarJuego() {
    jugador1.vida = 100;
    jugador2.vida = 100;
    jugador1.elementoVida.style.width = "100%";
    jugador2.elementoVida.style.width = "100%";
    jugador1.elementoVida.textContent = "100%";
    jugador2.elementoVida.textContent = "100%";

    turnoDelHeroe = Math.random() < 0.5; 
    mensajeVictoria.textContent = turnoDelHeroe ? "¡El Héroe comienza!" : "¡El Villano comienza!";

    jugador1.botonAtaque.disabled = !turnoDelHeroe;
    jugador2.botonAtaque.disabled = turnoDelHeroe;

    botonReiniciar.style.display = "none";
}

function atacar(atacante, objetivo) {
    const dano = Math.floor(Math.random() * 15) + 5; 
    objetivo.vida -= dano;
    if (objetivo.vida < 0) objetivo.vida = 0;

    objetivo.elementoVida.style.width = objetivo.vida + '%';
    objetivo.elementoVida.textContent = objetivo.vida + '%';

    if (objetivo.vida <= 0) {
        mensajeVictoria.textContent = `¡${atacante.nombre} es el vencedor!`;
        jugador1.botonAtaque.disabled = true;
        jugador2.botonAtaque.disabled = true;
        botonReiniciar.style.display = "inline-block"; 
        return;
    }

    turnoDelHeroe = !turnoDelHeroe;
    jugador1.botonAtaque.disabled = !turnoDelHeroe;
    jugador2.botonAtaque.disabled = turnoDelHeroe;
}

jugador1.botonAtaque.addEventListener('click', () => atacar(jugador1, jugador2));
jugador2.botonAtaque.addEventListener('click', () => atacar(jugador2, jugador1));

botonReiniciar.addEventListener('click', inicializarJuego);

inicializarJuego();
