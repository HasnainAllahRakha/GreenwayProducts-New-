// src/components/ColorPicker.jsx

import React from "react";

const colors = [
	{ name: "Red", hex: "#FF0000" },
	{ name: "Green", hex: "#00FF00" },
	{ name: "Blue", hex: "#0000FF" },
	{ name: "Yellow", hex: "#FFFF00" },
	{ name: "Purple", hex: "#800080" },
	{ name: "Orange", hex: "#FFA500" },
	{ name: "Pink", hex: "#FFC0CB" },
	{ name: "Cyan", hex: "#00FFFF" },
	{ name: "Gray", hex: "#808080" },
];

const ColorPicker = ({ selectedColor, setSelectedColor }) => {
	return (
		<div className="flex space-x-2 mb-4">
			{colors.map((color) => (
				<button
					key={color.hex}
					style={{
						backgroundColor: color.hex,
						width: "40px",
						height: "40px",
						borderRadius: "5px",
						border: selectedColor === color.hex ? "2px solid black" : "none",
					}}
					onClick={() => setSelectedColor(color.hex)}
					title={color.name}
				/>
			))}
		</div>
	);
};

export default ColorPicker;
