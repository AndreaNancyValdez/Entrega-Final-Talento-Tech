
//Servicios 

const servicios = [
    
    {titulo: "Derecho Civil", descripcion: "Asesoramiento y representación en conflictos contractuales, daños y perjuicios, sucesiones y otras cuestiones civiles."},


    {titulo: "Derecho Laboral", descripcion: "Asistencia legal en despidos, indemnizaciones, conflictos laborales y reclamos por derechos del trabajador."},
    

    {titulo: "Derecho Penal", descripcion: "Defensa y asesoramiento legal en procesos penales, denuncias y distintas situaciones judiciales."},
    

    {titulo: "Derecho de Familia", descripcion: "Asesoramiento en divorcios, alimentos, cuidado personal y otros asuntos relacionados con el ámbito familiar."}
];

const contenedor = document.getElementById("contenedor-servicios");

servicios.forEach(servicio => {
    contenedor.innerHTML += `
        <div class="servicio-card">
            <h3>${servicio.titulo}</h3>
            <p>${servicio.descripcion}</p>
        </div>
    `;
});

//Ofrecimientos

const honorarios = [
    {id: 1, titulo: "Consulta Virtual", precioHora: 20000, descripcion: "Asesoramiento legal mediante videollamada, sin necesidad de trasladarse."},
    
    
    {id: 2, titulo: "Consulta Presencial", precioHora: 25000, descripcion: "Reunión personalizada en nuestro estudio jurídico."},
    
    
    {id: 3, titulo: "Revisión de Documentación", precioHora: 15000, descripcion: "Análisis y evaluación de documentos y contratos legales."},
    
    
    {id: 4, titulo: "Asesoramiento Especializado", precioHora: 30000, descripcion: "Atención personalizada según las características y complejidad del caso."}
];

const contenedorHonorarios = document.getElementById("contenedor-honorarios");


honorarios.forEach(honorario => {
    contenedorHonorarios.innerHTML += `
        <div class="servicio-card">
            <h3>${honorario.titulo}</h3>
            <h2>$${honorario.precioHora.toLocaleString("es-AR")} / hora</h2>
            <p>${honorario.descripcion}</p>

            <button class="agregarCarrito" data-id="${honorario.id}">
                Agregar al carrito
            </button>
        </div>
    `;
});


// AGREGAR AL CARRITO

const botonesCarrito = document.querySelectorAll(".agregarCarrito");

botonesCarrito.forEach(boton => {

    boton.addEventListener("click", () => {

        const id = Number(boton.dataset.id);

        let carrito = JSON.parse(localStorage.getItem("carritoDigiLey")) || [];

        const servicioSeleccionado = honorarios.find(servicio => servicio.id === id);

        const servicioExistente = carrito.find(servicio => servicio.id === id);

        if (servicioExistente) {

            alert("Este servicio ya está en el carrito.");

        } else {

            carrito.push({
                id: servicioSeleccionado.id,
                titulo: servicioSeleccionado.titulo,
                precioHora: servicioSeleccionado.precioHora,
                horas: 1
            });

            localStorage.setItem("carritoDigiLey", JSON.stringify(carrito));
        }
    });
});
