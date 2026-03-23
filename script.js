// Optional JS for cursor interactivity or extra flair
document.addEventListener('mousemove', (e) => {
    const cards = document.querySelectorAll('.card');
    const x = e.clientX / window.innerWidth - 0.5;
    const y = e.clientY / window.innerHeight - 0.5;
    
    cards.forEach((card, index) => {
        // Ignore if hovered (so hover CSS works)
        if (card.matches(':hover')) return;
        
        const factor = index % 2 === 0 ? 10 : -10;
        card.style.transform = `translate(${x * factor}px, ${y * factor}px)`;
    });
});

// Reset transform on mouse leave window
document.addEventListener('mouseleave', () => {
    const cards = document.querySelectorAll('.card');
    cards.forEach(card => {
        card.style.transform = '';
    });
});
