/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        paper: "#F4F5F3",
        ink: "#12181F",
        muted: "#5B6472",
        line: "#E1E4E4",
        navy: "#1B3A5C",
        "navy-deep": "#122841",
        amber: "#C98A2C",
        live: "#2FA36B",
      },
      fontFamily: {
        display: ["Space Grotesk", "sans-serif"],
        body: ["Inter", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"],
      },
      maxWidth: {
        content: "1080px",
      },
    },
  },
  plugins: [],
}
