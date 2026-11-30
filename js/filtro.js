// Seleccionamos los botones y los bloques
const botones = document.querySelectorAll(".filtro-btn");
const bloques = document.querySelectorAll(".historia-bloque");

// Recorremos los botones
botones.forEach(function(boton) {

    boton.addEventListener("click", function() {

        // Obtenemos la categoría del botón
        let filtro = boton.dataset.filtro; 
        
        //datased permite acceder a atributos personalizados que comienzan con data-
        //.filtro: indica que queremos obtener el valor del atributo data-filtro.

        // Recorremos los bloques de historia
        bloques.forEach(function(bloque) {

            if (filtro === "todos" || bloque.dataset.categoria === filtro) {
                bloque.style.display = "";
            } else {
                bloque.style.display = "none";
            }

        });

        // Cambiamos el botón activo
        botones.forEach(function(boton) {
            boton.classList.remove("activo");
        });

        boton.classList.add("activo");

    });

});