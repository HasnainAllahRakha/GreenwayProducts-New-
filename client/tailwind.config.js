/** @type {import('tailwindcss').Config} */
export default {
	content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
	theme: {
		extend: {
			fontFamily: {
				regular: ["TextaRegular"], // Using your GothamLight font
				medium: ["TextaMedium"], // Using your GothamMedium font
				bold: ["TextaBold"], // Using your GothamBold font
				black: ["TextaBlack"], // Using your GothamBold font
			},
			colors: {
				primary: "#58addc",
				secondry: "#A8D1EA",
				text: "#323232",
				grey: "#323232",
				admin: "#e6eef1",
				borderBlue: "#58ADDC",
				footercolor: "#2f5d76",
				background:"#F4F5F5"
			},
			backgroundImage: {
				"header-image": "url('/assets/bgHeader.png')", // Custom background image
			},
			maxWidth: {
				lgHeading: "1200px", // Custom max width for lgHeading
			},
			screens: {
				extremeSmall: "300px",
				verySmall: "638px",
				small: "660px", // Custom screen size for sm
				medium: "1080px", // Custom screen size for md
				large: "1430px", // Custom screen size for lg
			},
		},
	},
	plugins: [require("daisyui"),require('tailwind-scrollbar-hide')],
	daisyui: {
		themes: ["light"],
	},
};
