export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-auto border-t py-8">
      <div className="max-w-xl mx-auto px-4 text-center space-y-3">
        <p className="text-sm font-semibold text-primary-800 dark:text-primary-100">
          QRIS Dinamis
        </p>

        <p className="text-xs leading-relaxed text-primary-700/70 dark:text-primary-200/70">
          QRIS (Quick Response Code Indonesian Standard) adalah standar kode QR
          pembayaran nasional yang ditetapkan oleh Bank Indonesia.
        </p>

        <p className="text-xs leading-relaxed text-primary-700/60 dark:text-primary-200/60">
          Aplikasi ini bersifat independen dan tidak berafiliasi dengan Bank
          Indonesia, ASPI, maupun penyelenggara jasa pembayaran mana pun. Seluruh
          proses berjalan di perangkat Anda dan tidak ada data yang dikirim ke
          server. Gunakan hanya untuk QRIS milik Anda sendiri dan sesuai
          ketentuan penyelenggara QRIS Anda.
        </p>

        <div className="flex items-center justify-center gap-3 text-xs text-primary-700/70 dark:text-primary-200/70">
          <span>&copy; {year} QRIS Dinamis</span>
          <span aria-hidden="true">&middot;</span>
          <span>
            Dikembangkan oleh{" "}
            <a
              href="https://github.com/ray4rt"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-primary-700 dark:text-accent-400 hover:underline"
            >
              ray4rt
            </a>
          </span>
          <span aria-hidden="true">&middot;</span>
          <a
            href="https://github.com/ray4rt/qris-dinamis"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:underline"
          >
            Kode Sumber
          </a>
        </div>
      </div>
    </footer>
  );
}
