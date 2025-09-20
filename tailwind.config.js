/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
      },
    },
    colors: {
      mine: {
        primary: "#EEEEEE", //putih
        accent: "#00ADB5", //biru
        secondary: "#393E46", //abu-abu
        dark: "#222831",
      }
    }
  },
  plugins: [],
};
