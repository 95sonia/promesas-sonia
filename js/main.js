//seleccionar elemento del DOM que quiero modificar:

const infoUsuario = document.querySelector(".infoUser");

//creo un objeto con datos para pintarlos en el DOM
let objetoDatos = { nombre: "Sonia", email: "thebridge56@gmail.com" };

//Poner a la escucha al botón

document.addEventListener('click', (ev) => {
    if (ev.target.matches("button ,estiloBotones")) {
        //console.log(ev.target);
        //console.log("funciona al pinchar el boton!!!!");
        //tengo que llamar a las funciones poniendole .then y .catch a cada una o se puede crear una funcion resolver promesa que englobe a las 2
        resolverPromesa();
    }
});

/**
 * Funcion para acceder a la API y DEVUELVE una promesa
 * @returns {promesa}
 */
function accederDatos() {
    let promesa = new Promise((resolve, reject) => {
        if (true == false) {
            resolve(objetoDatos);
        } else {
            reject("No hay datos disponibles");
        }
    });
    return promesa; // siempre retorna la promesa!!!
}

//console.log(accederDatos())

/**
 * Función que resuelve la promesa obtenida de accederDatos. 
 * (usando .then y .catch ---> pero Esto se podia meter directamente dentro del evento sin crear esta funcion)
 * Si promesa se cumple, llama a pintarDatos después de 2 segundos.
 * Si promesa se rechaza, llama a pintarError.
 */
const resolverPromesa = () => {
    accederDatos()
        .then((respuesta) => {  //ejecuta el resolve, quiero que acceda a los datos y los pinte
            setTimeout(() => {
                pintarDatos(respuesta);
            }, 2000);
        })

        .catch((error) => {  // ejecuta el reject, no hay datos en la API
            pintarError();
        })
}

/**
 * Funcion que pinta los datos del usuario en el DOM
 * Limpia el contenedor donde se escriben los datos antes de que aparezcan para que no se repitan uno debajo de otro
 * crea un párrafo para email y otro para nombre
 */
const pintarDatos = () => {
    infoUsuario.innerHTML = "";
    const nombre = document.createElement('P');
    nombre.textContent = `Nombre: ${objetoDatos.nombre} `;
    nombre.classList.add('estiloTexto');
    const email = document.createElement('P');
    email.textContent = `Email: ${objetoDatos.email}`;
    email.classList.add('estiloTexto');
    infoUsuario.append(nombre, email);
}

/**
 * Funcion para pintar el mensaje de error en el DOM cuando no hay datos en la API
 * Limpia el contenedor antes de que añadir el mensaje para no duplicar
 * crea un párrafo
 */

const pintarError = () => {
    infoUsuario.innerHTML = "";
    const textoError = document.createElement('P');
    textoError.textContent = 'No hay datos disponibles';
    textoError.classList.add('estiloTexto');
    infoUsuario.append(textoError);
}


