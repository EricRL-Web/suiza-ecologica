/**
 * @file main.js
 * @description Lógica dinamica: slider, Menu desplegable, Persistencia de Idioma e Información dinamica.
 * @author Eric Rodríguez Lambis
 * @version 3.0
 */

"use strict";

// 1. BASE DE DATOS DE CONTENIDOS (en todos los idiomas)
const contenidos = {
    es: {
        titulo: "Suiza Ecológica",
        inicio: "Inicio",
        destinos: "Destinos",
        cultura: "Cultura Ambiental",
        subtitulo: "Turismo Sostenible en Suiza",
        misionTit: "Nuestra Misión",
        misionText: "Promover el turismo responsable y la conservación de los recursos naturales.",
        descAlpes: "Los Alpes Suizos: majestuosas montañas ideales para el senderismo sostenible.",
        descLagos: "Lagos Suizos: aguas cristalinas protegidas por leyes ambientales.",
        descSostenibilidad: "Suiza lidera el mundo en reciclaje y transporte ferroviario ecológico."
    },
    en: {
        titulo: "Ecological Switzerland",
        inicio: "Home",
        destinos: "Destinations",
        cultura: "Environmental Culture",
        subtitulo: "Sustainable Tourism in Switzerland",
        misionTit: "Our Mission",
        misionText: "Promote responsible tourism and the conservation of natural resources.",
        descAlpes: "The Swiss Alps: majestic mountains ideal for sustainable hiking.",
        descLagos: "Swiss Lakes: crystal clear waters protected by environmental laws.",
        descSostenibilidad: "Switzerland leads the world in recycling and eco-friendly rail transport."
    },
    de: {
        titulo: "Ökologische Schweiz",
        inicio: "Startseite",
        destinos: "Reiseziele",
        cultura: "Umweltkultur",
        subtitulo: "Nachhaltiger Tourismus in der Schweiz",
        misionTit: "Unsere Mission",
        misionText: "Förderung des verantwortungsbewussten Tourismus und des Schutzes der natürlichen Ressourcen.",
        descAlpes: "Die Schweizer Alpen: majestätische Berge, ideal für nachhaltiges Wandern.",
        descLagos: "Schweizer Seen: kristallklares Wasser, geschützt durch Umweltgesetze.",
        descSostenibilidad: "Die Schweiz ist weltweit führend in Recycling und umweltfreundlichem Schienenverkehr."
    }
};

// 2. FUNCION PRICNIPAL DE IDIOMA   
function aplicarIdioma(lang) {
    const info = contenidos[lang];
    if (!info) return;

    // Actualizar Títulos y Textos comunes si estan en la página
    const elements = {
        'titulo-principal': info.titulo,
        'subtitulo-bienvenida': info.subtitulo,
        'mision-titulo': info.misionTit,
        'mision-texto': info.misionText
    };

    for (let id in elements) {
        const el = document.getElementById(id);
        if (el) el.textContent = elements[id];
    }

    // Traducir enlaces del menú 
    document.querySelectorAll('.link-inicio').forEach(el => el.textContent = info.inicio);
    document.querySelectorAll('.link-destinos').forEach(el => el.textContent = info.destinos);
    document.querySelectorAll('.link-cultura').forEach(el => el.textContent = info.cultura);

    // Traducir textos informativos de imágenes 
    document.querySelectorAll('.text-info').forEach(el => {
        const key = el.getAttribute('data-key');
        if (info[key]) el.textContent = info[key];
    });

    // Guardar preferencia y actualizar atributo HTML
    localStorage.setItem('idiomaPreferido', lang);
    document.documentElement.lang = lang;
}


document.addEventListener('DOMContentLoaded', () => {
    
    // --- Lógica de Idioma ---
    const selector = document.getElementById('idioma-select');
    const idiomaInicial = localStorage.getItem('idiomaPreferido') || 'es';
    
    aplicarIdioma(idiomaInicial);
    if (selector) {
        selector.value = idiomaInicial;
        selector.addEventListener('change', (e) => aplicarIdioma(e.target.value));
    }

    // --- Slider de Imágenes (Solo si existe el elemento) ---
    const imagenes = ["images/suiza.jpg", "images/Alpes.jpg", "images/lago.jpg"];
    let slideIndex = 0;
    const imgSlider = document.getElementById('slider-img');

    if (imgSlider) {
        setInterval(() => {
            slideIndex = (slideIndex + 1) % imagenes.length;
            imgSlider.style.opacity = '0';
            setTimeout(() => {
                imgSlider.src = imagenes[slideIndex];
                imgSlider.style.opacity = '1';
            }, 500);
        }, 5000);
    }

    // --- Accesibilidad Menú ---
    const btnMenu = document.querySelector('.dropbtn');
    if (btnMenu) {
        btnMenu.addEventListener('mouseenter', () => {
            btnMenu.setAttribute('aria-expanded', 'true');
        });
        btnMenu.addEventListener('mouseleave', () => {
            btnMenu.setAttribute('aria-expanded', 'false');
        });
    }
});