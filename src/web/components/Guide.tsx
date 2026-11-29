const STEPS = [
  {
    title: "Masukkan QRIS statis",
    desc: "Tempel string QRIS, unggah atau tempel (Ctrl+V) gambar QR, atau pindai langsung dengan kamera.",
  },
  {
    title: "Periksa informasi merchant",
    desc: "Pastikan nama merchant, kota, dan NMID sesuai dengan usaha Anda. Jika ada error, string QRIS belum valid.",
  },
  {
    title: "Isi nominal dan biaya layanan",
    desc: "Masukkan nominal dalam Rupiah. Biaya layanan bersifat opsional, bisa berupa nominal tetap atau persentase.",
  },
  {
    title: "Unduh atau salin hasilnya",
    desc: "Tampilkan QR dinamis kepada pelanggan, atau unduh sebagai gambar PNG untuk dicetak dan dibagikan.",
  },
];

const FAQ = [
  {
    q: "Apa bedanya QRIS statis dan dinamis?",
    a: "QRIS statis tidak memuat nominal, sehingga pembeli mengetikkan sendiri jumlah yang dibayar. QRIS dinamis sudah memuat nominal tertentu, sehingga pembeli cukup memindai dan mengonfirmasi tanpa risiko salah ketik.",
  },
  {
    q: "Apakah data QRIS saya aman?",
    a: "Seluruh proses (membaca, memvalidasi, dan mengonversi) berjalan di browser Anda. String QRIS dan gambar tidak dikirim atau disimpan di server mana pun. Satu-satunya data yang tersimpan di perangkat adalah preferensi tema terang atau gelap.",
  },
  {
    q: "Ke mana dana pembayaran masuk?",
    a: "Tetap ke rekening merchant pemilik QRIS asli. Aplikasi ini hanya menambahkan nominal ke dalam kode, tanpa mengubah data tujuan pembayaran.",
  },
  {
    q: "Mengapa muncul pesan checksum (CRC) tidak cocok?",
    a: "Artinya string QRIS yang dimasukkan terpotong, tidak lengkap, atau sudah berubah. Salin ulang string secara utuh, atau gunakan gambar QR aslinya dengan resolusi yang jelas.",
  },
  {
    q: "Bisakah satu QR dinamis dipakai berkali-kali?",
    a: "Secara teknis bisa, karena kode ini tidak memiliki ID transaksi unik. Karena itu, buat QR baru untuk setiap nominal berbeda, dan selalu cocokkan pembayaran masuk dengan mutasi rekening atau notifikasi dari aplikasi merchant Anda.",
  },
  {
    q: "Apakah biaya layanan pasti tampil di aplikasi pembayar?",
    a: "Tidak selalu. Penampilan biaya layanan bergantung pada aplikasi atau bank pembayar. Lakukan uji transaksi kecil sebelum QR digunakan untuk pelanggan.",
  },
];

export function Guide() {
  return (
    <section
      aria-labelledby="panduan-title"
      className="rounded-2xl bg-white dark:bg-primary-900/60 shadow-card overflow-hidden"
    >
      <div className="px-4 py-3.5 border-b bg-primary-50/70 dark:bg-primary-900/40">
        <h2
          id="panduan-title"
          className="text-sm font-bold flex items-center gap-2 text-primary-800 dark:text-primary-100"
        >
          <svg className="w-4 h-4 text-primary-600 dark:text-accent-400" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" />
          </svg>
          Panduan Pengguna
        </h2>
      </div>

      <div className="p-4 space-y-5">
        <p className="text-sm leading-relaxed text-primary-800/80 dark:text-primary-100/80">
          Aplikasi ini mengubah <strong>QRIS statis</strong> milik merchant
          menjadi <strong>QRIS dinamis</strong> dengan nominal yang sudah
          tertanam di dalam kode. Cocok untuk kasir, tagihan, atau invoice
          dengan jumlah tertentu.
        </p>

        <div>
          <h3 className="text-sm font-bold text-primary-800 dark:text-primary-100 mb-3">
            Cara menggunakan
          </h3>
          <ol className="space-y-3">
            {STEPS.map((step, i) => (
              <li key={step.title} className="flex gap-3">
                <span className="shrink-0 w-6 h-6 rounded-full bg-accent-500 text-primary-900 text-xs font-bold flex items-center justify-center">
                  {i + 1}
                </span>
                <div>
                  <p className="text-sm font-semibold">{step.title}</p>
                  <p className="text-xs leading-relaxed text-primary-700/70 dark:text-primary-200/70">
                    {step.desc}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div>
          <h3 className="text-sm font-bold text-primary-800 dark:text-primary-100 mb-2">
            Pertanyaan yang sering diajukan
          </h3>
          <div className="divide-y rounded-xl border">
            {FAQ.map((item) => (
              <details key={item.q} className="group px-3 py-2.5">
                <summary className="cursor-pointer list-none flex items-center justify-between gap-3 text-sm font-medium">
                  {item.q}
                  <svg className="w-4 h-4 shrink-0 transition-transform group-open:rotate-180" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                  </svg>
                </summary>
                <p className="mt-2 text-xs leading-relaxed text-primary-700/80 dark:text-primary-200/80">
                  {item.a}
                </p>
              </details>
            ))}
          </div>
        </div>

        <div className="rounded-xl bg-accent-50 dark:bg-accent-500/10 border border-accent-200 dark:border-accent-500/30 p-3">
          <p className="text-xs leading-relaxed text-accent-700 dark:text-accent-300">
            <strong>Penting:</strong> Gunakan hanya untuk QRIS milik Anda
            sendiri. Hasil konversi tidak diterbitkan oleh penyelenggara QRIS
            Anda, sehingga penerimaannya bergantung pada kebijakan bank atau
            penyelenggara terkait. Selalu uji dengan transaksi kecil sebelum
            digunakan secara luas.
          </p>
        </div>
      </div>
    </section>
  );
}
