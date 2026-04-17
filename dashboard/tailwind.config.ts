import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        "iot-bg": "#f8fafc",
        "iot-surface": "#ffffff",
        "iot-green": "#10b981",
        "iot-dark": "#0f172a",
      },
    },
  },
  plugins: [],
};

export default config;