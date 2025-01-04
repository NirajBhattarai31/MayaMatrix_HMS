import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import Swal from 'sweetalert2';
import FooterLogin from '../../component/Footer/FooterLogin';
import axiosInstance from '../access/axiosInstance';
import Header from '../../component/Header/Header';
import Sidebar from '../../component/navbar/Sidebar';
import moment from 'moment';

const ReserveRoomForm = () => {
	const location = useLocation();
	const { date, roomId } = location.state || {};
	const idOfRoom = roomId.room_id
	const roomNum = roomId.room_number
	const navigate = useNavigate();

	const [guestName, setGuestName] = useState('');
	const [guestPhoneNum, setGuestPhoneNum] = useState('');
	const [endDate, setEndDate] = useState('');

	const handleSubmit = async (e) => {
		e.preventDefault();
		const apiBookingData = {
			guest_phone_num: guestPhoneNum,
			guest_name: guestName,
			room_id: idOfRoom,
			start_date: date,
			end_date:moment(endDate).subtract(1, 'days').format('YYYY-MM-DD'),
			booking_reference: "string",

		};

		console.log('Data Sent to API:', JSON.stringify(apiBookingData));

		try {
			const response = await axiosInstance.post(

				'front_desk/booking',
				JSON.stringify(apiBookingData),
				{
					headers: {
						'accept': 'application/json',
						"Content-Type": "application/json"
					}
				}
			)
			toast.success("Succesfully Reserved")

			console.log('Complete Booking Data:', response);

			Swal.fire({
				title: 'Success!',
				text: `Room reserved successfully.`,
				icon: 'success',
			}).then(() => {
				navigate('/frontdesk');
			});
		}
		catch (error) {
			toast.error("End Date should be Greater");

			Swal.fire({
				title: 'Error!',
				text: 'Failed to reserve the room. Please try again.',
				icon: 'error',
			});
		}

	};

	return (
		<>
	
				<section class="workboard">
					<div class="workboard__heading">
						<h1 class="workboard__title">Reservation Room</h1>
					</div>
					<div className="workpanel">
						<div class="roomreservepanel">
							<form className="general--form roomreservepanel__form" onSubmit={handleSubmit}>
								<div className="row">
									<div className="col xs-12 sx-6">
										<div className="form__module">
											<label htmlFor='resData'>Start Date:</label>
											<div className="form__set">
												<input type="date" value={date} disabled />
											</div>
										</div>
									</div>
									<div className="col xs-12 sx-6">
										<div className="form__module">
											<label>End Date:</label>
											<div className="form__set">
												<input type="date" min={date} value={endDate} onChange={(e) => setEndDate(e.target.value)} required />
											</div>
										</div>
									</div>
									<div className="col xs-12 sx-6">
										<div className="form__module">
											<label>Guest Name:</label>
											<div className="form__set">
												<input type="text" value={guestName} onChange={(e) => setGuestName(e.target.value)} required />
											</div>
										</div>
									</div>
									<div className="col xs-12 sx-6">
										<div className="form__module">
											<label>Room No:</label>
											<div className="form__set">
												<input type="text" value={roomNum} disabled />
											</div>
										</div>
									</div>
									<div className="col xs-12 sx-6">
										<div className="form__module">
											<label>Guest Mobile No:</label>
											<div className="form__set">
												<input type="text" value={guestPhoneNum} onChange={(e) => setGuestPhoneNum(e.target.value)} required
													pattern='\b(98|97)\d{8}\b'
													title='Number must be ten digit' />
											</div>
										</div>
									</div>
								</div>
								<div class="roomreservepanel__action">
									<ul class="form__action">
										<li><button
											type="button"
											class="button primary-line"
											onClick={() => navigate("/frontdesk")}
										>
											Cancel
										</button></li>
										<li><button type="submit" class="button primary-tint">Book</button></li>
									</ul>
								</div>
							</form>
						</div>
					</div>
					<FooterLogin></FooterLogin>
				</section>
		
		</>
	);
};

export default ReserveRoomForm;
