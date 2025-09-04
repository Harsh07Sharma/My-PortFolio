/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}



// /** @type {import('tailwindcss').Config} */
// export default {
//   darkMode: "class",
//   content: ["./index.html", "./src//*.{js,jsx,ts,tsx}"],
//   theme: {
//     extend: {
//       fontFamily: {
//         display: ["Montserrat", "ui-sans-serif", "system-ui"],
//         body: ["Inter", "ui-sans-serif", "system-ui"],
//       },
//       animation: {
//         gradient: "gradient 8s ease infinite",
//         float: "float 6s ease-in-out infinite",
//         shimmer: "shimmer 2.5s linear infinite",
//       },
//       keyframes: {
//         gradient: {
//           "0%,100%": { backgroundPosition: "0% 50%" },
//           "50%": { backgroundPosition: "100% 50%" },
//         },
//         float: {
//           "0%,100%": { transform: "translateY(0px)" },
//           "50%": { transform: "translateY(-10px)" },
//         },
//         shimmer: {
//           "0%": { backgroundPosition: "-200% 0" },
//           "100%": { backgroundPosition: "200% 0" },
//         },
//       },
//       boxShadow: {
//         glow: "0 0 0 3px rgb(99 102 241 / 0.25)",
//       },
//     },
//   },
//   plugins: [],
// };