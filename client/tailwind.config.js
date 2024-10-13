/** @type {import('tailwindcss').Config} */
export default {
	content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
	theme: {
		extend: {
			colors: {
				 grey:'#323232',
				 cyan:'#58addc'
			  },
			  fontSize: {
				'footer-font': ['18px'], 
			  },
			  screens: {
				xs: "300px",
				ss: "620px",
				sm: "768px",
				md: "1060px",
				lg: "1200px",
				xl: "1700px",
			  },
			  fontFamily: {
				sans: ['Gotham'],
			  },
		},
	},
	plugins: [],
};
