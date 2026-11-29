import { useEffect, useMemo, useRef, useState } from "react";
import QRCode from "qrcode";
import { parseQRIS } from "@core/index";

interface Props {
  qrisString: string;
}

export function QRISResult({ qrisString }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState("");

  const parsed = useMemo(() => parseQRIS(qrisString), [qrisString]);

  useEffect(() => {
    if (canvasRef.current && qrisString) {
      QRCode.toCanvas(canvasRef.current, qrisString, {
        width: 280,
        margin: 2,
        color: {
          dark: "#000000",
          light: "#FFFFFF",
        },
        errorCorrectionLevel: "M",
      });
    }
  }, [qrisString]);

  const handleCopy = async () => {
    setCopyError("");
    try {
      await navigator.clipboard.writeText(qrisString);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopyError(
        "Gagal menyalin otomatis. Pilih teks string di atas lalu salin secara manual."
      );
    }
  };

  const handleDownload = async () => {
    // Unduh dalam resolusi tinggi agar tetap tajam saat dicetak
    const dataUrl = await QRCode.toDataURL(qrisString, {
      width: 1024,
      margin: 2,
      errorCorrectionLevel: "M",
    });
    const safeName =
      parsed.merchantName
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "") || "merchant";
    const link = document.createElement("a");
    link.download = `qris-dinamis-${safeName}-${parsed.amount ?? ""}.png`;
    link.href = dataUrl;
    link.click();
  };

  return (
    <div className="rounded-2xl bg-white dark:bg-primary-900/60 shadow-card overflow-hidden">
      <div className="px-4 py-3.5 border-b bg-primary-50/70 dark:bg-primary-900/40">
        <h2 className="text-sm font-bold flex items-center gap-2 text-primary-800 dark:text-primary-100">
          <svg className="w-4 h-4 text-green-500" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          Hasil QRIS Dinamis
        </h2>
      </div>

      <div className="p-6 flex flex-col items-center space-y-4">
        {/* QR Code */}
        <div className="bg-white p-3 rounded-2xl shadow-card border border-primary-100">
          <canvas ref={canvasRef} role="img" aria-label="Kode QR QRIS dinamis" />
        </div>

        {/* Info */}
        <div className="text-center space-y-1">
          <p className="text-sm font-medium">{parsed.merchantName}</p>
          <p className="text-3xl font-extrabold text-primary-700 dark:text-accent-400">
            Rp {Number(parsed.amount ?? 0).toLocaleString("id-ID")}
          </p>
          {parsed.tipIndicator === "fixed" && parsed.tipFixed && (
            <p className="text-xs text-primary-700/70 dark:text-primary-200/70">
              + Biaya layanan Rp {Number(parsed.tipFixed).toLocaleString("id-ID")}
            </p>
          )}
          {parsed.tipIndicator === "percentage" && parsed.tipPercentage && (
            <p className="text-xs text-primary-700/70 dark:text-primary-200/70">
              + Biaya layanan {parsed.tipPercentage}%
            </p>
          )}
        </div>

        {/* QRIS String */}
        <div className="w-full">
          <div className="bg-primary-50 dark:bg-primary-950/60 rounded-xl p-3 break-all font-mono text-xs text-primary-800/80 dark:text-primary-200/80 max-h-24 overflow-y-auto">
            {qrisString}
          </div>
        </div>

        {copyError && (
          <p role="alert" className="w-full text-xs text-red-600 dark:text-red-400">
            {copyError}
          </p>
        )}

        <p className="w-full text-xs leading-relaxed text-primary-700/70 dark:text-primary-200/70">
          Lakukan uji pembayaran kecil sebelum QR ini digunakan untuk pelanggan.
        </p>

        {/* Action buttons */}
        <div className="flex gap-2 w-full">
          <button
            onClick={handleCopy}
            className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-primary-200 dark:border-primary-700 hover:bg-primary-50 dark:hover:bg-primary-800/50 text-sm font-medium transition-colors"
          >
            {copied ? (
              <>
                <svg className="w-4 h-4 text-green-500" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                </svg>
                Tersalin!
              </>
            ) : (
              <>
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15.666 3.888A2.25 2.25 0 0013.5 2.25h-3c-1.03 0-1.9.693-2.166 1.638m7.332 0c.055.194.084.4.084.612v0a.75.75 0 01-.75.75H9.75a.75.75 0 01-.75-.75v0c0-.212.03-.418.084-.612m7.332 0c.646.049 1.288.11 1.927.184 1.1.128 1.907 1.077 1.907 2.185V19.5a2.25 2.25 0 01-2.25 2.25H6.75A2.25 2.25 0 014.5 19.5V6.257c0-1.108.806-2.057 1.907-2.185a48.208 48.208 0 011.927-.184" />
                </svg>
                Salin String
              </>
            )}
          </button>

          <button
            onClick={handleDownload}
            className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-accent-500 hover:bg-accent-400 text-primary-900 text-sm font-bold shadow-sm transition-colors"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3" />
            </svg>
            Unduh QR
          </button>
        </div>
      </div>
    </div>
  );
}
