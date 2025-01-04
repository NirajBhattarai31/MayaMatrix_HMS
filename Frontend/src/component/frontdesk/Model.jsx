import React from 'react'

const Model = () => {
	const [modalOpen, setModalOpen] = useState(false);
	const [selectedRoom, setSelectedRoom] = useState("");

	const handleRoomClick = (room) => {
		setSelectedRoom(room);
		setModalOpen(true);
	};
	return (
		<>
			{modalOpen && selectedRoom && (
				<div className="zpanel">
					<div className="zpanel__action">
						<button className="zpanel--close" onClick={() => setModalOpen(false)}>Close</button>
					</div>
					<div className="modal__content">
						{
							getRoomStatus(selectedRoom) === 'Occupied' && (
								<div className="zpanel__box occupied">
									<span className="zpanel__status">{getRoomStatus(selectedRoom)}</span>
									<span className="zpanel__number">{selectedRoom.room_number}</span>
									<h2 className="zpanel__title">{selectedRoom.occupancy_guest_fname && selectedRoom.occupancy_guest_lname}</h2>
									<span className="zpanel__meta">{calculateStay(selectedRoom)}</span>
									<ul className="zpanel__service">
										<li>
											<dl>
												<dt>
													<span className="icon-cleaning"></span>
												</dt>
												<dd>
													<label className="switch">
														<input type="checkbox" />
														<span className="slider"></span>
													</label>
													<span className="lbl">Cleanup</span>
												</dd>
											</dl>
										</li>
										<li>
											<dl>
												<dt>
													<span className="icon-maintanance"></span>
												</dt>
												<dd>
													<label className="switch">
														<input type="checkbox" />
														<span className="slider"></span>
													</label>
													<span className="lbl">Repair</span>
												</dd>
											</dl>
										</li>
									</ul>
									<ul className="zpanel__control">
										<li><NavLink to="/guest-details">Details</NavLink></li>
										<li>
											<button type="button" onClick={() => {
												Swal.fire({
													title: "Are you sure?",
													text: "You want to extend day!",
													icon: "warning",
													showCancelButton: true,
													confirmButtonColor: "#3085d6",
													cancelButtonColor: "#d33",
													confirmButtonText: "Yes, i want!"
												}).then((result) => {
													if (result.isConfirmed) {
														Swal.fire({
															title: "Extended!",
															text: "Your extended staying days succesfully.",
															icon: "success"
														});
													}
												});
											}}>Extend Stay</button></li>
										<li><button type="button" onClick={() => {
											Swal.fire({
												title: "Are you sure?",
												text: "You want to checkout!",
												icon: "warning",
												showCancelButton: true,
												confirmButtonColor: "#3085d6",
												cancelButtonColor: "#d33",
												confirmButtonText: "Yes, i want!"
											}).then((result) => {
												if (result.isConfirmed) {
													Swal.fire({
														title: "Extended!",
														text: "Your extended staying days succesfully.",
														icon: "success"
													});
												}
											});
										}}>Checkout</button></li>
									</ul>
								</div>
							)
						}
						{
							getRoomStatus(selectedRoom) === 'Vacant' && (
								<div className="zpanel__box vacant">
									<span className="zpanel__status">{getRoomStatus(selectedRoom)}</span>
									<span className="zpanel__number">{selectedRoom.room_number}</span>
									<span className="zpanel__meta">Ready to Clean</span>
									<ul className="zpanel__service">
										<li>
											<dl>
												<dt>
													<span className="icon-cleaning"></span>
												</dt>
												<dd>
													<label className="switch">
														<input
															type="checkbox"
															checked={isClean}
															onChange={() => handleModelChange('Clean')}
														/>
														<span className="slider"></span>
													</label>
													<span className="lbl">Cleanup</span>
												</dd>
											</dl>
										</li>
										<li>
											<dl>
												<dt>
													<span className="icon-maintanance"></span>
												</dt>
												<dd>
													<label className="switch">
														<input type="checkbox" checked={isRepair}
															onChange={() => handleModelChange('Repair')} />
														<span className="slider"></span>
													</label>
													<span className="lbl">Repair</span>
												</dd>
											</dl>
										</li>
									</ul>
									<ul className="zpanel__control">
										<li><button type="button" onClick={() => {
											Swal.fire({
												title: "Are you sure?",
												text: "You want to check in!",
												icon: "warning",
												showCancelButton: true,
												confirmButtonColor: "#3085d6",
												cancelButtonColor: "#d33",
												confirmButtonText: "Yes, i want!"
											})

												.then((result) => {
													if (result.isConfirmed) {
														navigate('/reserve-room')
													}
												})

										}}

										>Check In</button></li>
										<li>
											<button type="button" onClick={() => {
												Swal.fire({
													title: "Are you sure?",
													text: "You want to extend day!",
													icon: "warning",
													showCancelButton: true,
													confirmButtonColor: "#3085d6",
													cancelButtonColor: "#d33",
													confirmButtonText: "Yes, i want!"
												}).then((result) => {
													if (result.isConfirmed) {
														Swal.fire({
															title: "Extended!",
															text: "Your extended staying days succesfully.",
															icon: "success"
														});
													}
												})
											}}>Reserve</button></li>
									</ul>
								</div>
							)
						}
						{
							getRoomStatus(selectedRoom) === 'Reserved' && (
								<div className="zpanel__box reserved">
									<span className="zpanel__status">{getRoomStatus(selectedRoom)}</span>
									<span className="zpanel__number">{selectedRoom.room_number}</span>
									<h2 className="zpanel__title">{selectedRoom.occupancy_guest_fname && selectedRoom.occupancy_guest_lname}</h2>
									<span className="zpanel__meta">{calculateStay(selectedRoom)}</span>
									<ul className="zpanel__service">
										<li>
											<dl>
												<dt>
													<span className="icon-cleaning"></span>
												</dt>
												<dd>
													<label className="switch">
														<input type="checkbox" />
														<span className="slider"></span>
													</label>
													<span className="lbl">Cleanup</span>
												</dd>
											</dl>
										</li>
										<li>
											<dl>
												<dt>
													<span className="icon-maintanance"></span>
												</dt>
												<dd>
													<label className="switch">
														<input type="checkbox" />
														<span className="slider"></span>
													</label>
													<span className="lbl">Repair</span>
												</dd>
											</dl>
										</li>
									</ul>
									<ul className="zpanel__control">
										<li><NavLink to="/guest-details">Details</NavLink></li>
										<li><button type="button"
											onClick={() => {
												Swal.fire({
													title: "Are you sure?",
													text: "You want to extend day!",
													icon: "warning",
													showCancelButton: true,
													confirmButtonColor: "#3085d6",
													cancelButtonColor: "#d33",
													confirmButtonText: "Yes, i want!"
												}).then((result) => {
													if (result.isConfirmed) {
														Swal.fire({
															title: "Extended!",
															text: "Your extended staying days succesfully.",
															icon: "success"
														});
													}
												})
											}}>Check In</button></li>
										<li><button type="button"
											onClick={() => {
												Swal.fire({
													title: "Are you sure?",
													text: "You want to extend day!",
													icon: "warning",
													showCancelButton: true,
													confirmButtonColor: "#3085d6",
													cancelButtonColor: "#d33",
													confirmButtonText: "Yes, i want!"
												}).then((result) => {
													if (result.isConfirmed) {
														Swal.fire({
															title: "Extended!",
															text: "Your extended staying days succesfully.",
															icon: "success"
														});
													}
												})
											}}>Cancel</button></li>
									</ul>
								</div>
							)
						}
						{
							getRoomStatus(selectedRoom) === 'Disordered' && (
								<div className="zpanel__box disorder">
									<span className="zpanel__status">Disordered</span>
									<span className="zpanel__number">202</span>
									<span className="zpanel__meta">Ready to Clean</span>
									<ul className="zpanel__service">
										<li>
											<dl>
												<dt>
													<span className="icon-cleaning"></span>
												</dt>
												<dd>
													<label className="switch">
														<input
															type="checkbox"
															defaultChecked={true}
														/>
														<span className="slider"></span>
													</label>
													<span className="lbl">Cleanup</span>
												</dd>
											</dl>
										</li>
										<li>
											<dl>
												<dt>
													<span className="icon-maintanance"></span>
												</dt>
												<dd>
													<label className="switch">
														<input type="checkbox" />
														<span className="slider"></span>
													</label>
													<span className="lbl">Repair</span>
												</dd>
											</dl>
										</li>
									</ul>
									<ul className="zpanel__control">
										<li><NavLink to="#">Details</NavLink></li>
										<li><button type="button" onClick={() => {
											Swal.fire({
												title: "Are you sure?",
												text: "You want to extend day!",
												icon: "warning",
												showCancelButton: true,
												confirmButtonColor: "#3085d6",
												cancelButtonColor: "#d33",
												confirmButtonText: "Yes, i want!"
											}).then((result) => {
												if (result.isConfirmed) {
													Swal.fire({
														title: "Extended!",
														text: "Your extended staying days succesfully.",
														icon: "success"
													});
												}
											})
										}}>Ready Room</button></li>
									</ul>
								</div>
							)
						}
						{
							getRoomStatus(selectedRoom) === 'Out of Order' && (
								<div className="zpanel__box disorder">
									<span className="zpanel__status">{getRoomStatus(selectedRoom)}</span>
									<span className="zpanel__number">{selectedRoom.room_number}</span>
									<span className="zpanel__meta">{getRoomStatus(selectedRoom) === 'Out of Order' ? 'N/A' : ''}</span>
									<ul className="zpanel__service">
										<li>
											<dl>
												<dt>
													<span className="icon-cleaning"></span>
												</dt>
												<dd>
													<label className="switch">
														<input type="checkbox" />
														<span className="slider"></span>
													</label>
													<span className="lbl">Cleanup</span>
												</dd>
											</dl>
										</li>
										<li>
											<dl>
												<dt>
													<span className="icon-maintanance"></span>
												</dt>
												<dd>
													<label className="switch">
														<input type="checkbox" defaultChecked={true} />
														<span className="slider"></span>
													</label>
													<span className="lbl">Repair</span>
												</dd>
											</dl>
										</li>
									</ul>
									<ul className="zpanel__control">
										<li><NavLink to="#">Details</NavLink></li>
										<li><button type="button"
											onClick={() => {
												Swal.fire({
													title: "Are you sure?",
													text: "You want to extend day!",
													icon: "warning",
													showCancelButton: true,
													confirmButtonColor: "#3085d6",
													cancelButtonColor: "#d33",
													confirmButtonText: "Yes, i want!"
												}).then((result) => {
													if (result.isConfirmed) {
														Swal.fire({
															title: "Extended!",
															text: "Your extended staying days succesfully.",
															icon: "success"
														});
													}
												})
											}}>Ready Room</button></li>
									</ul>
								</div>
							)
						}
					</div>
				</div>
			)}
		</>
	)
}

export default Model