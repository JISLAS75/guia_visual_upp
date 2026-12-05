// Lista de edificios y sus fotos
// Carpeta donde están guardadas todas las imágenes
const CARPETA_FOTOS = 'fotos/';

// Lista de edificios y sus fotos
const edificios = [
    {
        id: 'acceso-explanada-servicios',
        nombre: 'Acceso, Explanada y Servicios',
        descripcion: 'Entrada principal, parada de combis, explanada, cajeros ATM, estacionamientos y áreas exteriores.',
        fotos: [
            { archivo: 'entrada.jpeg', titulo: 'Entrada Principal' },
            { archivo: 'paracombis.jpeg', titulo: 'Parada de Combis' },
            { archivo: 'explanada.jpeg', titulo: 'Explanada' },
            { archivo: 'ZONADEcajerosatm.jpeg', titulo: 'Zona de Cajeros ATM' },
            { archivo: 'estacionaminetoprofes.jpeg', titulo: 'Estacionamiento de Profesores 1' },
            { archivo: 'estacionamientoprofes2.jpeg', titulo: 'Estacionamiento de Profesores 2' },
            { archivo: 'techobocho.jpeg', titulo: 'Techo Bocho' },
            { archivo: 'techadobocho1.jpeg', titulo: 'Techado Bocho 2' },
            { archivo: 'Jardineria.jpeg', titulo: 'Área de Jardinería' }
        ]
    },
    {
        id: 'rectoria-vinculacion-servicios',
        nombre: 'Rectoría, Vinculación y Servicios',
        descripcion: 'Oficinas de Rectoría, edificio de Vinculación, cafetería, Policopy, enfermería y CAE.',
        fotos: [
            { archivo: 'rectoria.jpeg', titulo: 'Rectoría' },
            { archivo: 'zona_logistica.jpeg', titulo: 'Edificio de logística y cubículos' },
            { archivo: 'administracion.jpeg', titulo: 'Edificio de administración' },
            { archivo: 'vinculacion.jpeg', titulo: 'Edificio de Vinculación' },
            { archivo: 'afueravinculacion.jpeg', titulo: 'Exterior de Vinculación' },
            { archivo: 'cafeteria.jpeg', titulo: 'Cafetería' },
            { archivo: 'policopy.jpeg', titulo: 'Policopy' },
            { archivo: 'polycopiyenfermeria.jpeg', titulo: 'Policopy y Enfermería' },
            { archivo: 'CAE.jpeg', titulo: 'CAE' }
        ]
    },
    {
        id: 'edificio-docencia-1',
        nombre: 'Edificio Docencia 1',
        descripcion: 'Fachada, pasillos de planta baja y planta alta, directorio de salones y tienda exterior.',
        fotos: [
            { archivo: 'docencia1afuera.jpeg', titulo: 'Exterior de Docencia 1' },
            { archivo: 'docencia1.jpeg', titulo: 'Fachada Docencia 1' },
            { archivo: 'docencia1adentro.jpeg', titulo: 'Interior Planta Baja' },
            { archivo: 'docencia1dentro.jpeg', titulo: 'Pasillo Interior' },
            { archivo: 'docenciaunoarriba.jpeg', titulo: 'Planta Alta' },
            { archivo: 'letrerodeplantaaltaybajadocencia1.jpeg', titulo: 'Directorio Planta Alta y Baja' },
            { archivo: 'tiendafueradocencia1.jpeg', titulo: 'Tienda afuera de Docencia 1' }
        ]
    },
    {
        id: 'biblioteca',
        nombre: 'Biblioteca',
        descripcion: 'Exterior, acceso interior y distintas vistas de las salas de lectura y consulta.',
        fotos: [
            { archivo: 'bibliotecaporfuera.jpeg', titulo: 'Biblioteca por fuera' },
            { archivo: 'bibliopordentro.jpeg', titulo: 'Biblioteca por dentro' },
            { archivo: 'biblio1.jpeg', titulo: 'Biblioteca - Vista 1' },
            { archivo: 'biblio2.jpeg', titulo: 'Biblioteca - Vista 2' },
            { archivo: 'biblio3.jpeg', titulo: 'Biblioteca - Vista 3' },
            { archivo: 'biblio4.jpeg', titulo: 'Biblioteca - Vista 4' },
            { archivo: 'biblio5.jpeg', titulo: 'Biblioteca - Vista 5' },
            { archivo: 'biblio6.jpeg', titulo: 'Biblioteca - Vista 6' }
        ]
    },
    {
        id: 'unidad-de-investigacion',
        nombre: 'Unidad de Investigación',
        descripcion: 'Vista exterior, accesos, escaleras y pasillos principales de la Unidad de Investigación.',
        fotos: [
            { archivo: 'unidadporfuera.jpeg', titulo: 'Unidad de Investigación por fuera' },
            { archivo: 'unidaddeinvestigacion.jpeg', titulo: 'Unidad de Investigación' },
            { archivo: 'escalerasunidad.jpeg', titulo: 'Escaleras' },
            { archivo: 'escaleras2unidad.jpeg', titulo: 'Escaleras 2' },
            { archivo: 'pasillounidad.jpeg', titulo: 'Pasillo 1' },
            { archivo: 'pasillodeunidad.jpeg', titulo: 'Pasillo 2' },
            { archivo: 'pasillo2unidad.jpeg', titulo: 'Pasillo 3' }
        ]
    },
    {
        id: 'el-refri',
        nombre: 'El Refri',
        descripcion: 'Camino de acceso, vistas generales, sótano, cubículos, Laboratorio de Anatomía y Psicología.',
        fotos: [
            { archivo: 'caminohaciarefri.jpeg', titulo: 'Camino hacia El Refri' },
            { archivo: 'refri1.jpeg', titulo: 'El Refri - Vista 1' },
            { archivo: 'refri3.jpeg', titulo: 'El Refri - Vista 2' },
            { archivo: 'refri7.jpeg', titulo: 'El Refri - Vista 3' },
            { archivo: 'refri8.jpeg', titulo: 'El Refri - Vista 4' },
            { archivo: 'refripordetras.jpeg', titulo: 'El Refri por detrás' },
            { archivo: 'refrisotano.jpeg', titulo: 'Zona de yoga' },
            { archivo: 'zotanobajoelrefi.jpeg', titulo: 'Sótano bajo El Refri' },
            { archivo: 'cubiculosdentroderefri.jpeg', titulo: 'Cubículos dentro de El Refri' },
            { archivo: 'labdeanatomiadentroderefri.jpeg', titulo: 'Laboratorio de Anatomía' },
            { archivo: 'psicologodentrodelrefri.jpeg', titulo: 'Psicología dentro de El Refri' }
        ]
    },
    {
        id: 'el-queso-fisioterapia',
        nombre: 'El Queso y Zona de Fisioterapia',
        descripcion: 'Edificio El Queso y recorridos por la Zona de Fisioterapia.',
        fotos: [
            { archivo: 'queso.jpeg', titulo: 'Edificio El Queso' },
            { archivo: 'quesofisio.jpeg', titulo: 'El Queso - Fisioterapia' },
            { archivo: 'zonadefisio.jpeg', titulo: 'Zona de Fisioterapia' },
            { archivo: 'zonadefisio1.jpeg', titulo: 'Zona de Fisioterapia 1' },
            { archivo: 'zonadefisio2.jpeg', titulo: 'Zona de Fisioterapia 2' }
        ]
    },
    {
        id: 'motores-2-3-mecanica',
        nombre: 'Motores 1, 2, 3 y Zona de Mecánica',
        descripcion: 'Motores 1, 2 y 3, tienda, Dirección de Mecánica, baños, salones, Metalmecánica y Robótica.',
        fotos: [
            { archivo: 'motores1.jpeg', titulo: 'Edificio Motores 1' },
            { archivo: 'motores1.2.jpeg', titulo: 'Motores 1 - Vista 2' },
            { archivo: 'entrada_laboratorios.jpeg', titulo: 'Entrada a Laboratorios y Talleres' },
            { archivo: 'motores2.jpeg', titulo: 'Motores 2' },
            { archivo: 'motores3.jpeg', titulo: 'Motores 3' },
            { archivo: 'pasillo.jpeg', titulo: 'Pasillo de Motores' },
            { archivo: 'tiendamotores.jpeg', titulo: 'Tienda de Motores' },
            { archivo: 'zonademecanica.jpeg', titulo: 'Zona de Mecánica' },
            { archivo: 'direecionmecanica.jpeg', titulo: 'Dirección de Mecánica' },
            { archivo: 'techobocho.jpeg', titulo: 'Techado Bocho' },
            { archivo: 'banosenfrentededireccionmecanica.jpeg', titulo: 'Baños frente a Dirección de Mecánica' },
            { archivo: 'salonesmecanica.jpeg', titulo: 'Salones de Mecánica' },
            { archivo: 'tallerdemetalmecanica.jpeg', titulo: 'Taller de Metalmecánica' },
            { archivo: 'tallerderobotica.jpeg', titulo: 'Taller de Robótica' }
        ]
    },
    {
        id: 'software-computo-cubiculos',
        nombre: 'Aulas de Software, Cómputo y Cubículos',
        descripcion: 'Aulas de Ingeniería en Software, laboratorios de cómputo y cubículos de profesores.',
        fotos: [
            { archivo: 'aulas de ing en software.jpeg', titulo: 'Aulas de Ing. en Software' },
            { archivo: 'laboratorioscomputo.jpeg', titulo: 'Laboratorios de Cómputo' },
            { archivo: 'cubiculosdeprofes.jpeg', titulo: 'Cubículos de Profesores' }
        ]
    },
    {
        id: 'equinoterapia-charreria-establos',
        nombre: 'Equinoterapia, Charrería y Establos',
        descripcion: 'Área de equinoterapia, lienzo de charrería y zona de establos.',
        fotos: [
            { archivo: 'equinoterapiaocharreria.jpeg', titulo: 'Equinoterapia / Charrería 1' },
            { archivo: 'equinoterapiaocharreria1.jpeg', titulo: 'Equinoterapia / Charrería 2' },
            { archivo: 'charreria.1.jpeg', titulo: 'Lienzo / Charrería' },
            { archivo: 'establos.jpeg', titulo: 'Establos 1' },
            { archivo: 'establos2.jpeg', titulo: 'Establos 2' },
            { archivo: 'establos3.jpeg', titulo: 'Establos 3' }
        ]
    },
    {
        id: 'caballos-upp',
        nombre: 'Caballos de la UPP',
        descripcion: 'Galería fotográfica de los caballos de la Universidad Politécnica de Pachuca.',
        fotos: [
            { archivo: 'caballo1.jpeg', titulo: 'Caballo 1' },
            { archivo: 'caballoalpiste.jpeg', titulo: 'Alpiste' },
            { archivo: 'caballoboton.jpeg', titulo: 'Botón' },
            { archivo: 'caballochimino.jpeg', titulo: 'Chimino' },
            { archivo: 'caballomonja.jpeg', titulo: 'Monja' },
            { archivo: 'caballopinto.jpeg', titulo: 'Pinto' },
            { archivo: 'caballorayo.jpeg', titulo: 'Rayo' },
            { archivo: 'caballoremigio.jpeg', titulo: 'Remigio' },
            { archivo: 'caballotuna.jpeg', titulo: 'Tuna' },
            { archivo: 'caballotuna1.jpeg', titulo: 'Tuna 2' },
            { archivo: 'caballovalentin.jpeg', titulo: 'Valentín' }
        ]
    },
    {
        id: 'otras-zonas',
        nombre: 'Otras Zonas',
        descripcion: 'Puntos adicionales del campus y fotografías pendientes por ubicar.',
        fotos: [
            { archivo: 'zonadefisio3.jpeg', titulo: 'El AJEDREZ' },
            { archivo: 'Entrada2.jpeg', titulo: 'Paso Hacia Biblioteca' },
            { archivo: 'chequeoprofes.jpeg', titulo: 'Zona de Chequeo de Profesores' },
            { archivo: 'camino_principal.jpeg', titulo: 'Camino Principal' },
            { archivo: 'CUReI.jpeg', titulo: 'CUReI' }
        ]
    }
];

// Imagen de respaldo si falta algún archivo .jpeg
function ponerImagenRespaldo(img, nombreArchivo, textoTitulo) {
    if (img.dataset.respaldo === 'si') return;
    img.dataset.respaldo = 'si';

    const limpiarTexto = (txt) => String(txt || '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');

    const tituloSeguro = limpiarTexto(textoTitulo || 'Foto UPP');

    const svg = `
        <svg xmlns="http://www.w3.org/2000/svg" width="800" height="500" viewBox="0 0 800 500">
            <defs>
                <linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stop-color="#4A148C"/>
                    <stop offset="100%" stop-color="#6A1B9A"/>
                </linearGradient>
            </defs>
            <rect width="800" height="500" fill="url(#g)"/>
            <rect x="26" y="26" width="748" height="448" rx="22" fill="none" stroke="#BA68C8" stroke-width="2.5" stroke-dasharray="10,8" opacity="0.7"/>
            <circle cx="400" cy="195" r="44" fill="#FFFFFF" opacity="0.14"/>
            <path d="M378 185h11l4-6h14l4 6h11a5 5 0 0 1 5 5v22a5 5 0 0 1-5 5h-44a5 5 0 0 1-5-5v-22a5 5 0 0 1 5-5zm22 25a10 10 0 1 0 0-20 10 10 0 0 0 0 20z" fill="#F3E5F5"/>
            <text x="400" y="285" text-anchor="middle" fill="#FFFFFF" font-family="system-ui, -apple-system, sans-serif" font-size="24" font-weight="700">${tituloSeguro}</text>
            <text x="400" y="330" text-anchor="middle" fill="#E1BEE7" font-family="system-ui, -apple-system, sans-serif" font-size="15">Imagen no encontrada en la carpeta fotos</text>
        </svg>
    `;
    img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg.trim());
}

// Genera las tarjetas principales
function cargarTarjetas() {
    const cuadricula = document.getElementById('cuadricula-edificios');
    cuadricula.innerHTML = '';

    edificios.forEach((edificio, indiceEdificio) => {
        const portada = edificio.fotos[0];
        const total = edificio.fotos.length;

        const tarjeta = document.createElement('article');
        tarjeta.className = 'tarjeta';
        tarjeta.setAttribute('tabindex', '0');
        tarjeta.setAttribute('role', 'button');
        tarjeta.setAttribute('aria-label', `Abrir galería de ${edificio.nombre}`);
        tarjeta.onclick = () => abrirVisor(indiceEdificio, 0);
        tarjeta.onkeydown = (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                abrirVisor(indiceEdificio, 0);
            }
        };

        const cajaImagen = document.createElement('div');
        cajaImagen.className = 'tarjeta-imagen';

        const img = document.createElement('img');
        img.src = CARPETA_FOTOS + portada.archivo;
        img.alt = edificio.nombre;
        img.loading = 'lazy';
        img.onerror = function() {
            ponerImagenRespaldo(this, portada.archivo, edificio.nombre);
        };

        const etiqueta = document.createElement('span');
        etiqueta.className = 'etiqueta-fotos';
        etiqueta.textContent = total === 1 ? '1 foto' : `${total} fotos`;

        cajaImagen.appendChild(img);
        cajaImagen.appendChild(etiqueta);

        const cuerpo = document.createElement('div');
        cuerpo.className = 'tarjeta-cuerpo';
        cuerpo.innerHTML = `
            <div>
                <h2 class="tarjeta-titulo">${edificio.nombre}</h2>
                <p class="tarjeta-descripcion">${edificio.descripcion}</p>
            </div>
            <button type="button" class="boton-ver">Ver galería</button>
        `;

        tarjeta.appendChild(cajaImagen);
        tarjeta.appendChild(cuerpo);
        cuadricula.appendChild(tarjeta);
    });
}

// Variables del visor
let edificioActual = 0;
let fotoActual = 0;
let nivelZoom = 1;
let posX = 0;
let posY = 0;
let arrastrando = false;
let inicioX = 0;
let inicioY = 0;

const visor = document.getElementById('visor-fotos');
const lienzo = document.getElementById('visor-lienzo');
const imagenGrande = document.getElementById('imagen-grande');
const avisoArrastre = document.getElementById('aviso-arrastre');

function abrirVisor(indiceEdificio, indiceFoto = 0) {
    edificioActual = indiceEdificio;
    fotoActual = indiceFoto;

    const edificio = edificios[edificioActual];
    document.getElementById('visor-edificio').textContent = edificio.nombre;

    cargarMiniaturas();
    mostrarFotoActual();

    visor.classList.add('abierto');
    document.body.style.overflow = 'hidden';
}

function cerrarVisor() {
    visor.classList.remove('abierto');
    document.body.style.overflow = '';
    reiniciarZoom();
}

function mostrarFotoActual() {
    const edificio = edificios[edificioActual];
    const foto = edificio.fotos[fotoActual];
    const total = edificio.fotos.length;

    document.getElementById('visor-contador').textContent = `${fotoActual + 1} / ${total}`;
    document.getElementById('nombre-foto').textContent = foto.titulo;

    imagenGrande.dataset.respaldo = 'no';
    imagenGrande.onerror = function() {
        ponerImagenRespaldo(this, foto.archivo, foto.titulo);
    };
    imagenGrande.src = CARPETA_FOTOS + foto.archivo;
    imagenGrande.alt = foto.titulo;

    const ocultarFlechas = total <= 1;
    document.getElementById('btn-anterior').classList.toggle('oculta', ocultarFlechas);
    document.getElementById('btn-siguiente').classList.toggle('oculta', ocultarFlechas);

    reiniciarZoom();
    marcarMiniaturaActiva();
}

function fotoAnterior() {
    const total = edificios[edificioActual].fotos.length;
    fotoActual = (fotoActual - 1 + total) % total;
    mostrarFotoActual();
}

function fotoSiguiente() {
    const total = edificios[edificioActual].fotos.length;
    fotoActual = (fotoActual + 1) % total;
    mostrarFotoActual();
}

function cargarMiniaturas() {
    const tira = document.getElementById('tira-miniaturas');
    tira.innerHTML = '';

    edificios[edificioActual].fotos.forEach((foto, indice) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'miniatura';
        btn.title = foto.titulo;
        btn.onclick = () => {
            fotoActual = indice;
            mostrarFotoActual();
        };

        const img = document.createElement('img');
        img.src = CARPETA_FOTOS + foto.archivo;
        img.alt = foto.titulo;
        img.loading = 'lazy';
        img.onerror = function() {
            ponerImagenRespaldo(this, foto.archivo, foto.titulo);
        };

        btn.appendChild(img);
        tira.appendChild(btn);
    });
}

function marcarMiniaturaActiva() {
    const miniaturas = document.querySelectorAll('#tira-miniaturas .miniatura');
    miniaturas.forEach((btn, indice) => {
        const esActiva = indice === fotoActual;
        btn.classList.toggle('activa', esActiva);
        if (esActiva) {
            btn.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
        }
    });
}

// Controles de zoom y arrastre
function cambiarZoom(cambio) {
    nivelZoom = Math.min(3, Math.max(1, +(nivelZoom + cambio).toFixed(2)));
    if (nivelZoom <= 1) {
        posX = 0;
        posY = 0;
        lienzo.classList.remove('con-zoom');
        avisoArrastre.classList.remove('visible');
    } else {
        lienzo.classList.add('con-zoom');
        avisoArrastre.classList.add('visible');
    }
    actualizarPosicion();
}

function reiniciarZoom() {
    nivelZoom = 1;
    posX = 0;
    posY = 0;
    lienzo.classList.remove('con-zoom', 'arrastrando');
    avisoArrastre.classList.remove('visible');
    actualizarPosicion();
}

function actualizarPosicion() {
    imagenGrande.style.transform = `translate(${posX}px, ${posY}px) scale(${nivelZoom})`;
    document.getElementById('etiqueta-zoom').textContent = `${Math.round(nivelZoom * 100)}%`;
}

// Arrastre con mouse
lienzo.addEventListener('mousedown', (e) => {
    if (nivelZoom <= 1) return;
    arrastrando = true;
    inicioX = e.clientX - posX;
    inicioY = e.clientY - posY;
    lienzo.classList.add('arrastrando');
});

window.addEventListener('mousemove', (e) => {
    if (!arrastrando) return;
    posX = e.clientX - inicioX;
    posY = e.clientY - inicioY;
    actualizarPosicion();
});

window.addEventListener('mouseup', () => {
    arrastrando = false;
    lienzo.classList.remove('arrastrando');
});

// Arrastre en pantalla táctil
lienzo.addEventListener('touchstart', (e) => {
    if (nivelZoom <= 1 || e.touches.length !== 1) return;
    arrastrando = true;
    inicioX = e.touches[0].clientX - posX;
    inicioY = e.touches[0].clientY - posY;
    lienzo.classList.add('arrastrando');
}, { passive: true });

lienzo.addEventListener('touchmove', (e) => {
    if (!arrastrando || e.touches.length !== 1) return;
    posX = e.touches[0].clientX - inicioX;
    posY = e.touches[0].clientY - inicioY;
    actualizarPosicion();
}, { passive: true });

lienzo.addEventListener('touchend', () => {
    arrastrando = false;
    lienzo.classList.remove('arrastrando');
});

// Atajos de teclado
document.addEventListener('keydown', (e) => {
    if (!visor.classList.contains('abierto')) return;
    if (e.key === 'Escape') cerrarVisor();
    if (e.key === 'ArrowRight') fotoSiguiente();
    if (e.key === 'ArrowLeft') fotoAnterior();
});

// Cargar todo al abrir la página
document.addEventListener('DOMContentLoaded', cargarTarjetas);