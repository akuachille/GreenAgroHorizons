document.addEventListener('DOMContentLoaded', () => {

    /* ==========================================================================
       Scroll Progress & Sticky Header
       ========================================================================== */
    const scrollProgress = document.getElementById('scroll-progress');
    const header = document.querySelector('.main-header');

    window.addEventListener('scroll', () => {
        // Calculate scroll progress percentage
        const totalScrollHeight = document.documentElement.scrollHeight - window.innerHeight;
        if (totalScrollHeight > 0) {
            const scrollPercentage = (window.scrollY / totalScrollHeight) * 100;
            scrollProgress.style.width = `${scrollPercentage}%`;
        }

        // Toggle sticky header background
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });


    /* ==========================================================================
       Mobile Navigation Menu
       ========================================================================== */
    const menuBtn = document.getElementById('menu-btn');
    const navBar = document.getElementById('navigation-bar');
    const navLinks = document.querySelectorAll('.nav-link');

    if (menuBtn && navBar) {
        menuBtn.addEventListener('click', () => {
            menuBtn.classList.toggle('open');
            navBar.classList.toggle('open');
        });

        // Close menu when clicking on a link
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                menuBtn.classList.remove('open');
                navBar.classList.remove('open');
            });
        });
    }


    /* ==========================================================================
       Intersection Observer for Active Nav Link & Scroll Animations
       ========================================================================== */
    const sections = document.querySelectorAll('section[id]');
    
    const navObserverOptions = {
        root: null,
        rootMargin: '-20% 0px -60% 0px', // Trigger when section occupies middle part
        threshold: 0
    };

    const navObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                // Remove active class from all links
                navLinks.forEach(link => link.classList.remove('active'));
                
                // Add active class to corresponding nav link
                const activeLink = document.getElementById(`link-${id}`);
                if (activeLink) activeLink.classList.add('active');
            }
        });
    }, navObserverOptions);

    sections.forEach(section => {
        navObserver.observe(section);
    });


    /* ==========================================================================
       Portfolio Tabs Switcher
       ========================================================================== */
    const tabButtons = document.querySelectorAll('#portfolio-tabs .tab-btn');
    const tabPanes = document.querySelectorAll('.tab-pane');

    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            const targetTabId = button.getAttribute('data-tab');

            // Deactivate all buttons
            tabButtons.forEach(btn => btn.classList.remove('active'));
            // Deactivate all panes
            tabPanes.forEach(pane => pane.classList.remove('active'));

            // Activate current button and pane
            button.classList.add('active');
            const targetPane = document.getElementById(targetTabId);
            if (targetPane) {
                targetPane.classList.add('active');
            }
        });
    });


    /* ==========================================================================
       Financials Interactive Widget
       ========================================================================== */
    const capitalItems = document.querySelectorAll('.capital-item');
    const fundingBars = document.querySelectorAll('.funding-bar');
    
    // Details Data Map
    const financialDetails = {
        greenhouse: {
            title: "Greenhouse Infrastructure & Drip Systems",
            cost: "Frw 35,000,000",
            desc: "This represents our major capital asset. It covers modern galvanized steel frames, high-strength plastic cladding optimized for tropical heat resistance, ventilation systems, and complete smart drip irrigation manifolds designed to conserve water and feed nutrients directly to the root zones of premium crops.",
            impact: "Complete insulation from weather variations, guaranteeing zero crop failure during Bugesera's historic dry spells."
        },
        land: {
            title: "Land Preparation & Lease (Gashora)",
            cost: "Frw 8,000,000",
            desc: "Secures a multi-year agricultural land lease in Gashora, Bugesera near the lake networks. This includes heavy machinery grading, organic soil balancing to enrich nutrients, establishing high-quality fencing, water reservoir creation, and general site security setup.",
            impact: "Establishes a permanent, highly secure production base with rich, pre-conditioned soils next to lake water."
        },
        seeds: {
            title: "High-Yield Seeds & Farming Inputs",
            cost: "Frw 5,000,000",
            desc: "Finances our high-yielding, disease-resistant crop start. This includes certified seeds for avocados, passion fruits, pineapples, French beans, and chilies. It also includes biological inputs like natural compost, soil micro-organisms, and eco-friendly biocontrol tools for pest management.",
            impact: "Guarantees crop growth and ensures full compliance with strict chemical residue export thresholds."
        },
        working: {
            title: "Working Capital Buffer (OpEx)",
            cost: "Frw 12,000,000",
            desc: "Maintains a vital cash cushion during the first two harvest cycles. Covers wages for our skilled field technicians and agronomists, water utility bills, logistics fuel, crop packaging materials, and general administrative overheads before export payments clear.",
            impact: "Ensures operational stability and payroll integrity before steady-state sales cash flow is established."
        }
    };

    const detailTitleEl = document.getElementById('detail-title');
    const detailCostEl = document.getElementById('detail-cost');
    const detailDescEl = document.getElementById('detail-desc');
    const detailImpactEl = document.querySelector('.detail-impact-box');

    function updateFinancialDetail(key) {
        const data = financialDetails[key];
        if (!data) return;

        // Animate fading out content
        const detailDisplay = document.querySelector('.financials-info-display');
        detailDisplay.style.opacity = 0;
        detailDisplay.style.transform = 'translateX(10px)';

        setTimeout(() => {
            // Update text contents
            detailTitleEl.textContent = data.title;
            detailCostEl.textContent = data.cost;
            detailDescEl.textContent = data.desc;
            detailImpactEl.innerHTML = `<strong>Operational Impact:</strong> ${data.impact}`;
            
            // Fade back in
            detailDisplay.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
            detailDisplay.style.opacity = 1;
            detailDisplay.style.transform = 'translateX(0)';
        }, 150);
    }

    // Set up click listeners for capital items
    capitalItems.forEach(item => {
        item.addEventListener('click', () => {
            // Deactivate all list items and progress bars
            capitalItems.forEach(i => i.classList.remove('active'));
            fundingBars.forEach(b => b.classList.remove('active'));

            // Activate selected item
            item.classList.add('active');
            const targetKey = item.getAttribute('data-target');
            
            // Activate corresponding bar
            const matchingBar = document.getElementById(`bar-${targetKey}`);
            if (matchingBar) matchingBar.classList.add('active');

            updateFinancialDetail(targetKey);
        });
    });

    // Set up click listeners for visual progress bars
    fundingBars.forEach(bar => {
        bar.addEventListener('click', () => {
            const targetKey = bar.getAttribute('id').replace('bar-', '');

            // Deactivate all list items and progress bars
            capitalItems.forEach(i => i.classList.remove('active'));
            fundingBars.forEach(b => b.classList.remove('active'));

            // Activate matching bar
            bar.classList.add('active');

            // Activate matching list item
            const matchingItem = document.querySelector(`.capital-item[data-target="${targetKey}"]`);
            if (matchingItem) {
                matchingItem.classList.add('active');
                // Scroll list item slightly into view if container overflows on mobile
                matchingItem.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            }

            updateFinancialDetail(targetKey);
        });
    });


    /* ==========================================================================
       Timeline Elements Scroll-linked Active Animation
       ========================================================================== */
    const timelineItems = document.querySelectorAll('.timeline-item');
    
    const timelineObserverOptions = {
        root: null,
        rootMargin: '0px 0px -150px 0px', // Trigger slightly before element reaches bottom center
        threshold: 0.25
    };

    const timelineObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, timelineObserverOptions);

    timelineItems.forEach(item => {
        timelineObserver.observe(item);
    });

});
