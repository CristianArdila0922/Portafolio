/* PACHOINSANO - CORE LOGIC V.1.0 
   Estructura: Sistema de interactividad y gestión de eventos
*/

document.addEventListener('DOMContentLoaded', () => {
    console.log("%c> SISTEMA INICIADO: Módulo de portafolio cargado.", "color: #0ea5e9; font-weight: bold;");

    // 1. Efecto de "System Boot" en la consola
    const bootSequence = ["Inicializando kernel...", "Conectando repositorios...", "Verificando integridad del DOM...", "Sistema listo."];
    bootSequence.forEach((step, index) => {
        setTimeout(() => console.log(`%c[${index + 1}/4] ${step}`, "color: #94a3b8;"), index * 800);
    });

    // 2. Filtro dinámico de proyectos (Basado en tu clase .project-card)
    const projectCards = document.querySelectorAll('.project-card');
    
    // Agregamos un efecto de entrada al hacer scroll
    const observerOptions = { threshold: 0.2 };
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = "1";
                entry.target.style.transform = "translateY(0)";
            }
        });
    }, observerOptions);

    projectCards.forEach(card => {
        card.style.opacity = "0";
        card.style.transform = "translateY(20px)";
        card.style.transition = "all 0.6s ease-out";
        observer.observe(card);
    });

    // 3. Uptime del Sistema (Contador de tiempo en el sitio)
    let seconds = 0;
    setInterval(() => {
        seconds++;
        // Puedes añadir un elemento en tu footer con ID 'uptime' para mostrar esto
        const uptimeElement = document.getElementById('uptime');
        if (uptimeElement) {
            uptimeElement.innerText = `Uptime del sistema: ${formatTime(seconds)}`;
        }
    }, 1000);
});

function formatTime(s) {
    const mins = Math.floor(s / 60);
    const secs = s % 60;
    return `${mins}m ${secs}s`;
}

/* ==========================================================================
   SCRIPT.JS - SISTEMA DE CONTROL Y DINAMISMO (PachoInsano)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    
    // 1. EFECTO DE UPTIME (Contador de tiempo activo)
    const uptimeElement = document.getElementById('uptime');
    let seconds = 0;
    let minutes = 0;

    setInterval(() => {
        seconds++;
        if (seconds === 60) {
            seconds = 0;
            minutes++;
        }
        uptimeElement.textContent = `Uptime: ${minutes}m ${seconds}s`;
    }, 1000);

    // 2. OBSERVADOR DE INTERSECCIÓN (Animación de entrada suave para tarjetas)
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = "1";
                entry.target.style.transform = "translateY(0)";
            }
        });
    }, observerOptions);

    const cards = document.querySelectorAll('.glass-panel');
    cards.forEach(card => {
        card.style.opacity = "0";
        card.style.transform = "translateY(30px)";
        card.style.transition = "all 0.6s ease-out";
        observer.observe(card);
    });

    // 3. EFECTO "GLITCH" O CAMBIO DE TÍTULO (Interactividad)
    const mainTitle = document.querySelector('h1');
    mainTitle.addEventListener('mouseover', () => {
        mainTitle.style.textShadow = "0 0 10px #0ea5e9";
    });
    mainTitle.addEventListener('mouseout', () => {
        mainTitle.style.textShadow = "none";
    });

    // 4. NAVEGACIÓN ACTIVA (Resaltar donde estás)
    const navLinks = document.querySelectorAll('.nav-link');
    window.addEventListener('scroll', () => {
        let current = "";
        const sections = document.querySelectorAll('section');
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            if (pageYOffset >= sectionTop - 60) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(a => {
            a.classList.remove('active');
            if (a.getAttribute('href').includes(current)) {
                a.classList.add('active');
            }
        });
    });

    // 5. EFECTO DE "TERMINAL" EN LAS TARJETAS (Opcional, al pasar el mouse)
    cards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.style.borderColor = "#0ea5e9";
        });
        card.addEventListener('mouseleave', () => {
            card.style.borderColor = "#1e293b";
        });
    });

    console.log("Sistema cargado y operativo. ¡Bienvenido al núcleo, parcero!");
});

/* ==========================================================================
   SCRIPT.JS - MONITOR DE SISTEMA EN TIEMPO REAL (PachoInsano)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Crear el Panel de Monitor (Fijo en la esquina superior)
    const monitor = document.createElement('div');
    monitor.id = 'system-monitor';
    monitor.style.cssText = `
        position: fixed; top: 10px; right: 10px; z-index: 1001;
        background: rgba(9, 14, 23, 0.8); border: 1px solid #1e293b;
        padding: 10px; font-family: 'Fira Code', monospace; font-size: 10px;
        color: #94a3b8; pointer-events: none; border-radius: 4px;
        backdrop-filter: blur(5px);
    `;
    document.body.appendChild(monitor);

    // 2. Función para generar datos "técnicos"
    function updateMonitor() {
        const ping = Math.floor(Math.random() * 20) + 10;
        const ram = (Math.random() * 40 + 20).toFixed(1);
        const cpu = (Math.random() * 15 + 5).toFixed(1);
        
        monitor.innerHTML = `
            <div style="color: #0ea5e9;">[SYSTEM_HEALTH]</div>
            <div>LATENCY: ${ping}ms</div>
            <div>MEMORY: ${ram}%</div>
            <div>CPU_LOAD: ${cpu}%</div>
            <div style="margin-top: 5px; color: #10b981;">STATUS: CONNECTED</div>
        `;
    }

    // Actualizar cada 2.5 segundos
    setInterval(updateMonitor, 2500);
    updateMonitor();

    // 3. Efecto de escaneo visual (Scanner Line)
    const scanner = document.createElement('div');
    scanner.style.cssText = `
        position: fixed; top: 0; left: 0; width: 100%; height: 2px;
        background: rgba(14, 165, 233, 0.2); z-index: 999;
        pointer-events: none; box-shadow: 0 0 10px #0ea5e9;
    `;
    document.body.appendChild(scanner);

    // Animación de la línea de escaneo
    let pos = 0;
    function animateScanner() {
        pos += 2;
        if (pos > window.innerHeight) pos = 0;
        scanner.style.top = pos + 'px';
        requestAnimationFrame(animateScanner);
    }
    animateScanner();

    // 4. Glitch de tarjetas (manteniendo el estilo técnico)
    setInterval(() => {
        const cards = document.querySelectorAll('.glass-panel');
        if(cards.length > 0) {
            const randomCard = cards[Math.floor(Math.random() * cards.length)];
            randomCard.style.border = "1px solid #fff";
            setTimeout(() => randomCard.style.border = "1px solid #1e293b", 200);
        }
    }, 5000);
});

/* ==========================================================================
   SCRIPT.JS - ACABADO DE ESTACIÓN DE TRABAJO (Audio + Textura)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Crear contexto de audio (Sintetizador minimalista)
    const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    let hasClicked = false;

    function playClick() {
        if (!hasClicked) return;
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = 'square';
        osc.frequency.setValueAtTime(800, audioCtx.currentTime);
        gain.gain.setValueAtTime(0.01, audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 0.05);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start();
        osc.stop(audioCtx.currentTime + 0.05);
    }

    document.addEventListener('click', () => hasClicked = true);
    document.querySelectorAll('.glass-panel, .nav-link').forEach(el => {
        el.addEventListener('mouseenter', playClick);
    });

    // 2. Efecto de Ruido (Noise Overlay)
    // Esto crea un lienzo con ruido estático encima de todo para dar textura
    const noiseCanvas = document.createElement('canvas');
    noiseCanvas.style.cssText = `
        position: fixed; top: 0; left: 0; width: 100%; height: 100%;
        pointer-events: none; z-index: 9998; opacity: 0.05;
    `;
    document.body.appendChild(noiseCanvas);
    
    const ctx = noiseCanvas.getContext('2d');
    function drawNoise() {
        const w = noiseCanvas.width = window.innerWidth;
        const h = noiseCanvas.height = window.innerHeight;
        const imgData = ctx.createImageData(w, h);
        for (let i = 0; i < imgData.data.length; i += 4) {
            const val = Math.random() * 255;
            imgData.data[i] = imgData.data[i+1] = imgData.data[i+2] = val;
            imgData.data[i+3] = 255;
        }
        ctx.putImageData(imgData, 0, 0);
        setTimeout(() => requestAnimationFrame(drawNoise), 100);
    }
    drawNoise();
});

/* ==========================================================================
   SCRIPT.JS - PANEL DE SEGURIDAD Y ACCESO (PachoInsano)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Bloqueo de menú contextual y despliegue de Panel de Acceso
    const contextMenu = document.createElement('div');
    contextMenu.style.cssText = `
        position: fixed; display: none; background: rgba(10, 15, 25, 0.95);
        border: 1px solid #0ea5e9; padding: 15px; color: #0ea5e9;
        font-family: 'Fira Code', monospace; z-index: 9999; border-radius: 5px;
    `;
    contextMenu.innerHTML = `
        <div style="font-weight: bold; margin-bottom: 5px;">[RESTRICTED_ACCESS]</div>
        <div style="font-size: 10px;">Identificación: PachoInsano_System</div>
        <div style="font-size: 10px;">Estado: Verificado (OK)</div>
        <button id="close-menu" style="margin-top:10px; background:#0ea5e9; border:none; cursor:pointer;">Cerrar</button>
    `;
    document.body.appendChild(contextMenu);

    document.addEventListener('contextmenu', (e) => {
        e.preventDefault();
        contextMenu.style.display = 'block';
        contextMenu.style.left = e.clientX + 'px';
        contextMenu.style.top = e.clientY + 'px';
    });

    document.getElementById('close-menu').addEventListener('click', () => {
        contextMenu.style.display = 'none';
    });

    // 2. Efecto de "Ghosting" en los textos (se ven como si estuvieran procesándose)
    const allText = document.querySelectorAll('p, h1, h2, span, a');
    allText.forEach(el => {
        el.style.transition = "text-shadow 0.3s ease";
        el.addEventListener('mouseover', () => {
            el.style.textShadow = "0 0 8px #0ea5e9";
        });
        el.addEventListener('mouseout', () => {
            el.style.textShadow = "none";
        });
    });

    console.info("%c[SYSTEM] Todos los módulos de seguridad cargados.", "color: #0ea5e9;");
});

/* ==========================================================================
   SCRIPT.JS - MONITOR DE LATENCIA REAL (PachoInsano)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Crear el Panel de Conexión en tiempo real
    const netMonitor = document.createElement('div');
    netMonitor.style.cssText = `
        position: fixed; bottom: 20px; left: 20px; z-index: 999;
        background: rgba(10, 15, 25, 0.9); border: 1px solid #0ea5e9;
        padding: 10px; font-family: 'Fira Code', monospace; font-size: 11px;
        color: #10b981; border-radius: 4px; pointer-events: none;
    `;
    document.body.appendChild(netMonitor);

    // 2. Función para medir el ping real
    async function checkPing() {
        const start = Date.now();
        try {
            // Hacemos un fetch a la misma página para medir el tiempo de respuesta
            await fetch(window.location.href, { mode: 'no-cors', cache: 'no-cache' });
            const end = Date.now();
            const latency = end - start;
            
            netMonitor.innerHTML = `
                <div>[NETWORK_STATUS]</div>
                <div>LATENCIA: ${latency}ms</div>
                <div>ESTADO: ${navigator.onLine ? "ONLINE" : "OFFLINE"}</div>
            `;
        } catch (e) {
            netMonitor.innerHTML = `<div>[NETWORK_STATUS]</div><div>ERROR: DISCONNECTED</div>`;
        }
    }

    // Actualizar ping cada 5 segundos
    setInterval(checkPing, 5000);
    checkPing();

    // 3. Efecto de "Focus Distractor" (Atenuación inteligente)
    // Si el usuario cambia de pestaña, el título cambia para llamarlo de vuelta
    document.addEventListener("visibilitychange", () => {
        if (document.hidden) {
            document.title = "⚠️ ¡Vuelve al sistema!";
        } else {
            document.title = "PachoInsano - Portafolio";
        }
    });
});

/* ==========================================================================
   SCRIPT.JS - SINCRONIZACIÓN DE NODOS Y DATA-FETCHING (PachoInsano)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Crear el overlay de "Sincronización"
    const syncOverlay = document.createElement('div');
    syncOverlay.style.cssText = `
        position: fixed; top:0; left:0; width:100%; height:100%;
        background: rgba(9, 14, 23, 0.95); display:none; justify-content:center;
        align-items:center; z-index:9999; flex-direction:column;
        color: #0ea5e9; font-family: 'Fira Code', monospace;
    `;
    
    // El círculo animado con CSS
    syncOverlay.innerHTML = `
        <div class="loader" style="width: 50px; height: 50px; border: 5px solid #1e293b; border-top: 5px solid #0ea5e9; border-radius: 50%; animation: spin 1s linear infinite;"></div>
        <p style="margin-top: 20px; letter-spacing: 2px;">SINCRONIZANDO NODOS...</p>
    `;
    document.body.appendChild(syncOverlay);

    // Añadir el keyframe del spinner al documento
    const style = document.createElement('style');
    style.innerHTML = `@keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }`;
    document.head.appendChild(style);

    // 2. Aplicar a todos los links externos
    document.querySelectorAll('a[target="_blank"]').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            syncOverlay.style.display = 'flex';
            
            // Simulamos la latencia de red para la "sincronización"
            setTimeout(() => {
                syncOverlay.style.display = 'none';
                window.open(link.href, '_blank');
            }, 1500);
        });
    });

    console.info("%c[SYSTEM] Protocolo de sincronización de nodos activo.", "color: #0ea5e9;");
});

/* ==========================================================================
   SCRIPT.JS - FLUJO DE PARTÍCULAS (PachoInsano_OS)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Crear el canvas de fondo
    const canvas = document.createElement('canvas');
    canvas.style.cssText = "position: fixed; top:0; left:0; z-index: -1; pointer-events: none;";
    document.body.appendChild(canvas);
    const ctx = canvas.getContext('2d');

    let particles = [];
    function resize() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    window.addEventListener('resize', resize);
    resize();

    // 2. Generar partículas de datos
    for (let i = 0; i < 50; i++) {
        particles.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            size: Math.random() * 2 + 1,
            speed: Math.random() * 0.5 + 0.1
        });
    }

    // 3. Bucle de animación (El "Flujo de Datos")
    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.fillStyle = "#0ea5e9";
        
        particles.forEach(p => {
            p.y -= p.speed;
            if (p.y < 0) p.y = canvas.height;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            ctx.fill();
        });
        requestAnimationFrame(animate);
    }
    animate();

    console.info("%c[SYSTEM] Flujo de partículas iniciado.", "color: #10b981;");
});