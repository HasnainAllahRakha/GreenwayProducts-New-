import React, { useState } from "react";

const colors = [
	// Grayscale
	{ name: "White", hex: "#FFFFFF" },
	{ name: "Light Gray", hex: "#E5E7EB" },
	{ name: "Gray", hex: "#6B7280" },
	{ name: "Dark Gray", hex: "#374151" },
	{ name: "Black", hex: "#000000" },

	// Primary Colors
	{ name: "Red", hex: "#EF4444" },
	{ name: "Orange", hex: "#F97316" },
	{ name: "Yellow", hex: "#EAB308" },
	{ name: "Green", hex: "#22C55E" },
	{ name: "Teal", hex: "#14B8A6" },
	{ name: "Blue", hex: "#3B82F6" },
	{ name: "Indigo", hex: "#6366F1" },
	{ name: "Purple", hex: "#A855F7" },
	{ name: "Pink", hex: "#EC4899" },

	// Pastels
	{ name: "Pastel Red", hex: "#FDA4AF" },
	{ name: "Pastel Orange", hex: "#FDBA74" },
	{ name: "Pastel Yellow", hex: "#FDE047" },
	{ name: "Pastel Green", hex: "#86EFAC" },
	{ name: "Pastel Blue", hex: "#93C5FD" },
	{ name: "Pastel Purple", hex: "#C4B5FD" },

	// Rich Colors
	{ name: "Brown", hex: "#92400E" },
	{ name: "Burgundy", hex: "#9F1239" },
	{ name: "Navy", hex: "#1E3A8A" },
	{ name: "Forest", hex: "#166534" },
];

const ColorPicker = ({ selectedColors, setSelectedColors }) => {
	const toggleColor = (color) => {
		if (selectedColors.some((c) => c.hex === color.hex)) {
			// Remove the color if already selected
			setSelectedColors(selectedColors.filter((c) => c.hex !== color.hex));
		} else {
			// Add the color to the selection
			setSelectedColors([...selectedColors, color]);
		}
	};

	return (
		<div className="max-w-md">
			<div className="grid grid-cols-8 gap-2 p-4 bg-gray-20 rounded-lg">
				{colors.map((color) => (
					<button
						key={color.hex}
						type="button"
						className={`w-6 h-6 rounded-full 
              transition-all duration-200 
              hover:scale-110 
              focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500
              ${color.hex === "#FFFFFF" ? "border border-gray-200" : ""} 
              ${
								selectedColors.some((c) => c.hex === color.hex)
									? "ring-2 ring-offset-2 ring-blue-500 scale-110"
									: ""
							}`}
						style={{
							backgroundColor: color.hex,
						}}
						onClick={() => toggleColor(color)}
						title={color.name}
					/>
				))}
			</div>

			{selectedColors.length > 0 && (
				<div className="mt-2 flex flex-wrap gap-2">
					{selectedColors.map((color) => (
						<div
							key={color.hex}
							className="flex items-center gap-2 bg-gray-700 p-2 rounded"
						>
							<div
								className="w-4 h-4 rounded-full"
								style={{ backgroundColor: color.hex }}
							/>
							<span className="text-sm text-white">{color.name}</span>
							<button
								type="button"
								onClick={() => toggleColor(color)}
								className="text-red-500 hover:text-red-700"
							>
								×
							</button>
						</div>
					))}
				</div>
			)}
		</div>
	);
};

export default ColorPicker;
