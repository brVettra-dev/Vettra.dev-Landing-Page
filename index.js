// Scroll reveal
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('.reveal').forEach((el, i) => {
    el.style.transitionDelay = (i % 3) * 0.08 + 's';
    observer.observe(el);
});

// CTA button feedback
document.querySelector('.cta-submit').addEventListener('click', function() {
    const input = document.querySelector('.cta-input');
    if (input.value && input.value.includes('@')) {
        this.textContent = 'Enviado \u2713';
        this.style.background = '#1a1a1a';
        this.style.color = '#888';
        input.value = '';
        setTimeout(() => {
            this.textContent = 'Falar com a gente';
            this.style.background = '';
            this.style.color = '';
        }, 3000);
    } else {
        input.style.borderColor = 'rgba(255,80,80,0.5)';
        setTimeout(() => input.style.borderColor = '', 1500);
    }
});