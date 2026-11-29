import { calculateCRC16 } from "./crc16";
import { parseTLV } from "./parser";
import type { ValidationResult } from "./types";

/**
 * Validate a QRIS string for structural correctness.
 */
export function validateQRIS(qrisString: string): ValidationResult {
  const errors: string[] = [];

  if (!qrisString || qrisString.trim().length === 0) {
    return { valid: false, errors: ["String QRIS masih kosong."] };
  }

  const str = qrisString.trim();

  // Must start with payload format indicator "000201"
  if (!str.startsWith("000201")) {
    errors.push(
      'Data ini bukan QRIS yang valid: harus diawali "000201".'
    );
  }

  // Minimum length check (header + CRC = at least 20 chars)
  if (str.length < 20) {
    errors.push("String QRIS terlalu pendek.");
    return { valid: false, errors };
  }

  // CRC validation
  if (str.substring(str.length - 8, str.length - 4) !== "6304") {
    errors.push("Struktur CRC tidak ditemukan di akhir data (harus berakhir dengan 6304XXXX).");
  }

  const dataWithoutCRC = str.substring(0, str.length - 4);
  const declaredCRC = str.substring(str.length - 4);
  const calculatedCRC = calculateCRC16(dataWithoutCRC);

  if (declaredCRC.toUpperCase() !== calculatedCRC) {
    errors.push(
      `Checksum (CRC) tidak cocok: seharusnya ${calculatedCRC}, tetapi tertulis ${declaredCRC.toUpperCase()}. Data kemungkinan terpotong atau rusak.`
    );
  }

  // Try to parse TLV structure
  const elements = parseTLV(str);

  if (elements.length === 0) {
    errors.push("Struktur data QRIS tidak dapat dibaca.");
    return { valid: false, errors };
  }

  // Seluruh string harus habis terbaca (tidak ada data terpotong/sisa)
  const consumed = elements.reduce((n, e) => n + 4 + e.length, 0);
  if (consumed !== str.length) {
    errors.push("Struktur data QRIS tidak lengkap atau panjang field tidak sesuai.");
  }

  // Check required tags
  const tags = new Set(elements.map((e) => e.tag));

  const requiredTags = [
    { tag: "00", name: "Payload Format Indicator" },
    { tag: "01", name: "Point of Initiation Method" },
    { tag: "52", name: "Merchant Category Code" },
    { tag: "53", name: "Transaction Currency" },
    { tag: "58", name: "Country Code" },
    { tag: "59", name: "Merchant Name" },
    { tag: "60", name: "Merchant City" },
    { tag: "63", name: "CRC" },
  ];

  for (const req of requiredTags) {
    if (!tags.has(req.tag)) {
      errors.push(`Field wajib tidak ditemukan: tag ${req.tag} (${req.name}).`);
    }
  }

  // Check Point of Initiation Method value
  const method = elements.find((e) => e.tag === "01");
  if (method && method.value !== "11" && method.value !== "12") {
    errors.push(
      `Metode inisiasi tidak valid: "${method.value}" (harus "11" atau "12").`
    );
  }

  // Check at least one merchant account info exists (tags 26-51)
  const hasMerchant = elements.some((e) => {
    const n = parseInt(e.tag, 10);
    return n >= 26 && n <= 51;
  });
  if (!hasMerchant) {
    errors.push("Informasi akun merchant (tag 26-51) tidak ditemukan.");
  }

  return { valid: errors.length === 0, errors };
}
