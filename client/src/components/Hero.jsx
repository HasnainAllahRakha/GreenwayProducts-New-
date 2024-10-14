import React from "react";

const Hero = () => {
	return (
		<div className="hero bg-base-200 min-h-screen">
			<div className="hero-content flex flex-col lg:flex-row-reverse items-center lg:items-stretch">
				{/* Image section */}
				<div className="flex-shrink-0 w-full lg:w-1/2">
					<img
						src="https://img.daisyui.com/images/stock/photo-1635805737707-575885ab0820.webp"
						className="max-w-sm rounded-lg shadow-2xl w-full h-auto object-cover"
						alt="Box Office News"
					/>
				</div>
				{/* Text section */}
				<div className="flex flex-col justify-center w-full lg:w-1/2 p-4">
					<h1 className="text-5xl font-bold">Box Office News!</h1>
					<p className="py-6">
						Provident cupiditate voluptatem et in. Quaerat fugiat ut assumenda
						excepturi exercitationem quasi. In deleniti eaque aut repudiandae et
						a id nisi.
					</p>
					<button className="btn btn-primary">Get Started</button>
				</div>
			</div>
		</div>
	);
};

export default Hero;
