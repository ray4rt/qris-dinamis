import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      fontFamily: {
        sans: [
          '"Plus Jakarta Sans"',
          "ui-sans-serif",
          "system-ui",
          "-apple-system",
          "Segoe UI",
          "Roboto",
          "sans-serif",
        ],
      },
      colors: {
        // Biru navy ala Livin' Merchant
        primary: {
          50: "#eef4fb",
          100: "#d8e6f6",
          200: "#b0cdec",
          300: "#79a9dc",
          400: "#4483c7",
          500: "#1a62b0",
          600: "#0b4c96",
          700: "#003d79",
          800: "#003061",
          900: "#00244a",
          950: "#001a35",
        },
        // Kuning emas sebagai aksen / tombol utama
        accent: {
          50: "#fff9e6",
          100: "#fff0bf",
          200: "#ffe38a",
          300: "#ffd65c",
          400: "#ffc82e",
          500: "#ffb700",
          600: "#e09f00",
          700: "#b27c00",
        },
      },
      boxShadow: {
        card: "0 6px 20px -6px rgba(0, 61, 121, 0.18)",
      },
    },
  },
  plugins: [],
} satisfies Config;
