const $ = (id) => document.getElementById(id);

// FITUR 1: Mode gelap / terang
$('themeBtn').onclick = () => {
  const gelap = document.body.classList.toggle('dark');
  $('themeBtn').textContent = gelap ? '☀️' : '🌙';
};

// FITUR 2: Menu untuk layar HP
$('menuBtn').onclick = () => $('menu').classList.toggle('open');
$('menu').onclick = () => $('menu').classList.remove('open');

// FITUR 3: Efek mengetik
const kata = ['Teknologi Informasi', 'Sistem Informasi'];
let k = 0, h = 0, hapus = false;
function ketik() {
  h += hapus ? -1 : 1;
  $('typing').textContent = kata[k].slice(0, h);
  let jeda = hapus ? 50 : 100;
  if (h === kata[k].length) { hapus = true; jeda = 1500; }
  else if (h === 0) { hapus = false; k = (k + 1) % kata.length; }
  setTimeout(ketik, jeda);
}
ketik();

// FITUR 4: Bar skill bergerak saat terlihat di layar
const pengamat = new IntersectionObserver((daftar) => {
  daftar.forEach((d) => {
    if (d.isIntersecting) d.target.querySelector('i').style.width = d.target.querySelector('i').dataset.level + '%';
  });
});
document.querySelectorAll('.skill').forEach((s) => pengamat.observe(s));

// FITUR 5: Filter portfolio
document.querySelectorAll('.filter').forEach((tombol) => {
  tombol.onclick = () => {
    document.querySelector('.filter.active').classList.remove('active');
    tombol.classList.add('active');
    const pilih = tombol.dataset.filter;
    document.querySelectorAll('.project').forEach((p) => {
      p.classList.toggle('hide', pilih !== 'all' && p.dataset.type !== pilih);
    });
  };
});

// FITUR 6: Popup detail proyek
document.querySelectorAll('.detail').forEach((tombol) => {
  tombol.onclick = () => {
    const proyek = tombol.closest('.project');
    $('modalTitle').textContent = proyek.querySelector('h4').textContent;
    $('modalText').textContent = proyek.dataset.info;
    $('modal').showModal();
  };
});
$('closeBtn').onclick = () => $('modal').close();

// FITUR 7: Salin email
$('copyBtn').onclick = () => {
  navigator.clipboard.writeText($('email').textContent)
    .then(() => $('copyBtn').textContent = 'Tersalin ✓')
    .catch(() => alert('Salin manual ya: ' + $('email').textContent));
};

// FITUR 8: Form membuka aplikasi email
$('form').onsubmit = (e) => {
  e.preventDefault();
  const isi = $('pesan').value + '\n\nDari: ' + $('nama').value + ' (' + $('pengirim').value + ')';
  location.href = 'mailto:' + $('email').textContent + '?subject=Pesan dari Website CV&body=' + encodeURIComponent(isi);
};

// FITUR 9: Tombol kembali ke atas
window.onscroll = () => $('topBtn').style.display = scrollY > 400 ? 'block' : 'none';
$('topBtn').onclick = () => scrollTo({ top: 0, behavior: 'smooth' });

// FITUR 10: Pilihan warna tema
document.querySelectorAll('.dot').forEach((titik) => {
  titik.onclick = () => document.body.dataset.color = titik.dataset.color;
});

// FITUR 11: Bagian muncul pelan-pelan saat digulir
const muncul = new IntersectionObserver((daftar) => {
  daftar.forEach((d) => { if (d.isIntersecting) d.target.classList.add('show'); });
}, { threshold: 0.1 });
document.querySelectorAll('section:not(.hero)').forEach((s) => {
  s.classList.add('reveal');
  muncul.observe(s);
});

// Detail: salam otomatis sesuai jam
const jam = new Date().getHours();
$('salam').textContent = jam < 11 ? 'Selamat pagi' : jam < 15 ? 'Selamat siang' : jam < 18 ? 'Selamat sore' : 'Selamat malam';

// Detail: tampilkan angka persentase dari data-level
document.querySelectorAll('.skill').forEach((s) => {
  const angka = document.createElement('b');
  angka.textContent = s.querySelector('i').dataset.level + '%';
  s.insertBefore(angka, s.querySelector('.bar'));
});