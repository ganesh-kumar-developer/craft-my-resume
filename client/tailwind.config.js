import daisyui from "daisyui";

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{html,ts}"],
  theme: {
    extend: {
      backgroundImage: {
        "gradient-animate":
          "linear-gradient(-45deg, #EEAECA, #94BBE9, #FFEDED, #EEAECA, #FFEDED)",
      },
      backgroundSize: {
        300: "300% 300%",
      },
      animation: {
        "gradient-x": "gradient-x 15s ease infinite",
        typing: "typing 3.5s steps(40, end), blink .75s step-end infinite",
        blink: "blink .75s step-end infinite",
      },
      keyframes: {
        "gradient-x": {
          "0%, 100%": { "background-position": "0% 50%" },
          "50%": { "background-position": "100% 50%" },
        },
        typing: {
          "0%": { width: "0%" },
          "100%": { width: "100%" },
        },
        blink: {
          "0%, 100%": { borderColor: "transparent" },
          "50%": { borderColor: "white" },
        },
      },
    },
  },
  plugins: [daisyui],
  daisyui: {
    themes: ["light", "dark", "cupcake", "emerald", "synthwave"],
    darkTheme: "dark",
  },
};
