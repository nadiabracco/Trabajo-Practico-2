// GALERÍA INTERACTIVA DE LA DISCOGRAFÍA

document.addEventListener("DOMContentLoaded", function () { // document es el documento HTML
// Escucha cuando el documento este completamente cargado, se hace para que GLightbox busca sin erroreslos elementos que tienen la clase .glightbox

    const galeria = GLightbox({ // Crea e inicializa la galería interactiva
        selector: ".glightbox", //busca los que tengan clase glightbox para convertir a galeria
        touchNavigation: true, 
        loop: true, 
        zoomable: true 
    });

});