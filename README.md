# Kasir Teh Poci

Aplikasi kasir berbasis web untuk mencatat penjualan, pengeluaran, dan stok gerai minuman teh. Data tersimpan di Google Sheets, sehingga tidak perlu memasang server atau database sendiri.

## Kegunaan

- **Mencatat pesanan** offline maupun online, bisa beberapa menu sekaligus, dengan total harga otomatis.
- **Mencatat pengeluaran**, sekaligus menambah stok cup atau rasa bila pengeluaran berupa belanja bahan.
- **Memantau stok** cup dan rasa, termasuk status stok yang menipis.
- **Melihat riwayat transaksi** beserta rinciannya.
- **Merekap ke Google Sheets** secara otomatis, sehingga angka tidak perlu diketik ulang.

## Hak akses

| Fitur | Admin | Kasir |
|---|:---:|:---:|
| Simpan pesanan | ✓ | ✓ |
| Lihat riwayat penjualan | ✓ | ✓ |
| Catat pengeluaran | ✓ | – |
| Lihat dan ubah stok | ✓ | – |
| Batalkan atau hapus transaksi | ✓ | – |

**Batal** mengurangi kembali angka di sheet lalu menghapus riwayat. **Hapus** hanya menghapus catatan riwayat, angka di sheet tetap.

## Cara masuk

1. Admin mendaftarkan email dan peran pengguna di tab `Users`.
2. Pengguna memilih **Daftar atau lupa password**, meminta kode OTP lewat email, lalu membuat password (minimal 8 karakter).
3. Selanjutnya masuk dengan email dan password. Sesi berlaku paling lama 6 jam.

## Teknologi

- **Frontend:** satu file `index.html` (HTML, JavaScript, Tailwind CSS) di GitHub Pages.
- **Backend:** Google Apps Script (tidak disertakan di repo ini).
- **Penyimpanan:** Google Sheets dengan tab `2027`, `Stock Cup`, `Stock Rasa`, `Riwayat Order`, dan `Users`.

## Pemasangan

1. Siapkan Google Sheet berisi tab `2027`, `Stock Cup`, dan `Stock Rasa`.
2. Pasang kode backend di Apps Script, lalu jalankan `siapkanUsers` satu kali.
3. Deploy sebagai **Web app** (Execute as: Me, Who has access: Anyone).
4. Isi `API_URL` di `index.html` dengan URL deployment tersebut.
5. Aktifkan GitHub Pages pada repo.

## Catatan keamanan

Jangan unggah password, email pengguna, atau link Google Sheet ke repo ini.
