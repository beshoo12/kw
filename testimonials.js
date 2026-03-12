document.addEventListener('DOMContentLoaded', () => {
    // تحديث التاريخ والوقت
    function updateDateTime() {
        const now = new Date();
        const days = ['الأحد', 'الإثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];
        const day = days[now.getDay()];
        const date = now.toLocaleDateString('ar-KW', { year: 'numeric', month: 'long', day: 'numeric' });
        const time = now.toLocaleTimeString('ar-KW', { hour: '2-digit', minute: '2-digit', hour12: true });
        const dateTimeElement = document.getElementById('date-time');
        if (dateTimeElement) {
            dateTimeElement.textContent = `اليوم: ${day}, ${date} - الوقت: ${time}`;
        }
    }
    updateDateTime();
    setInterval(updateDateTime, 1000);

    // تمرير سلس للتنقل
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });

    // معالج إرسال النموذج (إذا كان موجود)
    const form = document.querySelector('.contact-form');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const formData = new FormData(form);
            alert('تم إرسال رسالتك بنجاح! سنتواصل معك قريباً على ' + formData.get('tel'));
            form.reset();
        });
    }

    // كريدل تلقائي لآراء العملاء
    const carousel = document.querySelector('.testimonial-carousel');
    if (carousel) {
        let scrollPosition = 0;
        setInterval(() => {
            scrollPosition += 310; // عرض كل عنصر + هامش
            if (scrollPosition >= carousel.scrollWidth) scrollPosition = 0;
            carousel.scrollTo({ left: scrollPosition, behavior: 'smooth' });
        }, 5000);
    }

    // تقييم النجوم
    const stars = document.querySelectorAll('#star-rating i');
    const ratingValue = document.getElementById('rating-value');
    const primaryColor = '#dd8a3c'; // استبدل بقيمة الـ primary من CSS

    stars.forEach((star, index) => {
        star.addEventListener('click', () => {
            ratingValue.value = index + 1;
            stars.forEach((s, i) => {
                s.classList.toggle('active', i <= index);
                s.style.color = i <= index ? primaryColor : '#ccc';
            });
        });
        star.addEventListener('mouseover', () => {
            stars.forEach((s, i) => {
                s.style.color = i <= index ? primaryColor : '#ccc';
            });
        });
        star.addEventListener('mouseout', () => {
            stars.forEach((s, i) => {
                s.style.color = i < ratingValue.value ? primaryColor : '#ccc';
            });
        });
    });

    // إرسال التعليق
    const submitButton = document.getElementById('submit-testi');
    if (submitButton) {
        submitButton.addEventListener('click', () => {
            const input = document.getElementById('testi-input').value;
            const rating = ratingValue.value;
            if (input && rating > 0) {
                alert(`شكرًا على تعليقك! تقييمك: ${rating} نجوم\nتعليقك: ${input}`);
                document.getElementById('testi-input').value = '';
                ratingValue.value = 0;
                stars.forEach(s => s.style.color = '#ccc');
            } else {
                alert('يرجى إدخال تعليق وتقييم!');
            }
        });
    }
});