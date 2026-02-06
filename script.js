/* Typing Animation */
var typed = new Typed(".typing-text", {
    strings: ["Student", "Tech Enthusiast", "Learner", "Future Developer"],
    typeSpeed: 100,
    backSpeed: 60,
    backDelay: 1000,
    loop: true
});

/* Copy Email Function */
const copyBtn = document.getElementById('copy-btn');
const emailText = document.getElementById('email-text').innerText;
const copyMsg = document.getElementById('copy-msg');

if(copyBtn) {
    copyBtn.addEventListener('click', () => {
        navigator.clipboard.writeText(emailText).then(() => {
            copyMsg.style.display = 'block';
            copyBtn.innerHTML = '<i class="fa-solid fa-check"></i> Copied';
            
            setTimeout(() => {
                copyMsg.style.display = 'none';
                copyBtn.innerHTML = '<i class="fa-solid fa-copy"></i> Copy';
            }, 2000);
        });
    });
}

/* Scroll Reveal Animation */
const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add('show');
        }
    });
});

const hiddenElements = document.querySelectorAll('.hidden');
hiddenElements.forEach((el) => observer.observe(el));

/* Active Link on Scroll */
let sections = document.querySelectorAll('section');
let navLinks = document.querySelectorAll('header nav a');

window.onscroll = () => {
    sections.forEach(sec => {
        let top = window.scrollY;
        let offset = sec.offsetTop - 150;
        let height = sec.offsetHeight;
        let id = sec.getAttribute('id');

        if(top >= offset && top < offset + height) {
            navLinks.forEach(links => {
                links.classList.remove('active');
                document.querySelector('header nav a[href*=' + id + ']').classList.add('active');
            });
        };
    });
};