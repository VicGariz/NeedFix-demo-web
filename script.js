// ==========================================
// 1. VARIABLES GLOBALES Y CONFIGURACIÓN
// ==========================================
let perfilSeleccionado = 'cliente'; 

const listaTecnicos = [
    { id: 1, nombre: "Juan Pérez", especialidad: "Plomero experto", tel: "528110000000" },
    { id: 2, nombre: "Ana Gómez", especialidad: "Electricista", tel: "528110000001" },
    { id: 3, nombre: "Marcos Díaz", especialidad: "Cerrajería", tel: "528110000002" }
];

// Configuración de Audios
const audioClic = new Audio('https://www.soundjay.com/buttons/sounds/button-16.mp3');
audioClic.volume = 0.5;

// ==========================================
// 2. SISTEMA DE LOGIN Y REGISTRO
// ==========================================
function selectProfile(perfil, elemento) {
    perfilSeleccionado = perfil;
    document.querySelectorAll('.pill').forEach(btn => btn.classList.remove('active'));
    elemento.classList.add('active');
}

function realizarLogin(event) {
    event.preventDefault();
    
    const email = document.getElementById('userEmail').value;
    const pass = document.getElementById('userPass').value;

    if (!email || !pass) {
        alert("Por favor completa los campos.");
        return;
    }

    // Efecto visual de carga en el botón
    const boton = event.target.querySelector('button');
    const textoOriginal = boton.innerHTML;
    boton.innerHTML = '<i class="fas fa-circle-notch fa-spin"></i> Validando...';
    boton.disabled = true;

    setTimeout(() => {
        // Redirección según perfil corregida
        if (perfilSeleccionado === 'admin') {
            window.location.href = 'panel-admin.html';
        } else if (perfilSeleccionado === 'tecnico') {
            window.location.href = 'panel-tecnico.html';
        } else if (perfilSeleccionado === 'cliente') {
            window.location.href = 'panel-cliente.html';
        } else {
            window.location.href = 'index.html';
        }
    }, 1000);
}

function registrarUsuario(event) {
    event.preventDefault();
    const nombre = document.getElementById('regNombre').value;
    alert(`¡Bienvenido ${nombre}! Tu cuenta ha sido creada con éxito.`);
    window.location.href = 'login.html';
}

// ==========================================
// 3. SERVICIOS Y SELECCIÓN
// ==========================================
function seleccionarServicio(nombre, elemento) {
    // Sonido y Vibración
    audioClic.currentTime = 0;
    audioClic.play().catch(e => console.log("Audio esperando interacción."));
    if ("vibrate" in navigator) navigator.vibrate(40);

    localStorage.setItem('servicioSeleccionado', nombre);

    if (window.location.pathname.includes('index.html') || window.location.pathname.endsWith('/')) {
        window.location.href = 'servicios.html';
        return;
    }

    // Feedback Visual
    document.querySelectorAll('.s-card').forEach(t => {
        t.classList.remove('seleccionada');
        t.style.transform = "scale(1)";
    });

    if (elemento) {
        elemento.classList.add('seleccionada');
        elemento.style.transform = "scale(1.05) translateY(-10px)";
    }

    const titulo = document.getElementById('servicio-titulo-dinamico');
    if (titulo) titulo.innerHTML = `Servicio de <span style="color: var(--azul-bright);">${nombre}</span>`;

    const areaAccion = document.getElementById('contenedor-accion-rapida');
    if (areaAccion) areaAccion.style.display = 'block';
}

function filtrarServicios() {
    const filtro = document.getElementById('buscadorServicios').value.toLowerCase();
    const tarjetas = document.querySelectorAll('.s-card');
    tarjetas.forEach(t => {
        const texto = t.innerText.toLowerCase();
        t.style.display = texto.includes(filtro) ? "block" : "none";
    });
}

function solicitarTecnicoYa() {
    // Aquí podrías poner un Loading antes de ir al rastreo
    window.location.href = 'rastreo.html';
}

// ==========================================
// 4. MAPA DE RASTREO
// ==========================================
function iniciarMapaRastreo() {
    const mapaElement = document.getElementById('map');
    if (!mapaElement) return;

    const casaCliente = [25.6714, -100.3095];
    const techInicio = [25.6650, -100.3150];

    const map = L.map('map').setView(casaCliente, 14);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png').addTo(map);

    const iconCasa = L.divIcon({ html: '<i class="fas fa-home" style="font-size: 24px; color: #002d5a;"></i>', className: 'custom-icon' });
    const iconTech = L.divIcon({ html: '<i class="fas fa-tools" style="font-size: 24px; color: #0056b3;"></i>', className: 'custom-icon' });

    L.marker(casaCliente, { icon: iconCasa }).addTo(map).bindPopup("Tu ubicación").openPopup();
    const marcadorTech = L.marker(techInicio, { icon: iconTech }).addTo(map);

    let lat = techInicio[0];
    let lng = techInicio[1];

    const intervalo = setInterval(() => {
        lat += 0.0001; 
        lng += 0.0001;
        marcadorTech.setLatLng([lat, lng]);
        if (lat >= casaCliente[0]) clearInterval(intervalo);
    }, 2000);
}

// ==========================================
// 5. UTILIDADES (EXCEL, FOOTER, CIERRE)
// ==========================================
function exportarReporteExcel() {
    const table = document.getElementById("tabla-a-exportar");
    if (!table) return alert("No hay datos.");
    const wb = XLSX.utils.table_to_book(table, { sheet: "Reporte" });
    XLSX.writeFile(wb, "Reporte_NeedFix.xlsx");
}

function showSection(sectionId) {
    document.querySelectorAll('.admin-section').forEach(s => s.style.display = 'none');
    document.getElementById('sec-' + sectionId).style.display = 'block';
    document.querySelectorAll('.admin-menu li').forEach(li => li.classList.remove('active'));
    event.currentTarget.classList.add('active');
}

function cargarFooter() {
    const footer = document.getElementById('dynamic-footer');
    if (!footer) return;

    footer.innerHTML = `
    <footer style="background: #002d5a; color: white; padding: 40px 0; margin-top: 50px; text-align: center;">
        <div class="container">
            <a href="index.html" style="text-decoration: none;">
                <img src="img/logo4.png" 
                     alt="NeedFix" 
                     style="height: 50px; width: auto; margin-bottom: 15px; display: inline-block;"
                     onerror="this.style.display='none'; this.after('NeedFix Monterrey')">
            </a>
            <p style="font-size: 0.9rem; opacity: 0.7;">&copy; 2026 NeedFix Monterrey. Soluciones Profesionales.</p>
        </div>
    </footer>`;
}

function cerrarSesion() {
    if (confirm("¿Cerrar sesión?")) {
        localStorage.clear();
        window.location.href = 'login.html';
    }
}

// ==========================================
// 6. INICIALIZACIÓN ÚNICA
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
    cargarFooter();
    if (window.location.pathname.includes('rastreo.html')) iniciarMapaRastreo();

    // Lógica para detectar selección previa desde Index
    const guardado = localStorage.getItem('servicioSeleccionado');
    if (guardado && window.location.pathname.includes('servicios.html')) {
        const tarjetas = document.querySelectorAll('.s-card');
        tarjetas.forEach(t => {
            if (t.querySelector('h3').innerText.trim() === guardado) {
                seleccionarServicio(guardado, t);
            }
        });
        localStorage.removeItem('servicioSeleccionado');
    }
});
// ==========================================
// 11. FUNCIONES ESPECÍFICAS DEL CLIENTE
// ==========================================
function nuevoPedido() {
    // 1. Efecto de sonido (opcional, reutilizando el que ya tenemos)
    if (typeof audioClic !== 'undefined') {
        audioClic.currentTime = 0;
        audioClic.play();
    }

    // 2. Limpiamos cualquier selección anterior en el almacenamiento local
    localStorage.removeItem('servicioSeleccionado');

    // 3. Pequeña demora para que el usuario sienta la transición
    const mainContainer = document.querySelector('main');
    if (mainContainer) {
        mainContainer.style.opacity = '0.5';
        mainContainer.style.transition = '0.3s';
    }

    setTimeout(() => {
        window.location.href = 'servicios.html';
    }, 300);
}
// Variable con datos más detallados para la "factura"
const historialDetallado = [
    { id: 101, servicio: 'Plomería', fecha: '02 Ene 2026', estado: 'Completado', costo: '$850.00', tecnico: 'Juan Pérez', detalle: 'Cambio de tubería en fregadero y sellado de fuga.' },
    { id: 102, servicio: 'Electricidad', fecha: '28 Dic 2025', estado: 'Cancelado', costo: '$0.00', tecnico: 'N/A', detalle: 'El cliente canceló antes de la llegada del técnico.' },
    { id: 103, servicio: 'Cerrajería', fecha: '15 Dic 2025', estado: 'Completado', costo: '$450.00', tecnico: 'Marcos Díaz', detalle: 'Apertura de puerta principal y duplicado de llaves.' }
];

function cargarPedidosRecientes() {
    const contenedor = document.getElementById('contenedor-pedidos');
    if (!contenedor) return;

    contenedor.innerHTML = historialDetallado.map((p, index) => `
        <div onclick="verDetalle(${index})" style="background: white; padding: 20px; border-radius: 15px; display: flex; align-items: center; justify-content: space-between; box-shadow: 0 4px 6px rgba(0,0,0,0.05); border-left: 5px solid ${p.estado === 'Completado' ? '#28a745' : '#dc3545'}; cursor: pointer; transition: 0.3s;" class="item-pedido">
            <div style="display: flex; align-items: center; gap: 15px;">
                <div style="width: 45px; height: 45px; background: #f0f4f8; border-radius: 10px; display: flex; align-items: center; justify-content: center; color: var(--azul-bright);">
                    <i class="fas fa-file-invoice-dollar"></i>
                </div>
                <div>
                    <h4 style="margin: 0; color: #333;">${p.servicio}</h4>
                    <small style="color: #888;">${p.fecha}</small>
                </div>
            </div>
            <span style="color: #666; font-weight: bold;">${p.costo}</span>
        </div>
    `).join('');
}

function verDetalle(index) {
    const p = historialDetallado[index];
    const modal = document.getElementById('modalDetalle');
    const contenido = document.getElementById('contenido-modal');

    contenido.innerHTML = `
        <div style="background: var(--azul-bright); width: 60px; height: 60px; border-radius: 50%; display: flex; align-items: center; justify-content: center; margin: 0 auto 20px; color: white; font-size: 1.5rem;">
            <i class="fas fa-receipt"></i>
        </div>
        <h2 style="color: var(--azul-dark); margin-bottom: 5px;">Detalle del Servicio</h2>
        <p style="color: #888; margin-bottom: 20px;">Orden #${p.id}</p>
        
        <div style="text-align: left; background: #f8f9fa; padding: 20px; border-radius: 15px; margin-bottom: 20px;">
            <p style="margin: 5px 0;"><strong>Servicio:</strong> ${p.servicio}</p>
            <p style="margin: 5px 0;"><strong>Técnico:</strong> ${p.tecnico}</p>
            <p style="margin: 5px 0;"><strong>Fecha:</strong> ${p.fecha}</p>
            <hr style="border: none; border-top: 1px dashed #ccc; margin: 10px 0;">
            <p style="margin: 5px 0; font-size: 0.9rem; color: #666;">${p.detalle}</p>
        </div>
        
        <div style="display: flex; justify-content: space-between; align-items: center; font-size: 1.2rem; font-weight: bold; color: var(--azul-dark);">
            <span>TOTAL:</span>
            <span>${p.costo}</span>
        </div>
        
        <button onclick="window.print()" style="margin-top: 25px; background: #eee; border: none; padding: 10px 20px; border-radius: 10px; cursor: pointer; width: 100%;">
            <i class="fas fa-print"></i> Imprimir Recibo
        </button>
    `;

    modal.style.display = 'flex';
}

function cerrarModal() {
    document.getElementById('modalDetalle').style.display = 'none';
}

// Actualiza tu inicialización para incluir esta función
document.addEventListener('DOMContentLoaded', () => {
    cargarFooter();
    cargarPedidosRecientes(); // <-- Nueva llamada
    // ... resto de tus funciones
});
// Esperamos a que el DOM esté listo
document.addEventListener('DOMContentLoaded', () => {
    
    // Seleccionamos todos los botones de preguntas
    const preguntas = document.querySelectorAll('.faq-question');

    preguntas.forEach(button => {
        button.addEventListener('click', () => {
            const item = button.parentElement; // El div .faq-item
            
            // 1. (Opcional) Cerrar los demás para que solo uno esté abierto
            document.querySelectorAll('.faq-item').forEach(otro => {
                if (otro !== item) {
                    otro.classList.remove('active');
                }
            });

            // 2. Toggle de la clase 'active' en el item clickeado
            item.classList.toggle('active');

            // 3. Efecto de sonido (opcional)
            if (typeof audioClic !== 'undefined') {
                audioClic.currentTime = 0;
                audioClic.play().catch(() => {});
            }
        });
    });
});
document.addEventListener('DOMContentLoaded', () => {
    const botones = document.querySelectorAll('.faq-question');

    botones.forEach(boton => {
        boton.onclick = function() {
            const padre = this.parentElement;
            
            // Cerrar los demás (opcional)
            document.querySelectorAll('.faq-item').forEach(item => {
                if (item !== padre) item.classList.remove('active');
            });

            // Abrir / Cerrar el actual
            padre.classList.toggle('active');
            
            // Sonido (reutilizando tu audioClic de script.js)
            if (typeof audioClic !== 'undefined') {
                audioClic.currentTime = 0;
                audioClic.play();
            }
        };
    });
});