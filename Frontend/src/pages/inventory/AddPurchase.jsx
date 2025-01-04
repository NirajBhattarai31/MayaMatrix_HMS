import { ErrorMessage, Field, Form, Formik } from "formik";
import React, { useState } from "react";
import { toast } from "react-toastify";
import * as yup from 'yup';
import FooterLogin from "../../component/Footer/FooterLogin";
import Header from "../../component/Header/Header";
import CategoryList from "../../component/inventoryComponent/CategoryList";
import GetVendor from "../../component/inventoryComponent/GetVendor";
import ItemSearch from "../../component/inventoryComponent/ItemSearch";
import Sidebar from "../../component/navbar/Sidebar";
import axiosInstance, { getPurchaseItems, getPurchaseVendors } from "../access/axiosInstance";
import PathName from "./PathName";
import SaleList from "./SaleList";

const AddPurchase = () => {

	const today = new Date().toISOString().split('T')[0]
	const initialValue = {
		category_name: "",
		item_name: "",
		vendor_name: "",
		quantity: "",
		purchase_rate: "",
		invoice_number: "",
		invoice_date: today
	};
	const [salesData, setSalesData] = useState([]);
	const [selectedSale, setSelectedSale] = useState(initialValue);
	const [refreshVendor, setRefreshVendor] = useState(false)

	const validationSchema = yup.object({
		category_name: yup.string(),
		item_name: yup.string().required("Required"),
		vendor_name: yup.string().required("required"),
		quantity: yup.number().required("Required").typeError("Only Number"),
		purchase_rate: yup.number().required("Required").typeError("Only number"),
		invoice_number: yup.number().typeError("Only Number"),
		invoice_date: yup.string().required("Required")

	});
	const handleSubmit = async (values, resetForm) => {
		try {
			const selectedCategoryResponse = await axiosInstance.get(`/inventory/get_item_category`);
			const categoryList = selectedCategoryResponse.data;

			const selectedCategory = categoryList.find(cat => cat.id === Number(values.category_name));
			if (selectedCategory) {
				values.category_name = selectedCategory.category_name;
			}

			if (selectedSale.item_name) {
				setSalesData(prevSales => prevSales.map(sale => (sale.item_name === selectedSale.item_name ? values : sale)));
				toast.success("Item updated successfully");
			} else {
				setSalesData(prevSales => [...prevSales, values]);
				toast.success("Item added to the list");
			}
			setSelectedSale(initialValue)
			setRefreshVendor(prev => !prev);
		} catch (error) {
			console.log(error);
		}
		resetForm();
	};
	const handleSubmitAll = async () => {
		try {

			const itemsResponse = await axiosInstance.get(getPurchaseItems);
			const vendorsResponse = await axiosInstance.get(getPurchaseVendors);

			const items = itemsResponse.data;
			const vendors = vendorsResponse.data;


			const transformedData = salesData.map(purchase => {
				const item = items.find(item => item.item_name === purchase.item_name);

				const vendor = vendors.find(vendor => vendor.vendor_name === purchase.vendor_name);
				return {
					item_id: parseInt(item ? item.id : null, 10),
					quantity: parseInt(purchase.quantity, 10),
					purchase_rate: parseInt(purchase.purchase_rate, 10),
					vendor_id: parseInt(vendor ? vendor.id : null, 10),
					invoice_number: purchase.invoice_number,
					invoice_date: purchase.invoice_date
				};
			});
			console.log(transformedData);
			const response = await axiosInstance.post("inventory/add_purchase", transformedData, { headers: { 'Content-Type': 'application/json' } });
			toast.success("Successfully Purchased the item");
			setSalesData([]);
		} catch (error) {
			console.error(error);
			toast.error("An error occurred while submitting the Purchase data.");
		}
	};
	const handleDelete = (index) => {
		setSalesData(prevSales => prevSales.filter((_, i) => i !== index));
		toast.success("Item deleted successfully");
	};
	const handleEdit = (purchase) => {
		setSelectedSale({
			category_name: purchase.category_name,
			item_name: purchase.item_name,
			vendor_name: purchase.vendor_name,
			quantity: purchase.quantity,
			purchase_rate: purchase.purchase_rate,
			invoice_number: purchase.invoice_number,
			invoice_date: purchase.invoice_date
		});
		setRefreshVendor(purchase.vendor_name)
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
								e.preventDefault()

								const formErrors = await validateForm();
								if (Object.keys(formErrors).length > 0) {
									setTouched(
										Object.keys(values).reduce((acc, key) => {
											acc[key] = true;
											return acc;
										}, {})
									);

								} else {
									handleSubmit(values, resetForm, setFieldValue);
								}
							}} className="general--form inventorypanel__form">
								<div className="row">
									<CategoryList selectedCategory={selectedSale.category_name} />
									<ItemSearch
										categoryId={selectedSale.category_name}
									/>
									<GetVendor
										key={refreshVendor}
										refreshVendor={refreshVendor}
										selectedVendor={selectedSale.vendor_name}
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
										<div className={`${errors.purchase_rate && touched.purchase_rate ? 'form__module form--error' : 'form__module'}`}>
											<label htmlFor="purchase_rate" className="form__label">Cost Rate<sup>*</sup></label>
											<div className="form__set">
												<Field name="purchase_rate" type="text" id="purchase_rate" />
												<ErrorMessage name="purchase_rate" render={message => <label htmlFor="purchase_rate" className="form--error">{message}</label>} />
											</div>
										</div>
									</div>
									<div className="col xs-12 sx-6 sm-4">
										<div className={`${errors.invoice_number && touched.invoice_number ? 'form__module form--error' : 'form__module'}`}>
											<label htmlFor="invoice_number" className="form__label">Invoice No</label>
											<div className="form__set">
												<Field name="invoice_number" type="text" id="invoice_number" />
												<ErrorMessage name="invoice_number" render={message => <label htmlFor="invoice_number" className="form--error">{message}
												</label>} />
											</div>
										</div>
									</div>
									<div className="col xs-12 sx-6 sm-4">
										<div className={`${errors.invoice_date && touched.invoice_date ? 'form__module form--error' : 'form__module'}`}>
											<label htmlFor="invoice_date" className="form__label">Invoice Date<sup>*</sup></label>
											<div className="form__set">
												<Field name="invoice_date" type="date" id="invoice_date"
												/>
												<ErrorMessage name="invoice_date" render={message => <label htmlFor="invoice_date" className="form--error">
													{message}
												</label>} />
											</div>
										</div>
									</div>
								</div>
								<div className="inventorypanel__action">
									<ul className="form__action">
										<li><button type="submit" className="button primary-tint">{selectedSale.item_name ? 'Update' : 'Add'}</button></li>
									</ul>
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
								headerContext="addPurchase"
							/>
							<ul className="form__action inventorypanel__submit">
								<li>
									<button type="submit" className="button primary-tint" onClick={handleSubmitAll}>
										Submit
									</button>
								</li>
							</ul>
						</>
					)}
				</section>
				
			
		</>

	);
};

export default AddPurchase;
