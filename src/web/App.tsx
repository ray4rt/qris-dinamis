import { useState, useCallback } from "react";
import { parseQRIS, convertQRIS, validateQRIS } from "@core/index";
import type { QRISData, ConvertOptions } from "@core/types";
import { Header } from "./components/Header";
import { QRISInput } from "./components/QRISInput";
import { QRISInfo } from "./components/QRISInfo";
import { ConvertForm } from "./components/ConvertForm";
import { QRISResult } from "./components/QRISResult";
import { Footer } from "./components/Footer";
import { Guide } from "./components/Guide";

const cleanQRIS = (v: string) => v.replace(/[\r\n\t]+/g, "").trim();

export default function App() {
  const [qrisString, setQrisString] = useState("");
  const [parsed, setParsed] = useState<QRISData | null>(null);
  const [errors, setErrors] = useState<string[]>([]);
  const [result, setResult] = useState("");

  const handleQRISInput = useCallback((value: string) => {
    setQrisString(value);
    setResult("");
    setErrors([]);
    setParsed(null);

    // Hapus hanya baris baru/tab di sela string dan spasi di ujung; spasi di dalam
    // (mis. nama merchant) adalah bagian data dan tidak boleh dihapus.
    const cleaned = cleanQRIS(value);
    if (!cleaned) return;

    const validation = validateQRIS(cleaned);
    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }

    try {
      const data = parseQRIS(cleaned);
      setParsed(data);
    } catch {
      setErrors(["Data QRIS tidak dapat dibaca."]);
    }
  }, []);

  const handleConvert = useCallback(
    (options: ConvertOptions) => {
      const cleaned = cleanQRIS(qrisString);
      if (!cleaned) return;

      try {
        const converted = convertQRIS(cleaned, options);
        setResult(converted);
        setErrors([]);
      } catch (err) {
        setErrors([
          err instanceof Error ? err.message : "Gagal mengonversi QRIS.",
        ]);
      }
    },
    [qrisString]
  );

  const handleReset = useCallback(() => {
    setQrisString("");
    setParsed(null);
    setErrors([]);
    setResult("");
  }, []);

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="relative z-10 flex-1 w-full max-w-xl mx-auto px-4 -mt-14 pb-8 space-y-4">
        <QRISInput
          value={qrisString}
          onChange={handleQRISInput}
          onReset={handleReset}
          errors={errors}
        />

        {parsed && (
          <>
            <QRISInfo data={parsed} />
            <ConvertForm
              parsed={parsed}
              onConvert={handleConvert}
            />
          </>
        )}

        {result && <QRISResult qrisString={result} />}

        <Guide />
      </main>

      <Footer />
    </div>
  );
}
