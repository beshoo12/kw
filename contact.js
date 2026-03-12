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

    // معالج إرسال النموذج
    const form = document.querySelector('.contact-form');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const formData = new FormData(form);
            const name = formData.get('name');
            const tel = formData.get('tel');
            if (name && tel) {
                alert(`شكرًا ${name}! تم إرسال رسالتك بنجاح. سنتواصل معك على ${tel} قريبًا.`);
                form.reset();
            } else {
                alert('يرجى ملء جميع الحقول المطلوبة!');
            }
        });
    }
});