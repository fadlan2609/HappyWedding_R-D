// Initialize AOS
AOS.init({
    duration: 800,
    once: true,
    offset: 80
});

// Loading Screen
window.addEventListener('load', () => {
    setTimeout(() => {
        const loadingScreen = document.getElementById('loading-screen');
        if (loadingScreen) {
            loadingScreen.style.opacity = '0';
            setTimeout(() => {
                loadingScreen.style.display = 'none';
            }, 500);
        }
    }, 1500);
});

// Music Player
const audio = document.getElementById('bgm');
const musicToggle = document.getElementById('music-toggle');
let isPlaying = false;

function playMusic() {
    if (audio) {
        audio.play().then(() => {
            isPlaying = true;
            if (musicToggle) musicToggle.innerHTML = '<i class="fas fa-music"></i>';
        }).catch(error => {
            console.log('Audio autoplay blocked:', error);
        });
    }
}

function pauseMusic() {
    if (audio) {
        audio.pause();
        isPlaying = false;
        if (musicToggle) musicToggle.innerHTML = '<i class="fas fa-music-slash"></i>';
    }
}

if (musicToggle) {
    musicToggle.addEventListener('click', () => {
        if (isPlaying) {
            pauseMusic();
        } else {
            playMusic();
        }
    });
}

// Auto play music after user interaction
document.body.addEventListener('click', function initAudio() {
    playMusic();
    document.body.removeEventListener('click', initAudio);
}, { once: true });

// Navigation
const navLinks = document.querySelectorAll('.nav-link, .mobile-nav-link');
const sections = document.querySelectorAll('.section');
const headerNav = document.getElementById('header-nav');

function updateActiveNav(sectionId) {
    navLinks.forEach(link => {
        if (link.getAttribute('data-section') === sectionId) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
}

function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
        updateActiveNav(sectionId);
    }
}

navLinks.forEach(link => {
    link.addEventListener('click', () => {
        const sectionId = link.getAttribute('data-section');
        scrollToSection(sectionId);
        
        const mobileMenu = document.getElementById('mobile-menu');
        if (mobileMenu && mobileMenu.classList.contains('active')) {
            mobileMenu.classList.remove('active');
        }
    });
});

// Scroll spy
window.addEventListener('scroll', () => {
    let current = '';
    const scrollPosition = window.scrollY + 100;
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
            current = section.getAttribute('id');
        }
    });
    
    updateActiveNav(current);
    
    if (headerNav) {
        if (window.scrollY > 50) {
            headerNav.classList.add('scrolled');
        } else {
            headerNav.classList.remove('scrolled');
        }
    }
    
    // Progress bar
    const progressBar = document.querySelector('.progress-bar');
    if (progressBar) {
        const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (winScroll / height) * 100;
        progressBar.style.width = scrolled + '%';
    }
});

// Mobile menu
const navToggle = document.getElementById('nav-toggle');
const mobileMenu = document.getElementById('mobile-menu');
const mobileMenuClose = document.getElementById('mobile-menu-close');

if (navToggle) {
    navToggle.addEventListener('click', () => {
        if (mobileMenu) mobileMenu.classList.add('active');
    });
}

if (mobileMenuClose) {
    mobileMenuClose.addEventListener('click', () => {
        if (mobileMenu) mobileMenu.classList.remove('active');
    });
}

document.addEventListener('click', (e) => {
    if (mobileMenu && mobileMenu.classList.contains('active')) {
        if (!mobileMenu.contains(e.target) && navToggle && !navToggle.contains(e.target)) {
            mobileMenu.classList.remove('active');
        }
    }
});

// Scroll Top Button
const scrollTopBtn = document.getElementById('scroll-top-btn');
if (scrollTopBtn) {
    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            scrollTopBtn.classList.add('visible');
        } else {
            scrollTopBtn.classList.remove('visible');
        }
    });
    
    scrollTopBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

// Scroll down buttons
document.querySelectorAll('.scroll-down-btn, .scroll-down-btn-small').forEach(btn => {
    btn.addEventListener('click', () => {
        const sections = document.querySelectorAll('.section');
        let currentSection = null;
        
        for (let i = 0; i < sections.length; i++) {
            const rect = sections[i].getBoundingClientRect();
            if (rect.top >= -100 && rect.top <= 200) {
                currentSection = sections[i];
                break;
            }
        }
        
        if (currentSection) {
            const nextSection = currentSection.nextElementSibling;
            if (nextSection && nextSection.classList.contains('section')) {
                nextSection.scrollIntoView({ behavior: 'smooth' });
            }
        } else {
            if (window.scrollY < 100) {
                const secondSection = document.getElementById('info');
                if (secondSection) secondSection.scrollIntoView({ behavior: 'smooth' });
            }
        }
    });
});

// Countdown Timer
function updateCountdown() {
    const weddingDate = new Date(2026, 4, 23, 9, 0, 0);
    const now = new Date();
    const diff = weddingDate - now;
    
    const daysEl = document.getElementById('days');
    const hoursEl = document.getElementById('hours');
    const minutesEl = document.getElementById('minutes');
    const secondsEl = document.getElementById('seconds');
    
    if (diff <= 0) {
        if (daysEl) daysEl.textContent = '00';
        if (hoursEl) hoursEl.textContent = '00';
        if (minutesEl) minutesEl.textContent = '00';
        if (secondsEl) secondsEl.textContent = '00';
        return;
    }
    
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (86400000)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (3600000)) / (1000 * 60));
    const seconds = Math.floor((diff % (60000)) / 1000);
    
    if (daysEl) animateNumber('days', days);
    if (hoursEl) animateNumber('hours', hours);
    if (minutesEl) animateNumber('minutes', minutes);
    if (secondsEl) animateNumber('seconds', seconds);
}

function animateNumber(elementId, newValue) {
    const element = document.getElementById(elementId);
    const oldValue = parseInt(element.textContent);
    if (oldValue !== newValue) {
        element.classList.add('changed');
        setTimeout(() => {
            element.classList.remove('changed');
        }, 300);
    }
    element.textContent = String(newValue).padStart(2, '0');
}

setInterval(updateCountdown, 1000);
updateCountdown();

// FLOATING HEARTS
function createHeart() {
    const heartsContainer = document.getElementById('floating-hearts');
    if (!heartsContainer) return;
    
    const heart = document.createElement('div');
    heart.classList.add('heart-particle');
    heart.innerHTML = '<i class="fas fa-heart"></i>';
    heart.style.left = Math.random() * 100 + '%';
    heart.style.animationDuration = Math.random() * 5 + 8 + 's';
    heart.style.animationDelay = Math.random() * 5 + 's';
    heart.style.fontSize = Math.random() * 15 + 12 + 'px';
    heartsContainer.appendChild(heart);
    
    setTimeout(() => {
        heart.remove();
    }, 13000);
}

setInterval(createHeart, 800);

// FLOATING PETALS
function createPetal() {
    const petalsContainer = document.querySelector('.floating-petals');
    if (!petalsContainer) return;
    
    const petal = document.createElement('div');
    petal.classList.add('petal');
    petal.style.left = Math.random() * 100 + '%';
    petal.style.animationDuration = Math.random() * 8 + 8 + 's';
    petal.style.animationDelay = Math.random() * 5 + 's';
    petal.style.width = Math.random() * 12 + 10 + 'px';
    petal.style.height = petal.style.width;
    petalsContainer.appendChild(petal);
    
    setTimeout(() => {
        petal.remove();
    }, 16000);
}

setInterval(createPetal, 1000);

// URL Parameter for Guest Name
const urlParams = new URLSearchParams(window.location.search);
const guestName = urlParams.get('to') || 'Tamu Undangan';
const homeGuestName = document.getElementById('home-guest-name');
const navGuestName = document.getElementById('nav-guest-name');
if (homeGuestName) homeGuestName.textContent = guestName;
if (navGuestName) navGuestName.textContent = guestName.split(' ')[0];

// Gallery Data - 6 photos
const galleryImages = [
    'assets/galeri/poto1.jpeg',
    'assets/galeri/poto2.jpeg',
    'assets/galeri/poto3.jpeg',
    'assets/galeri/poto4.jpeg',
    'assets/galeri/poto5.jpeg',
    'assets/galeri/poto6.jpeg'
];

const galleryCaptions = [
    'Momen Kebahagiaan Bersama',
    'Cinta yang Tumbuh',
    'Janji Suci',
    'Kebersamaan',
    'Bahagia Selamanya',
    'Cinta Sejati'
];

function loadGallery() {
    const galleryGrid = document.getElementById('gallery-grid');
    if (!galleryGrid) return;
    
    galleryGrid.innerHTML = '';
    galleryImages.forEach((img, index) => {
        const item = document.createElement('div');
        item.className = 'gallery-item';
        item.setAttribute('data-index', index);
        item.innerHTML = `
            <img src="${img}" alt="Gallery ${index + 1}" loading="lazy" onerror="this.src='https://placehold.co/400x400?text=Foto+${index+1}'">
            <div class="gallery-overlay">
                <i class="fas fa-search-plus"></i>
            </div>
        `;
        item.addEventListener('click', () => openLightbox(index));
        galleryGrid.appendChild(item);
        
        // Reveal animation
        setTimeout(() => {
            item.classList.add('revealed');
        }, index * 100);
    });
}

// Lightbox
const lightbox = document.getElementById('lightbox-modal');
const lightboxImg = document.getElementById('lightbox-img');
const lightboxCaption = document.querySelector('.lightbox-caption');
let currentImageIndex = 0;

function openLightbox(index) {
    currentImageIndex = index;
    if (lightboxImg) lightboxImg.src = galleryImages[index];
    if (lightboxCaption) lightboxCaption.textContent = galleryCaptions[index] || `Foto ${index + 1}`;
    if (lightbox) {
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
}

function closeLightbox() {
    if (lightbox) {
        lightbox.classList.remove('active');
        document.body.style.overflow = '';
    }
}

function nextImage() {
    currentImageIndex = (currentImageIndex + 1) % galleryImages.length;
    if (lightboxImg) lightboxImg.src = galleryImages[currentImageIndex];
    if (lightboxCaption) lightboxCaption.textContent = galleryCaptions[currentImageIndex] || `Foto ${currentImageIndex + 1}`;
}

function prevImage() {
    currentImageIndex = (currentImageIndex - 1 + galleryImages.length) % galleryImages.length;
    if (lightboxImg) lightboxImg.src = galleryImages[currentImageIndex];
    if (lightboxCaption) lightboxCaption.textContent = galleryCaptions[currentImageIndex] || `Foto ${currentImageIndex + 1}`;
}

document.querySelector('.lightbox-close')?.addEventListener('click', closeLightbox);
document.querySelector('.lightbox-next')?.addEventListener('click', nextImage);
document.querySelector('.lightbox-prev')?.addEventListener('click', prevImage);

if (lightbox) {
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) closeLightbox();
    });
}

document.addEventListener('keydown', (e) => {
    if (!lightbox || !lightbox.classList.contains('active')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowRight') nextImage();
    if (e.key === 'ArrowLeft') prevImage();
});

// Copy to clipboard function for gifts
window.copyToClipboard = function(text) {
    navigator.clipboard.writeText(text).then(() => {
        Swal.fire({
            icon: 'success',
            title: 'Berhasil Disalin!',
            text: `Nomor rekening ${text} telah disalin.`,
            background: '#fef9ef',
            color: '#2c5e2a',
            confirmButtonColor: '#c9a96e',
            timer: 2000,
            showConfirmButton: false
        });
    }).catch(() => {
        Swal.fire({
            icon: 'error',
            title: 'Gagal',
            text: 'Gagal menyalin nomor rekening.',
            background: '#fef9ef',
            color: '#2c5e2a',
            confirmButtonColor: '#c9a96e'
        });
    });
};

// Google Sheets Integration for RSVP
const GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbxxOGsIEFc8oWWsNdL_-gGjp2u3REhxWVdSCu_EM48El_rfpzHebJ9ICtkzf-YloSKQ/exec';

async function loadRSVPData() {
    const tableBody = document.getElementById('rsvp-table-body');
    if (!tableBody) return;
    
    try {
        const response = await fetch(`${GOOGLE_SCRIPT_URL}?action=getData`);
        const data = await response.json();
        
        if (data && data.length > 0) {
            tableBody.innerHTML = '';
            data.slice(0, 10).forEach(row => {
                const tr = document.createElement('tr');
                tr.innerHTML = `
                    <td>${escapeHtml(row.name)}</td>
                    <td><span style="color:${row.status === 'Hadir' ? '#2d6a4f' : '#bc6c25'}">${row.status}</span></td>
                    <td>${row.guests || 1}</td>
                    <td>${escapeHtml(row.message) || '-'}</td>
                `;
                tableBody.appendChild(tr);
            });
        } else {
            tableBody.innerHTML = '<tr><td colspan="4" style="text-align:center">Belum ada konfirmasi</td></tr>';
        }
    } catch (error) {
        console.error('Error loading RSVP data:', error);
        tableBody.innerHTML = '<tr><td colspan="4" style="text-align:center">Memuat data...</td></tr>';
    }
}

const rsvpForm = document.getElementById('rsvp-form');
if (rsvpForm) {
    rsvpForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const name = document.getElementById('rsvp-name').value.trim();
        const status = document.getElementById('rsvp-status').value;
        const guests = document.getElementById('rsvp-guests').value || 1;
        const message = document.getElementById('rsvp-message').value.trim();
        
        if (!name || !status) {
            Swal.fire({
                icon: 'error',
                title: 'Oops...',
                text: 'Mohon isi nama dan status kehadiran!',
                background: '#fef9ef',
                color: '#2c5e2a',
                confirmButtonColor: '#c9a96e'
            });
            return;
        }
        
        const submitBtn = rsvpForm.querySelector('.btn-submit-glass');
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Mengirim...';
        
        try {
            await fetch(GOOGLE_SCRIPT_URL, {
                method: 'POST',
                mode: 'no-cors',
                headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
                body: new URLSearchParams({
                    action: 'addData',
                    name: name,
                    status: status,
                    guests: guests,
                    message: message,
                    timestamp: new Date().toISOString()
                })
            });
            
            Swal.fire({
                icon: 'success',
                title: 'Terima Kasih!',
                text: `Konfirmasi kehadiran Anda sebagai ${name} telah terkirim.`,
                background: '#fef9ef',
                color: '#2c5e2a',
                confirmButtonColor: '#c9a96e'
            });
            
            rsvpForm.reset();
            loadRSVPData();
            
        } catch (error) {
            console.error('Error:', error);
            Swal.fire({
                icon: 'error',
                title: 'Gagal Mengirim',
                text: 'Terjadi kesalahan. Silahkan coba lagi.',
                background: '#fef9ef',
                color: '#2c5e2a',
                confirmButtonColor: '#c9a96e'
            });
        } finally {
            submitBtn.disabled = false;
            submitBtn.innerHTML = '<i class="fas fa-paper-plane"></i> Kirim Konfirmasi';
        }
    });
}

function escapeHtml(text) {
    if (!text) return '';
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Initialize
loadGallery();
loadRSVPData();