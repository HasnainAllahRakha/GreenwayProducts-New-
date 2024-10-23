import React from "react";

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

const ColorPicker = ({ selectedColor, setSelectedColor }) => {
	return (
		<div className="max-w-md">
			<div className="grid grid-cols-8 gap-2 p-4 bg-gray-20 rounded-lg">
				{colors.map((color) => (
					<button
						key={color.hex}
						type="button"
						className={`
              w-6 h-6 rounded-full 
              outline-white
              transition-all duration-200 
              hover:scale-110 
              focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500
              ${color.hex === "#FFFFFF" ? "border border-gray-200" : ""}
              ${
								selectedColor === color.hex
									? "ring-2 ring-offset-2 ring-blue-500 scale-110"
									: ""
							}
            `}
						style={{
							backgroundColor: color.hex,
						}}
						onClick={() => setSelectedColor(color.hex)}
						title={color.name}
					/>
				))}
			</div>

			{selectedColor && (
				<div className="mt-2 flex items-center gap-2">
					<div
						className="w-6 h-6 rounded-full border border-gray-200"
						style={{ backgroundColor: selectedColor }}
					/>
					<span className="text-sm text-white">
						{colors.find((c) => c.hex === selectedColor)?.name || selectedColor}
					</span>
				</div>
			)}
		</div>
	);
};

export default ColorPicker;
