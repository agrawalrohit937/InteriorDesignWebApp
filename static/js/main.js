// Load design styles on page load
document.addEventListener('DOMContentLoaded', async () => {
    await loadStyles();
    setupFormHandler();
    setupSmoothScrolling();
    animateOnScroll();
});

// Load design styles from API
async function loadStyles() {
    try {
        const response = await fetch('/api/styles');
        const styles = await response.json();
        displayStyles(styles);
    } catch (error) {
        console.error('Error loading styles:', error);
    }
}

// Display styles in the grid
function displayStyles(styles) {
    const stylesGrid = document.getElementById('stylesGrid');
    if (!stylesGrid) return;

    stylesGrid.innerHTML = '';

    Object.keys(styles).forEach((key, index) => {
        const style = styles[key];
        const card = createStyleCard(style, index);
        stylesGrid.appendChild(card);
    });
}

// Create a style card element
function createStyleCard(style, index) {
    const card = document.createElement('div');
    card.className = 'style-card';
    card.style.animationDelay = `${index * 0.1}s`;

    const colorSwatches = style.colors.map(color => 
        `<div class="color-swatch" style="background-color: ${color}"></div>`
    ).join('');

    const features = style.features.map(feature => 
        `<li>${feature}</li>`
    ).join('');

    card.innerHTML = `
        <h3>${style.name}</h3>
        <p>${style.description}</p>
        <div class="color-palette">
            ${colorSwatches}
        </div>
        <ul class="features-list">
            ${features}
        </ul>
    `;

    return card;
}

// Setup contact form handler
function setupFormHandler() {
    const form = document.getElementById('contactForm');
    if (!form) return;

    form.addEventListener('submit', async (e) => {
        e.preventDefault();

        const submitBtn = form.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        submitBtn.innerHTML = '<span class="loading"></span>';
        submitBtn.disabled = true;

        const formData = {
            name: form.name.value,
            email: form.email.value,
            style: form.style.value,
            room: form.room.value,
            budget: form.budget.value
        };

        try {
            const response = await fetch('/api/submit-project', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(formData)
            });

            const result = await response.json();

            if (result.status === 'success') {
                showSuccessMessage('Thank you! We\'ll contact you soon to discuss your project.');
                form.reset();
            }
        } catch (error) {
            console.error('Error submitting form:', error);
            showSuccessMessage('Oops! Something went wrong. Please try again.', true);
        } finally {
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
        }
    });
}

// Show success message
function showSuccessMessage(message, isError = false) {
    const messageDiv = document.getElementById('successMessage');
    if (!messageDiv) return;

    messageDiv.textContent = message;
    messageDiv.className = isError ? 'error-message' : 'success-message';
    messageDiv.style.display = 'block';

    setTimeout(() => {
        messageDiv.style.display = 'none';
    }, 5000);
}

// Smooth scrolling for anchor links
function setupSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href === '#') return;

            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Animate elements on scroll
function animateOnScroll() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, {
        threshold: 0.1
    });

    document.querySelectorAll('.style-card, .section-header').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
}

// Add parallax effect to hero visual boxes
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const visualBoxes = document.querySelectorAll('.visual-box');
    
    visualBoxes.forEach((box, index) => {
        const speed = (index + 1) * 0.05;
        box.style.transform = `translateY(${scrolled * speed}px)`;
    });
});