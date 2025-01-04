import { ErrorMessage, Field, Formik, Form } from 'formik';
import React from 'react'
import * as yup from 'yup';
import FooterLogin from '../../component/Footer/FooterLogin';
import axios from 'axios';
import { toast } from 'react-toastify';

const AddRoom = () => {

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
		floor: yup.string().required("Floor is required"),
		description: yup.string(),

	})
	const handleSubmit = async (values) => {
		toast.success("Create successfully")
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
					<section className="workboard roomboard">
						<div className="roomboard__sub-header">
							<h2 className="roomboard__title">Add New Room</h2>
							<button className="profile" type="button"><span className="icon-profile"></span></button>
						</div>
						<div className="roompanel">
							<Formik initialValues={initialValue} validationSchema={validationSchema} onSubmit={handleSubmit}>
								<Form className="general--form">
									<div className="row">
										<div className="col xs-12 sm-6">
											<div className="form__module">
												<label htmlFor="number" className="form__label">Room Number<sup>*</sup></label>
												<div className="form__set">
													<Field name="number" type="text" id="roomNum" />
													<ErrorMessage name='number' render={msg => <div className="error">{msg}</div>}></ErrorMessage>
												</div>
											</div>
											<div className="form__module">
												<label htmlFor="name" className="form__label">Room Name</label>
												<div className="form__set">
													<Field name="name" type="text" id="roomName" />
												</div>
											</div>
											<div className="form__clump">
												<div className="form__module">
													<label htmlFor="category_id" className="form__label">Category</label>
													<div className="form__set">
														<Field as="select" name="category_id" id="roomCatg">
															<option></option>
															<option >Bagmati</option>
															<option >Lumbini</option>
														</Field>
													</div>
												</div>
												<div className="form__module">
													<label htmlFor="floor" className="form__label">Floor<sup>*</sup></label>
													<div className="form__set">
														<Field as="select" name="floor" id="roomFloor">
															<option></option>
															<option>201</option>
															<option>202</option>
														</Field>
														<ErrorMessage name="floor" render={(msg) => <div className="error">{msg}</div>} />
													</div>
												</div>
											</div>
										</div>
										<div className="col xs-12 sm-6">
											<div className="roompanel__heading">
												<h2 className="ami-title">Amenities</h2>
											</div>
											<div className="amenities__box">
												<div className="amenities__item">
													<Field name="itemWifi" type="checkbox" id="itemWifi" />
													<label htmlFor="itemWifi"><span className="icon-wifi"></span>1</label>
												</div>
												<div className="amenities__item">
													<Field name="itemWifi1" type="checkbox" id="" />
													<label htmlFor="itemWifi1"><span className="icon-wifi"></span>2</label>
												</div>
												<div className="amenities__item">
													<Field name="itemWifi2" type="checkbox" id="" />
													<label htmlFor="itemWifi2"><span className="icon-wifi"></span>3</label>
												</div>
												<div className="amenities__item">
													<Field name="itemWifi3" type="checkbox" id="" />
													<label htmlFor="itemWifi3"><span className="icon-wifi"></span>4</label>
												</div>
												<div className="amenities__item">
													<Field name="" type="checkbox" id="" />
													<label htmlFor=""><span className="icon-wifi"></span>5</label>
												</div>
												<div className="amenities__item">
													<Field name="" type="checkbox" id="" />
													<label htmlFor=""><span className="icon-wifi"></span>6</label>
												</div>
												<div className="amenities__item">
													<Field name="" type="checkbox" id="" />
													<label htmlFor=""><span className="icon-wifi"></span>7</label>
												</div>
												<div className="amenities__item">
													<Field name="" type="checkbox" id="" />
													<label htmlFor=""><span className="icon-wifi"></span>8</label>
												</div>
												<div className="amenities__item">
													<Field name="" type="checkbox" id="" />
													<label htmlFor=""><span className="icon-wifi"></span>9</label>
												</div>
												<div className="amenities__item">
													<Field name="" type="checkbox" id="" />
													<label htmlFor=""><span className="icon-wifi"></span>10</label>
												</div>
												<div className="amenities__item">
													<Field name="" type="checkbox" id="" />
													<label htmlFor=""><span className="icon-wifi"></span>11</label>
												</div>
												<div className="amenities__item">
													<Field name="" type="checkbox" id="" />
													<label htmlFor=""><span className="icon-wifi"></span>12</label>
												</div>
												<div className="amenities__item">
													<Field name="" type="checkbox" id="" />
													<label htmlFor=""><span className="icon-wifi"></span>13</label>
												</div>
												<div className="amenities__item">
													<Field name="" type="checkbox" id="" />
													<label htmlFor=""><span className="icon-wifi"></span>14</label>
												</div>
												<div className="amenities__item">
													<Field name="" type="checkbox" id="" />
													<label htmlFor=""><span className="icon-wifi"></span>15</label>
												</div>
												<div className="amenities__item">
													<Field name="" type="checkbox" id="" />
													<label htmlFor=""><span className="icon-wifi"></span>16</label>
												</div>
												<div className="amenities__item">
													<Field name="" type="checkbox" id="" />
													<label htmlFor=""><span className="icon-wifi"></span>17</label>
												</div>
												<div className="amenities__item">
													<Field name="" type="checkbox" id="" />
													<label htmlFor=""><span className="icon-wifi"></span>18</label>
												</div>
												<div className="amenities__item">
													<Field name="" type="checkbox" id="" />
													<label htmlFor=""><span className="icon-wifi"></span>19</label>
												</div>
												<div className="amenities__item">
													<Field name="" type="checkbox" id="" />
													<label htmlFor=""><span className="icon-wifi"></span>20</label>
												</div>
												<div className="amenities__item">
													<Field name="" type="checkbox" id="" />
													<label htmlFor=""><span className="icon-wifi"></span>21</label>
												</div>
												<div className="amenities__item">
													<Field name="" type="checkbox" id="" />
													<label htmlFor=""><span className="icon-wifi"></span>22</label>
												</div>
												<div className="amenities__item">
													<Field name="" type="checkbox" id="" />
													<label htmlFor=""><span className="icon-wifi"></span>23</label>
												</div>
												<div className="amenities__item">
													<Field name="" type="checkbox" id="" />
													<label htmlFor=""><span className="icon-wifi"></span>24</label>
												</div>
											</div>
										</div>
										<div className="col xs-12">
											<div className="form__module">
												<label htmlFor="description" className="form__label">Description</label>
												<div className="form__set">
													<Field as="textarea" name="description" id="roomDesc" rows="5" cols="30" />
												</div>
											</div>
										</div>
									</div>
									<ul className="form__action room__creat">
										<li><button type="submit" className="button primary-tint">Create Room</button></li>
									</ul>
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

export default AddRoom