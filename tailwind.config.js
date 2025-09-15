// tailwind.config.js
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        roboto: ['Roboto', 'sans-serif'],
        philosopher: ['Philosopher', 'sans-serif'],
        opensans: ['Open Sans', 'sans-serif']
      },
    },
  },
  plugins: [],
  
}
 