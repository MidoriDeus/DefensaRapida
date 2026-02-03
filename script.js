// DefensaRapida Logic

document.addEventListener('DOMContentLoaded', () => {

    // Shake Effect Interval
    const headline = document.querySelector('.shake-anim');
    if (headline) {
        setInterval(() => {
            headline.style.transform = 'translateX(-5px)';
            setTimeout(() => { headline.style.transform = 'translateX(5px)'; }, 50);
            setTimeout(() => { headline.style.transform = 'translateX(-5px)'; }, 100);
            setTimeout(() => { headline.style.transform = 'translateX(5px)'; }, 150);
            setTimeout(() => { headline.style.transform = 'translateX(0)'; }, 200);
        }, 5000); // Shake every 5 seconds
    }

    // Mobile Menu
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');

    if (hamburger) {
        hamburger.addEventListener('click', () => {
            if (navLinks.style.display === 'flex') {
                navLinks.style.display = 'none';
            } else {
                navLinks.style.display = 'flex';
                navLinks.style.flexDirection = 'column';
                navLinks.style.position = 'absolute';
                navLinks.style.top = '100%';
                navLinks.style.left = '0';
                navLinks.style.width = '100%';
                navLinks.style.background = '#111';
                navLinks.style.padding = '20px';
                navLinks.style.zIndex = '999';
            }
        });
    }
});
