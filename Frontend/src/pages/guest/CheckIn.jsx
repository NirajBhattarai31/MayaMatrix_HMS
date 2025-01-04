import React, { useEffect, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import * as yup from "yup";
import { toast } from "react-toastify";
import UserTable from "../../component/tables/UserTable";
import RegisterForm from "../../component/formHandle/RegisterForm";
import moment from "moment-timezone";
import Header from "../../component/Header/Header";
import Sidebar from "../../component/navbar/Sidebar";
import axiosInstance from "../access/axiosInstance";
import Button from "../../component/button/Button";
import FooterLogin from "../../component/Footer/FooterLogin";
import Swal from "sweetalert2";
const todayInKathmandu = moment.tz("Asia/Kathmandu").format("YYYY-MM-DD");
const checkInStartDate = moment.tz("Asia/Kathmandu").toISOString();




const CheckIn = () => {
	const [isLoading, setIsLoading] = useState(false)
	const navigate = useNavigate();
	const location = useLocation()
	const { roomId, roomRate, roomNumber,bookingID } = location.state
	const searchQueryRef = useRef()
	const [dashCheckin, setDashCheckin] = useState(false);
	const [findMeData, setFindMeData] = useState([]);
	const [provinces, setProvinces] = useState([]);
	const [docTypes, setDocTypes] = useState([])
	const [districts, setDistricts] = useState([])
	const [locals, setLocals] = useState([])
	const [lastStayRoomRate,setLastStayRoomRate] = useState(null)
	


	const initialValue = {
		fstName: "",
		mdlName: "",
		lstName: "",
		alias: "",
		phone_num: '',
		guestGender: "",
		guestEmail: "",
		guestNation: "Nepal",
		guestAddress: "",
		guestProvince: null,
		guestDistrict: null,
		guestLocal: null,
		guestWard: null, 
		guestIdtype: null,
		guestIdno: "",
		guestDocument: null,
		coming_from: "",
		purpose_of_stay: "",
		guestPax: '1',
		guestDuration: "",
		guestRoom: "",
		guestRate: roomRate,
		advance: "",
		check_in_before: false,

	};
	const [formFillData, setFormFillData] = useState(initialValue);





	const [idImage, setIdImage] = useState(null)
	const handleIdImage = (img) => { setIdImage(img) }






	const handleFindMe = async (searchQuery, e) => {

		e.preventDefault()
		setIsLoading(true)
		if (searchQuery.length <= 0) {
			toast.error('Fill up the search')
			setIsLoading(false)
			return
		}

		try {
			const response = await axiosInstance.get(`/front_desk/guest?search_term=${searchQuery}`);
			console.log(response)
			setFindMeData(prev => prev = response.data);
			console.log(response.data);

		}

		catch (err) {
			console.log(err)
			toast.error(err.response.data.detail)
			
			setIsLoading(false)
		}
		setIsLoading(false)
	}



















	const handleFormFiller = (values) => {



		if (values === null) {
			setFormFillData(initialValue);



		} else if (Object.keys(values).length > 0) {

			const apiResponse = values
			setLastStayRoomRate(values.last_checkin_room_rate)


			const mappedValues = {
				...initialValue, // Spread to ensure all default values are preserved
				fstName: apiResponse.fname || "",
				mdlName: apiResponse.mname || "",
				lstName: apiResponse.lname || "",
				alias: apiResponse.alias || "",
				phone_num: apiResponse.phone_num || "",
				guestAddress: apiResponse.address || "",
				guestGender: apiResponse.gender || "",
				guestNation: apiResponse.nationality || "",
				guestEmail: apiResponse.email || "",
				guestProvince: apiResponse.province_id || "",
				guestDistrict: apiResponse.district_id || null,
				guestLocal: apiResponse.local_body_id || null,
				guestWard: apiResponse.ward_no || null,
				guestIdtype: apiResponse.id_type_id || null,
				guestIdno: apiResponse.id_no || "",
				check_in_before: true,
				id: apiResponse.id,
			};
			setFormFillData(mappedValues)
			//   console.log(mappedValues.fstName)

			console.log(formFillData)

		}
	}












	useEffect(() => {

		const findProvince = async () => {
			try {

				let response = await axiosInstance.get('/front_desk/provinces')
				setProvinces(response.data)
			}
			catch (err) {
				console.log(err)
			}
		}
		findProvince();

		const findDocument = async () => {
			try {

				let response = await axiosInstance.get('/front_desk/id_types')
				setDocTypes(response.data)
				console.log(response.data)
			}
			catch (err) {
				console.log(err)

			}
		}
		findDocument();


	}, [])

	const findDistrict = async (id) => {
		setDistricts([])
		setLocals([])


		try {

			let response = await axiosInstance.get(`/front_desk/provinces?province_id=${id}`)
			setDistricts(response.data)
			console.log(response.data)
		}
		catch (err) {
			console.log(err)
		}
	}


	const findLocal = async (id) => {
		setLocals([])


		try {

			let response = await axiosInstance.get(`/front_desk/provinces?district_id=${id}`)
			setLocals(response.data)
			console.log(response.data)
		}
		catch (err) {
			console.log(err)
		}
	}











	const handleChange = (e) => {
		setDashCheckin(e.target.checked);
		!e.target.checked && setFormFillData(initialValue)
	};









	const validationSchema = yup.object({
		phone_num: yup.string().matches(/^9[87]\d{8}$/, "start with 97 or 98 of 10 digits").required("Phone number is required"),
		fstName: yup.string().required("First Name is required"),
		mdlName: yup.string(),
		lstName: yup.string().required("Last Name is required"),
		alias: yup.string(),
		guestAddress: yup.string().required("Address is required"),
		guestGender: yup.string().required("Gender is required"),
		guestNation: yup.string().required("Nationality is required"),
		guestEmail: yup
			.string()
			.nullable() // Allows the field to be empty
			.matches(
				/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
				"Invalid email format"
			),
		guestIdtype: yup.number().typeError("Please select a valid ID type").required("Id type is required"),
		guestIdno: yup.string().required("Id no is required"),
		coming_from: yup.string().required("Coming from is Required"),
		purpose_of_stay: yup.string().required("Purpose is required"),
		guestPax: yup.string().required("Pax is required"),
		guestDuration: yup.number().required("Total stay is required"),
		advance: yup.number("Advance must be number")
	});



	const handleSubmit = async (values) => {
		console.log(values.check_in_before)
		if (!values.check_in_before && !idImage) {
			toast.error('Upload ID document')
			return
		}
	




		console.log(values)
		const guestList = {


			phone_num: values.phone_num,
			fname: values.fstName,
			mname: values.mdlName,
			lname: values.lstName,
			alias: values.alias,
			gender: values.guestGender,
			nationality: values.guestNation,
			email: values.guestEmail || null,
			address: values.guestAddress,
			province_id: values.guestProvince || null,
			district_id: values.guestDistrict || null,
			local_body_id: values.guestProvince || null,
			ward_no: values.guestWard,
			id_type_id: values.guestIdtype,
			id_no: values.guestIdno,
			checked_in_before: values.check_in_before,
			guest_id: formFillData.id,
		}
		const currentDate = new Date()
		let endDate = new Date(currentDate)
		endDate = endDate.setDate(endDate.getDate() + values.guestDuration);
		const occupancy = {
			coming_from: values.coming_from,
			purpose_of_stay: values.purpose_of_stay,
			room_rate: values.guestRate,
			advance: values.advance || 0,
			room_id: roomId,
			start_date: checkInStartDate,
			pax: values.guestPax,
			end_date: moment(todayInKathmandu).add(values.guestDuration-1, 'days').format('YYYY-MM-DD'),
		};


		console.log(guestList)
		console.log('break');
		console.log(occupancy)

		// console.log('values' ,values)


		const formattedOutput = JSON.stringify({
			guest_list: [guestList],
			occupancy: occupancy,
			booking_id: bookingID || null
		});

		console.log("formatted output", formattedOutput);




		let apiUrl = "/front_desk/assign_room"; //${import.meta.env.GET_GUEST} to get api fron .env

		let guestId = null
		setIsLoading(true)

		Swal.fire({
			title: "Are you sure?",
			text: "You want to assign the room to guest?",
			icon: "warning",
			showCancelButton: true,
			confirmButtonColor: "#3085d6",
			cancelButtonColor: "#d33",
			confirmButtonText: "Yes, I want!",
		}).then((result) => {
			if (result.isConfirmed) {

				const submitData = async () => {

					try {
						const response = await axiosInstance.post(apiUrl, formattedOutput, {
							headers: {
								"Content-Type": "application/json",
							}
						});
						guestId = response.data.guest_ids[0]

						guestList.checked_in_before && toast.success(`Room is assigned to ${guestList.fname.toUpperCase()}`) && navigate('/frontdesk')



					} catch (err) {
						toast.error(err.response.data.detail)
						setIsLoading(false)
						return
					}

					if (!guestList.checked_in_before) {



						const formData = new FormData();
						formData.append("guest_id", guestId);
						formData.append("image", idImage);
						// console.log(guest_id, guestDocument, formData);

						// console.log("formatted Document", formattedDocument)
						const imgApi = "/front_desk/upload_image"
						try {

							const response = await axiosInstance.patch(imgApi, formData, {
								headers: {
									"Content-Type": "multipart/form-data",
								}
							});

							toast.success(`Assigned Room to ${values.fstName}`)
							navigate('/frontdesk')



						} catch (error) {
							console.log(error);
							setIsLoading(false)
						}
						setIsLoading(false)
					};
				}
				submitData();


			}
			else {

				Swal.fire({
					title: "Action Cancelled",
					text: "Room assignation is failed",
					icon: "error",
				})

				setIsLoading(false)

			}
		});




	}







	return (
		<section className="workboard">

					<div className="workboard__heading">
						<h1 className="workboard__title">Guest Registration Form <span style={{"color": "green" }}>   Room No :  {roomNumber} </span></h1>
					</div>

					<div className="workpanel">
						<div className="workpanel__heading">
							<h2 className="workpanel__title">GUEST INFO</h2>





							<span className="workpanel__regs-date">
								Date:{" "}
								<input
									type="date"
									id="date"
									value={new Date().toISOString().split("T")[0]}
									readOnly
									disabled
								/>
							</span>
						</div>

						<form onSubmit={(e) => handleFindMe(searchQueryRef.current.value, e)} className="general--form workpanel__form">
							<div className="row">
								<div className="col xs-12 sm-8">
									<div className="form__optionset">
										<div className="form__option">
											<input
												type="checkbox"
												id="dashCheckin"
												name="dashCheckin"
												checked={dashCheckin}
												onChange={handleChange}
											/>
											<label htmlFor="dashCheckin">
												I have checked-in before.
											</label>
										</div>
									</div>


									<div className="form__module find__guest">
										{dashCheckin && (
											<div className="form__group">

												<div className="form__set">
													<input
														ref={searchQueryRef}
														type="text"
														name="phone_num[0]"
														id="guestNumber"
													/>
												</div>


												<ul className="form__action">
													<li>
														<Button

															type="submit"
															disabled={isLoading}
															className="button primary-tint"
															label={isLoading ? "finding..." : "Find Me"}
														>
															Find me
														</Button>
													</li>
												</ul>
											</div>
										)}
									</div>
								</div>
							</div>
						</form>






						{dashCheckin &&
							findMeData.length > 0 &&

							<UserTable {...{ handleFormFiller, findMeData }} />
						}



						<RegisterForm   {...{ handleSubmit, validationSchema, docTypes, formFillData, provinces, docTypes, handleIdImage, isLoading, findDistrict, findLocal, districts, locals, lastStayRoomRate }} />



					</div>

				</section>
	);
}


export default CheckIn;
