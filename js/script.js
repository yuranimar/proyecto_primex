/**
 * PRIMEX - Script Principal Unificado
 * Contiene: AOS, Navbar, Formulario, Equipo (3D) y Servicios (Infinito)
 */

document.addEventListener('DOMContentLoaded', () => {

    // 1. AOS - Animaciones al scroll
    if (typeof AOS !== 'undefined') {
        AOS.init({ duration: 900, once: true, offset: 60 });
    }

    // 2. NAVBAR - Sombra al scroll
    const navbar = document.querySelector('.navbar');
    if (navbar) {
        window.addEventListener('scroll', () => {
            navbar.classList.toggle('scrolled', window.scrollY > 40);
        }, { passive: true });
    }

    // 3. SLIDER DE CLIENTES (Marcas) - Pausa on Hover
    const sliderWrapper = document.querySelector('.slider-wrapper');
    const sliderTrack = document.querySelector('.slider-track');
    if (sliderWrapper && sliderTrack) {
        sliderWrapper.addEventListener('mouseenter', () => sliderTrack.style.animationPlayState = 'paused');
        sliderWrapper.addEventListener('mouseleave', () => sliderTrack.style.animationPlayState = 'running');
    }

    // 4. FORMULARIO DE CONTACTO - Formspree
    const formulario = document.querySelector('#form-primex');
    if (formulario) {
        formulario.addEventListener('submit', async (e) => {
            e.preventDefault();
            const btn = formulario.querySelector('button[type="submit"]');
            if (!btn) return;

            const originalText = btn.innerHTML;
            btn.innerHTML = 'Enviando… <i class="bi bi-hourglass-split ms-2"></i>';
            btn.disabled = true;

            try {
                const response = await fetch('https://formspree.io/f/mbdqjbye', {
                    method: 'POST',
                    body: new FormData(formulario),
                    headers: { Accept: 'application/json' },
                });

                if (response.ok) {
                    btn.style.setProperty('background-color', '#16a34a', 'important');
                    btn.innerHTML = '¡Enviado! <i class="bi bi-check-lg ms-2"></i>';
                    formulario.reset();
                } else { throw new Error(); }
            } catch (error) {
                btn.style.setProperty('background-color', '#dc2626', 'important');
                btn.innerHTML = 'Error <i class="bi bi-exclamation-triangle ms-2"></i>';
            } finally {
                setTimeout(() => {
                    btn.disabled = false;
                    btn.innerHTML = originalText;
                    btn.style.removeProperty('background-color');
                }, 4000);
            }
        });
    }

    // 5. CARRUSEL INFINITO (SERVICIOS) - ¡El que no pasaba!
    const servSlider = document.getElementById('sliderContainer');
    const servNext = document.getElementById('btnNext');
    const servPrev = document.getElementById('btnPrev');

    if (servSlider && servNext && servPrev) {
        // Clonación para loop infinito
        servSlider.innerHTML += servSlider.innerHTML;

        const getStep = () => {
            const card = servSlider.querySelector('.servicio-card');
            const gap = parseInt(window.getComputedStyle(servSlider).gap) || 25;
            return card.offsetWidth + gap;
        };

        let isMoving = false;

        servNext.onclick = () => {
            if (isMoving) return;
            isMoving = true;
            servSlider.style.scrollBehavior = 'smooth';
            servSlider.scrollLeft += getStep();

            setTimeout(() => {
                if (servSlider.scrollLeft >= servSlider.scrollWidth / 2) {
                    servSlider.style.scrollBehavior = 'auto';
                    servSlider.scrollLeft = 0;
                }
                isMoving = false;
            }, 500);
        };

        servPrev.onclick = () => {
            if (isMoving) return;
            isMoving = true;
            if (servSlider.scrollLeft <= 5) {
                servSlider.style.scrollBehavior = 'auto';
                servSlider.scrollLeft = servSlider.scrollWidth / 2;
            }
            setTimeout(() => {
                servSlider.style.scrollBehavior = 'smooth';
                servSlider.scrollLeft -= getStep();
                isMoving = false;
            }, 20);
        };
        
        // Loop táctil móvil
        servSlider.addEventListener('scroll', () => {
            if (isMoving) return;
            const half = servSlider.scrollWidth / 2;
            if (servSlider.scrollLeft >= half) {
                servSlider.style.scrollBehavior = 'auto';
                servSlider.scrollLeft = 0;
            } else if (servSlider.scrollLeft <= 0) {
                servSlider.style.scrollBehavior = 'auto';
                servSlider.scrollLeft = half;
            }
        });
    }

    // 6. CARRUSEL 3D (STACK EQUIPO)
    const cards3D = Array.from(document.querySelectorAll('.stack-card'));
    const nextBtn3D = document.getElementById('next-btn');
    const prevBtn3D = document.getElementById('prev-btn');

    if (cards3D.length > 0) {
        const updateStack = () => {
            cards3D.forEach((card, index) => {
                card.classList.remove('active', 'next', 'back', 'hidden');
                if (index === 0) card.classList.add('active');
                else if (index === 1) card.classList.add('next');
                else if (index === 2) card.classList.add('back');
                else card.classList.add('hidden');
            });
        };

        const nextSlide3D = () => {
            cards3D.push(cards3D.shift());
            updateStack();
        };

        const prevSlide3D = () => {
            cards3D.unshift(cards3D.pop());
            updateStack();
        };

        if (nextBtn3D) nextBtn3D.onclick = nextSlide3D;
        if (prevBtn3D) prevBtn3D.onclick = prevSlide3D;

        cards3D.forEach(card => {
            const bg = card.getAttribute('data-bg');
            if (bg) card.style.backgroundImage = `url('${bg}')`;
        });

        setInterval(nextSlide3D, 5000);
        updateStack();
    }
});

// 7. INTERSECTION OBSERVER - Para activar animaciones de rotación y visibilidad
document.addEventListener("DOMContentLoaded", function() {
    const observerOptions = {
        threshold: 0.2 // Se activa cuando vemos el 20% del libro
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Añade la clase active a la página y al contenedor
                entry.target.classList.add('active');
                
                // Si queremos que la animación solo ocurra una vez:
                // observer.unobserve(entry.target); 
            }
        });
    }, observerOptions);

    // Buscamos los elementos que deben animarse
    const animatables = document.querySelectorAll('.page-left, .book-wrapper, .reveal');
    animatables.forEach(el => observer.observe(el));
});