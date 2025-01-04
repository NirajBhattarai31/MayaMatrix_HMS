import React from 'react'
import { ErrorMessage, Field, Form, Formik } from 'formik'
import * as yup from 'yup'
import FooterLogin from '../../component/Footer/FooterLogin'
import CategoryList from './CategoryList'
import axios from 'axios'
import { toast } from 'react-toastify'

const AddCategory = () => {

	const initailValue = {
		name: "",
		price: "",
		description: ""
	}
	const validationSchema = yup.object({
		name: yup.string().required("Name is required"),
		price: yup.number().required("Price is number"),
		description: yup.string()
	})
	const handleSubmit = async (Values) => {
		toast.success("Create successfully")
		console.log("category", Values)
		try {
			let result = await axios({
				url: "http://192.168.18.4:8000/api/create_category",
				method: "post",
				data: Values
			})
		} catch (error) {
			console.log(error)
		}
	}

	return (
		<>
			<div id="wrapper">
				<main id="site__main" className="site__main">
					<section className="workboard ctgboard">
						<div className="roomboard__sub-header">
							<h2 className="roomboard__title">Category</h2>
							<button className="profile" type="button"><span className="icon-profile"></span></button>
						</div>
						<div className="workpanel ctgpanel">
							<div className="ctgpanel__heading">
								<h2 className="ctgpanel__title">Add New Room Category</h2>
							</div>
							<Formik initialValues={initailValue} validationSchema={validationSchema} onSubmit={handleSubmit}>
								<Form className="general--form">
									<div className="row">
										<div className="col xs-12 sm-4">
											<div className="form__module">
												<label htmlFor="name" className="form__label">Name<sup>*</sup></label>
												<div className="form__set">
													<Field type="text" id="name" name='name' />
													<ErrorMessage name='name' render={msg => <div className="error">{msg}</div>}></ErrorMessage>
												</div>
											</div>
											<div className="col xs-12 sx-6 sm-4">
												<div className="form__module">
													<label htmlFor="price" className="form__label">Price<sup>*</sup></label>
													<div className="form__set">
														<Field type="text" id="price" name="price" />
														<ErrorMessage name='price' render={msg => <div className="error">{msg}</div>}></ErrorMessage>
													</div>
												</div>
											</div>
											<div className="form__module">
												<label htmlFor="description" className="form__label">Description</label>
												<div className="form__set">
													<Field as="textarea" name="description" id="description" rows="5" cols="30" />
													<ErrorMessage name='description' render={msg => <div className='error'>{msg}</div>}></ErrorMessage>
												</div>
											</div>
											<ul className="form__action room__creat">
												<li><button type='submit' className="button primary-tint">Add Room</button></li>
											</ul>
										</div>
										<CategoryList></CategoryList>
									</div>
								</Form>
							</Formik>
						</div>
						<FooterLogin></FooterLogin>
					</section>
				</main>
			</div>
		</>
	)
}

export default AddCategory