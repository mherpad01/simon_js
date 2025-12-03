import { UI } from "./UI.js";
import { Simon } from "./Simon.js";


//OBJETO DE CONFIGURACION QUE CREO QUE DEBERIAMOS CAMBIAR A OTRA CLASE
UI.init([
    {
        id: 'rojo',
        colorOn: 'red',
        colorOff: 'pink'
    },
    {
        id: 'azul',
        colorOn: 'blue',
        colorOff: 'lightblue'
    },
    {
        id: 'verde',
        colorOn: 'green',
        colorOff: 'lightgreen'
    },
    {
        id: 'amarillo',
        colorOn: 'yellow',
        colorOff: 'lightyellow'
    }
]);

//PRUEBAS PARA EL JUEGO
/*
Simon.adivinar([3, 1]);
*/

