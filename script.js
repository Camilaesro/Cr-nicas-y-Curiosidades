// Navegación suave al hacer clic en los enlaces
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Manejo del formulario
const form = document.getElementById('contributeForm');

if (form) {
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Validación de campos
        const nombre = document.getElementById('nombre').value.trim();
        const tema = document.getElementById('tema').value.trim();
        const descripcion = document.getElementById('descripcion').value.trim();
        
        if (!nombre || !tema || !descripcion) {
            alert('Por favor, completa todos los campos requeridos.');
            return;
        }
        
        // Validar que la descripción tenga al menos 5 líneas
        const lineas = descripcion.split('\n').filter(linea => linea.trim().length > 0);
        if (lineas.length < 5) {
            alert('La descripción debe tener al menos 5 líneas de contenido.');
            return;
        }
        
        // Aquí podrías enviar los datos a un servidor
        // Por ahora, solo mostramos un mensaje de confirmación
        const formData = {
            nombre: nombre,
            tema: tema,
            descripcion: descripcion,
            fuente: document.getElementById('fuente').value.trim()
        };
        
        console.log('Datos del formulario:', formData);
        
        // Mensaje de éxito
        alert('¡Gracias por tu aporte! Hemos recibido tu curiosidad. Te contactaremos pronto si es seleccionada para publicarse.');
        
        // Limpiar el formulario
        form.reset();
    });
}

// Efecto de aparición al hacer scroll (intersection observer)
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0) scale(1)';
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

// Observar las tarjetas con animación mejorada
document.addEventListener('DOMContentLoaded', function() {
    const cards = document.querySelectorAll('.card');
    cards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px) scale(0.95)';
        card.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
        card.style.animationDelay = `${index * 0.1}s`;
        
        observer.observe(card);
    });
    
    // Observar las imágenes dentro de las cards
    const cardImages = document.querySelectorAll('.card-image');
    cardImages.forEach((img, index) => {
        img.style.opacity = '0';
        img.style.transform = 'translateY(20px) scale(0.9)';
        img.style.transition = 'opacity 1s ease, transform 1s ease';
        
        // Cuando la card aparece, también aparece la imagen
        const card = img.closest('.card');
        if (card) {
            const imgObserver = new IntersectionObserver(function(entries) {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        setTimeout(() => {
                            img.style.opacity = '1';
                            img.style.transform = 'translateY(0) scale(1)';
                        }, 200);
                    }
                });
            }, observerOptions);
            imgObserver.observe(card);
        }
    });
});

// Efecto de parallax suave en el hero
window.addEventListener('scroll', function() {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    if (hero) {
        hero.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
});

// Cambiar estilo de la navbar al hacer scroll - efecto de recogerse
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', function() {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});


