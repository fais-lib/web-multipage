// 1. Toggle menu navigasi di HP (berjalan di semua halaman)
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('show');
    });
}

// 2. Simulasi kirim form (hanya dijalankan jika elemen form ada di halaman tersebut)
const contactForm = document.getElementById('contactForm');
const statusPesan = document.getElementById('statusPesan');

if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const nama = document.getElementById('nama').value;
        
        statusPesan.textContent = `Terima kasih, ${nama}! Pesan Anda berhasil dikirim.`;
        contactForm.reset();
    });
}