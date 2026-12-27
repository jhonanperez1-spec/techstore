document.addEventListener('DOMContentLoaded', function() {
    const listaCarrito = document.getElementById('lista-carrito');
    const totalElement = document.getElementById('total');
    const procederCompraBtn = document.getElementById('proceder-compra');
    const formularioCompra = document.getElementById('formulario-compra');
    const formDatosEnvio = document.getElementById('form-datos-envio');
    const confirmacionCompra = document.getElementById('confirmacion-compra');
    const detallesCompra = document.getElementById('detalles-compra');

    let carrito = JSON.parse(localStorage.getItem('carrito')) || [];

    // Renderizar carrito
    function renderizarCarrito() {
        listaCarrito.innerHTML = '';
        let total = 0;

        carrito.forEach((producto, index) => {
            const productoElement = document.createElement('div');
            productoElement.className = 'producto';
            productoElement.innerHTML = `
                <img src="${producto.imagen}" alt="${producto.nombre}" />
                <div class="texto-producto">
                    <h3>${producto.nombre}</h3>
                    <p>Precio: $${producto.precio.toFixed(2)}</p>
                    <button class="btn eliminar-item" data-index="${index}">Eliminar</button>
                </div>
            `;
            listaCarrito.appendChild(productoElement);
            total += producto.precio;
        });

        totalElement.textContent = total.toFixed(2);

        // Agregar eventos a los botones de eliminar
        document.querySelectorAll('.eliminar-item').forEach(button => {
            button.addEventListener('click', function() {
                const index = this.getAttribute('data-index');
                carrito.splice(index, 1);
                localStorage.setItem('carrito', JSON.stringify(carrito));
                renderizarCarrito();
            });
        });
    }

    // Mostrar formulario de compra
    procederCompraBtn.addEventListener('click', function() {
        if (carrito.length === 0) {
            alert('El carrito está vacío');
            return;
        }
        document.getElementById('lista-carrito').style.display = 'none';
        document.getElementById('total-carrito').style.display = 'none';
        formularioCompra.style.display = 'block';
    });

    // Enviar formulario
    formDatosEnvio.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const nombre = document.getElementById('nombre-completo').value;
        const direccion = document.getElementById('direccion').value;
        const correo = document.getElementById('correo').value;
        const telefono = document.getElementById('telefono').value || 'No proporcionado';
        
        // Simular envío de correo
        enviarCorreoConfirmacion(nombre, direccion, correo, telefono);
        
        formularioCompra.style.display = 'none';
        confirmacionCompra.style.display = 'block';
        
        // Limpiar carrito después de la compra
        carrito = [];
        localStorage.setItem('carrito', JSON.stringify(carrito));
    });

    // Función para simular el envío de correo
    function enviarCorreoConfirmacion(nombre, direccion, correo, telefono) {
        const total = carrito.reduce((sum, producto) => sum + producto.precio, 0);
        const fechaEntrega = new Date();
        fechaEntrega.setDate(fechaEntrega.getDate() + 5); // 5 días después
        
        detallesCompra.innerHTML = `
            <div class="email-confirmacion">
                <h3>Resumen de tu compra</h3>
                <div class="detalles-productos">
                    ${carrito.map(producto => `
                        <div class="producto-email">
                            <p><strong>${producto.nombre}</strong> - $${producto.precio.toFixed(2)}</p>
                        </div>
                    `).join('')}
                </div>
                <div class="resumen-compra">
                    <p><strong>Precio total:</strong> $${total.toFixed(2)}</p>
                    <p><strong>Pedido se enviará a:</strong> ${direccion}</p>
                    <p><strong>Nombre a quien llega:</strong> ${nombre}</p>
                    <p><strong>Tiempo de llegada estimado:</strong> ${fechaEntrega.toLocaleDateString()}</p>
                </div>
                <div class="mensaje-agradecimiento">
                    <p>¡Gracias por tu compra en TechStore!</p>
                    <p>Tu pedido ha sido procesado y será enviado lo antes posible.</p>
                </div>
            </div>
        `;
    }

    renderizarCarrito();
});