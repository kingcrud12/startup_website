const translations = {
    fr: {
        nav_home: "Accueil",
        nav_approach: "Notre Approche",
        nav_history: "Notre Histoire",
        nav_projects: "Projets",
        nav_blog: "Blog & Vlogs",
        nav_contact: "Contact",
        slide_1_tag: "Collaboration & Innovation",
        slide_1_title: "L'Humain au cœur<br>de la Technologie",
        slide_1_subtitle: "Nous croyons que les meilleures solutions logicielles naissent de la synergie entre talents humains et intelligence numérique.",
        hero_title_1: "L'avenir des",
        hero_title_2: "Solutions Logicielles",
        hero_subtitle: "Nous transformons vos idées en réalités numériques avec des technologies de pointe et un design d'exception.",
        view_projects: "Nos Projets",
        contact_us: "Contactez-nous",
        projects_title: "Nos Réalisations",
        project_course_desc: "Une plateforme d'apprentissage complète offrant une expérience utilisateur fluide et immersive.",
        visit_site: "Voir le site",
        project_pmt_desc: "Solution SaaS de gestion de projet agile conçue pour optimiser la productivité des équipes.",
        project_moment: "Projet du moment",
        view_devlog: "Suivre le Devlog",
        contact_title: "Parlons de votre projet",
        contact_subtitle: "Réservez un créneau de mentorat ou contactez-nous directement.",
        form_email: "Email",
        form_message: "Message",
        form_submit: "Envoyer",
        approach_title: "Notre Approche",
        approach_card1_title: "Centré Utilisateur",
        approach_card1_desc: "Chaque ligne de code est pensée pour l'utilisateur final. Nous priorisons l'expérience et l'accessibilité avant tout.",
        approach_card2_title: "Méthode Agile",
        approach_card2_desc: "Flexibilité et réactivité sont nos maîtres mots. Nous itérons rapidement pour livrer de la valeur en continu.",
        approach_card3_title: "Robustesse & Sécurité",
        approach_card3_desc: "Nous construisons des fondations solides. Nos systèmes sont conçus pour être évolutifs et sécurisés dès le départ.",
        history_title: "Notre Histoire",
        history_p1: "Fondée avec la conviction que la technologie doit servir l'humain, Neo-tech est née de la rencontre de passionnés du développement et du design.",
        history_p2: "Depuis nos débuts, nous avons accompagné startups et grandes entreprises dans leur transformation numérique, en gardant toujours la même philosophie : <span class=\"text-white font-medium\">la simplicité au service de l'efficacité.</span>",
        history_stat_projects: "Projets Livrés",
        history_stat_years: "Années d'Expertise",
        processing_title: "Traitement en cours",
        processing_desc: "Votre demande de réservation est en cours de traitement...",
        months: ["Janvier", "Février", "Mars", "Avril", "Mai", "Juin", "Juillet", "Août", "Septembre", "Octobre", "Novembre", "Décembre"]
    },
    en: {
        nav_home: "Home",
        nav_approach: "Our Approach",
        nav_history: "Our History",
        nav_projects: "Projects",
        nav_blog: "Blog & Vlogs",
        nav_contact: "Contact",
        slide_1_tag: "Collaboration & Innovation",
        slide_1_title: "Humanity at the heart<br>of Technology",
        slide_1_subtitle: "We believe the best software solutions are born from the synergy between human talent and digital intelligence.",
        hero_title_1: "The future of",
        hero_title_2: "Software Solutions",
        hero_subtitle: "We turn your ideas into digital realities with cutting-edge technologies and exceptional design.",
        view_projects: "Our Projects",
        contact_us: "Contact Us",
        projects_title: "Our Work",
        project_course_desc: "A comprehensive learning platform offering a smooth and immersive user experience.",
        visit_site: "Visit Site",
        project_pmt_desc: "Agile project management SaaS solution designed to optimize team productivity.",
        project_moment: "Featured Project",
        view_devlog: "Follow Devlog",
        contact_title: "Let's talk about your project",
        contact_subtitle: "Book a mentorship slot or contact us directly.",
        form_email: "Email",
        form_message: "Message",
        form_submit: "Send",
        approach_title: "Our Approach",
        approach_card1_title: "User Centric",
        approach_card1_desc: "Every line of code is thought out for the end user. We prioritize experience and accessibility above all.",
        approach_card2_title: "Agile Method",
        approach_card2_desc: "Flexibility and responsiveness are our watchwords. We iterate quickly to deliver value continuously.",
        approach_card3_title: "Robustness & Security",
        approach_card3_desc: "We build solid foundations. Our systems are designed to be scalable and secure from the start.",
        history_title: "Our History",
        history_p1: "Founded with the conviction that technology must serve humanity, Neo-tech was born from the meeting of development and design enthusiasts.",
        history_p2: "Since our beginnings, we have accompanied startups and large companies in their digital transformation, always keeping the same philosophy: <span class=\"text-white font-medium\">simplicity at the service of efficiency.</span>",
        history_stat_projects: "Projects Delivered",
        history_stat_years: "Years of Expertise",
        processing_title: "Processing",
        processing_desc: "Your reservation request is being processed...",
        months: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"]
    }
};

let currentLang = 'fr';


// Navigation Component
const Navigation = {
    init() {
        this.render();
    },

    render() {
        const header = document.querySelector('header');
        if (!header) return;

        // Determine if we are on index.html or blog.html to adjust links
        const isHome = window.location.pathname.endsWith('index.html') || window.location.pathname.endsWith('/');
        // Note: pathname might be just / or /neo-tech/ etc. Better check if we are NOT on blog.html
        const isBlog = window.location.pathname.includes('blog.html');

        const linkPrefix = isBlog ? 'index.html' : '';

        header.innerHTML = `
        <div class="container mx-auto px-6 h-20 flex justify-between items-center relative z-50">
            <!-- Logo -->
            <a href="${linkPrefix || '#'}" class="text-2xl font-bold tracking-tight text-white flex items-center gap-2">
                <span class="material-symbols-outlined text-brand-500">hub</span>
                Neo-tech
            </a>

            <!-- Desktop Nav -->
            <nav class="hidden md:flex space-x-8 text-sm font-medium text-slate-300">
                <a href="${isBlog ? 'index.html' : '#'}" class="hover:text-white transition-colors" data-i18n="nav_home">Accueil</a>
                <a href="${isBlog ? 'index.html#approach' : '#approach'}" class="hover:text-white transition-colors" data-i18n="nav_approach">Notre Approche</a>
                <a href="${isBlog ? 'index.html#history' : '#history'}" class="hover:text-white transition-colors" data-i18n="nav_history">Notre Histoire</a>
                <a href="${isBlog ? 'index.html#projects' : '#projects'}" class="hover:text-white transition-colors" data-i18n="nav_projects">Projets</a>
                <a href="blog.html" class="hover:text-white transition-colors ${isBlog ? 'text-white' : ''}" data-i18n="nav_blog">Blog & Vlogs</a>
                <a href="${isBlog ? 'index.html#contact' : '#contact'}" class="hover:text-white transition-colors" data-i18n="nav_contact">Contact</a>
            </nav>

            <!-- Actions -->
            <div class="flex items-center gap-4">
                <button id="langToggleBtn"
                    class="flex items-center space-x-2 px-3 py-1.5 rounded-full bg-white/5 hover:bg-white/10 transition-colors border border-white/10 text-xs font-semibold">
                    <span id="currentLang">${currentLang.toUpperCase()}</span>
                </button>

                <!-- Mobile Menu Button -->
                <button id="mobileMenuBtn" class="md:hidden text-white p-1">
                    <span class="material-symbols-outlined">menu</span>
                </button>
            </div>
        </div>

        <!-- Mobile Menu Overlay -->
        <div id="mobileMenu" style="background-color: #0f172a;" class="fixed top-20 left-0 w-full h-[calc(100vh-5rem)] z-40 transform translate-x-full transition-transform duration-300 md:hidden flex flex-col justify-center items-center space-y-8">
            <a href="${isBlog ? 'index.html' : '#'}" class="text-2xl font-bold text-white hover:text-brand-500 transition-colors" data-i18n="nav_home">Accueil</a>
            <a href="${isBlog ? 'index.html#approach' : '#approach'}" class="text-2xl font-bold text-white hover:text-brand-500 transition-colors" data-i18n="nav_approach">Notre Approche</a>
            <a href="${isBlog ? 'index.html#history' : '#history'}" class="text-2xl font-bold text-white hover:text-brand-500 transition-colors" data-i18n="nav_history">Notre Histoire</a>
            <a href="${isBlog ? 'index.html#projects' : '#projects'}" class="text-2xl font-bold text-white hover:text-brand-500 transition-colors" data-i18n="nav_projects">Projets</a>
            <a href="blog.html" class="text-2xl font-bold text-white hover:text-brand-500 transition-colors" data-i18n="nav_blog">Blog & Vlogs</a>
            <a href="${isBlog ? 'index.html#contact' : '#contact'}" class="text-2xl font-bold text-white hover:text-brand-500 transition-colors" data-i18n="nav_contact">Contact</a>
        </div>
        `;

        // Mobile Menu Toggle Logic
        const menuBtn = document.getElementById('mobileMenuBtn');
        const mobileMenu = document.getElementById('mobileMenu');
        let isMenuOpen = false;

        menuBtn.addEventListener('click', () => {
            isMenuOpen = !isMenuOpen;
            if (isMenuOpen) {
                mobileMenu.classList.remove('translate-x-full');
                menuBtn.innerHTML = '<span class="material-symbols-outlined">close</span>';
                document.body.style.overflow = 'hidden'; // Prevent scrolling
            } else {
                mobileMenu.classList.add('translate-x-full');
                menuBtn.innerHTML = '<span class="material-symbols-outlined">menu</span>';
                document.body.style.overflow = '';
            }
        });

        // Close menu when link is clicked
        mobileMenu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                isMenuOpen = false;
                mobileMenu.classList.add('translate-x-full');
                menuBtn.innerHTML = '<span class="material-symbols-outlined">menu</span>';
                document.body.style.overflow = '';
            });
        });

        // Re-attach event listener for language toggle since we replaced the DOM
        document.getElementById('langToggleBtn').addEventListener('click', () => {
            currentLang = currentLang === 'fr' ? 'en' : 'fr';
            // Update button text immediately
            document.getElementById('currentLang').textContent = currentLang.toUpperCase();
            // Call global update function
            updateLanguage();
        });

        // Apply translations to the newly created elements
        updateLanguage();
    }
};

function updateLanguage() {
    document.querySelectorAll('[data-i18n]').forEach(element => {
        const key = element.getAttribute('data-i18n');
        if (translations[currentLang][key]) {
            element.innerHTML = translations[currentLang][key];
        }
    });

    // Re-render calendar to update month name if needed
    Mentorship.renderCalendar();
}

const Mentorship = {
    currentDate: new Date(),

    init() {
        this.renderCalendar();
        this.initFormListener();
    },

    initFormListener() {
        const form = document.getElementById('bookingForm');
        if (form) {
            form.addEventListener('submit', (e) => {
                e.preventDefault();
                const modal = document.getElementById('processingModal');
                if (modal) modal.classList.remove('hidden');

                // Submit form after a delay to show the modal
                setTimeout(() => {
                    form.submit();
                }, 2000);
            });
        }
    },

    changeMonth(delta) {
        this.currentDate.setMonth(this.currentDate.getMonth() + delta);
        this.renderCalendar();
    },

    renderCalendar() {
        const year = this.currentDate.getFullYear();
        const month = this.currentDate.getMonth();

        const firstDay = new Date(year, month, 1);
        const lastDay = new Date(year, month + 1, 0);

        // Update header
        const monthName = translations[currentLang].months[month];
        document.getElementById('currentMonthYear').textContent = `${monthName} ${year}`;

        const grid = document.getElementById('calendarGrid');
        grid.innerHTML = '';

        // Add empty cells for days before start of month
        // firstDay.getDay() returns 0 for Sunday, we want 0 for Monday so we adjust
        let startingDay = firstDay.getDay() - 1;
        if (startingDay === -1) startingDay = 6;

        for (let i = 0; i < startingDay; i++) {
            const div = document.createElement('div');
            grid.appendChild(div);
        }

        // Add days
        const today = new Date();
        for (let i = 1; i <= lastDay.getDate(); i++) {
            const button = document.createElement('button');
            button.type = 'button';
            button.className = `p-2 rounded-lg text-sm font-medium transition-colors hover:bg-indigo-600 hover:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500`;
            button.textContent = i;

            // Highlight today
            if (year === today.getFullYear() && month === today.getMonth() && i === today.getDate()) {
                button.classList.add('bg-indigo-500', 'text-white');
            } else {
                button.classList.add('text-slate-300', 'bg-slate-800/50');
            }

            button.onclick = () => {
                // Remove active class from all
                grid.querySelectorAll('button').forEach(b => b.classList.remove('ring-2', 'ring-indigo-400', 'ring-offset-2', 'ring-offset-slate-900'));
                button.classList.add('ring-2', 'ring-indigo-400', 'ring-offset-2', 'ring-offset-slate-900');

                const selectedDate = `${year}-${String(month + 1).padStart(2, '0')}-${String(i).padStart(2, '0')}`;
                document.getElementById('inputDate').value = selectedDate;

                // Show Time Selection Modal
                Mentorship.openTimeModal(selectedDate, i, monthName);
            };

            grid.appendChild(button);
        }
    },

    openTimeModal(dateStr, day, monthName) {
        const modal = document.getElementById('timeModal');
        const dateDisplay = document.getElementById('modalDateDisplay');
        const grid = document.getElementById('timeSlotsGrid');

        // Update User UI
        dateDisplay.textContent = `${day} ${monthName}`;
        modal.classList.remove('hidden');

        // Generate mock slots
        grid.innerHTML = '';
        const slots = ['09:00', '10:00', '11:00', '14:00', '15:00', '16:00', '17:30'];

        slots.forEach(time => {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'py-2 px-4 rounded-lg border border-slate-700 hover:border-indigo-500 hover:bg-indigo-500/10 hover:text-indigo-400 transition-all text-sm font-medium text-slate-300';
            btn.textContent = time;
            btn.onclick = () => this.selectTime(time);
            grid.appendChild(btn);
        });
    },

    closeModal() {
        document.getElementById('timeModal').classList.add('hidden');
    },

    selectTime(time) {
        document.getElementById('inputTime').value = time;
        this.closeModal();

        // Visual feedback on the main form
        const btn = document.querySelector(`button[onclick="Mentorship.openTimeModal('${document.getElementById('inputDate').value}', ${document.getElementById('inputDate').value.split('-')[2]}, '${translations[currentLang].months[parseInt(document.getElementById('inputDate').value.split('-')[1]) - 1]}')"]`);
        if (btn) {
            // This is tricky to select back the exact button without ID, but for now the alert is enough or we rely on the modal closing.
        }
        // Removed alert as per user request
    }
};

const Carousel = {
    slides: [],
    currentSlide: 0,
    interval: null,

    init() {
        this.slides = document.querySelectorAll('.carousel-slide');
        if (this.slides.length === 0) return;

        // Start timer
        this.startTimer();
    },

    showSlide(index) {
        this.slides.forEach((slide, i) => {
            if (i === index) {
                slide.classList.remove('opacity-0', 'z-0');
                slide.classList.add('opacity-100', 'z-10');
            } else {
                slide.classList.remove('opacity-100', 'z-10');
                slide.classList.add('opacity-0', 'z-0');
            }
        });
        this.currentSlide = index;
    },

    nextSlide() {
        let next = (this.currentSlide + 1) % this.slides.length;
        this.showSlide(next);
    },

    startTimer() {
        // Clear existing if any (safety)
        if (this.interval) clearInterval(this.interval);

        this.interval = setInterval(() => {
            this.nextSlide();
        }, 8000); // 8 seconds per slide
    },

    stopTimer() {
        clearInterval(this.interval);
    }
};

// Initialize
// Initialize
Navigation.init();
Mentorship.init();
Carousel.init();
