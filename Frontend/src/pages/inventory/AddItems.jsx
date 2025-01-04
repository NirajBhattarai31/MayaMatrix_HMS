import React, { useState } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import { toast } from "react-toastify";
import * as yup from "yup";
import FooterLogin from "../../component/Footer/FooterLogin";
import Header from "../../component/Header/Header";
import CategoryList from "../../component/inventoryComponent/CategoryList";
import Sidebar from "../../component/navbar/Sidebar";
import axiosInstance from "../access/axiosInstance";
import PathName from "./PathName";

const AddItems = () => {
    const [refresh, setRefresh] = useState(false);

    const initialValue = {
        category_name: "",
        item_name: "",
        required_quantity: "",
        item_description: "string",
    };

    const validationSchema = yup.object({
        category_name: yup.string(),
        item_name: yup.string().required("Required"),
        required_quantity: yup.number().required("Required").typeError("Only number"),
        item_description: yup.string(),
    });

    const handleSubmit = async (values, { resetForm }) => {
        const itemDetails = {
            item_name: values.item_name,
            item_description: "string",
            required_quantity: parseInt(values.required_quantity, 10),
            item_category_id: parseInt(values.category_name, 10),
        };
        try {
            const result = await axiosInstance.post("/inventory/add_item", itemDetails, { headers: { "Content-Type": "application/json" } });
            toast.success("Item added successfully");
            resetForm();
            setRefresh((prev) => !prev); 
        } catch (error) {
            toast.error("Error adding item");
            console.error("Error adding item:", error);
        }
    };

    return (
        <>
         
                <section className="workboard">
                    <PathName />
                    <Formik
                        initialValues={initialValue}
                        validationSchema={validationSchema}
                        onSubmit={handleSubmit}
                        enableReinitialize
                    >
                        {({ errors, touched }) => (
                            <Form className="general--form inventorypanel__form">
                                <div className="row">
                                    <CategoryList refresh={refresh} />
                                    <div className="col xs-12 sx-6 sm-4">
                                        <div className={`${errors.item_name && touched.item_name ? "form__module form--error" : "form__module"}`}>
                                            <label htmlFor="item_name" className="form__label">
                                                Item<sup>*</sup>
                                            </label>
                                            <div className="form__set">
                                                <Field type="text" name="item_name" id="item_name" />
                                                <ErrorMessage name="item_name" render={(msg) => <label htmlFor="item_name" className="form--error">{msg}</label>} />
                                            </div>
                                        </div>
                                    </div>
                                    <div className="col xs-12 sx-6 sm-4">
                                        <div className={`${errors.required_quantity && touched.required_quantity ? "form__module form--error" : "form__module"}`}>
                                            <label htmlFor="required_quantity" className="form__label">
                                                Min-Quantity<sup>*</sup>
                                            </label>
                                            <div className="form__set">
                                                <Field type="text" name="required_quantity" id="required_quantity" />
                                                <ErrorMessage name="required_quantity" render={(msg) => <label htmlFor="required_quantity" className="form--error">{msg}</label>} />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="inventorypanel__action">
                                    <ul className="form__action">
                                        <li>
                                            <button type="submit" className="button primary-tint">
                                                Add Item
                                            </button>
                                        </li>
                                    </ul>
                                </div>
                            </Form>
                        )}
                    </Formik>
                    <FooterLogin />
                </section>
      
        </>
    );
};

export default AddItems;
