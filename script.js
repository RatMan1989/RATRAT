document.addEventListener('DOMContentLoaded', () => {
    const links = document.querySelectorAll('.transition-link');
    const overlay = document.getElementById('swirlOverlay');

    // Loop through all links with the transition class
    links.forEach(link => {
        link.addEventListener('click', (e) => {
            // Prevent the browser from instantly changing pages
            e.preventDefault();
            const targetUrl = link.getAttribute('href');

            // Add the 'active' class to start the spin and growth animation
            overlay.classList.add('active');

            // Wait for the animation to finish (800ms) before navigating
            setTimeout(() => {
                window.location.href = targetUrl;
            }, 800); 
        });
    });
});
