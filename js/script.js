// ── Partículas ─────────────────────────────────────────────────
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

tsParticles.load("tsparticles", {
    background: { color: { value: "#0a192f" } },
    particles: {
        number: { value: 40, density: { enable: true, area: 800 } },
        color: { value: ["#ffffff", "#38bdf8"] },
        shape: { type: "circle" },
        opacity: { value: 0.3, random: true },
        size: { value: 2, random: true },
        move: { enable: !prefersReducedMotion, speed: 0.6, direction: "none", random: false, straight: false, outModes: "out" },
        links: { enable: true, distance: 150, color: "#ccd6f6", opacity: 0.1, width: 1 }
    },
    interactivity: {
        events: { onHover: { enable: true, mode: "grab" } },
        modes: { grab: { distance: 140, links: { opacity: 0.5 } } }
    },
    detectRetina: true
});

// ── Traduções ──────────────────────────────────────────────────
// Cada elemento com data-i18n="chave" recebe o texto da chave.
// Use data-i18n-html para textos que contêm links (HTML).
const EXT = "target='_blank' rel='noopener noreferrer' class='text-accent hover:underline'";

const translations = {
    pt: {
        heroGreeting: "Olá, meu nome é",
        heroRole: "Web & Game Developer.",
        heroDesc: "Desenvolvo experiências digitais de alto impacto — de interfaces web modernas e responsivas a jogos interativos com Unity e C#.",
        btnProjects: "Ver Projetos",
        aboutTitle: "Sobre Mim",

        aboutText1: `Olá! Sou Igor Belo, desenvolvedor apaixonado por criar experiências digitais memoráveis. Atuo na interseção entre <a href='https://developer.mozilla.org/pt-BR/docs/Web/JavaScript' ${EXT}>JavaScript</a> / <a href='https://www.typescriptlang.org/' ${EXT}>TypeScript</a>, design cuidadoso com <a href='https://developer.mozilla.org/pt-BR/docs/Web/HTML' ${EXT}>HTML</a> &amp; <a href='https://developer.mozilla.org/pt-BR/docs/Web/CSS' ${EXT}>CSS</a>, e desenvolvimento de jogos com <a href='https://unity.com/' ${EXT}>Unity</a> e <a href='https://dotnet.microsoft.com/pt-br/' ${EXT}>C#</a>.`,
        aboutText2: `No desenvolvimento web, construo interfaces responsivas e performáticas — de landing pages institucionais a sistemas completos com <a href='https://nextjs.org/' ${EXT}>Next.js</a> e banco de dados. No universo dos jogos, aplico <a href='https://unity.com/' ${EXT}>Unity</a> para criar mecânicas interativas e experiências imersivas.`,
        aboutText3: "Meu foco é sempre entregar soluções com código limpo, visual moderno e uma experiência de usuário que impressiona.",

        projectsTitle: "Projetos",

        projAdrTitle: "ADR Soluções Imobiliárias",
        projAdrDesc: "Site de imóveis de alto padrão com busca, páginas de cada imóvel e painel administrativo próprio (login com 2FA, upload de fotos e gestão de contatos).",
        projV1Title: "Portfólio V1",
        projV1Desc: "Versão anterior do meu portfólio, focado em HTML e CSS responsivo.",
        projAfroTitle: "Studio Afro Alacoque",
        projAfroDesc: "Landing page institucional moderna, com efeitos 3D interativos e design totalmente responsivo.",
        projIgrejaTitle: "Igreja Batista Jesurum",
        projIgrejaDesc: "Site institucional com design moderno, responsivo e navegação fluida para a congregação.",
        projClinicaTitle: "Clínica Estética — Modelo",
        projClinicaDesc: "Modelo de site para clínica de estética com design premium, animações reveal e seções completas de serviços.",
        modalTitleClinica: "Clínica Estética — Modelo",

        labelCode: "Ver código",
        labelOnline: "Ver online",
        labelPreview: "Ver preview",
        labelNewTab: "Abrir em nova aba",
        labelClose: "Fechar",
        labelLang: "Mudar idioma para inglês"
    },
    en: {
        heroGreeting: "Hi, my name is",
        heroRole: "Web & Game Developer.",
        heroDesc: "I build high-impact digital experiences — from modern, responsive web interfaces to interactive games with Unity and C#.",
        btnProjects: "Check out my work",
        aboutTitle: "About Me",

        aboutText1: `Hello! I'm Igor Belo, a developer passionate about creating memorable digital experiences. I work at the intersection of <a href='https://developer.mozilla.org/en-US/docs/Web/JavaScript' ${EXT}>JavaScript</a> / <a href='https://www.typescriptlang.org/' ${EXT}>TypeScript</a>, thoughtful design with <a href='https://developer.mozilla.org/en-US/docs/Web/HTML' ${EXT}>HTML</a> &amp; <a href='https://developer.mozilla.org/en-US/docs/Web/CSS' ${EXT}>CSS</a>, and game development with <a href='https://unity.com/' ${EXT}>Unity</a> and <a href='https://dotnet.microsoft.com/' ${EXT}>C#</a>.`,
        aboutText2: `In web development, I build responsive and performant interfaces — from institutional landing pages to complete systems with <a href='https://nextjs.org/' ${EXT}>Next.js</a> and databases. In games, I use <a href='https://unity.com/' ${EXT}>Unity</a> to create interactive mechanics and immersive experiences.`,
        aboutText3: "My focus is always on delivering clean code, modern visuals and a user experience that impresses.",

        projectsTitle: "Projects",

        projAdrTitle: "ADR Soluções Imobiliárias",
        projAdrDesc: "High-end real estate website with property search, detail pages and a custom admin panel (2FA login, photo uploads and lead management).",
        projV1Title: "Portfolio V1",
        projV1Desc: "Previous version of my portfolio, focused on responsive HTML and CSS.",
        projAfroTitle: "Studio Afro Alacoque",
        projAfroDesc: "Modern institutional landing page with interactive 3D effects and fully responsive design.",
        projIgrejaTitle: "Igreja Batista Jesurum",
        projIgrejaDesc: "Institutional website with modern, responsive design and smooth navigation for the congregation.",
        projClinicaTitle: "Aesthetic Clinic — Template",
        projClinicaDesc: "Website template for an aesthetic clinic with premium design, reveal animations and complete service sections.",
        modalTitleClinica: "Aesthetic Clinic — Template",

        labelCode: "View code",
        labelOnline: "View live",
        labelPreview: "View preview",
        labelNewTab: "Open in new tab",
        labelClose: "Close",
        labelLang: "Switch language to Portuguese"
    }
};

const toggle = document.getElementById('language-toggle');

function applyLanguage(lang) {
    const t = translations[lang] || translations.pt;

    document.documentElement.lang = lang === 'en' ? 'en' : 'pt-BR';

    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.dataset.i18n;
        if (t[key] !== undefined) el.textContent = t[key];
    });
    document.querySelectorAll('[data-i18n-html]').forEach(el => {
        const key = el.dataset.i18nHtml;
        if (t[key] !== undefined) el.innerHTML = t[key];
    });
    // Rótulos acessíveis (aria-label + tooltip) dos botões de ícone
    document.querySelectorAll('[data-i18n-label]').forEach(el => {
        const key = el.dataset.i18nLabel;
        if (t[key] !== undefined) {
            el.setAttribute('aria-label', t[key]);
            el.setAttribute('title', t[key]);
        }
    });

    toggle.checked = lang === 'en';
    try { localStorage.setItem('lang', lang); } catch (e) { /* modo privado */ }
}

toggle.addEventListener('change', function () {
    applyLanguage(this.checked ? 'en' : 'pt');
});

// Idioma inicial: o último escolhido; senão, o idioma do navegador
(function initLanguage() {
    let saved = null;
    try { saved = localStorage.getItem('lang'); } catch (e) { /* ignore */ }
    const lang = saved || (navigator.language && navigator.language.toLowerCase().startsWith('pt') ? 'pt' : 'en');
    if (lang !== 'pt') applyLanguage(lang);
})();

// ── Modal Clínica ──────────────────────────────────────────────
const clinicaModal = document.getElementById('clinica-modal');
const clinicaIframe = clinicaModal.querySelector('iframe');
let lastFocused = null;

function openClinicaModal() {
    // Só carrega o iframe quando o modal é aberto pela primeira vez
    if (!clinicaIframe.getAttribute('src')) {
        clinicaIframe.setAttribute('src', clinicaIframe.dataset.src);
    }
    lastFocused = document.activeElement;
    clinicaModal.classList.add('active');
    clinicaModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    // Espera o modal ficar visível para poder receber o foco
    requestAnimationFrame(() => clinicaModal.querySelector('.clinica-modal-close').focus());
}

function closeClinicaModal(event) {
    // Clique no overlay: só fecha se clicou fora do conteúdo
    if (event && event.type === 'click' && event.target !== clinicaModal) return;
    clinicaModal.classList.remove('active');
    clinicaModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (lastFocused) lastFocused.focus();
}

document.getElementById('btn-open-clinica').addEventListener('click', openClinicaModal);
clinicaModal.addEventListener('click', closeClinicaModal);
clinicaModal.querySelector('.clinica-modal-close').addEventListener('click', () => closeClinicaModal());

document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && clinicaModal.classList.contains('active')) {
        closeClinicaModal();
    }
});

// ── Loading Screen ─────────────────────────────────────────────
window.addEventListener("load", () => {
    const loader = document.getElementById("loading-screen");
    const body = document.body;

    setTimeout(() => {
        loader.classList.add("loader-hidden");
        body.classList.remove("loading");
        body.classList.add("loaded");

        loader.addEventListener("transitionend", () => {
            loader.remove();
        });
    }, 500);
});
