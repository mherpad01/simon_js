import { UI } from "./UI.js";


/*
    LÓGICA DEL JUEGO
*/

export const Simon = {
    listadoJuego: [],
    listadoUsuario: [],

    //CREO ESTO PARA PROBAR A VER SI ESQ SE BORRA EL ARRAY
    listadoJuegoDelirio: [],

    jugar: (numeroDePatrones) => {
        Simon.listadoJuego = Array.from({ length: numeroDePatrones }, () =>
            Math.floor(Math.random() * 4)
        );

        console.log("SECUENCIA:", Simon.listadoJuego);
        Simon.listadoJuegoDelirio = [...Simon.listadoJuego];

    },

    /*
    async siguiente() {
        if (Simon.listadoJuego.length > 0) {
            UI.ocupacion = true;
            await UI.encender(UI.casillas[Simon.listadoJuego.shift()]); //yo no se para que hice async siguiente si no le puse await
        } else {
            UI.ocupacion = false;
        }
    },
    */
    async siguiente() {
        UI.ocupacion = true;
        UI.estado();
        document.body.classList.add('ocultar-cursor');

        // Hago bucle for porque no lo se hacer de otra manera.....
        for (let i = 0; i < Simon.listadoJuegoDelirio.length; i++) {
            await UI.encender(UI.casillas[Simon.listadoJuegoDelirio[i]]);
            await new Promise(resolve => setTimeout(resolve, 300));//meto esto pq no veo la diferencia cuando salen 2 repetidas
        }

        UI.ocupacion = false;
        UI.estado();
        document.body.classList.remove('ocultar-cursor');
        UI.mensajes("Tu turno! Repite la secuencia");
    },

    /*
    adivinar: (array) => {
        Simon.listadoUsuario = array;

        for (let i = 0; i < Simon.listadoJuegoDelirio.length; i++) {
            const usuario = Simon.listadoUsuario[i];
            const sentido = Simon.listadoJuegoDelirio[i];

            (usuario === sentido) ? console.log('Adivinastes el ' + [i]) : console.log('Fallastes el ' + [i]);
        }
    },
    */

    addListadoUsuario: (teclaPulsada) => {

        Simon.listadoUsuario.push(teclaPulsada);
        const posicionArray = Simon.listadoUsuario.length - 1; //porque no quiero la longitud, quiero la posición para comparar

        //LOS QUITO MÁS ADELANTE, ES PARA COMPROBAR EL FLUJO DEL PROGRAMA
        console.log('Se ha añadido: ' + teclaPulsada);
        console.log('Secuencia usuario:', Simon.listadoUsuario);
        console.log('Secuencia correcta:', Simon.listadoJuegoDelirio);

        if (Simon.listadoUsuario[posicionArray] !== Simon.listadoJuegoDelirio[posicionArray]) {
            //mal
            UI.ocupacion = true;
            UI.estado();
            UI.mensajeFallo(posicionArray);

            setTimeout(() => {
                UI.mensajes('Error... Empieza de nuevo!');
                setTimeout(() => {
                    UI.predeterminado();
                }, 2000);
            }, 1000);
            return;
        } else { UI.mensajeAcierto(posicionArray) }; //bien


        if (Simon.listadoUsuario.length === Simon.listadoJuegoDelirio.length) { //ganar
            setTimeout(() => {
                UI.mensajes('HAS GANADO!');
                setTimeout(() => {
                    UI.predeterminado();
                }, 2000);
            }, 1000);
        }
    }

}