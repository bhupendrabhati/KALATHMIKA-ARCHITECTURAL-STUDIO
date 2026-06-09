/* =========================================
   KALATHMIKA ARCHITECTURAL STUDIO - Portfolio - Vanilla JS
   ========================================= */

document.addEventListener('DOMContentLoaded', () => {
    
    // ==========================================
    // 1. LOADER
    // ==========================================
    const loader = document.getElementById('loader');
    window.addEventListener('load', () => {
        setTimeout(() => {
            loader.classList.add('hidden');
        }, 1500);
    });

    // ==========================================
    // 2. CUSTOM CURSOR GLOW
    // ==========================================
    const cursorGlow = document.getElementById('cursorGlow');
    let mouseX = 0, mouseY = 0;
    let cursorX = 0, cursorY = 0;

    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });

    function animateCursor() {
        cursorX += (mouseX - cursorX) * 0.1;
        cursorY += (mouseY - cursorY) * 0.1;
        
        if (cursorGlow) {
            cursorGlow.style.left = cursorX + 'px';
            cursorGlow.style.top = cursorY + 'px';
        }
        requestAnimationFrame(animateCursor);
    }
    animateCursor();

    // ==========================================
    // 3. SCROLL PROGRESS INDICATOR
    // ==========================================
    const scrollProgress = document.getElementById('scrollProgress');
    window.addEventListener('scroll', () => {
        const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (winScroll / height) * 100;
        scrollProgress.style.width = scrolled + '%';
    });

    // ==========================================
    // 4. NAVIGATION SCROLL EFFECT & MOBILE MENU
    // ==========================================
    const navbar = document.getElementById('navbar');
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const navLinks = document.querySelector('.nav-links');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    mobileMenuBtn.addEventListener('click', () => {
        mobileMenuBtn.classList.toggle('active');
        navLinks.classList.toggle('active');
    });

    // Close mobile menu on link click
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            mobileMenuBtn.classList.remove('active');
            navLinks.classList.remove('active');
        });
    });

    // ==========================================
    // 5. MOUSE PARALLAX FOR HERO
    // ==========================================
    const heroBg = document.getElementById('heroBg');
    document.getElementById('hero').addEventListener('mousemove', (e) => {
        const x = (window.innerWidth - e.pageX * 2) / 100;
        const y = (window.innerHeight - e.pageY * 2) / 100;
        heroBg.style.transform = `scale(1.1) translate(${x}px, ${y}px)`;
    });

    // ==========================================
    // 6. SCROLL TRIGGERED ANIMATIONS (Intersection Observer)
    // ==========================================
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                
                // Trigger counters if it's a stat item
                if (entry.target.querySelector('.counter')) {
                    startCounters(entry.target);
                }
            }
        });
    }, observerOptions);

    document.querySelectorAll('.animate-on-scroll').forEach(el => {
        observer.observe(el);
    });

    // ==========================================
    // 7. ANIMATED COUNTERS
    // ==========================================
    function startCounters(container) {
        const counters = container.querySelectorAll('.counter');
        counters.forEach(counter => {
            if (counter.dataset.animated) return;
            counter.dataset.animated = true;
            
            const target = parseInt(counter.getAttribute('data-target'));
            const duration = 2000;
            const increment = target / (duration / 16);
            let current = 0;
            
            const updateCounter = () => {
                current += increment;
                if (current < target) {
                    counter.textContent = Math.floor(current);
                    requestAnimationFrame(updateCounter);
                } else {
                    counter.textContent = target;
                }
            };
            updateCounter();
        });
    }

    // ==========================================
    // 8. DYNAMIC PROJECTS GRID (20+ Items)
    // Replace URLs with /assets/images/projectX.jpg in production
    // ==========================================
    const projectsData = [
        { title: "The Obsidian Villa", category: "Residential", location: "Beverly Hills, CA", image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80", tall: true, year: "2025", area: "8,500 sq ft", desc: "A masterpiece of modern minimalism featuring floor-to-ceiling glass and seamless indoor-outdoor living." },
        { title: "Azure Corporate Hub", category: "Commercial", location: "Manhattan, NY", image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&q=80", tall: false, year: "2024", area: "45,000 sq ft", desc: "Sustainable commercial space designed for the future of work, featuring biophilic design elements." },
        { title: "Serenity Spa Retreat", category: "Interior", location: "Aspen, CO", image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80", tall: false, year: "2025", area: "12,000 sq ft", desc: "Tranquil interior spaces utilizing natural materials and ambient lighting for ultimate relaxation." },
        { title: "Horizon Estate", category: "Residential", location: "Malibu, CA", image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80", tall: true, year: "2023", area: "15,000 sq ft", desc: "Coastal luxury living with panoramic ocean views and cantilevered architectural features." },
        { title: "Neo-Tokyo Loft", category: "Interior", location: "Tokyo, Japan", image: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800&q=80", tall: false, year: "2024", area: "3,200 sq ft", desc: "Fusion of traditional Japanese aesthetics with ultra-modern smart home technology." },
        { title: "Verdant Gardens", category: "Landscape", location: "Singapore", image: "https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?w=800&q=80", tall: false, year: "2025", area: "2 Acres", desc: "Award-winning landscape architecture integrating native flora with modern hardscaping." },
        { title: "The Glass Pavilion", category: "Commercial", location: "Berlin, Germany", image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80", tall: true, year: "2024", area: "22,000 sq ft", desc: "Transparent corporate headquarters maximizing natural light and collaborative spaces." },
        { title: "Mountain Refuge", category: "Residential", location: "Swiss Alps", image: "https://images.unsplash.com/photo-1518780664697-55e3ad937233?w=800&q=80", tall: false, year: "2023", area: "6,000 sq ft", desc: "Alpine architecture respecting the natural topography with sustainable heating solutions." },
        { title: "Urban Oasis", category: "Landscape", location: "London, UK", image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80", tall: false, year: "2025", area: "1.5 Acres", desc: "Transforming an industrial warehouse district into a thriving green community space." },
        { title: "Minimalist Haven", category: "Interior", location: "Copenhagen, Denmark", image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=800&q=80", tall: false, year: "2024", area: "4,500 sq ft", desc: "Scandinavian design principles applied to create warm, functional, and uncluttered living." },
        { title: "Apex Tower", category: "Commercial", location: "Dubai, UAE", image: "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=800&q=80", tall: true, year: "2026", area: "120,000 sq ft", desc: "Iconic skyscraper design featuring a unique aerodynamic profile and sky gardens." },
        { title: "Coastal Modern", category: "Residential", location: "Sydney, Australia", image: "https://images.unsplash.com/photo-1600573472550-8090b5e0745e?w=800&q=80", tall: false, year: "2024", area: "7,200 sq ft", desc: "Beachfront property designed to withstand coastal elements while maximizing views." },
        { title: "Heritage Restoration", category: "Renovation", location: "Paris, France", image: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800&q=80", tall: false, year: "2023", area: "9,000 sq ft", desc: "Meticulous restoration of a 19th-century Haussmann building with modern interior updates." },
        { title: "Zen Courtyard", category: "Landscape", location: "Kyoto, Japan", image: "https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?w=800&q=80", tall: false, year: "2025", area: "8,000 sq ft", desc: "Traditional Zen garden design incorporating modern water features and lighting." },
        { title: "The Loft Project", category: "Interior", location: "Brooklyn, NY", image: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=800&q=80", tall: true, year: "2024", area: "5,500 sq ft", desc: "Industrial-chic renovation preserving original brickwork while introducing luxury finishes." },
        { title: "Eco Village", category: "Residential", location: "Portland, OR", image: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=800&q=80", tall: false, year: "2025", area: "25,000 sq ft", desc: "Net-zero energy residential community featuring shared green spaces and solar integration." },
        { title: "Art Gallery Extension", category: "Commercial", location: "Bilbao, Spain", image: "https://images.unsplash.com/photo-1518005068251-37900150dfca?w=800&q=80", tall: false, year: "2024", area: "18,000 sq ft", desc: "Contemporary addition to a historic museum, creating a dialogue between old and new." },
        { title: "Penthouse Suite", category: "Interior", location: "Miami, FL", image: "https://images.unsplash.com/photo-1600607687644-c7171b42498f?w=800&q=80", tall: false, year: "2025", area: "6,800 sq ft", desc: "Ultra-luxury penthouse featuring custom Italian furnishings and smart climate control." },
        { title: "Desert Mirage", category: "Residential", location: "Palm Springs, CA", image: "https://images.unsplash.com/photo-1600566752355-35792bedcfea?w=800&q=80", tall: true, year: "2023", area: "10,000 sq ft", desc: "Mid-century modern revival with contemporary sustainability upgrades for desert living." },
        { title: "Botanical Atrium", category: "Landscape", location: "Vancouver, Canada", image: "https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?w=800&q=80", tall: false, year: "2024", area: "12,000 sq ft", desc: "Indoor-outdoor conservatory space connecting corporate offices with nature." }
    ];

    const projectsGrid = document.getElementById('projectsGrid');
    
    projectsData.forEach((project, index) => {
        const card = document.createElement('div');
        card.className = `project-card glass-card animate-on-scroll ${project.tall ? 'tall' : ''}`;
        card.style.animationDelay = `${(index % 4) * 0.1}s`;
        card.innerHTML = `
            <img src="${project.image}" alt="${project.title}" class="project-image" loading="lazy">
            <div class="project-overlay">
                <span class="project-category">${project.category}</span>
                <h3 class="project-title">${project.title}</h3>
                <span class="project-location">📍 ${project.location}</span
            </div>
        `;
        
        // 3D Tilt Effect
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            const rotateX = ((y - centerY) / centerY) * -5;
            const rotateY = ((x - centerX) / centerX) * 5;
            
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)';
        });
        
        // Lightbox Trigger
        card.addEventListener('click', () => openLightbox(project));
        
        projectsGrid.appendChild(card);
        observer.observe(card);
    });

    // ==========================================
    // 9. LIGHTBOX FUNCTIONALITY
    // ==========================================
    const lightbox = document.getElementById('lightbox');
    const lightboxClose = document.getElementById('lightboxClose');
    
    function openLightbox(project) {
        document.getElementById('lightboxImage').src = project.image;
        document.getElementById('lightboxTitle').textContent = project.title;
        document.getElementById('lightboxCategory').textContent = project.category;
        document.getElementById('lightboxLocation').textContent = `📍 ${project.location}`;
        document.getElementById('lightboxDescription').textContent = project.desc;
        document.getElementById('lightboxYear').textContent = project.year;
        document.getElementById('lightboxArea').textContent = project.area;
        
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
    
    function closeLightbox() {
        lightbox.classList.remove('active');
        document.body.style.overflow = '';
    }
    
    lightboxClose.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) closeLightbox();
    });
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeLightbox();
    });

    // ==========================================
    // 10. HORIZONTAL SHOWCASE SLIDER
    // ==========================================
    const showcaseTrack = document.getElementById('showcaseTrack');
    // Duplicate items for infinite scroll illusion
    const showcaseImages = [
        "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80",
        "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80",
        "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80",
        "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800&q=80",
        "https://images.unsplash.com/photo-1600573472550-8090b5e0745e?w=800&q=80",
        "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=800&q=80"
    ];
    
    [...showcaseImages, ...showcaseImages].forEach(src => {
        const div = document.createElement('div');
        div.className = 'showcase-item';
        div.innerHTML = `<img src="${src}" alt="Showcase" loading="lazy">`;
        showcaseTrack.appendChild(div);
    });

    // ==========================================
    // 11. TESTIMONIAL CAROUSEL
    // ==========================================
    const testimonials = [
        { name: "USER01", role: "ROLE01", text: "KALATHMIKA ARCHITECTURAL STUDIO transformed our corporate headquarters into a beacon of modern design. Their attention to detail and understanding of spatial flow is unmatched in the industry.", photo: "https://" },
        { name: "USER02", role: "ROLE02", text: "Living in our KALATHMIKA-designed home is a daily inspiration. They captured our vision perfectly and elevated it beyond what we imagined possible.", photo: "https://" },
        { name: "USER03", role: "ROLE03", text: "The renovation of our flagship property was handled with exquisite care. The blend of heritage preservation and modern luxury is flawless.", photo: "https://" }
    ];
    
    const testimonialTrack = document.getElementById('testimonialTrack');
    testimonials.forEach(t => {
        const slide = document.createElement('div');
        slide.className = 'testimonial-slide';
        slide.innerHTML = `
            <img src="${t.photo}" alt="${t.name}" class="client-photo">
            <p class="testimonial-text">"${t.text}"</p>
            <h4 class="client-name">${t.name}</h4>
            <p class="client-role">${t.role}</p>
        `;
        testimonialTrack.appendChild(slide);
    });
    
    let currentTestimonial = 0;
    const totalTestimonials = testimonials.length;
    
    function updateTestimonial() {
        testimonialTrack.style.transform = `translateX(-${currentTestimonial * 100}%)`;
    }
    
    document.getElementById('nextTestimonial').addEventListener('click', () => {
        currentTestimonial = (currentTestimonial + 1) % totalTestimonials;
        updateTestimonial();
    });
    
    document.getElementById('prevTestimonial').addEventListener('click', () => {
        currentTestimonial = (currentTestimonial - 1 + totalTestimonials) % totalTestimonials;
        updateTestimonial();
    });
    
    // Auto-slide
    setInterval(() => {
        currentTestimonial = (currentTestimonial + 1) % totalTestimonials;
        updateTestimonial();
    }, 6000);

    // ==========================================
    // 12. CONTACT FORM VALIDATION
    // ==========================================
    const contactForm = document.getElementById('contactForm');
    const successMessage = document.getElementById('successMessage');
    
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        let isValid = true;
        
        // Simple validation
        const fields = ['fullName', 'email', 'message'];
        fields.forEach(id => {
            const input = document.getElementById(id);
            const group = input.parentElement;
            if (!input.value.trim()) {
                group.classList.add('error');
                isValid = false;
            } else {
                group.classList.remove('error');
            }
        });
        
        // Email regex
        const emailInput = document.getElementById('email');
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(emailInput.value)) {
            emailInput.parentElement.classList.add('error');
            isValid = false;
        }
        
        if (isValid) {
            // Simulate API call
            const btn = contactForm.querySelector('button[type="submit"]');
            const originalText = btn.textContent;
            btn.textContent = 'Sending...';
            btn.disabled = true;
            
            setTimeout(() => {
                btn.textContent = originalText;
                btn.disabled = false;
                contactForm.reset();
                successMessage.classList.add('show');
                
                setTimeout(() => {
                    successMessage.classList.remove('show');
                }, 5000);
            }, 1500);
        }
    });
    
    // Remove error on input
    document.querySelectorAll('.form-group input, .form-group textarea').forEach(input => {
        input.addEventListener('input', () => {
            input.parentElement.classList.remove('error');
        });
    });

    // ==========================================
    // 13. BACK TO TOP BUTTON
    // ==========================================
    const backToTop = document.getElementById('backToTop');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 500) {
            backToTop.classList.add('visible');
        } else {
            backToTop.classList.remove('visible');
        }
    });
    
    backToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
});