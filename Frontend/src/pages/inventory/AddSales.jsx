import React, { useState } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import { toast } from "react-toastify";
import * as yup from 'yup';
import FooterLogin from "../../component/Footer/FooterLogin";
import Header from "../../component/Header/Header";
import CategoryList from "../../component/inventoryComponent/CategoryList";
import GetConsumer from "../../component/inventoryComponent/GetConsumer";
import ItemSearch from "../../component/inventoryComponent/ItemSearch";
import Sidebar from "../../component/navbar/Sidebar";
import axiosInstance from "../access/axiosInstance";
import PathName from "./PathName";
import SaleList from "./SaleList";

const AddSales = () => {
	const initialValue = {
		category_name: "",
		item_name: "",
		consumer_name: "",
		quantity: "",
		sold_rate: "",
		occupancy_id: ""
	};

	const [salesData, setSalesData] = useState([]);
	const [selectedSale, setSelectedSale] = useState(initialValue);
	const [refreshConsumer, setRefreshConsumer] = useState(false)

	const validationSchema = yup.object({
		category_name: yup.string(),
		item_name: yup.string().required("Required"),
		consumer_name: yup.string().required("Required"),
		quantity: yup.number().required("Required").typeError("Only number allowed"),
		sold_rate: yup.number().required("Price is required").typeError("Only number allowed"),
		occupancy_id: yup.number()
	});

	const handleSubmit = async (values, { resetForm }) => {
		try {
			const selectedCategoryResponse = await axiosInstance.get(`inventory/get_item_category`);
			const categoryList = selectedCategoryResponse.data;

			const selectedCategory = categoryList.find(cat => cat.id === Number(values.category_name));
			if (selectedCategory) {
				values.category_name = selectedCategory.category_name;
			}

			if (selectedSale.item_name) {
				toast.success("Item updated successfully");

				setSalesData(prevSales => prevSales.map(sale => (sale.item_name === selectedSale.item_name ? values : sale)));
			} else {
				setSalesData(prevSales => [...prevSales, values]);
				toast.success("Item added to the list");
			}

			setSelectedSale(initialValue);
			// setFieldValue("item_name", "");
			// setRefresh(!refresh)
			setRefreshConsumer(prev => !prev)
		} catch (error) {
			console.error(error);
		}
		resetForm();
	};

	const handleSubmitAll = async () => {
		try {
			const [itemsResponse, occupancyResponse] = await Promise.all([
				axiosInstance.get("/inventory/get_items"),
				axiosInstance.get('/inventory/active_occupancy')
			]);
			const items = itemsResponse.data;
			const occupancy = occupancyResponse.data;

			const transformedData = salesData
				.map((sold) => {
					const item = items.find(item => item.item_name === sold.item_name);
					return {
						quantity: Number(sold.quantity),
						sold_rate: Number(sold.sold_rate),
						item_id: item?.id,
						occupancy_id: sold.occupancy_id || 0
					};
				})
				.filter(Boolean);

			console.log("Payload being sent:", transformedData);

			await axiosInstance.post("/inventory/add_sales", transformedData, { headers: { 'Content-Type': 'application/json' } });
			toast.success("Item sold successfully");
			setSalesData([]);
		} catch (error) {
			console.error(error);
		}
	};
	const handleDelete = (index) => {
		setSalesData(prevSales => prevSales.filter((_, i) => i !== index));
		toast.success("Item deleted successfully");
	};

	const handleEdit = (sale) => {
		console.log("edditing sale", sale)
		setSelectedSale({
			consumer_name: sale.occupancy_id,
			category_name: sale.category_id,
			item_name: sale.item_name,
			quantity: sale.quantity,
			sold_rate: sale.sold_rate,
			occupancy_id: sale.occupancy_id,
		});

		setRefreshConsumer(sale.occupancy_id)
	};

	return (
		<>
	
				<section className="workboard">
					<PathName />
					<Formik
						initialValues={selectedSale}
						validationSchema={validationSchema}
						enableReinitialize
					>
						{({ errors, touched, values, setTouched, validateForm, resetForm, setFieldValue }) => (
							<Form onSubmit={async (e) => {
								e.preventDefault();
								const formErrors = await validateForm();
								if (Object.keys(formErrors).length > 0) {
									setTouched(
										Object.keys(values).reduce((acc, key) => {
											acc[key] = true;
											return acc;
										}, {})
									);
								} else {
									handleSubmit(values, { resetForm, setFieldValue });
								}
							}} className="general--form inventorypanel__form">
								<div className="row">
									<CategoryList selectedCategory={selectedSale.category_name}
									/>
									<ItemSearch selectedItem={selectedSale.item_name} />
									<GetConsumer selectedConsumer={selectedSale.consumer_name}
										// refreshConsumer={refreshConsumer}
										key={refreshConsumer}
									/>
									<div className="col xs-12 sx-6 sm-4">
										<div className={`${errors.quantity && touched.quantity ? 'form__module form--error' : 'form__module'}`}>
											<label htmlFor="quantity" className="form__label">Quantity<sup>*</sup></label>
											<div className="form__set">
												<Field type="text" name="quantity" id="quantity" />
												<ErrorMessage name="quantity" render={message => <label htmlFor="quantity" className="form--error">{message}</label>} />
											</div>
										</div>
									</div>
									<div className="col xs-12 sx-6 sm-4">
										<div className={`${errors.sold_rate && touched.sold_rate ? 'form__module form--error' : 'form__module'}`}>
											<label htmlFor="sold_rate" className="form__label">Price<sup>*</sup></label>
											<div className="form__set">
												<Field type="text" name="sold_rate" id="sold_rate" />
												<ErrorMessage name="sold_rate" render={message => <label htmlFor="sold_rate" className="form--error">{message}</label>} />
											</div>
										</div>
									</div>
									<div className="col xs-12 sx-6 sm-4 inventorypanel__action">
										<ul className="form__action">
											<li><button type="submit" className="button primary-tint">{selectedSale.item_name ? 'Update' : 'Add'}</button></li>
										</ul>
									</div>
								</div>
							</Form>
						)}
					</Formik>
					{salesData.length > 0 && (
						<>
							<SaleList
								salesData={salesData}
								onDelete={handleDelete}
								onEdit={handleEdit}
								headerContext="addSales"
							/>
							<ul className="form__action inventorypanel__submit">
								<li>
									<button type="button" className="button primary-tint" onClick={handleSubmitAll}>
										Submit
									</button>
								</li>
							</ul>
						</>
					)}

					<FooterLogin />
				</section>
	
		</>
	);
};

export default AddSales;
