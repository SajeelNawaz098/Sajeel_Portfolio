/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ["'Bricolage Grotesque'", "ui-sans-serif", "system-ui", "sans-serif"],
        body: ["Manrope", "ui-sans-serif", "system-ui", "-apple-system", "Segoe UI", "sans-serif"],
      },
      // Light editorial palette for everything below the hero; the hero's red is the one accent.
      colors: {
        paper: "#FBF7F2",      // main background: warm ivory
        sand: "#F3EADF",       // alternate background: soft sand
        peach: "#FDE7DC",      // light peach, pairs with the red accent
        blush: "#F8D3C4",      // deeper peach for cards
        ink: "#2A1B17",        // warm dark brown for text (not pure black)
        "ink-soft": "#5E4B44", // secondary text
        stone: "#9A877F",      // labels and captions
        flame: "#FF493D",      // brand accent from the hero; large text and fills only
        rust: "#C2321F",       // accent for small text (readable on light backgrounds)
      },
    },
  },
  plugins: [],
}
