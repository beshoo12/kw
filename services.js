// script.js
document.addEventListener('DOMContentLoaded', () => {
    // Update date and time
    function updateDateTime() {
        const now = new Date();
        const days = ['الأحد', 'الإثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];
        const day = days[now.getDay()];
        const date = now.toLocaleDateString('ar-EG');
        const time = now.toLocaleTimeString('ar-EG', { hour: '2-digit', minute: '2-digit', hour12: true });
        const dateTimeElement = document.getElementById('date-time');
        if (dateTimeElement) {
            dateTimeElement.textContent = `اليوم: ${day}, ${date} - الوقت: ${time}`;
        }
    }
    updateDateTime();
    setInterval(updateDateTime, 1000);

    // Smooth scrolling for navigation
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });

    // Form submission handler
    const form = document.querySelector('.contact-form');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const formData = new FormData(form);
            alert('تم إرسال رسالتك بنجاح! سنتواصل معك قريباً على ' + formData.get('tel'));
            form.reset();
        });
    }

    // Testimonial carousel auto-scroll
    const carousel = document.querySelector('.testimonial-carousel');
    if (carousel) {
        let scrollPosition = 0;
        setInterval(() => {
            scrollPosition += 310; // عرض كل عنصر + هامش
            if (scrollPosition >= carousel.scrollWidth) scrollPosition = 0;
            carousel.scrollTo({ left: scrollPosition, behavior: 'smooth' });
        }, 5000);
    }
});

document.addEventListener('DOMContentLoaded', () => {
    const serviceCards = document.querySelectorAll('.service-card');
    serviceCards.forEach(card => {
        card.addEventListener('click', () => {
            card.classList.toggle('expanded');
        });
    });

    // تفعيل التمرير السلس للأقسام
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });
});