import { Loader } from "lucide-react";
import { useState } from "react";
import { baseUrl } from "../../Urls";
import { ImageIcon, Trash2Icon } from "lucide-react";
const ProductImage = ({ src, onRemove, path }) => {
	const [isLoading, setIsLoading] = useState(true);
	const [hasError, setHasError] = useState(false);
	console.log(src);

	return (
		<div className="relative w-full h-24">
			{isLoading && (
				<div className="absolute inset-0 flex items-center justify-center bg-gray-700 rounded-lg">
					<Loader className="w-6 h-6 animate-spin text-blue-400" />
				</div>
			)}

			<img
				src={`${baseUrl}${src}`}
				alt="Product"
				className={`w-full h-full object-cover rounded-lg transition-opacity duration-200 ${
					isLoading ? "opacity-0" : "opacity-100"
				}`}
				onLoad={() => setIsLoading(false)}
				onError={() => {
					setIsLoading(false);
					setHasError(true);
				}}
			/>
			<button
				onClick={() => onRemove(path)}
				className="absolute top-1 right-1 p-1 bg-black bg-opacity-50 rounded-full hover:bg-red-600 transition-colors duration-200"
			>
				<Trash2Icon className="w-4 h-4 text-white" />
			</button>
		</div>
	);
};

export default ProductImage;
