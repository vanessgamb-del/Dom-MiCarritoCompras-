// Selección de elementos
const botonesAgregar = document.querySelectorAll('.btn-agregar');
const listaCarrito = document.querySelector('#lista-carrito');
const totalDisplay = document.querySelector('#total');
const badge = document.querySelector('#badge');
const btnVaciar = document.querySelector('#btn-vaciar');

// Variables globales
let cantidadItems = 0;
let totalAcumulado = 0;

// Evento para botones de agregar
botonesAgregar.forEach(boton => {
    boton.addEventListener('click', () => {
        const nombre = boton.dataset.nombre;
        const precio = parseInt(boton.dataset.precio);
        
        agregarAlCarrito(nombre, precio);
    });
});

function agregarAlCarrito(nombre, precio) {
    // 1. Crear el elemento li
    const li = document.createElement('li');
    li.classList.add('item-carrito');
    
    // 2. Definir contenido con botón eliminar (clase btn-eliminar)
    li.innerHTML = `
        <span>${nombre} - $${precio}</span>
        <button class="btn-eliminar">Eliminar</button>
    `;

    // 3. Agregar al DOM
    listaCarrito.appendChild(li);

    // 4. Actualizar contadores
    cantidadItems++;
    totalAcumulado += precio;
    
    updateBadge();
    updateTotal();

    // 5. Configurar botón eliminar del nuevo li
    const btnEliminar = li.querySelector('.btn-eliminar');
    btnEliminar.addEventListener('click', () => {
        eliminarItem(li, precio);
    });
}

function eliminarItem(li, precio) {
    li.remove();
    cantidadItems--;
    totalAcumulado -= precio;
    
    updateBadge();
    updateTotal();
}

function updateBadge() {
    badge.textContent = cantidadItems;
}

function updateTotal() {
    totalDisplay.textContent = totalAcumulado;
}

// Lógica para vaciar el carrito
btnVaciar.addEventListener('click', () => {
    listaCarrito.innerHTML = '';
    cantidadItems = 0;
    totalAcumulado = 0;
    updateBadge();
    updateTotal();
});