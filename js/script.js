tsParticles.load("tsparticles", {
    background: { color: { value: "#0a192f" } }, 
    particles: {
        number: { value: 40, density: { enable: true, area: 800 } },
        color: { value: ["#ffffff", "#38bdf8"] }, 
        shape: { type: "circle" },
        opacity: { value: 0.3, random: true },
        size: { value: 2, random: true },
        move: { enable: true, speed: 0.6, direction: "none", random: false, straight: false, outModes: "out" },
        links: { enable: true, distance: 150, color: "#ccd6f6", opacity: 0.1, width: 1 }
    },
    interactivity: {
        events: { onHover: { enable: true, mode: "grab" } },
        modes: { grab: { distance: 140, links: { opacity: 0.5 } } }
    },
    detectRetina: true
});

const translations = {
    pt: {
        heroGreeting: "Olá, meu nome é",
        heroRole: "Web & Game Developer.",
        heroDesc: "Desenvolvo experiências digitais de alto impacto — de interfaces web modernas e responsivas a jogos interativos com Unity e C#.",
        btnProjects: "Ver Projetos",
        aboutTitle: "Sobre Mim",
        
        aboutText1: "Olá! Sou Igor Belo, desenvolvedor apaixonado por criar experiências digitais memoráveis. Atuo na interseção entre <a href='https://developer.mozilla.org/pt-BR/docs/Web/JavaScript' target='_blank' class='text-accent hover:underline'>JavaScript</a> / <a href='https://www.typescriptlang.org/' target='_blank' class='text-accent hover:underline'>TypeScript</a>, design cuidadoso com <a href='https://developer.mozilla.org/pt-BR/docs/Web/HTML' target='_blank' class='text-accent hover:underline'>HTML</a> &amp; <a href='https://developer.mozilla.org/pt-BR/docs/Web/CSS' target='_blank' class='text-accent hover:underline'>CSS</a>, e desenvolvimento de jogos com <a href='https://unity.com/' target='_blank' class='text-accent hover:underline'>Unity</a> e <a href='https://dotnet.microsoft.com/pt-br/' target='_blank' class='text-accent hover:underline'>C#</a>.",
        aboutText2: "No desenvolvimento web, construo interfaces responsivas e performáticas — de landing pages institucionais a sistemas completos. No universo dos jogos, aplico <a href='https://unity.com/' target='_blank' class='text-accent hover:underline'>Unity</a> para criar mecânicas interativas e experiências imersivas.",
        aboutText3: "Meu foco é sempre entregar soluções com código limpo, visual moderno e experiência de usuário que impressiona.",
        
        projectsTitle: "Projetos",
        
        proj1Title: "Portfólio V1",
        proj1Desc: "Versão anterior do meu portfólio, focado em HTML e CSS responsivo.",
        proj2Title: "Studio Afro Alacoque",
        proj2Desc: "Landing Page institucional moderna desenvolvida com efeitos 3D interativos e design totalmente responsivo.",
        proj3Title: "Igreja Batista Jesurum",
        proj3Desc: "Site institucional com design moderno, responsivo e navegação fluida para a congregação.",
        proj4Title: "Clínica Estética — Modelo",
        proj4Desc: "Modelo de site para clínica de estética com design premium, animações reveal e seções completas de serviços.",
        modalTitleClinica: "Clínica Estética — Modelo"
    },
    en: {
        heroGreeting: "Hi, my name is",
        heroRole: "Web & Game Developer.",
        heroDesc: "I build high-impact digital experiences — from modern, responsive web interfaces to interactive games with Unity and C#.",
        btnProjects: "Check out my work",
        aboutTitle: "About Me",
        
        aboutText1: "Hello! I'm Igor Belo, a developer passionate about creating memorable digital experiences. I work at the intersection of <a href='https://developer.mozilla.org/en-US/docs/Web/JavaScript' target='_blank' class='text-accent hover:underline'>JavaScript</a> / <a href='https://www.typescriptlang.org/' target='_blank' class='text-accent hover:underline'>TypeScript</a>, thoughtful design with <a href='https://developer.mozilla.org/en-US/docs/Web/HTML' target='_blank' class='text-accent hover:underline'>HTML</a> &amp; <a href='https://developer.mozilla.org/en-US/docs/Web/CSS' target='_blank' class='text-accent hover:underline'>CSS</a>, and game development with <a href='https://unity.com/' target='_blank' class='text-accent hover:underline'>Unity</a> and <a href='https://dotnet.microsoft.com/' target='_blank' class='text-accent hover:underline'>C#</a>.",
        aboutText2: "In web development, I build responsive and performant interfaces — from institutional landing pages to complete systems. In games, I apply <a href='https://unity.com/' target='_blank' class='text-accent hover:underline'>Unity</a> to create interactive mechanics and immersive experiences.",
        aboutText3: "My focus is always on delivering clean code, modern visuals, and a user experience that impresses.",
        
        projectsTitle: "Projects",
        
        proj1Title: "Portfolio V1",
        proj1Desc: "Previous version of my portfolio, focused on responsive HTML and CSS.",
        proj2Title: "Studio Afro Alacoque",
        proj2Desc: "Modern institutional Landing Page developed with interactive 3D effects and fully responsive design.",
        proj3Title: "Igreja Batista Jesurum",
        proj3Desc: "Institutional website with modern design, responsiveness, and smooth navigation for the congregation.",
        proj4Title: "Aesthetic Clinic — Template",
        proj4Desc: "Website template for an aesthetic clinic with premium design, reveal animations and complete service sections.",
        modalTitleClinica: "Aesthetic Clinic — Template"
    }
};

const toggle = document.getElementById('language-toggle');

toggle.addEventListener('change', function() {
    const lang = this.checked ? 'en' : 'pt';
    const t = translations[lang];

    document.getElementById('hero-greeting').textContent = t.heroGreeting;
    document.getElementById('hero-role').textContent = t.heroRole;
    document.getElementById('hero-desc').textContent = t.heroDesc;
    document.getElementById('btn-projects').textContent = t.btnProjects;
    document.getElementById('about-title').textContent = t.aboutTitle;
    
    document.getElementById('about-text-1').innerHTML = t.aboutText1;
    document.getElementById('about-text-2').innerHTML = t.aboutText2;
    document.getElementById('about-text-3').innerHTML = t.aboutText3;
    
    document.getElementById('projects-title').textContent = t.projectsTitle;
    
    document.getElementById('proj-1-title').textContent = t.proj1Title;
    document.getElementById('proj-1-desc').textContent = t.proj1Desc;
    document.getElementById('proj-2-title').textContent = t.proj2Title;
    document.getElementById('proj-2-desc').textContent = t.proj2Desc;
    document.getElementById('proj-3-title').textContent = t.proj3Title;
    document.getElementById('proj-3-desc').textContent = t.proj3Desc;
    document.getElementById('proj-4-title').textContent = t.proj4Title;
    document.getElementById('proj-4-desc').textContent = t.proj4Desc;
    document.getElementById('modal-title-clinica').textContent = t.modalTitleClinica;
});

// ── Modal Clínica ──────────────────────────────────────────────
function openClinicaModal() {
    const modal = document.getElementById('clinica-modal');
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeClinicaModal(event) {
    // If called from overlay click, only close if clicking the overlay itself
    if (event && event.target !== document.getElementById('clinica-modal')) return;
    const modal = document.getElementById('clinica-modal');
    modal.classList.remove('active');
    document.body.style.overflow = '';
}

// Close modal with Escape key
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        const modal = document.getElementById('clinica-modal');
        if (modal.classList.contains('active')) {
            modal.classList.remove('active');
            document.body.style.overflow = '';
        }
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