document.addEventListener('DOMContentLoaded', function() {
    document.querySelectorAll('.agregar-carrito').forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            
            const nombre = this.getAttribute('data-nombre');
            const precio = parseFloat(this.getAttribute('data-precio'));
            const imagen = this.getAttribute('data-imagen');
            
            let carrito = JSON.parse(localStorage.getItem('carrito')) || [];
            
            carrito.push({
                nombre,
                precio,
                imagen
            });
            
            localStorage.setItem('carrito', JSON.stringify(carrito));
            
            // Actualizar contador
            actualizarContadorCarrito();
            
            // Disparar evento de storage para actualizar otras pestañas
            window.dispatchEvent(new Event('storage'));
            
            // Notificación visual
            const notificacion = document.createElement('div');
            notificacion.textContent = '¡Producto agregado al carrito!';
            notificacion.style.position = 'fixed';
            notificacion.style.bottom = '20px';
            notificacion.style.right = '20px';
            notificacion.style.padding = '10px 20px';
            notificacion.style.backgroundColor = '#4CAF50';
            notificacion.style.color = 'white';
            notificacion.style.borderRadius = '4px';
            notificacion.style.zIndex = '1000';
            notificacion.style.boxShadow = '0 2px 10px rgba(0,0,0,0.2)';
            notificacion.style.animation = 'fadeIn 0.5s, fadeOut 0.5s 2.5s';
            
            document.body.appendChild(notificacion);
            
            setTimeout(() => {
                document.body.removeChild(notificacion);
            }, 3000);
        });
    });
        function actualizarContadorCarrito() {
            const carrito = JSON.parse(localStorage.getItem('carrito')) || [];
            const contador = document.getElementById('contador-carrito');
            if (contador) {
                contador.textContent = carrito.length;
            }
        }

        // Inicializar contador
        actualizarContadorCarrito();
    });