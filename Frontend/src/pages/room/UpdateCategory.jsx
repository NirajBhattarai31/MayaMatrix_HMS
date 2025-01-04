import axios from 'axios'
import { ErrorMessage, Field, Form, Formik } from 'formik'
import React from 'react'
import * as yup from 'yup'
import FooterLogin from '../../component/Footer/FooterLogin'

const UpdateCategory = () => {
	const initialValue = {
		number: "",
		name: "",
		category_id: "",
		floor: "",
		description: "",
	}
	const validationSchema = yup.object({
		number: yup.string().required("Room Number is required"),
		name: yup.string(),
		category_id: yup.string().required("Category id is required"),
		floor: yup.number().required("Floor is required"),
		description: yup.string(),

	})
	const handleSubmit = async (values) => {
		console.log("Form Values", values)
		try {
			let result = await axios({
				url: "http://192.168.18.4:8000/api/create_room",
				method: "post",
				data: values
			})
			console.log("result", result.data)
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
							<Formik initialValues={initialValue} validationSchema={validationSchema} onSubmit={handleSubmit}>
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
												</div>
											</div>
											<ul className="form__action room__creat">
												<li><button type='submit' className="button primary-tint">Add Room</button></li>
											</ul>
										</div>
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
export default UpdateCategory