document.addEventListener("DOMContentLoaded", () => {
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('img-agrandie');
    const fermer = document.querySelector('.fermer');
    
    // On sélectionne les images à l'intérieur des figures
    const images = document.querySelectorAll('.grille-photos img');

    images.forEach(img => {
        img.onclick = () => {
            lightbox.style.display = "block";
            lightboxImg.src = img.src;
        };
    });

    // Fermer avec la croix
    fermer.onclick = () => {
        lightbox.style.display = "none";
    };

    // Fermer en cliquant sur le fond noir
    lightbox.onclick = (e) => {
        if (e.target !== lightboxImg) {
            lightbox.style.display = "none";
        }
    };
});
