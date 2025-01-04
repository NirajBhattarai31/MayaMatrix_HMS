import React, { useEffect, useState } from "react";
import { useLocation} from "react-router-dom";
import { toast } from "react-toastify";
import FooterLogin from "../../component/Footer/FooterLogin";
import axiosInstance from "../access/axiosInstance";
import moment from "moment";

const GuestDetails = () => {


	const location = useLocation();
	const queryParams = new URLSearchParams(location.search);
	const guestID = queryParams.get('guestID');
	const occupancyID = queryParams.get('occupancyID');


	const [guestDetails, setGuestDetails] = useState({});
	const [imageUrl, setImageUrl] = useState("");
	const [hotelSetting, setHottelSetting] = useState({})

	useEffect(() => {


		const getData = async () => {
			try {
				const response = await axiosInstance('/hotel_setting')
				setHottelSetting(response.data)

			}
			catch (e) {
				console.log(e)
			}

			try {

				const response = await axiosInstance.get(`/front_desk/guest_and_occupancy_details?occupancy_id=${occupancyID}`)
				console.log(response)
				setGuestDetails(response.data)



				try {

					const res = await axiosInstance.get(
						`/front_desk/download?guest_id=${guestID}`,
						{
							responseType: "blob",
						}
					);
					const img_url = URL.createObjectURL(res.data);
					setImageUrl(img_url);



				} catch (error) {
					console.error("Error fetching image:", error);
				}

			}
			catch (e) {
				console.log(e)
			}

		};

		getData();
	}, [guestID, occupancyID]);

	return (
		<>
			<section className="workboard">
				<div className="workpanel detailspanel">
					<div className="detailspanel__heading">
						<h2 className="detailspanel__hotel-name">{(hotelSetting.hotel_name)}</h2>
						<span className="detailspanel__hotel-address">{hotelSetting.hotel_address}</span>
						<span className="detailspanel__title">Guest Details</span>
					</div>
					<form className="general--form detailspanel__form">
						<div className="row">
							<div className="col xs-12">
								<span className="form__sn">S.No : {guestDetails.sn_number}</span>
							</div>
							<div className="col xs-12 sm-6">
								<div className="form__module">
									<label for="detailsPan" className="form__label">Pan No:</label>
									<div className="from__set">
										<input value={hotelSetting.pan_number} type="text" id="detailsPan"
											disabled />
									</div>
								</div>
							</div>
							<div className="col xs-12 sm-6">
								<div className="form__module">
									<label for="detailsA-date" className="form__label">Arrival Date:</label>
									<div className="from__set">
										<input type="text" id="detailsA-date" value={moment(guestDetails.start_date).format("YYYY-MM-DD hh:mm A")}
											disabled />
									</div>
								</div>
							</div>
							<div className="col xs-12 sm-6">
								<div className="form__module">
									<label for="detailsGuest-name" className="form__label">Guest Full Name</label>
									<div className="from__set">
										<input type="text" id="detailsGuest-name"
											value={`${guestDetails.fname} ${guestDetails.mname} ${guestDetails.lname}`
												.split(" ")
												.map(name => name.charAt(0).toUpperCase() + name.slice(1).toLowerCase())
												.join(" ")} disabled />
									</div>
								</div>
							</div>
							<div className="col xs-12 sm-6">
								<div className="form__module">
									<label for="detailsGuest-friend" className="form__label">Guest Name 2</label>
									<div className="from__set">
										<input type="text" id="detailsGuest-friend"
											disabled />
									</div>
								</div>
							</div>
							<div className="col xs-12 sx-6 sm-4">
								<div className="form__module">
									<label for="detailsRelationship" className="form__label">Relationship</label>
									<div className="from__set">
										<input type="text" id="detailsRelationship" disabled />
									</div>
								</div>
							</div>
							<div className="col xs-12 sx-6 sm-4">
								<div className="form__module">
									<label for="detailsCountry" className="form__label">Country</label>
									<div className="from__set">
										<input type="text" id="detailsCountry" disabled />
									</div>
								</div>
							</div>
							<div className="col xs-12 sx-6 sm-4">
								<div className="form__module">
									<label for="detailsAddress" className="form__label">Address</label>
									<div className="from__set">
										<input type="text" id="detailsAddress" value={guestDetails.address} disabled />
									</div>
								</div>
							</div>
							<div className="col xs-12 sx-6 sm-4">
								<div className="form__module">
									<label for="detailsMobile" className="form__label">Mobile No</label>
									<div className="from__set">
										<input type="text" id="detailsMobile"
											value={guestDetails.phone_num} disabled />
									</div>
								</div>
							</div>
							<div className="col xs-12 sx-6 sm-4">
								<div className="form__module">
									<label for="detailsProvince" className="form__label">Province</label>
									<div className="from__set">
										<input type="text" id="detailsProvince"
											value={guestDetails.province_name} disabled />
									</div>
								</div>
							</div>
							<div className="col xs-12 sx-6 sm-4">
								<div className="form__module">
									<label for="detailsLocal-level" className="form__label">Local Level</label>
									<div className="from__set">
										<input type="text" id="detailsLocal-level"
											value={guestDetails.local_body_name} disabled />
									</div>
								</div>
							</div>
							<div className="col xs-12 sx-6 sm-4">
								<div className="form__module">
									<label for="detailsWard" className="form__label">Ward No</label>
									<div className="from__set">
										<input type="text" id="detailsWard" value={guestDetails.ward_no} disabled />
									</div>
								</div>
							</div>
							<div className="col xs-12 sx-6 sm-4">
								<div className="form__module">
									<label for="detailsNationality" className="form__label">Nationality</label>
									<div className="from__set">
										<input type="text" id="detailsNationality" value={guestDetails.nationality} disabled />
									</div>
								</div>
							</div>
							<div className="col xs-12 sx-6 sm-4">
								<div className="form__module">
									<label for="detailsIdentity" className="form__label">Identity No</label>
									<div className="from__set">
										<input type="text" id="detailsIdentity" value={guestDetails.id_no} disabled />
									</div>
								</div>
							</div>

							<div className="col xs-12 sx-6 sm-3">
								<div className="form__module">
									<label for="detailsPersons" className="form__label">No of Persons</label>
									<div className="from__set">
										<input type="text" id="detailsPersons" disabled value={guestDetails.pax} />
									</div>
								</div>
							</div>
							<div className="col xs-12 sx-6 sm-3">
								<div className="form__module">
									<label for="detailsComming" className="form__label">Coming From</label>
									<div className="from__set">
										<input type="text" id="detailsComming" disabled value={guestDetails.coming_from} />
									</div>
								</div>
							</div>

							<div className="col xs-12 sx-6 sm-3">
								<div className="form__module">
									<label for="detailsVisit" className="form__label">Purpose of Visit</label>
									<div className="from__set">
										<input type="text" id="detailsVisit" disabled value={guestDetails.purpose_of_stay} />
									</div>
								</div>
							</div>
							<div className="col xs-12 sx-6 sm-3">
								<div className="form__module">
									<label for="detailsStaying" className="form__label">Staying For</label>
									<div className="from__set">
										<input type="text" id="detailsStaying" disabled />
									</div>
								</div>
							</div>
							<div className="col xs-12 sx-6 sm-3">
								<div className="form__module">
									<label for="detailsRoom-no" className="form__label">Room No</label>
									<div className="from__set">
										<input type="text" id="detailsRoom-no" value={guestDetails.room_number} disabled />
									</div>
								</div>
							</div>
							<div className="col xs-12 sx-6 sm-3">
								<div className="form__module">
									<label for="detailsRoom-type" className="form__label">Room Type</label>
									<div className="from__set">
										<input type="text" id="detailsRoom-type" disabled value={guestDetails.category_name} />
									</div>
								</div>
							</div>
							<div className="col xs-12 sx-6 sm-3">
								<div className="form__module">
									<label for="detailsRoom-rate" className="form__label">Room Rate</label>
									<div className="from__set">
										<input type="text" id="detailsRoom-rate" disabled value={guestDetails.room_rate} />
									</div>
								</div>
							</div>
							<div className="col xs-12 sx-6 sm-3">
								<div className="form__module">
									<label for="detailsAdvance" className="form__label">Advance</label>
									<div className="from__set">
										<input type="text" id="detailsAdvance" disabled value={guestDetails.advance} />
									</div>
								</div>
							</div>
							<div className="col xs-12">
								<div className="form__module payment--method">
									<label for="payment" className="form__label form__payment">Payment Method</label>
									<div className="form__optionset">
										<div className="form__option">
											<input type="radio" id="cash" name="payment" disabled />
											<label for="cash" className="form__label">Cash</label>
										</div>
										<div className="form__option">
											<input type="radio" id="card" name="payment" disabled />
											<label for="card" className="form__label">Card</label>
										</div>
										<div className="form__option">
											<input type="radio" id="qr" name="payment" disabled />
											<label for="qr" className="form__label">QR</label>
										</div>
									</div>
									<div className="form__set">
										<input type="text" id="payment" disabled />
									</div>
								</div>
							</div>
							<div className="document__group">
								<div className="document__still">
									<img src={imageUrl} alt="GuestID" width="140" height="80" onerror="this.onerror=null; this.src='images/logo.png'" />

								</div>

							</div>
							<div className="col xs-12 sx-6">
								<div className="form__module panel__form">
									<label for="detailsEntry" className="form__label">Entry By</label>
									<div className="from__set">
										<input type="text" id="detailsEntry" disabled value={guestDetails.added_by_name || ""} />
									</div>
								</div>
							</div>
							<div className="col xs-12 sx-6">
								<div className="form__module panel__form">
									<label for="detailsSign" className="form__label">Guest Signature</label>
									<div className="from__set">
										<input type="text" id="detailsSign" disabled />
									</div>
								</div>
							</div>
						</div>

					</form>
				</div>
				<FooterLogin></FooterLogin>
			</section>
		</>
	);
};

export default GuestDetails;


// import React, { useState, useEffect } from "react";
// import axios from "axios";

// const GuestDetails = () => {
// 	const [image, setImage] = useState("");

// 	const getImage = async () => {
// 		try {
// 			const result = await axios.get(
// 				"http://localhost:8000/api/front_desk/download?guest_id=1",
// 				{
// 					responseType: "blob",
// 				}
// 			);
// 			const url = URL.createObjectURL(result.data);
// 			setImage(url);
// 		} catch (error) {
// 			console.error("Error fetching image:", error);
// 		}
// 	};

// 	useEffect(() => {
// 		getImage();
// 	}, []);

// 	return (
// 		<>
// 			<div>
// 				{image ? (
// 					<img src={image} alt="Guest" style={{ width: "100%", height: "auto" }} />
// 				) : ""}
// 			</div>
// 		</>
// 	);
// };

// export default GuestDetails;
