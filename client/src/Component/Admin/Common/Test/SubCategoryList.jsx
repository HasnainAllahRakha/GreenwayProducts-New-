import React, { useEffect, useState } from "react";
import config from "../../../../Config/config";

const SubCategoryList = ({ categoryId }) => {
	const [subCategories, setSubCategories] = useState([]);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState(null);

	useEffect(() => {
		const fetchSubCategories = async () => {
			try {
				const response = await fetch(
					`${config.baseUrl}/api/v1/sub-category/by-category-id/${categoryId}`
				);
				const data = await response.json();

				if (data.success) {
					setSubCategories(data.data);
				} else {
					setError("Failed to fetch subcategories");
				}
			} catch (err) {
				setError("An error occurred: " + err.message);
			} finally {
				setLoading(false);
			}
		};

		fetchSubCategories();
	}, [categoryId]);

	if (loading) {
		return <div>Loading...</div>;
	}

	if (error) {
		return <div>{error}</div>;
	}

	return (
		<div>
			<h2>Subcategories</h2>
			<ul>
				{subCategories.map((subCategory) => (
					<li key={subCategory._id}>
						<h3>{subCategory.name}</h3>
						<p>{subCategory.description}</p>
						<img src={subCategory.image} alt={subCategory.name} />
					</li>
				))}
			</ul>
		</div>
	);
};

export default SubCategoryList;
