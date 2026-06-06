// =========================================
// SCRIPT: SPORTIVA WEAR LANDING PAGE
// =========================================

document.addEventListener('DOMContentLoaded', () => {
    
    // 1. MENU HAMBURGER (RESPONSIVE NAVBAR)
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Toggle menu saat hamburger diklik
    hamburger.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        
        // Ubah icon hamburger ke close (X)
        const icon = hamburger.querySelector('i');
        if (navMenu.classList.contains('active')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-xmark');
        } else {
            icon.classList.remove('fa-xmark');
            icon.classList.add('fa-bars');
        }
    });

    // Tutup menu saat link diklik (untuk mobile)
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            const icon = hamburger.querySelector('i');
            icon.classList.remove('fa-xmark');
            icon.classList.add('fa-bars');
        });
    });

    // 2. EFEK NAVBAR SHADOW SAAT SCROLL
    const navbar = document.querySelector('.navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.boxShadow = '0 4px 15px rgba(0,0,0,0.1)';
            navbar.style.padding = '0';
        } else {
            navbar.style.boxShadow = '0 4px 6px rgba(0,0,0,0.05)';
        }
    });

    // 3. ANIMASI SCROLL (INTERSECTION OBSERVER)
    // Menambahkan class 'appear' saat elemen masuk ke viewport layar
    const observerOptions = {
        threshold: 0.1, // Trigger saat 10% elemen terlihat
        rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('appear');
                // Hentikan observasi setelah animasi berjalan sekali
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Ambil semua elemen dengan class animasi
    const faders = document.querySelectorAll('.fade-in, .slide-in-right');
    faders.forEach(fader => {
        observer.observe(fader);
    });

    // 4. ACTIVE MENU HIGHLIGHT
    // Mengubah status menu aktif berdasarkan posisi scroll
    const sections = document.querySelectorAll('section');
    
    window.addEventListener('scroll', () => {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            // Cek posisi scroll relatif terhadap section
            if (scrollY >= (sectionTop - 150)) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            // Jika href cocok dengan ID section yang sedang dilihat
            if (link.getAttribute('href').includes(current)) {
                link.classList.add('active');
            }
        });
    });

});
