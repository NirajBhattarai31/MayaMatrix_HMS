import { useFormikContext } from "formik";
import React, { useEffect, useState } from "react";
import Select from "react-dropdown-select";
import axiosInstance, { getPurchaseCategory } from "../../pages/access/axiosInstance";



const CategoryList = () => {
	const [categories, setCategories] = useState([]);
	const { setFieldValue, values } = useFormikContext();
	const [categoryDropActive, setCategoryDropActive] = useState(false);

	useEffect(() => {
		const fetchCategories = async () => {
			try {
				const response = await axiosInstance.get(getPurchaseCategory);
				const categoryList = response.data.map((item) => ({
					id: item.id,
					category_name: item.category_name,
				}));
				setCategories(categoryList);
			} catch (error) {
				console.error("Error fetching categories:", error);
			}
		};
		fetchCategories();
	}, []);

	const handleCategoryChange = (selectedOption) => {
		const selectedCategoryId = selectedOption.length > 0 ? selectedOption[0].id : null;
		setFieldValue("category_name", selectedCategoryId);
		setFieldValue("item_name", "");
	};

	return (
		<div className="col xs-12 sx-6 sm-4">
			<div className={`form_module ${categoryDropActive ? "search--active" : ""}`}>
				<label htmlFor="category_name" className="form__label">
					Category<sup>*</sup>
				</label>
				<div className="form__drop">
					<Select
						options={categories}
						labelField="category_name"
						valueField="id"
						searchBy="category_name"
						onChange={handleCategoryChange}
						onDropdownOpen={() => setCategoryDropActive(true)}
						onDropdownClose={() => setCategoryDropActive(false)}
						values={categories.filter(cat => cat.id === values.category_name)}
						placeholder="Select Category"
					/>
				</div>
			</div>
		</div>
	);
};


export default CategoryList;



