// FIX: const/let em vez de var
function setTheme(theme) {
    document.body.setAttribute('data-bs-theme', theme);
    localStorage.setItem('theme', theme);

    // FIX: carrega apenas a imagem do tema ativo (evita baixar os dois backgrounds)
    document.body.style.setProperty(
        '--bg-image',
        theme === 'dark' ? 'url(../images/dark-bg.webp)' : 'url(../images/light-bg.webp)'
    );

    const switchThemeBtn = document.getElementById('switchTheme');
    if (switchThemeBtn) {
        switchThemeBtn.innerHTML = theme === 'dark'
            ? '<i class="bi bi-sun-fill"></i>'
            : '<i class="bi bi-moon-stars-fill"></i>';
    }
}

let currentTheme = localStorage.getItem('theme') || 'dark';
setTheme(currentTheme);

const switchThemeBtn = document.getElementById('switchTheme');
if (switchThemeBtn) {
    switchThemeBtn.addEventListener('click', () => {
        currentTheme = currentTheme === 'dark' ? 'light' : 'dark';
        setTheme(currentTheme);
    });
}

// AOS Initialize
AOS.init();

// FIX: scroll com requestAnimationFrame — sem jank em mobile
let ticking = false;

function handleScroll() {
    const header = document.getElementById('header');
    const offcanvas = document.getElementById('offcanvasNavbar');
    const backToTopButton = document.getElementById('backToTopButton');

    if (window.scrollY > 30) {
        header.classList.add('fixed-top');
        offcanvas.classList.add('fixedHeaderNavbar');
    } else {
        header.classList.remove('fixed-top');
        offcanvas.classList.remove('fixedHeaderNavbar');
    }

    if (backToTopButton) {
        backToTopButton.style.display = window.scrollY > 400 ? 'block' : 'none';
    }
}

window.addEventListener('scroll', () => {
    if (!ticking) {
        requestAnimationFrame(() => {
            handleScroll();
            ticking = false;
        });
        ticking = true;
    }
});

// FIX: botão "voltar ao topo" via addEventListener, sem função global no window
const backToTopButton = document.getElementById('backToTopButton');
if (backToTopButton) {
    backToTopButton.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

// Carrossel — só inicializa se o elemento existir na página
$(document).ready(function () {
    if ($('#testimonial-slider').length) {
        $('#testimonial-slider').owlCarousel({
            items: 3,
            nav: true,
            loop: true,
            autoplay: true,
            autoplayTimeout: 3000,
            responsive: {
                0: { items: 1 },
                768: { items: 2 },
                1170: { items: 3 }
            }
        });
    }
});

// ─── Barra de Progresso de Scroll ────────────────────────────
const scrollProgress = document.getElementById('scroll-progress');
if (scrollProgress) {
    window.addEventListener('scroll', () => {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
        scrollProgress.style.width = progress + '%';
    }, { passive: true });
}

// ─── Typewriter ───────────────────────────────────────────────
const typewriterEl = document.getElementById('typewriter');
if (typewriterEl) {
    const phrases = [
        'Desenvolvedor Full Stack',
        'Automações com IA e MCP',
        'Fundador da Click e Compra',
        'Fundador da Click e Entrega',
        'Sites, Sistemas e Apps'
    ];
    let phraseIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    function typeWriter() {
        const current = phrases[phraseIndex];
        if (isDeleting) {
            typewriterEl.textContent = current.substring(0, charIndex - 1);
            charIndex--;
        } else {
            typewriterEl.textContent = current.substring(0, charIndex + 1);
            charIndex++;
        }

        if (!isDeleting && charIndex === current.length) {
            isDeleting = true;
            setTimeout(typeWriter, 1800);
            return;
        }
        if (isDeleting && charIndex === 0) {
            isDeleting = false;
            phraseIndex = (phraseIndex + 1) % phrases.length;
            setTimeout(typeWriter, 400);
            return;
        }
        setTimeout(typeWriter, isDeleting ? 55 : 95);
    }
    setTimeout(typeWriter, 1200);
}

// ─── Contador de Stats ───────────────────────────────────────
const statNumbers = document.querySelectorAll('.stat-number');
if (statNumbers.length) {
    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
                entry.target.classList.add('counted');
                const target = parseInt(entry.target.getAttribute('data-target'));
                let count = 0;
                const step = Math.max(1, Math.ceil(target / 40));
                const interval = setInterval(() => {
                    count += step;
                    if (count >= target) {
                        count = target;
                        clearInterval(interval);
                    }
                    entry.target.textContent = count + '+';
                }, 40);
            }
        });
    }, { threshold: 0.5 });
    statNumbers.forEach(el => counterObserver.observe(el));
}

// ─── Filtro de Projetos ──────────────────────────────────────
const filterBtns = document.querySelectorAll('.filter-btn');
const projectCols = document.querySelectorAll('.project-col');

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const filter = btn.getAttribute('data-filter');
        projectCols.forEach(col => {
            const tech = col.getAttribute('data-tech') || '';
            if (filter === 'all' || tech.includes(filter)) {
                col.classList.remove('hidden');
            } else {
                col.classList.add('hidden');
            }
        });
    });
});

// ─── Formulário de Contato → WhatsApp ────────────────────────
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('contactName').value.trim();
        const subject = document.getElementById('contactSubject').value.trim();
        const message = document.getElementById('contactMessage').value.trim();
        if (!name || !subject || !message) return;
        const text = `Olá Cássio! Me chamo *${name}*.\n\n*Assunto:* ${subject}\n\n${message}`;
        window.open(`https://wa.me/551792201229?text=${encodeURIComponent(text)}`, '_blank');
    });
}
