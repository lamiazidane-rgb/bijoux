
const slides = document.querySelectorAll('.slide');
const dots = document.querySelectorAll('.dot');
let currentSlide = 0;
let slideInterval;

function showSlide(index) {
    slides.forEach((slide, i) => {
        slide.classList.toggle('active', i === index);
    });
    dots.forEach((dot, i) => {
        dot.classList.toggle('active', i === index);
    });
    currentSlide = index;
}

function nextSlide() {
    let newIndex = (currentSlide + 1) % slides.length;
    showSlide(newIndex);
}

function startSlider() {
    slideInterval = setInterval(nextSlide, 5000);
}

function stopSlider() {
    clearInterval(slideInterval);
}

dots.forEach((dot, idx) => {
    dot.addEventListener('click', () => {
        stopSlider();
        showSlide(idx);
        startSlider();
    });
});


startSlider();


const shopNowBtn = document.getElementById('shopNowBtn');
const shopGoldBtn = document.getElementById('shopGoldNowBtn');
const discoverGiftBtn = document.getElementById('discoverGiftBtn');

if (shopNowBtn) {
    shopNowBtn.addEventListener('click', (e) => {
        e.preventDefault();
        alert(" Bienvenue dans notre boutique exclusive. Découvrez nos dernières collections ");
    });
}

if (shopGoldBtn) {
    shopGoldBtn.addEventListener('click', () => {
        alert("Collection Or 18K : L'élégance intemporelle. Contactez-nous pour une pièce unique ");
    });
}

if (discoverGiftBtn) {
    discoverGiftBtn.addEventListener('click', () => {
        alert(" Coffrets cadeaux Livi Golds : gravure personnalisée et livraison offerte. Rendez-vous en boutique ou en ligne ! ");
    });
}

//NAVIGATION SMOOTH POUR LES ANCRES 
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href === "#" || href === "") return;
        const target = document.querySelector(href);
        if (target) {
            e.preventDefault();
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

//  GESTION DE LA RECHERCHE 
const searchIcon = document.querySelector('.header-icons a:first-child');
if (searchIcon) {
    searchIcon.addEventListener('click', (e) => {
        e.preventDefault();
        alert("Fonctionnalité de recherche - Trouvez le bijou parfait");
    });
}

//  GESTION DU PANIER 
const cartIcon = document.querySelector('.header-icons a:nth-child(2)');
if (cartIcon) {
    cartIcon.addEventListener('click', (e) => {
        e.preventDefault();
        alert(" Votre panier est vide. Ajoutez des bijoux d'exception !");
    });
}

// \GESTION DES FAVORIS 
const wishlistIcon = document.querySelector('.header-icons a:last-child');
if (wishlistIcon) {
    wishlistIcon.addEventListener('click', (e) => {
        e.preventDefault();
        alert(" Connectez-vous pour sauvegarder vos favoris Livi Golds");
    });
}