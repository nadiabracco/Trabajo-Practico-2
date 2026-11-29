// GALERÍA INTERACTIVA DE LA DISCOGRAFÍA

document.addEventListener("DOMContentLoaded", function () { // Espera a que el HTML esté completamente cargado

    const galeria = GLightbox({ // Crea e inicializa la galería interactiva
        selector: ".glightbox", // Selecciona los elementos HTML que tienen la clase glightbox
        touchNavigation: true, // Permite navegar entre imágenes deslizando el dedo
        loop: true, // Permite volver a la primera imagen después de la última
        zoomable: true // Permite ampliar las imágenes
    });

});