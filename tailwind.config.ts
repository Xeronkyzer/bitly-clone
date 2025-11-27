import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Bitly Official Brand Colors
        'bitly-orange': '#EE6123',
        'bitly-navy': '#0E3042',
        'bitly-blue': '#61B3DE',
        'bitly-light-blue': '#EFF7FC',
      },
    },
  },
  plugins: [],
};

export default config;
