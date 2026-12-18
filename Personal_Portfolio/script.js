document.addEventListener('DOMContentLoaded', () => {
    const blobs = document.querySelectorAll('.blob');

    // Mouse Parallax Effect
    document.addEventListener('mousemove', (e) => {
        // Get mouse position relative to center of screen
        const x = (window.innerWidth / 2 - e.clientX) / 50;
        const y = (window.innerHeight / 2 - e.clientY) / 50;

        blobs.forEach((blob, index) => {
            // Different speeds for different blobs to create depth
            const speed = (index + 1) * 0.5;
            
            // We use `translate` to move them, but we must preserve their original animation
            // So we apply the transform to the blob container instead of the blob itself
            // Actually, to keep it simple without breaking CSS animations, we just manipulate the parent container
        });
        
        // Apply a subtle tilt/movement to the main blobs container
        const bgBlobs = document.querySelector('.bg-blobs');
        bgBlobs.style.transform = `translate(${x}px, ${y}px)`;
    });

    // Smooth Scrolling for Nav Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });
});