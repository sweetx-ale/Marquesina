(function() {
    // -------------------------------
    // MARQUESINA INFINITA: DUPLICADO DE CONTENIDO PARA LOOP PERFECTO
    // -------------------------------
    const track = document.getElementById('trackMarquesina');
    
    // Guardar todos los elementos hijos actuales (bloques de info + separadores)
    const elementosOriginales = [];
    for (let i = 0; i < track.children.length; i++) {
        elementosOriginales.push(track.children[i]);
    }
    
    // Clonar profundamente cada nodo y agregarlos al final para duplicar el ancho total
    // De esta forma la animación con translateX(-50%) será continua y sin saltos
    const fragmentoClon = document.createDocumentFragment();
    for (let i = 0; i < elementosOriginales.length; i++) {
        const clon = elementosOriginales[i].cloneNode(true);
        fragmentoClon.appendChild(clon);
    }
    track.appendChild(fragmentoClon);
    
    // Variables de control
    let animacionPausada = false;
    let duracionActual = 34;     // segundos, coincide con valor por defecto del slider (34s)
    const slider = document.getElementById('sliderVelocidad');
    const spanVel = document.getElementById('valorVelocidad');
    const btnPausa = document.getElementById('btnPausaReanudar');
    const btnReset = document.getElementById('btnResetVelocidad');
    
    // Función para cambiar la duración de la animación CSS
    function asignarDuracionAnimacion(segundos) {
        // Eliminar animación actual y forzar reflow para reiniciar con nueva duración
        track.style.animation = 'none';
        // Pequeño truco para reiniciar la animación limpiamente
        void track.offsetHeight;
        track.style.animation = `deslizarMarquesina ${segundos}s linear infinite`;
        // Si estaba pausada, reaplicamos la clase paused
        if (animacionPausada) {
            track.classList.add('paused');
        } else {
            track.classList.remove('paused');
        }
    }
    
    // Actualizar velocidad desde el slider
    function actualizarVelocidad(valor) {
        duracionActual = valor;
        spanVel.innerText = duracionActual + 's';
        asignarDuracionAnimacion(duracionActual);
    }
    
    // Evento del slider
    slider.addEventListener('input', (e) => {
        const val = parseInt(e.target.value, 10);
        actualizarVelocidad(val);
    });
    
    // Botón reset: velocidad por defecto 34s
    btnReset.addEventListener('click', () => {
        slider.value = '34';
        actualizarVelocidad(34);
    });
    
    // Play / Pause
    function togglePausa() {
        if (animacionPausada) {
            // Reanudar marquesina
            track.classList.remove('paused');
            btnPausa.innerHTML = '⏸️ Pausar';
            animacionPausada = false;
        } else {
            // Pausar animación
            track.classList.add('paused');
            btnPausa.innerHTML = '▶️ Reanudar';
            animacionPausada = true;
        }
    }
    
    btnPausa.addEventListener('click', togglePausa);
    
    // Inicializar animación con duración por defecto
    asignarDuracionAnimacion(duracionActual);
    // Aseguramos que no esté pausada al inicio
    track.classList.remove('paused');
    animacionPausada = false;
    btnPausa.innerHTML = '⏸️ Pausar';
    
    // -------------------------------
    // DETALLE INTERACTIVO: Mostrar un pequeño tooltip al hacer clic en cualquier bloque
    // para reforzar la experiencia (opcional y profesional)
    // -------------------------------
    function mostrarNotificacion(mensaje) {
        // Crear toast efímero
        const toast = document.createElement('div');
        toast.innerText = mensaje;
        toast.style.position = 'fixed';
        toast.style.bottom = '25px';
        toast.style.left = '50%';
        toast.style.transform = 'translateX(-50%)';
        toast.style.backgroundColor = '#0a142ee6';
        toast.style.backdropFilter = 'blur(12px)';
        toast.style.color = '#ffecb3';
        toast.style.padding = '10px 24px';
        toast.style.borderRadius = '60px';
        toast.style.fontSize = '0.85rem';
        toast.style.fontWeight = '500';
        toast.style.zIndex = '9999';
        toast.style.border = '1px solid #ffb347';
        toast.style.fontFamily = 'monospace';
        toast.style.boxShadow = '0 8px 20px black';
        toast.style.pointerEvents = 'none';
        document.body.appendChild(toast);
        setTimeout(() => {
            toast.style.opacity = '0';
            toast.style.transition = 'opacity 0.3s';
            setTimeout(() => toast.remove(), 350);
        }, 1700);
    }
    
    // Seleccionar todos los bloques de información (tanto los originales como los clonados)
    const todosLosBloques = document.querySelectorAll('.bloque-info');
    todosLosBloques.forEach(bloque => {
        bloque.addEventListener('click', (e) => {
            e.stopPropagation();
            // Extraer información principal del bloque para mostrarla
            let etiquetaTexto = '';
            let valorTexto = '';
            const etiquetaSpan = bloque.querySelector('.etiqueta');
            const valorDiv = bloque.querySelector('.valor-principal');
            if (etiquetaSpan) etiquetaTexto = etiquetaSpan.innerText;
            if (valorDiv) valorTexto = valorDiv.innerText;
            let mensajePersonal = '';
            if (etiquetaTexto.includes('NOMBRE')) {
                mensajePersonal = `👩‍💻 ${valorTexto} LÓPEZ PONCE · Estudiante creativa`;
            } else if (etiquetaTexto.includes('CAMPUS')) {
                mensajePersonal = `📍 Campus ${valorTexto} · Centro de innovación académica`;
            } else if (etiquetaTexto.includes('PROYECTO')) {
                mensajePersonal = `✨ Proyecto: ${valorTexto} · Desarrollo front-end dinámico`;
            } else if (etiquetaTexto.includes('TECNOLOGÍAS')) {
                mensajePersonal = `🛠️ ${valorTexto} · Estilos modernos y JS interactivo`;
            } else if (etiquetaTexto.includes('FECHA')) {
                mensajePersonal = `📅 ${valorTexto} · Marquesina en tiempo real`;
            } else {
                mensajePersonal = `🔍 ${etiquetaTexto} · ${valorTexto}`;
            }
            mostrarNotificacion(mensajePersonal);
        });
    });
    
    // También permitir que los separadores tengan un efecto visual
    const separadores = document.querySelectorAll('.separador-estrella');
    separadores.forEach(sep => {
        sep.addEventListener('click', (e) => {
            e.stopPropagation();
            mostrarNotificacion('✨ Marquesina con scroll infinito · Control de velocidad ✨');
        });
    });
    
    // Extra: Si el usuario quiere pausar con tecla espacio (pequeño bonus)
    window.addEventListener('keydown', (e) => {
        if (e.code === 'Space' && document.activeElement !== slider && document.activeElement !== btnPausa) {
            e.preventDefault();
            togglePausa();
            // Feedback sutil
            const estado = animacionPausada ? 'pausada' : 'en movimiento';
            mostrarNotificacion(`⏯️ Marquesina ${estado}`);
        }
    });
    
    // Información en consola
    console.log('✅ Marquesina con datos: ALEJANDRA ZARINA LOPEZ PONCE | CAMPUS TEXCOCO | PORTAFOLIO JS');
    console.log('Controles activos: pausa, velocidad ajustable, clic en bloques muestra detalles.');
})();