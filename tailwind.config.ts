import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        ink: "#1f2933",
        paper: "#fbfaf7",
        mist: "#e8ece7",
        clay: "#b25f4a",
        leaf: "#397367",
        honey: "#f1b866"
      },
      boxShadow: {
        soft: "0 18px 50px rgba(31, 41, 51, 0.10)"
      }
    }
  },
  plugins: []
};

export default config;
