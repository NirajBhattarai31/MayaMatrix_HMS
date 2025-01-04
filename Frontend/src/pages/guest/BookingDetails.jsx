import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import FooterLogin from "../../component/Footer/FooterLogin";
import axiosInstance from "../access/axiosInstance";

const GuestDetails = () => {

	const location = useLocation();
	const queryParams = new URLSearchParams(location.search);
	const bookingId = queryParams.get('bookingId');



	const [guestDetails, setGuestDetails] = useState({});
	useEffect(() => {


		const getData = async () => {
			try {
				const result = await axiosInstance.get(`/front_desk/guestDetails?booking_id=${bookingId}`)
				setGuestDetails(result.data)
				console.log(result.data)
			} catch (error) {
				console.log(error)
			}
			// let url = ''
			// if (bookingId) {
			// 	url = `/front_desk/guestDetails?booking_id=${bookingId}`
			// }
			// else {
			// 	toast.error('Unknown error')
			// }
			// try {
			// 	const result = await axiosInstance.get(url)
			// 	console.log(result.data)
			// 	setGuestDetails(result.data);
			// } catch (error) {
			// 	console.error("Error fetching image:", error);
			// }
		};

		getData();
	}, [bookingId]);

	return (
		<>
			<section class="workboard">
				<div class="workboard__heading">
					<h1 class="workboard__title">Reservation Details</h1>
				</div>
				<div class="workpanel">
					<div class="roomreservepanel">
						<form class="general--form roomreservepanel__form">
							<div class="row">
								<div class="col xs-12 sx-6">
									<div class="form__module">
										<label for="resDate" class="form__label">Start Date</label>
										<div class="form__set">
											<input type="date" id="resDate" value={guestDetails.start_date} disabled />
										</div>
									</div>
								</div>
								<div class="col xs-12 sx-6">
									<div class="form__module">
										<label for="resDate" class="form__label">End Date</label>
										<div class="form__set">
											<input type="date" id="resDate" value={guestDetails.end_date} disabled />
										</div>
									</div>
								</div>
								<div class="col xs-12 sx-6">
									<div class="form__module">
										<label for="resGuest" class="form__label">Guest Name</label>
										<div class="form__set">
											<input type="text" id="resGuest" value={guestDetails.guest_name} disabled />
										</div>
									</div>
								</div>
								<div class="col xs-12 sx-6">
									<div class="form__module">
										<label for="resRoomno" class="form__label">Room No</label>
										<div class="form__set">
											<input type="text" id="resRoomno" disabled value={guestDetails.room_number} />
										</div>
									</div>
								</div>
								<div class="col xs-12 sx-6">
									<div class="form__module">
										<label for="resGstno" class="form__label">Guest Mobile No.</label>
										<div class="form__set">
											<input type="text" id="resGstno" disabled value={guestDetails.guest_phone_num} />
										</div>
									</div>
								</div>
							</div>
							{/* <div class="roomreservepanel__action">
								<ul class="form__action">
									<li><button type="submit" class="button primary-line">Cancel</button></li>
									<li><button type="submit" class="button primary-tint">Book</button></li>
								</ul>
							</div> */}
						</form>
					</div>
				</div>
				<FooterLogin></FooterLogin>
			</section>
		</>
	);
};

export default GuestDetails;
