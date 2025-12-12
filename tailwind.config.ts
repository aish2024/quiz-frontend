import type { Config } from "tailwindcss";

export default {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      boxShadow: {
        soft: "0 10px 30px rgba(15, 23, 42, 0.08)",
      },
      backgroundImage: {
        "hero": "radial-gradient(1200px 600px at 50% 0%, rgba(255,255,255,0.75), rgba(255,255,255,0)), linear-gradient(135deg, rgba(120, 200, 225, 0.55), rgba(210, 240, 255, 0.75))",
      },
    },
  },
  plugins: [],
} satisfies Config;
