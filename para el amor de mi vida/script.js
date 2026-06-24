const espacio = document.getElementById('esspacio');
const numeroEstrellas = 200;
const mensajes = ["te amo", "te re amo", "sos mi todo", "mi princesa", "mi reina", "mi amor"];

// frases que diran algunas estrellas
function obtenermensajealeatorio() {
    return mensajes[Math.floor(Math.random() * mensajes.length)];
}

for (let i = 0; i < numeroEstrellas; i++) {
    const estrellas = document.createElement('div');
    estrella.classlist.add('estrella');
        

        // tamaño aleatorio para dar profundidads
        const size = Math.random() * 4 + 1;
         estrella.style.width = `${size}px`;
         estrella.style.height = `${size}px`;

         // posicion inicial en coordenadas polares para simular galaxia
         const angulo = Math.random() * Math.PI * 2;
         const radio = Math.random() * Math.min(window.innerWidth, window.innerHeight) / 2;

         // guardamos los datos para la animacion
         estrella.dataset.angulo = angulo;
         estrella.dataset.radio = radio;
         estrella.dataset.velocidad = (Math.random() * 0.002 + 0.001); // velocidad de giro

         // posicionamos la estrella
         estrella.style.left = `${window.innerWidth / 2 + Math.cos(angulo) * radio}px`;
         estrella.style.top = `${window.innerHeight / 2 + Math.sin(angulo) * radio}px`;

         // creamos el mensaje oculto
         const mensaje = document.createElement('div');
         mensaje.classList.add('mensaje-estrella');
         mensaje.innerText = obtenermensajealeatorio();
         estrella.appenchild(mensaje);

         espacio.appenchild(estrella);
}

         // funcion para animar el movimiento de la galaxia
         function movergalaxia() {
            const estrellas = document.querySelectorAll('.estrella');
            const centroX = window.innerWidth / 2;
            const centroY = window.innerHeight / 2;

            estrellas.forEach( estrellas=> {
                let angulo = parseFloat(estrella.dataset.angulo);
                const radio = parseFloat(estrellas.dataset.radio);
                const velocidad = parseFloat(estrellas.dataset.velocidad);

                // actualizamos el angulo para rotar
                angulo += velocidad;
                estrella.dataset.angulo = angulo;

                // calculamos la nueva posicion (efecto espiral)
                const x = centroX + Math.cos(angulo) * radio;
                const y = centroY + Math.sin(angulo) * radio;

                estrellas.style.left = `${x}px`;
                estrellas.style.top = `${y}px`;
            });

            requestAnimationFrame(movergalaxia);
        }

        movergalaxia();