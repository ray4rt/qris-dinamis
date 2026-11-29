import type { QRISData } from "@core/types";

interface Props {
  data: QRISData;
}

const CURRENCY_MAP: Record<string, string> = {
  "360": "IDR (Rupiah)",
  "840": "USD (Dolar AS)",
};

const MCC_MAP: Record<string, string> = {
  "4111": "Transportasi",
  "4121": "Taksi",
  "4814": "Telekomunikasi",
  "5311": "Toserba",
  "5411": "Toko Kelontong / Supermarket",
  "5499": "Toko Makanan",
  "5812": "Restoran / Tempat Makan",
  "5814": "Makanan Cepat Saji",
  "5912": "Apotek",
  "5999": "Toko Ritel",
  "7299": "Jasa Lainnya",
  "8011": "Layanan Kesehatan",
  "8999": "Jasa Profesional",
};

export function QRISInfo({ data }: Props) {
  const merchantInfo = data.merchantAccountInfo[0];
  const issuer = merchantInfo?.globallyUniqueId || "-";
  // NMID (National Merchant ID) tercantum pada akun dengan GUID ID.CO.QRIS.WWW
  const qrisAccount = data.merchantAccountInfo.find((m) =>
    m.globallyUniqueId.toUpperCase().includes("QRIS.WWW")
  );
  const nmid = qrisAccount?.fields.find((f) => f.tag === "02")?.value;

  return (
    <div className="rounded-2xl bg-white dark:bg-primary-900/60 shadow-card overflow-hidden">
      <div className="px-4 py-3.5 border-b bg-primary-50/70 dark:bg-primary-900/40">
        <h2 className="text-sm font-bold flex items-center gap-2 text-primary-800 dark:text-primary-100">
          <svg className="w-4 h-4 text-primary-600 dark:text-accent-400" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M11.25 11.25l.041-.02a.75.75 0 011.063.852l-.708 2.836a.75.75 0 001.063.853l.041-.021M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9-3.75h.008v.008H12V8.25z" />
          </svg>
          Informasi QRIS
        </h2>
      </div>
      <div className="divide-y">
        <InfoRow label="Nama Merchant" value={data.merchantName || "-"} />
        <InfoRow label="Kota" value={data.merchantCity || "-"} />
        {data.postalCode && <InfoRow label="Kode Pos" value={data.postalCode} />}
        {nmid && <InfoRow label="NMID" value={nmid} />}
        <InfoRow label="Penyelenggara" value={issuer} />
        <InfoRow
          label="Jenis QRIS"
          value={
            <span
              className={`inline-flex px-2 py-0.5 rounded-full text-xs font-medium ${
                data.method === "static"
                  ? "bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400"
                  : "bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400"
              }`}
            >
              {data.method === "static" ? "Statis" : "Dinamis"}
            </span>
          }
        />
        <InfoRow
          label="Kategori Usaha"
          value={MCC_MAP[data.merchantCategoryCode] ?? `Kode ${data.merchantCategoryCode}`}
        />
        <InfoRow
          label="Mata Uang"
          value={CURRENCY_MAP[data.currency] ?? data.currency}
        />
        {data.amount && <InfoRow label="Nominal" value={`Rp ${Number(data.amount).toLocaleString("id-ID")}`} />}
      </div>
    </div>
  );
}

function InfoRow({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="px-4 py-2.5 flex items-center justify-between gap-4">
      <span className="text-sm text-primary-700/70 dark:text-primary-200/70 shrink-0">{label}</span>
      <span className="text-sm font-medium text-right break-words min-w-0">{value}</span>
    </div>
  );
}
