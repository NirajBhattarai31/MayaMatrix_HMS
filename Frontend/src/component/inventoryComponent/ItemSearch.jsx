import { useEffect, useState } from "react";
import axiosInstance from "../../pages/access/axiosInstance";
import Select from "react-dropdown-select";
import { useFormikContext } from "formik";


const ItemSearch = () => {
	const { setFieldValue, values, errors, touched } = useFormikContext();
	const [items, setItems] = useState([]);
	const [itemDropActive, setItemDropActive] = useState(false);

	useEffect(() => {
		const fetchItemsByCategory = async () => {
			if (values.category_name) {
				try {
					const categoryId = values.category_name;
					const response = await axiosInstance.get(`/inventory/get_items?category_id=${categoryId}`);
					setItems(response.data);
				} catch (error) {
					console.error("Error fetching items:", error);
				}
			} else {
				setItems([]);
			}
		};
		fetchItemsByCategory();
	}, [values.category_name]);

	const handleItemChange = (selectedOption) => {
		if (selectedOption.length > 0) {
			const selectedItem = selectedOption[0];
			setFieldValue("item_name", selectedItem.item_name);
		} else {
			setFieldValue("item_name", "");
		}
	};

	const handleOpen = () => {
		setItemDropActive(true);
	};
	const handleClose = () => {
		setItemDropActive(false);
	};

	return (
		<div className="col xs-12 sx-6 sm-4">
			<div className={`form__module${itemDropActive ? " search--active" : ""}${errors.item_name && touched.item_name ? " form--error" : ""}`}>
				<label htmlFor="item_name" className="form__label">Item<sup>*</sup></label>
				<div className="form__set">
					<Select
						options={items}
						labelField="item_name"
						valueField="id"
						searchBy="item_name"
						onDropdownOpen={handleOpen}
						onDropdownClose={handleClose}
						onChange={handleItemChange}
						values={items.filter(item => item.item_name === values.item_name)}
						placeholder="Select Category First"
					/>
				</div>
			</div>
		</div>
	);
};
export default ItemSearch


// const ItemSearch = ({ selectedItem }) => {
// 	const { setFieldValue, values, errors, touched } = useFormikContext();
// 	const [items, setItems] = useState([]);
// 	const [itemDropActive, setItemDropActive] = useState(false);

// 	useEffect(() => {
// 		const fetchItemsByCategory = async () => {
// 			if (values.category_name) {
// 				try {
// 					const categoryId = values.category_name;
// 					const response = await axiosInstance.get(`http://localhost:8000/api/inventory/get_items?category_id=${categoryId}`);
// 					setItems(response.data);
// 				} catch (error) {
// 					console.error("Error fetching items:", error);
// 				}
// 			} else {
// 				setItems([]);
// 			}
// 		};
// 		fetchItemsByCategory();
// 	}, [values.category_name]);

// 	useEffect(() => {
// 		if (selectedItem) {
// 			setFieldValue("item_name", selectedItem); // Set Formik's value for item_name when selectedItem changes
// 		}
// 	}, [selectedItem, setFieldValue]);

// 	const handleItemChange = (selectedOption) => {
// 		if (selectedOption.length > 0) {
// 			const selectedItem = selectedOption[0];
// 			setFieldValue("item_name", selectedItem.item_name);
// 		} else {
// 			setFieldValue("item_name", "");
// 		}
// 	};

// 	const handleOpen = () => {
// 		setItemDropActive(true);
// 	};
// 	const handleClose = () => {
// 		setItemDropActive(false);
// 	};

// 	return (
// 		<div className="col xs-12 sx-6 sm-4">
// 			<div className={`form__module${itemDropActive ? " search--active" : ""}${errors.item_name && touched.item_name ? " form--error" : ""}`}>
// 				<label htmlFor="item_name" className="form__label">Item<sup>*</sup></label>
// 				<div className="form__set">
// 					<Select
// 						options={items}
// 						labelField="item_name"
// 						valueField="id"
// 						searchBy="item_name"
// 						onDropdownOpen={handleOpen}
// 						onDropdownClose={handleClose}
// 						onChange={handleItemChange}
// 						values={items.filter(item => item.item_name === selectedItem || item.item_name === values.item_name)} // Use selectedItem prop or form value
// 					/>
// 				</div>
// 			</div>
// 		</div>
// 	);
// };

// export default ItemSearch

// import React, { useEffect, useState } from "react";
// import { useFormikContext } from "formik";
// import axiosInstance from "../../pages/access/axiosInstance";
// import Select from "react-dropdown-select";

// const ItemSearch = ({ selectedItem }) => {
// 	const { setFieldValue, values, errors, touched } = useFormikContext();
// 	const [items, setItems] = useState([]);
// 	const [itemDropActive, setItemDropActive] = useState(false);

// 	useEffect(() => {
// 		const fetchItemsByCategory = async () => {
// 			if (values.category_name) {
// 				try {
// 					const categoryId = values.category_name;
// 					const response = await axiosInstance.get(`http://localhost:8000/api/inventory/get_items?category_id=${categoryId}`);
// 					setItems(response.data);
// 				} catch (error) {
// 					console.error("Error fetching items:", error);
// 				}
// 			} else {
// 				setItems([]);
// 			}
// 		};
// 		fetchItemsByCategory();
// 	}, [values.category_name]);

// 	useEffect(() => {
// 		if (selectedItem) {
// 			setFieldValue("item_name", selectedItem);
// 		}
// 	}, [selectedItem, setFieldValue]);

// 	const handleItemChange = (selectedOption) => {
// 		if (selectedOption.length > 0) {
// 			const selectedItem = selectedOption[0];
// 			setFieldValue("item_name", selectedItem.item_name);
// 		} else {
// 			setFieldValue("item_name", "");
// 		}
// 	};

// 	const handleOpen = () => {
// 		setItemDropActive(true);
// 	};
// 	const handleClose = () => {
// 		setItemDropActive(false);
// 	};

// 	return (
// 		<div className="col xs-12 sx-6 sm-4">
// 			<div className={`form__module${itemDropActive ? " search--active" : ""}${errors.item_name && touched.item_name ? " form--error" : ""}`}>
// 				<label htmlFor="item_name" className="form__label">Item<sup>*</sup></label>
// 				<div className="form__set">
// 					<Select
// 						options={items}
// 						labelField="item_name"
// 						valueField="id"
// 						searchBy="item_name"
// 						onDropdownOpen={handleOpen}
// 						onDropdownClose={handleClose}
// 						onChange={handleItemChange}
// 						values={items.filter(item => item.item_name === selectedItem || item.item_name === values.item_name)}
// 					/>
// 				</div>
// 			</div>
// 		</div>
// 	);
// };

// export default ItemSearch;
