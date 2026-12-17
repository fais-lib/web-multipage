// =========================================================
// BAGIAN 1: LOGIKA MENU RESPONSIF (UNTUK LAYAR HP)
// =========================================================

// Mengambil elemen tombol garis tiga dan daftar menu dari HTML berdasarkan ID-nya
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

// Mengecek apakah kedua elemen tersebut ada di halaman yang sedang dibuka
if (menuToggle && navLinks) {
    // Menambahkan pendengar aksi 'click' pada tombol menuToggle
    menuToggle.addEventListener('click', () => {
        // toggle() akan menambah class 'show' jika belum ada, dan menghapusnya jika sudah ada
        navLinks.classList.toggle('show');
    });
}


// =========================================================
// BAGIAN 2: LOGIKA SIMULASI FORM KONTAK (KHUSUS HALAMAN KONTAK)
// =========================================================

// Mengambil elemen form dan paragraf status pesan
const contactForm = document.getElementById('contactForm');
const statusPesan = document.getElementById('statusPesan');

// Mengecek apakah elemen contactForm ada di halaman ini
// (Penting agar tidak muncul error di halaman lain yang tidak punya form)
if (contactForm) {
    // Menjalankan fungsi saat form di-submit (tombol Kirim ditekan)
    contactForm.addEventListener('submit', function(e) {
        // Mencegah perilaku bawaan browser yang me-refresh halaman saat form dikirim
        e.preventDefault();
        
        // Mengambil teks yang diketik pengguna di dalam input id="nama"
        const nama = document.getElementById('nama').value;
        
        // Menampilkan pesan balasan ke dalam elemen <p id="statusPesan">
        statusPesan.textContent = `Terima kasih, ${nama}! Pesan Anda berhasil dikirim.`;
        
        // Mengosongkan kembali seluruh isi form setelah berhasil dikirim
        contactForm.reset();
    });
}