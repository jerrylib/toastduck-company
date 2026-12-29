/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    fontFamily: {
      sans: ["var(--site-font)"],
      serif: ["var(--site-font)"],
      mono: ["var(--site-font)"],
    },
  },
  plugins: [],
};
