// js/navbar.js
function initNavbar(activePage) {
    const navbarContainer = document.getElementById('navbar-container');
    if (!navbarContainer) return;

    // Helper function to set active classes
    const getLinkClass = (page) => {
        return page === activePage 
            ? "text-sm font-medium text-ink transition-colors" 
            : "text-sm font-medium text-muted-ink hover:text-ink transition-colors";
    };

    const navbarHTML = `
    <nav id="navbar" class="glass-nav fixed top-0 left-0 right-0 z-50" aria-label="Main navigation">
        <div class="max-w-7xl mx-auto px-6 lg:px-8">
            <div class="flex justify-between items-center h-16">
                <a href="index.html" class="flex items-center space-x-2 group" aria-label="Inspire Works home">
                    <i class="fa-solid fa-star-of-life text-primary text-xl group-hover:rotate-180 transition-transform duration-500" aria-hidden="true"></i>
                    <span class="font-display font-bold text-lg text-ink tracking-tight">Inspire Works</span>
                </a>

                <div class="hidden md:flex items-center space-x-6">
                    <a href="index.html" class="${getLinkClass('home')}">Home</a>
                    
                    <!-- Desktop Services Dropdown -->
                    <div class="relative group h-16 flex items-center">
                        <a href="services.html" class="${getLinkClass('services')} flex items-center gap-1.5" aria-haspopup="true">
                            Services 
                            <i class="fa-solid fa-chevron-down text-[10px] transition-transform duration-300 group-hover:rotate-180" aria-hidden="true"></i>
                        </a>
                        <div class="absolute top-full left-0 mt-1 w-56 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 translate-y-2 group-hover:translate-y-0">
                            <div class="bg-surface border border-border rounded-sm shadow-xl py-2 flex flex-col">
                                <a href="aisearch.html" class="px-5 py-2.5 text-sm text-muted-ink hover:text-primary hover:bg-background transition-colors">AI Search (GEO & AEO)</a>
                                <a href="aidevelopment.html" class="px-5 py-2.5 text-sm text-muted-ink hover:text-primary hover:bg-background transition-colors">AI Development & Agents</a>
                                <a href="web.html" class="px-5 py-2.5 text-sm text-muted-ink hover:text-primary hover:bg-background transition-colors">Custom Websites & Software</a>
                                <a href="ecommerce.html" class="px-5 py-2.5 text-sm text-muted-ink hover:text-primary hover:bg-background transition-colors">D2C E-Commerce</a>
                                <a href="funnels.html" class="px-5 py-2.5 text-sm text-muted-ink hover:text-primary hover:bg-background transition-colors">Conversion Funnels</a>
                                <a href="automation.html" class="px-5 py-2.5 text-sm font-semibold text-primary hover:bg-background transition-colors border-t border-border mt-1 pt-3">Business Automation</a>
                            </div>
                        </div>
                    </div>

                    <a href="portfolio.html" class="${getLinkClass('portfolio')}">Portfolio</a>
                    <a href="about.html" class="${getLinkClass('about')}">About</a>
                    <a href="contact.html" class="magnetic group inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold rounded-sm text-background bg-primary hover:bg-primary-500 transition-all duration-300">
                        <i class="fa-solid fa-paper-plane mr-2 fa-bounce" aria-hidden="true"></i>
                        Contact Us
                    </a>
                </div>

                <button id="mobile-toggle" class="md:hidden text-ink p-2" type="button" aria-label="Open navigation menu" aria-controls="mobile-menu" aria-expanded="false">
                    <i class="fa-solid fa-bars text-xl" aria-hidden="true"></i>
                </button>
            </div>
        </div>

        <!-- Mobile Menu -->
        <div id="mobile-menu" class="hidden md:hidden overflow-hidden border-t border-border bg-surface">
            <div class="px-6 py-4 space-y-3">
                <a href="index.html" class="block ${getLinkClass('home')}">Home</a>
                
                <div class="space-y-1">
                    <a href="services.html" class="block ${activePage === 'services' ? 'text-primary' : 'text-muted-ink'} text-sm font-medium">Services</a>
                    <div class="pl-4 space-y-2 border-l border-border ml-1 mt-2 mb-2">
                        <a href="aisearch.html" class="block text-xs text-muted-ink hover:text-primary transition-colors">AI Search (GEO & AEO)</a>
                        <a href="aidevelopment.html" class="block text-xs text-muted-ink hover:text-primary transition-colors">AI Sales Agents</a>
                        <a href="web.html" class="block text-xs text-muted-ink hover:text-primary transition-colors">Custom Websites & Web Applications</a>
                        <a href="ecommerce.html" class="block text-xs text-muted-ink hover:text-primary transition-colors">D2C E-Commerce</a>
                        <a href="funnels.html" class="block text-xs text-muted-ink hover:text-primary transition-colors">Conversion Funnels</a>
                        <a href="automation.html" class="block text-xs font-semibold text-primary hover:bg-background transition-colors  pt-2">Business Automation</a>
                    </div>
                </div>

                <a href="portfolio.html" class="block ${getLinkClass('portfolio')}">Portfolio</a>
                <a href="about.html" class="block ${getLinkClass('about')}">About</a>
                <a href="contact.html" class="magnetic block w-full text-center px-5 py-2.5 text-sm font-semibold rounded-sm text-background bg-primary mt-3">
                    <i class="fa-solid fa-paper-plane mr-2" aria-hidden="true"></i>Contact Us
                </a>
            </div>
        </div>
    </nav>
    `;

    // Inject the HTML
    navbarContainer.innerHTML = navbarHTML;

    // Initialize Mobile Menu Logic
    const mobileToggle = document.getElementById('mobile-toggle');
    const mobileMenu = document.getElementById('mobile-menu');
    let menuOpen = false;

    mobileToggle.addEventListener('click', () => {
        menuOpen = !menuOpen;
        mobileToggle.setAttribute('aria-expanded', String(menuOpen));
        mobileToggle.setAttribute('aria-label', menuOpen ? 'Close navigation menu' : 'Open navigation menu');

        if (menuOpen) {
            mobileMenu.classList.remove('hidden');
            // If GSAP is available, animate it
            if (typeof gsap !== 'undefined') {
                gsap.fromTo(mobileMenu, { height: 0, opacity: 0 }, { height: 'auto', opacity: 1, duration: 0.35, ease: 'power2.out' });
                gsap.fromTo(mobileMenu.querySelectorAll('a'), { y: 8, opacity: 0 }, { y: 0, opacity: 1, duration: 0.3, stagger: 0.04, delay: 0.06, ease: 'power2.out' });
            }
        } else {
            if (typeof gsap !== 'undefined') {
                gsap.to(mobileMenu, {
                    height: 0, opacity: 0, duration: 0.25, ease: 'power2.in',
                    onComplete: () => mobileMenu.classList.add('hidden')
                });
            } else {
                mobileMenu.classList.add('hidden');
            }
        }
    });

    // Initialize Navbar Scroll State
    const navbar = document.getElementById('navbar');
    navbar.classList.toggle('scrolled', window.scrollY > 40);
    window.addEventListener('scroll', () => {
        navbar.classList.toggle('scrolled', window.scrollY > 40);
    }, { passive: true });
}

const navbarContainer = document.getElementById('navbar-container');
if (navbarContainer) {
    initNavbar(navbarContainer.dataset.activePage);
}