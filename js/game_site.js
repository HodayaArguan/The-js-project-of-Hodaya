
// אנימציות ופונקציונליות
function navigate(section) {
    // console.log(`נווט לקטגוריה: ${section}`);
    // // כאן תוכל להוסיף קוד ניווט אמיתי
    // alert(`נווט ל${section}`);
    if (section === "speed")
        window.location.href = "../html/home.html"
    if (section === "guess")
        window.location.href = "../html/to_guess.html"
    if (section === "home")
        window.location.href = "./game_site.html"
    if (section === "trivia")
        window.location.href = "../html/trivia.html"
}
function startPlaying() {
    console.log('התחלת משחק!');
    const cuurenName = sessionStorage.getItem('currentUser');
    document.getElementById('localName').innerHTML = cuurenName;
    alert(' בהצלחה!! מוזמנים להיות האלופים הבאים שלנו🎮');
}
// עדכון שם השחקן מהזיכרון המקומי
document.addEventListener('DOMContentLoaded', function () {
    const playerNameElement = document.getElementById('localName');
    // כאן תוכל להוסיף קוד לטעינת שם השחקן מקובץ או מסד נתונים

    // הוספת אפקט הקלדה לכותרת
    const titles = document.querySelectorAll('.main-title, .brand-title');
    titles.forEach(title => {
        title.addEventListener('mouseenter', function () {
            this.style.animation = 'none';
            setTimeout(() => {
                this.style.animation = 'pulse 1s ease-in-out';
            }, 10);
        });
    });
});

// אפקט חלקיקים נוסף
function createFloatingParticles() {
    const particles = document.querySelector('.floating-shapes');

    setInterval(() => {
        const particle = document.createElement('div');
        particle.className = 'shape';
        particle.style.width = Math.random() * 50 + 20 + 'px';
        particle.style.height = particle.style.width;
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = '100%';
        particle.style.animationDuration = Math.random() * 3 + 2 + 's';

        particles.appendChild(particle);

        setTimeout(() => {
            if (particle.parentNode) {
                particle.parentNode.removeChild(particle);
            }
        }, 5000);
    }, 3000);
}
createFloatingParticles();
document.addEventListener("DOMContentLoaded", function () {
    startPlaying();
});

