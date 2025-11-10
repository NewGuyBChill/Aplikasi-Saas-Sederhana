// navbar
const navbarNav = document.querySelector('.navbar-nav');

document.querySelector('#menu').onclick = () => {
    navbarNav.classList.toggle('active');
};

const hamburger = document.querySelector('#menu');

document.addEventListener('click', function (e) {
    if (!hamburger.contains(e.target) && !navbarNav.contains(e.target)) {
        navbarNav.classList.remove('active');
    }
});

// Drag Scroll untuk Section Fitur
const fiturRow = document.querySelector('.fitur .row');
let isDown = false;
let startX;
let scrollLeft;

if (fiturRow) {
  fiturRow.addEventListener('mousedown', (e) => {
    isDown = true;
    startX = e.pageX;
    scrollLeft = fiturRow.scrollLeft;
  });
  fiturRow.addEventListener('mouseleave', () => {
    isDown = false;
  });
  fiturRow.addEventListener('mouseup', () => {
    isDown = false;
  });
  fiturRow.addEventListener('mousemove', (e) => {
    if (!isDown) return;
    e.preventDefault();
    const x = e.pageX;
    const walk = (x - startX) * 1;
    fiturRow.scrollLeft = scrollLeft - walk;
  });
}

// Tombol navigasi
const btnLeft = document.getElementById('scrollLeft');
const btnRight = document.getElementById('scrollRight');

if (fiturRow && btnLeft && btnRight) {
  btnLeft.addEventListener('click', () => {
    fiturRow.scrollBy({ left: -300, behavior: 'smooth' });
  });
  btnRight.addEventListener('click', () => {
    fiturRow.scrollBy({ left: 300, behavior: 'smooth' });
  });
}

// Drag-scroll untuk section testimoni (desktop saja)
(function() {
  const row = document.querySelector('.testimoni-row');
  if (!row) return;

  // aktifkan drag hanya untuk layar lebar (desktop)
  if (window.innerWidth > 768) {
    let isDown = false;
    let startX;
    let scrollLeft;

    row.addEventListener('mousedown', (e) => {
      isDown = true;
      startX = e.pageX - row.offsetLeft;
      scrollLeft = row.scrollLeft;
    });
    row.addEventListener('mouseleave', () => isDown = false);
    row.addEventListener('mouseup', () => isDown = false);
    row.addEventListener('mousemove', (e) => {
      if (!isDown) return;
      e.preventDefault();
      const x = e.pageX - row.offsetLeft;
      const walk = (x - startX) * 1;
      row.scrollLeft = scrollLeft - walk;
    });
  }
})();

// Tombol navigasi untuk Testimoni
const testiRow = document.querySelector('.testimoni-row');
const testiBtnLeft = document.getElementById('scrollTestiLeft');
const testiBtnRight = document.getElementById('scrollTestiRight');

if (testiRow && testiBtnLeft && testiBtnRight) {
  testiBtnLeft.addEventListener('click', () => {
    testiRow.scrollBy({ left: -300, behavior: 'smooth' });
  });
  testiBtnRight.addEventListener('click', () => {
    testiRow.scrollBy({ left: 300, behavior: 'smooth' });
  });
}

const menuBtn = document.getElementById('menu');
if (menuBtn) {
  menuBtn.addEventListener('click', function(e) {
    e.preventDefault(); 
  });
}