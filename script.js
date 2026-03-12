

document.addEventListener('DOMContentLoaded', () => {
    // تحديث التاريخ والوقت
    function updateDateTime() {
        const now = new Date();
        const days = ['الأحد', 'الإثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];
        const day = days[now.getDay()];
        const date = now.toLocaleDateString('ar-EG', { year: 'numeric', month: 'long', day: 'numeric' });
        const time = now.toLocaleTimeString('ar-EG', { hour: '2-digit', minute: '2-digit', hour12: true });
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

    // معالج إرسال النموذج
    const form = document.querySelector('.contact-form');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const formData = new FormData(form);
            alert('تم إرسال رسالتك بنجاح! سنتواصل معك قريباً على ' + formData.get('tel'));
            form.reset();
        });
    }

    // كريدل تلقائي للشهادات
    const carousel = document.querySelector('.testimonial-carousel');
    if (carousel) {
        let scrollPosition = 0;
        setInterval(() => {
            scrollPosition += 310;
            if (scrollPosition >= carousel.scrollWidth) scrollPosition = 0;
            carousel.scrollTo({ left: scrollPosition, behavior: 'smooth' });
        }, 5000);
    }

    // إضافة مؤشر الصفحة الحالية
    const navLinks = document.querySelectorAll('.nav-link');
    const currentPath = window.location.pathname.split('/').pop() || 'index.html';
    navLinks.forEach(link => {
        const href = link.getAttribute('href');
        if (href === currentPath) {
            link.classList.add('active');
            console.log(`الصفحة الحالية: ${currentPath}, الرابط المطابق: ${href}`);
        }
    });

    // زر الطلب
    const orderBtn = document.querySelector('.order-btn');
    if (orderBtn) {
        orderBtn.addEventListener('click', () => {
            window.location.href = './contact.html';
        });
    }

    // إعداد التقييم بالنجوم
    const testimonialInput = document.getElementById('testimonial-input');
    const starRating = document.getElementById('star-rating');
    const ratingValue = document.getElementById('rating-value');
    const submitButton = document.getElementById('submit-testimonial');
    const testimonialsContainer = document.querySelector('.testimonials-container');
    let currentRating = 0;

    if (starRating) {
        starRating.addEventListener('click', (e) => {
            const stars = starRating.querySelectorAll('i');
            const clickedStar = e.target;
            if (clickedStar.classList.contains('fas')) {
                currentRating = Array.from(stars).indexOf(clickedStar) + 1;
                stars.forEach((star, index) => {
                    if (index < currentRating) {
                        star.classList.add('active');
                    } else {
                        star.classList.remove('active');
                    }
                });
                if (ratingValue) ratingValue.value = currentRating;
            }
        });
    }

    // إرسال التعليق إلى Firebase
    if (submitButton && testimonialInput) {
        submitButton.addEventListener('click', () => {
            const testimonialText = testimonialInput.value.trim();
            if (testimonialText && currentRating > 0) {
                db.collection('testimonials').add({
                    text: testimonialText,
                    author: "زبون جديد",
                    rating: currentRating,
                    timestamp: new Date()
                }).then(() => {
                    alert('تم إرسال تعليقك بنجاح!');
                    if (testimonialInput) testimonialInput.value = '';
                    if (ratingValue) ratingValue.value = '0';
                    if (starRating) starRating.querySelectorAll('i').forEach(star => star.classList.remove('active'));
                    loadTestimonials();
                }).catch(error => {
                    console.error('خطأ في الإرسال:', error);
                });
            } else {
                alert('يرجى إدخال تعليق واختيار تقييم!');
            }
        });
    }

    // تحميل الشهادات من Firebase
    function loadTestimonials() {
        if (testimonialsContainer) {
            testimonialsContainer.innerHTML = '';
            db.collection('testimonials').orderBy('timestamp', 'desc').limit(5).get()
                .then(querySnapshot => {
                    querySnapshot.forEach(doc => {
                        const data = doc.data();
                        const testimonialDiv = document.createElement('div');
                        testimonialDiv.classList.add('testimonial-quote');
                        testimonialDiv.innerHTML = `
                            <p>${data.text}</p>
                            <span class="testimonial-author">${data.author}</span>
                            <div class="rating"><span class="star">${'★'.repeat(data.rating)}${'☆'.repeat(5 - data.rating)}</span></div>
                        `;
                        testimonialsContainer.appendChild(testimonialDiv);
                    });
                }).catch(error => {
                    console.error('خطأ في التحميل:', error);
                });
        }
    }

    // تحميل الشهادات عند تحميل الصفحة
    window.addEventListener('load', loadTestimonials);
});




document.addEventListener('DOMContentLoaded', () => {
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('nav-links');

    if (!hamburger || !navLinks) {
        console.error('Error: Hamburger or Nav Links element not found! Check IDs in HTML.');
        return;
    }

    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('show');
        hamburger.classList.toggle('active');
        console.log('Hamburger clicked! Nav Links class:', navLinks.className); // للتأكد من الـ class
    });

    function initAccordion() {
        console.log('Accordion initialized');
    }
    initAccordion();
});