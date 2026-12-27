document.addEventListener('DOMContentLoaded', function() {
    const darkModeToggle = document.getElementById('dark-mode-toggle');
    const darkModeIcon = document.getElementById('dark-mode-icon');
    
    // Comprobar preferencias del sistema
    const prefersDarkScheme = window.matchMedia('(prefers-color-scheme: dark)');
    
    const currentTheme = localStorage.getItem('theme');
    
    if (currentTheme === 'dark' || (!currentTheme && prefersDarkScheme.matches)) {
        document.body.classList.add('dark-mode');
        darkModeIcon.textContent = '☀︎'; 
    } else {
        darkModeIcon.textContent = '☾'; 
    }
    
    darkModeToggle.addEventListener('click', function() {
        document.body.classList.toggle('dark-mode');
        
        if (document.body.classList.contains('dark-mode')) {
            localStorage.setItem('theme', 'dark');
            darkModeIcon.textContent = '☀︎';
        } else {
            localStorage.setItem('theme', 'light');
            darkModeIcon.textContent = '☾';
        }
    });
    
    prefersDarkScheme.addEventListener('change', e => {
        const newPrefersDark = e.matches;
        if (!localStorage.getItem('theme')) {
            if (newPrefersDark) {
                document.body.classList.add('dark-mode');
                darkModeIcon.textContent = '☀︎';
            } else {
                document.body.classList.remove('dark-mode');
                darkModeIcon.textContent = '☾';
            }
        }
    
    function actualizarContadorCarrito() {
        const carrito = JSON.parse(localStorage.getItem('carrito')) || [];
        const carritoLink = document.querySelector('.carrito-link');
        if (carritoLink) {
            carritoLink.setAttribute('data-count', carrito.length);
        }
    }
    
    actualizarContadorCarrito();

    window.addEventListener('storage', function(e) {
        if (e.key === 'carrito') {
            actualizarContadorCarrito();
        }
        });
    });
});