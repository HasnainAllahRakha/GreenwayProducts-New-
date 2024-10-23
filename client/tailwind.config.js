/** @type {import('tailwindcss').Config} */
export default {
	content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
	theme: {
		extend: {
			fontFamily: {
				regular: ["Regular", "sans-serif"], // Using your GothamLight font
				medium: ["Medium", "sans-serif"], // Using your GothamMedium font
				bold: ["Bold", "sans-serif"], // Using your GothamBold font
			},
			colors: {
				primary: "#58addc",
				secondry: "#A8D1EA",
				text: "#323232",
				grey: "#323232",
				admin: "#e6eef1"
			},
			backgroundImage: {
				"header-image": "url('/assets/bgHeader.png')", // Custom background image
			},
		},
	},
	plugins: [require("daisyui")],
	daisyui: {
		themes: ["light"],
	},
};
