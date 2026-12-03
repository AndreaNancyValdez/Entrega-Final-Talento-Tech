

document.addEventListener("DOMContentLoaded", () => {
    cargarCarrito();
});

// 1. Cargar y mostrar los servicios del carrito

function cargarCarrito() {

    const carrito = JSON.parse(localStorage.getItem("carritoDigiLey")) || [];
    const tabla = document.querySelector("#tabla_carrito");

    let subtotal = 0;

    if (carrito.length === 0) {

        tabla.innerHTML = `
            <tr>
                <td colspan="5" style="text-align: center; padding: 20px;">
                    Tu carrito está vacío.
                    <a href="servicios.html">Agregar servicios</a>
                </td>
            </tr>
        `;

    } else {

        tabla.innerHTML = "";

        carrito.forEach(servicio => {
            tabla.innerHTML += crearFilaServicio(servicio);
            subtotal += servicio.precioHora * servicio.horas;
        });

    }

    actualizarTotal(subtotal);
}


// 2. Crear una fila para cada servicio

function crearFilaServicio(servicio) {

    const subtotalServicio = servicio.precioHora * servicio.horas;

    return `
        <tr>
            <td>
                <button class="eliminar-servicio" data-id="${servicio.id}">
                    <i class="fas fa-times-circle"></i>
                </button>
            </td>

            <td>${servicio.titulo}</td>

            <td>$${servicio.precioHora.toLocaleString("es-AR")}</td>

            <td>
                <input
                    type="number"
                    value="${servicio.horas}"
                    min="1"
                    class="horas-servicio"
                    data-id="${servicio.id}"
                >
            </td>

            <td>$${subtotalServicio.toLocaleString("es-AR")}</td>
        </tr>
    `;
}


// 3. Actualizar los importes

function actualizarTotal(subtotal) {

    const total = subtotal.toLocaleString("es-AR");

    document.querySelector("#subtotal-carrito").textContent = `$${total}`;

    document.querySelector("#total-carrito").textContent = `$${total}`;
}


// 4. Modificar la cantidad de horas

document.querySelector("#tabla_carrito").addEventListener("change", (evento) => {

    if (evento.target.classList.contains("horas-servicio")) {

        const id = Number(evento.target.dataset.id);
        const horas = Number(evento.target.value);

        if (!Number.isInteger(horas) || horas < 1) {
            cargarCarrito();
            return;
        }

        let carrito = JSON.parse(localStorage.getItem("carritoDigiLey")) || [];

        const servicio = carrito.find(servicio => servicio.id === id);

        servicio.horas = horas;

        localStorage.setItem("carritoDigiLey", JSON.stringify(carrito));

        cargarCarrito();
    }

});


// 5. Eliminar servicios del carrito

document.querySelector("#tabla_carrito").addEventListener("click", (evento) => {

    if (evento.target.closest(".eliminar-servicio")) {

        const boton = evento.target.closest(".eliminar-servicio");
        const id = Number(boton.dataset.id);

        let carrito = JSON.parse(localStorage.getItem("carritoDigiLey")) || [];

        carrito = carrito.filter(servicio => servicio.id !== id);

        localStorage.setItem("carritoDigiLey", JSON.stringify(carrito));

        cargarCarrito();
    }

});