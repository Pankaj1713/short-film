const withMT = require("@material-tailwind/react/utils/withMT");

module.exports = withMT({
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#E69E10",
        secondary: "#000000",
        paragraphColor: "#B3B3B3",
        bgGray: "#1A1A1A",
        borderColor: "#333333",
      },
      fontFamily: {
        bebas: ["Bebas Neue", "sans-serif"],
      },
      keyframes: {
        rotate4: {
          "100%": { transform: "rotate(360deg)" },
        },
        dash4: {
          "0%": {
            strokeDasharray: "1, 200",
            strokeDashoffset: "0",
          },
          "50%": {
            strokeDasharray: "90, 200",
            strokeDashoffset: "-35px",
          },
          "100%": {
            strokeDashoffset: "-125px",
          },
        },
      },
      animation: {
        rotate4: "rotate4 2s linear infinite",
        dash4: "dash4 1.5s ease-in-out infinite",
      },
    },
  },
  plugins: [],
});
