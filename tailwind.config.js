/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    darkMode: "class",
    theme: {
        extend: {
            colors: {
                primary: "#A3E635", // Lime green accent from screenshot
                "primary-hover": "#84CC16",
                "background-light": "#F3F4F6", // Light gray for light mode
                "background-dark": "#0B1215", // Deep dark green/black from screenshot
                "card-light": "#FFFFFF",
                "card-dark": "#121A1D", // Slightly lighter dark for cards
                "text-light": "#1F2937",
                "text-dark": "#D1D5DB",
            },
            fontFamily: {
                sans: ['"Plus Jakarta Sans"', "sans-serif"],
            },
            borderRadius: {
                DEFAULT: "0.5rem",
                xl: "1rem",
                "2xl": "1.5rem",
                "3xl": "2rem",
            },
            animation: {
                'spin-slow': 'spin 10s linear infinite',
                'marquee': 'marquee 20s linear infinite',
            },
            keyframes: {
                marquee: {
                    '0%': { transform: 'translateX(0)' },
                    '100%': { transform: 'translateX(-100%)' },
                }
            }
        },
    },
    plugins: [],
}
