import { Simon } from "./Simon.js";


/*
    OBJETU UI. HE IDO CREANDO POCO A POCO EL OBJETO ENTERO,
    PASO ACTUAL: ASINCRONÍA
*/

const botonJugar = document.getElementById('empezarJuego');

export const UI = {
    casillas: [],
    ocupacion: false,

    status: {
        ON: 1,
        OFF: 0
    },

    init(config) {
        UI.casillas = config;

        config.forEach((casilla, index) => {
            const id = document.getElementById(casilla.id);
            id.addEventListener("click", () => {
                if (!UI.ocupacion) Simon.addListadoUsuario(index);
            });
        });


        UI.estado();
    },

    ocupado: () => {
        return UI.ocupacion;
    },

    estado: () => {
        const estado = document.getElementById("estadoJuego");
        estado.textContent = UI.ocupacion ? "OCUPADO" : "LIBRE";
    },

    /*
    encender: (casilla) => {
        let encendido = new Promise((resolve) => { //en clase me faltaba resolverla
            document.getElementById(casilla.id).style.backgroundColor = casilla.colorOn;
            setTimeout(() => {
                document.getElementById(casilla.id).style.backgroundColor = casilla.colorOff;
                UI.ocupacion = false;
                UI.estado();
                (Simon.listadoJuego.length === 0) ? document.exitPointerLock() : console.log('todavia sigue el juego');
                Simon.siguiente();
                resolve();
            }, 2000);
        });
        UI.ocupacion = true;
        UI.estado();
        return encendido;

    },
    */
    encender: (casilla) => {
        let encendido = new Promise((resolve) => {
            document.getElementById(casilla.id).style.backgroundColor = casilla.colorOn;
            setTimeout(() => {
                document.getElementById(casilla.id).style.backgroundColor = casilla.colorOff;
                resolve();
            }, 1000);
        });
        return encendido;
    },

    //Hago un método nuevo que vuelva todos los valores a predeterminado
    predeterminado: () => {
        Simon.listadoUsuario = [];
        Simon.listadoJuego = [];
        Simon.listadoJuegoDelirio = [];

        botonJugar.hidden = false;
        UI.mensajes("");
        UI.ocupacion = false;
        document.body.classList.remove('ocultar-cursor');
        UI.estado();
    },

    mensajes: (texto) => {
        const mensajes = document.getElementById("mensajes");
        mensajes.textContent = texto;
    },

    mensajeAcierto: (casilla) => {
        UI.mensajes('CORRECTO! Pregunta: ' + (casilla + 1));
    },

    mensajeFallo: (casilla) => {
        UI.mensajes('ERROR. Pregunta: ' + (casilla + 1));
    },

}


botonJugar.addEventListener('click', () => {

    botonJugar.hidden = true;
    Simon.jugar(2);
    Simon.siguiente();

})