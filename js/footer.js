// js/footer.js
function initFooter() {
    const footerContainer = document.getElementById('footer-container');
    if (!footerContainer) return;

    // ------------------------------------------------------------------
    // Social links — replace '#' with your real profile URLs
    // (if your FA version lacks fa-x-twitter, swap it for fa-twitter)
    // ------------------------------------------------------------------
    const socialLinks = [
        { href: '#',                              label: 'LinkedIn',  icon: 'fa-linkedin-in' },
        { href: '#',                              label: 'Instagram', icon: 'fa-instagram'   },
        { href: '#',                              label: 'Facebook',  icon: 'fa-facebook-f'  },
    ];

    const socialHTML = socialLinks.map(s => `
        <a href="${s.href}" target="_blank" rel="noopener noreferrer" aria-label="${s.label}"
           class="w-10 h-10 inline-flex items-center justify-center rounded-full border border-border text-muted-ink hover:text-primary hover:border-primary transition-colors duration-300">
            <i class="fa-brands ${s.icon} text-md" aria-hidden="true"></i>
        </a>`).join('');

    // ------------------------------------------------------------------
    // Footer HTML
    // ------------------------------------------------------------------
    const footerHTML = `
    <footer id="footer" class="bg-surface border-t border-border" aria-label="Site footer">

        <!-- ============ MAIN GRID ============ -->
        <div class="max-w-7xl mx-auto px-6 lg:px-8 py-14">
            <div class="grid grid-cols-1 md:grid-cols-4 lg:grid-cols-4 gap-10 lg:gap-8">

                <!-- ---------- Brand ---------- -->
                <div class="lg:col-span-4">
                    <a href="index.html" class="inline-flex items-center space-x-2 group" aria-label="Inspire Works home">
                        <i class="fa-solid fa-star-of-life text-primary text-xl group-hover:rotate-180 transition-transform duration-500" aria-hidden="true"></i>
                        <span class="font-display font-bold text-lg text-ink tracking-tight">Inspire Works</span>
                    </a>
                    <p class="mt-4 text-sm text-muted-ink leading-relaxed max-w-xs">
                        Your trusted partner for web &amp; digital growth. We craft innovative,
                        user-centric solutions that turn attention into revenue.
                    </p>
                    <div class="mt-6 flex items-center gap-2 flex-wrap">
                        ${socialHTML}
                    </div>
                </div>

                <!-- ---------- Company ---------- -->
                <nav class="lg:col-span-2" aria-label="Footer company links">
                    <h3 class="font-display font-semibold text-xs uppercase tracking-widest text-ink">Company</h3>
                    <ul class="mt-4 space-y-2.5">
                        <li><a href="index.html" class="text-sm text-muted-ink hover:text-primary transition-colors">Home</a></li>
                        <li><a href="about.html" class="text-sm text-muted-ink hover:text-primary transition-colors">About</a></li>
                        <li><a href="portfolio.html" class="text-sm text-muted-ink hover:text-primary transition-colors">Portfolio</a></li>
                        <li><a href="contact.html" class="text-sm text-muted-ink hover:text-primary transition-colors">Contact</a></li>
                        <li><a href="privacy.html" class="text-sm text-muted-ink hover:text-primary transition-colors">Privacy Policy</a></li>
                          <li><a href="terms.html" class="text-sm text-muted-ink hover:text-primary transition-colors">Terms & Conditions</a></li>
                    </ul>
                </nav>

                <!-- ---------- Services ---------- -->
                <nav class="lg:col-span-3" aria-label="Footer services">
                    <h3 class="font-display font-semibold text-xs uppercase tracking-widest text-ink">Services</h3>
                    <ul class="mt-4 space-y-2.5">
                        <li><a href="services.html" class="text-sm text-muted-ink hover:text-primary transition-colors">AI Search (GEO &amp; AEO)</a></li>
                        <li><a href="services.html" class="text-sm text-muted-ink hover:text-primary transition-colors">AI Sales Agents</a></li>
                        <li><a href="services.html" class="text-sm text-muted-ink hover:text-primary transition-colors">Custom Websites &amp; Web Apps</a></li>
                        <li><a href="services.html" class="text-sm text-muted-ink hover:text-primary transition-colors">D2C E-Commerce</a></li>
                        <li><a href="services.html" class="text-sm text-muted-ink hover:text-primary transition-colors">Conversion Funnels</a></li>
                        <li><a href="services.html" class="text-sm font-semibold text-primary hover:underline transition-colors">Business Automation</a></li>
                    </ul>
                </nav>

                

                <!-- ---------- Contact ---------- -->
                <div class="lg:col-span-3">
                    <h3 class="font-display font-semibold text-xs uppercase tracking-widest text-ink">Get in Touch</h3>
                    <ul class="mt-4 space-y-3">
                        <li>
                            <a href="tel:+918051164703" class="group inline-flex items-start gap-3 text-sm text-muted-ink hover:text-primary transition-colors">
                                <i class="fa-solid fa-phone text-primary mt-0.5 text-xs" aria-hidden="true"></i>
                                <span>+91 80511 64703</span>
                            </a>
                        </li>
                        <li>
                            <a href="mailto:nikita.inpsireworks@gmail.com" class="group inline-flex items-start gap-3 text-sm text-muted-ink hover:text-primary transition-colors break-all">
                                <i class="fa-solid fa-envelope text-primary mt-0.5 text-xs" aria-hidden="true"></i>
                                <span>nikita.inpsireworks@gmail.com</span>
                            </a>
                        </li>
                        <li class="inline-flex items-start gap-3 text-sm text-muted-ink">
                            <i class="fa-solid fa-location-dot text-primary mt-0.5 text-xs" aria-hidden="true"></i>
                            <span>India — serving clients worldwide</span>
                        </li>
                    </ul>

                    <a href="contact.html" class="group mt-6 inline-flex items-center text-sm font-semibold text-primary hover:gap-2 transition-all duration-300">
                        Book a free call
                        <i class="fa-solid fa-arrow-right ml-2 text-xs transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true"></i>
                    </a>
                </div>
            </div>
        </div>

        <!-- ============ BOTTOM BAR ============ -->
        <div class="border-t border-border bg-background">
            <div class="max-w-7xl mx-auto px-6 lg:px-8 py-6 flex flex-col md:flex-row items-center justify-between gap-4">
                <p class="text-xs text-muted-ink order-2 md:order-1">
                    © <span id="footer-year"></span> Inspire Works. All rights reserved.
                </p>
                <ul class="flex items-center gap-6 order-1 md:order-2">
                    <li><a href="privacy.html" class="text-xs text-muted-ink hover:text-primary transition-colors">Privacy Policy</a></li>
                    <li><a href="terms.html" class="text-xs text-muted-ink hover:text-primary transition-colors">Terms of Service</a></li>
                    <li><a href="sitemap.xml" class="text-xs text-muted-ink hover:text-primary transition-colors">Sitemap</a></li>
                </ul>
            </div>
        </div>
    </footer>

    <!-- ============ BACK TO TOP ============ -->
    <button id="back-to-top" type="button" aria-label="Back to top"
        class="fixed bottom-6 right-6 z-40 w-10 h-10 inline-flex items-center justify-center rounded-sm bg-primary text-background shadow-lg opacity-0 invisible translate-y-2 transition-all duration-300 hover:bg-primary-500">
        <i class="fa-solid fa-arrow-up text-sm" aria-hidden="true"></i>
    </button>
    `;

    // ------------------------------------------------------------------
    // Inject
    // ------------------------------------------------------------------
    footerContainer.innerHTML = footerHTML;

    // Auto-update the copyright year
    const yearEl = document.getElementById('footer-year');
    if (yearEl) yearEl.textContent = new Date().getFullYear();

    // Back-to-top visibility + click
    const backToTop = document.getElementById('back-to-top');
    if (backToTop) {
        const toggleBackToTop = () => {
            const show = window.scrollY > 400;
            backToTop.classList.toggle('opacity-0', !show);
            backToTop.classList.toggle('invisible', !show);
            backToTop.classList.toggle('translate-y-2', !show);
        };
        toggleBackToTop();
        window.addEventListener('scroll', toggleBackToTop, { passive: true });

        backToTop.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }
}

// ----------------------------------------------------------------------
// Auto-init (same pattern as navbar.js)
// ----------------------------------------------------------------------
const footerContainer = document.getElementById('footer-container');
if (footerContainer) {
    initFooter();
}