/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        anton: ['Anton', 'sans-serif'],
      }, 
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        wiggle: {
          "0%, 100%": { transform: "rotate(0deg)" },
          "25%": { transform: "rotate(10deg)" },
          "50%": { transform: "rotate(-10deg)" },
          "75%": { transform: "rotate(5deg)" },
        },
        pulse: {
          "0%, 100%": { transform: "scale(1)", backgroundColor: "#BFDBFE" },
          "75%": { transform: "scale(1.2)", backgroundColor: "#93C5FD" },
        },
      },
      animation: {
        fadeIn: "fadeIn 0.3s ease-out",
        wiggle: "wiggle 1.5s ease-in-out infinite",
        pulse: "pulse 1.5s infinite ease-in-out",
      },
      screens: {
        'xs': '480px', 
        'sm': '640px',
        'md': '768px',
        'lg': '1024px',
        'xl': '1280px',
        '2xl': '1536px',
      },
      colors: {
        'greenlogo': '#A9D6B9',
        'bluelogo': '#2A3652',
        'darkgreen':'#669d7a',
      },
    
    },
  },
  plugins: [require('@tailwindcss/typography'),],
};
