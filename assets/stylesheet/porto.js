const hamburger = document.querySelector('.header .nav-bar .nav-list .hamburger');
const mobile_menu = document.querySelector('.header .nav-bar .nav-list ul');
const menu_item = document.querySelectorAll('.header .nav-bar .nav-list ul li a');
const header = document.querySelector('.header.container');

const video = document.getElementById("aboutVideo");
const btn = document.getElementById("soundBtn");

  // Toggle sound (klik tombol 🔊)
btn.addEventListener("click", () => {
    video.muted = !video.muted;
    video.volume = 1.0;
    video.play();
    btn.innerText = video.muted ? "🔊" : "🔇";
});

  // Auto play / pause saat scroll (BEST PRACTICE)
const observer = new IntersectionObserver(
    ([entry]) => {
    if (entry.isIntersecting) {
        video.play();
    } else {
        video.pause();
    }
    },
    { threshold: 0.5 }
);

observer.observe(video);

hamburger.addEventListener('click', () => {
	hamburger.classList.toggle('active');
	mobile_menu.classList.toggle('active');
});

document.addEventListener('scroll', () => {
	var scroll_position = window.scrollY;
	if (scroll_position > 250) {
		header.style.backgroundColor = '#29323c';
	} else {
		header.style.backgroundColor = 'transparent';
	}
});

menu_item.forEach((item) => {
	item.addEventListener('click', () => {
		hamburger.classList.toggle('active');
		mobile_menu.classList.toggle('active');
	});
});
