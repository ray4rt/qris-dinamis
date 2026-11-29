import { useState } from "react";
import type { QRISData, ConvertOptions } from "@core/types";

interface Props {
  parsed: QRISData;
  onConvert: (options: ConvertOptions) => void;
}

type FeeType = "none" | "fixed" | "percentage";

export function ConvertForm({ parsed, onConvert }: Props) {
  const [amount, setAmount] = useState("");
  const [feeType, setFeeType] = useState<FeeType>("none");
  const [feeValue, setFeeValue] = useState("");
  const [error, setError] = useState("");

  if (parsed.method === "dynamic") {
    return (
      <div className="rounded-2xl bg-green-50 dark:bg-green-950/30 shadow-card border border-green-200 dark:border-green-900 p-4">
        <p className="text-sm text-green-700 dark:text-green-400 flex items-center gap-2">
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          QRIS ini sudah dinamis dengan nominal Rp {Number(parsed.amount ?? 0).toLocaleString("id-ID")}
        </p>
      </div>
    );
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    const amountNum = parseInt(amount, 10);
    if (isNaN(amountNum) || amountNum <= 0) {
      setError("Masukkan nominal lebih dari 0.");
      return;
    }
    if (amount.length > 13) {
      setError("Nominal maksimal 13 digit.");
      return;
    }

    const options: ConvertOptions = { amount: amountNum };

    if (feeType !== "none") {
      const feeNum = parseFloat(feeValue);
      if (isNaN(feeNum) || feeNum <= 0) {
        setError("Masukkan nilai biaya layanan lebih dari 0, atau pilih \"Tanpa\".");
        return;
      }
      if (feeType === "percentage" && feeNum > 100) {
        setError("Biaya layanan persentase tidak boleh lebih dari 100%.");
        return;
      }
      if (feeType === "fixed" && !Number.isInteger(feeNum)) {
        setError("Biaya layanan tetap harus berupa bilangan bulat (Rupiah).");
        return;
      }
      options.fee = { type: feeType, value: feeNum };
    }

    onConvert(options);
  };

  return (
    <form onSubmit={handleSubmit} className="rounded-2xl bg-white dark:bg-primary-900/60 shadow-card overflow-hidden">
      <div className="px-4 py-3.5 border-b bg-primary-50/70 dark:bg-primary-900/40">
        <h2 className="text-sm font-bold flex items-center gap-2 text-primary-800 dark:text-primary-100">
          <svg className="w-4 h-4 text-primary-600 dark:text-accent-400" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18.75a60.07 60.07 0 0115.797 2.101c.727.198 1.453-.342 1.453-1.096V18.75M3.75 4.5v.75A.75.75 0 013 6h-.75m0 0v-.375c0-.621.504-1.125 1.125-1.125H20.25M2.25 6v9m18-10.5v.75c0 .414.336.75.75.75h.75m-1.5-1.5h.375c.621 0 1.125.504 1.125 1.125v9.75c0 .621-.504 1.125-1.125 1.125h-.375m1.5-1.5H21a.75.75 0 00-.75.75v.75m0 0H3.75m0 0h-.375a1.125 1.125 0 01-1.125-1.125V15m1.5 1.5v-.75A.75.75 0 003 15h-.75M15 10.5a3 3 0 11-6 0 3 3 0 016 0zm3 0h.008v.008H18V10.5zm-12 0h.008v.008H6V10.5z" />
          </svg>
          Ubah ke QRIS Dinamis
        </h2>
      </div>

      <div className="p-4 space-y-4">
        {/* Amount */}
        <div>
          <label
            htmlFor="amount-input"
            className="block text-sm font-medium text-primary-900 dark:text-primary-100 mb-1.5"
          >
            Nominal (Rupiah)
          </label>
          <div className="relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-gray-400">
              Rp
            </span>
            <input
              id="amount-input"
              type="text"
              inputMode="numeric"
              autoComplete="off"
              value={amount}
              onChange={(e) => {
                setAmount(e.target.value.replace(/\D/g, "").slice(0, 13));
                setError("");
              }}
              placeholder="0"
              required
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-primary-200 dark:border-primary-700 bg-primary-50/50 dark:bg-primary-950/40 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-colors"
            />
          </div>
        </div>

        {amount && Number(amount) > 0 && (
          <p className="-mt-2 text-xs text-primary-700/70 dark:text-primary-200/70">
            Terbaca: Rp {Number(amount).toLocaleString("id-ID")}
          </p>
        )}

        {/* Service Fee */}
        <div>
          <span className="block text-sm font-medium text-primary-900 dark:text-primary-100 mb-1.5">
            Biaya Layanan (opsional)
          </span>
          <div className="flex gap-2">
            {(["none", "fixed", "percentage"] as const).map((type) => (
              <button
                key={type}
                type="button"
                onClick={() => {
                  setFeeType(type);
                  setFeeValue("");
                  setError("");
                }}
                className={`flex-1 py-2 px-3 rounded-xl text-sm font-medium border transition-colors ${
                  feeType === type
                    ? "border-primary-700 bg-primary-700 text-white dark:border-accent-400 dark:bg-accent-400 dark:text-primary-900"
                    : "border-primary-200 dark:border-primary-700 hover:bg-primary-50 dark:hover:bg-primary-800/50"
                }`}
              >
                {type === "none" ? "Tanpa" : type === "fixed" ? "Tetap (Rp)" : "Persen (%)"}
              </button>
            ))}
          </div>
        </div>

        {feeType !== "none" && (
          <div>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-gray-400">
                {feeType === "fixed" ? "Rp" : "%"}
              </span>
              <input
                type="number"
                aria-label={feeType === "fixed" ? "Biaya layanan tetap (Rupiah)" : "Biaya layanan persentase"}
                value={feeValue}
                onChange={(e) => {
                  setFeeValue(e.target.value);
                  setError("");
                }}
                placeholder="0"
                min="0"
                step={feeType === "percentage" ? "0.1" : "1"}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-primary-200 dark:border-primary-700 bg-primary-50/50 dark:bg-primary-950/40 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-colors"
              />
            </div>
          </div>
        )}

        {error && (
          <p role="alert" className="text-sm text-red-600 dark:text-red-400">
            {error}
          </p>
        )}

        <button
          type="submit"
          className="w-full py-3.5 px-4 rounded-xl bg-accent-500 hover:bg-accent-400 text-primary-900 font-bold text-sm shadow-sm transition-colors focus:outline-none focus:ring-2 focus:ring-accent-500/40"
        >
          Buat QRIS Dinamis
        </button>
      </div>
    </form>
  );
}
