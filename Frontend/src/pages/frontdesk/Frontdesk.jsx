
import React, { useEffect, useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import FooterLogin from "../../component/Footer/FooterLogin";
import Header from "../../component/Header/Header";
import Sidebar from "../../component/navbar/Sidebar";
import moment from "moment-timezone";
import { Calendar, momentLocalizer, Views } from "react-big-calendar";
import "react-big-calendar/lib/css/react-big-calendar.css";
import { toast } from "react-toastify";
import axiosInstance from "../access/axiosInstance";
import { IoCloseSharp } from "react-icons/io5";

const Frontdesk = () => {
  const localizer = momentLocalizer(moment);
  const [showDate, setShowDate] = useState(false);
  const todayInKathmandu = moment.tz("Asia/Kathmandu").format("YYYY-MM-DD");
  const [selectedDate, setSelectedDate] = useState(todayInKathmandu);
  const [dayEvents, setDayEvents] = useState([]);
  const [data, setData] = useState([]);
  const [filteredData, setFilteredData] = useState([]);
  const [selectedRoomStatus, setSelectedRoomStatus] = useState([]);
  const [doubleClickedRoomStatus, setDoubleClickedRoomStatus] = useState("")
  const [selectedRoom, setSelectedRoom] = useState([]);
  const [isOnIconCleaning, setIsOnIconCleaning] = useState();
  const [isOnIconMaintanance, setIsOnIconMaintanance] = useState();
  const [switchStatus, setSwitchStatus] = useState();
  const [endDate, setEndDate] = useState()
  const [endResult, setEndResult] = useState();
  const [reservationCancel, setReservationCancel] = useState(false)
  const [extendStay, setExtendStay] = useState(false);
  const [isFuture, setIsFuture] = useState(false)
  const navigate = useNavigate();

  useEffect(() => {


    const handleOutsideClick = (event) => {

      if (!event.target.closest('.calendar-container') && !event.target.closest('.icon-date')) {
        setShowDate(false);
        // console.log('outside')
      }
      if (!event.target.closest('.zpanel') && !event.target.closest('.roomitem')) {
        closeZpanel()
      }
      return () =>{ document.removeEventListener('click', handleOutsideClick) }
      
    };

    document.addEventListener('click', handleOutsideClick)

  }, [showDate, selectedRoom])



  const handleSelectedDate = (v) => {
    if (v < todayInKathmandu) {
      setSelectedDate(todayInKathmandu)

      return;
    }
    setSelectedDate(v);
  };

  useEffect(() => {
    (async () => {
      try {

        const response = await axiosInstance.get("/front_desk/calendar_view");
        console.log(response.data)

        const events = response.data.reduce((accumulator, event) => {
          accumulator[event.start] = event.title[0]
          return accumulator

        }, {});
        setDayEvents(events);

      }
      catch (e) {
        console.log(e)
      }


    }
    )();
  }, [data]);
  const handleDayEvent = ({ event }) => {
    const vacant = event.title[0].vacant;
    const occupied = event.title[0].occupied;
    return (
      <div className="event-container">
        <div className="vacant">{vacant}</div>
        <div className="occupied">{occupied}</div>
      </div>
    );
  };



  const getData = async (date) => {
    setIsFuture(date > todayInKathmandu)
    try {
      console.log(date);
      const result = await axiosInstance.get(
        `/front_desk/status?qdate=${date}`
      );
      setData(result.data);
      console.log(result.data);
      setFilteredData(result.data);
    } catch (error) {
      console.error(error);
    }
  };

  //this is for not including all button option
  // useEffect(() => {
  //   if (selectedRoomStatus.length > 0) {
  //     setFilteredData(
  //       data.filter((item) =>
  //         selectedRoomStatus.includes(getRoomStatus(item))
  //       )
  //     );
  //   } else {
  //     setFilteredData(data); 
  //   }
  // }, [data, selectedRoomStatus]);


  const handleDateChange = (e) => {
    setSelectedDate(e.target.value);
  };
  const handleRoomStatusChange = (status) => {
    if (status === "All") {
      setSelectedRoomStatus([]);
    } else {
      setSelectedRoomStatus((prevStatuses) =>
        prevStatuses.includes(status)
          ? prevStatuses.filter((s) => s !== status)
          : [...prevStatuses, status]
      );
    }
  };

  useEffect(() => {
    if (selectedRoomStatus.length > 0) {
      setFilteredData(
        data.filter((item) =>
          selectedRoomStatus.includes(getRoomStatus(item))
        )
      );
    } else {
      setFilteredData(data);
    }
  }, [data, selectedRoomStatus]);

  const handleDoubleClickClassName = (status) => {
    if (doubleClickedRoomStatus === 'active') {
      setDoubleClickedRoomStatus('');
    } else {
      setDoubleClickedRoomStatus('active');
    }
  };


  const handleRoomClick = (room) => {

    // console.log(room.room_rate)
    room.service_icons.includes("icon-cleaning")
      ? setIsOnIconCleaning(true)
      : setIsOnIconCleaning(false);
    room.service_icons.includes("icon-maintanance")
      ? setIsOnIconMaintanance(true)
      : setIsOnIconMaintanance(false);
    setSelectedRoom(room);
    document.body.classList.add("frontpanel-active");
  };

  const handleUpdateRoomStatus = async (data) => {
    console.log(data);
    try {
      let result = await axiosInstance.patch(
        "/front_desk/update_room_status",
        data,
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      setSwitchStatus(result.data);
      toast.success(result.data);
    } catch (error) {
      console.log(error);
    }
  };

  const handleCheckChange = (i, check) => {

    if (i === 'turnIC') {

      setIsOnIconCleaning(true)
      let data = JSON.stringify({
        room_id: selectedRoom.room_id,
        cleaning: 'on',

      }
      )
      handleUpdateRoomStatus(data)
      return

    }

    else if (i === 'icim') {
      setIsOnIconCleaning(false)
      setIsOnIconMaintanance(false)
      let data = JSON.stringify({
        room_id: selectedRoom.room_id,
        cleaning: 'off',
        maintenance: 'off'

      }
      )
      handleUpdateRoomStatus(data)
      return
    }
    let switchData = "";
    const isOnCheck = check.target.checked;
    isOnCheck ? (switchData = "on") : (switchData = "off");

    if (i === "ic") {
      setIsOnIconCleaning((prev) => !prev);
      // isOnCheck ? setSwitchStatus('on') : setSwitchStatus('off')
      let data = JSON.stringify({
        room_id: selectedRoom.room_id,
        cleaning: switchData,
      });
      handleUpdateRoomStatus(data);
      return;
    } else if (i === "im") {
      setIsOnIconMaintanance((prev) => !prev);
      // isOnCheck ? setSwitchStatus('on') : setSwitchStatus('off')
      let data = JSON.stringify({
        room_id: selectedRoom.room_id,
        maintenance: switchData,
      });
      console.log(data);
      handleUpdateRoomStatus(data);
      return;
    }
  };


  const closeZpanel = () => {
    document.body.classList.remove("frontpanel-active");
  };


  const getRoomStatus = (room) => {
    if (room.out_of_order !== false) return "Out of Order";
    if (room.occupancy_id !== null) return "Occupied";
    if (room.booking_id !== null) return "Reserved";
    if (room.service_icons.includes("icon-cleaning")) return "Disordered";
    return "Vacant";
  };


  const calculateStay = (room) => {
    if (room.occupancy_start_date && room.occupancy_end_date) {
      const checkIn = new Date(room.occupancy_start_date);
      const checkOut = new Date(room.occupancy_end_date);
      const stayDuration = Math.ceil(
        (checkOut - checkIn) / (1000 * 60 * 60 * 24)
      );
      return `Stay - ${stayDuration + 1} Days`;
    }
    if (room.booking_start_date && room.booking_end_date) {
      const checkIn = new Date(room.booking_start_date);
      const checkOut = new Date(room.booking_end_date);
      const stayDuration = Math.ceil(
        (checkOut - checkIn) / (1000 * 60 * 60 * 24)
      );
      return `Reserved for - ${stayDuration + 1} Days`;
    }
  };



  const handleCancelReservation = () => {
    Swal.fire({
      title: "Are you sure?",
      text: "You want to cancel the reservation!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, i want!",
    }).then((result) => {
      if (result.isConfirmed) {

        const cancelReservation = async () => {
          const data = JSON.stringify({ booking_id: selectedRoom.booking_id })
          try {
            const result = await axiosInstance.patch('/front_desk/cancel_booking', data, {
              headers: {
                "Content-Type": "application/json",
              },
            })
            toast.success(result.data)
            setReservationCancel(prev => !prev)
            Swal.fire({
              title: "Reservation Cancelled!",
              icon: "success",
            });

          }
          catch (e) {
            toast.error('Error Unknown')
            setReservationCancel(prev => !prev)
          }
        }
        cancelReservation();

      }
      else {
        Swal.fire({
          title: "Cancellation Fail!",
          text: "Cancellation could not proceed",
          icon: "error",
        });
      }
    });

  }






  const handleExtend = async (e) => {
    const extendRoomId = selectedRoom.occupancy_id;
    const extendEndDate = selectedRoom.occupancy_end_date;

    const updatedDate = moment(extendEndDate)
      .add(parseInt(endDate, 10), "days")
      .toISOString();

    console.log("button Clicked");
    console.log("Selected Room", extendRoomId, "Date", updatedDate);
    console.log(endDate);
    const formattedData = {
      occupancy_id: extendRoomId,
      end_date: updatedDate,
    };
    try {
      const result = await axiosInstance.patch(
        "/front_desk/change_end_date",
        JSON.stringify(formattedData),
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );
      setEndResult(result);
      toast.success("Stay Extended Successfully");
      setExtendStay(false)
    } catch (error) {
      console.log(error);
      toast.error(" Unable to Extend");
    }
  };



  useEffect(() => {

    getData(selectedDate);
    closeZpanel();
  }, [selectedDate, switchStatus, endResult, reservationCancel]);


  const customDateCellWrapper = ({ children, value }) => {
    const today = moment(value).format("YYYY-MM-DD")
    const buttons = document.getElementsByClassName('rbc-button-link')


    return (
      <>
        {dayEvents[today] ?
          <div className={`rbc-day-bg ${selectedDate === today ? 'bg-blue' : ''} `}>
            {/* <button className="rbc-button-link">{moment(value).date()}</button> */}
            <div className="events">
              <span className="vacant">{dayEvents[today].vacant}</span>
              <span className="occupied">{dayEvents[today].occupied}</span>

            </div>
          </div> :
          <div className={`rbc-day-bg ${today < todayInKathmandu ? 'bg-disabled' : ''}   ${selectedDate === today ? 'bg-blue' : ''} `}></div>}

      </>






    )

  }




  return (

 
   
        <section className="workboard">
          <div className="workboard__heading">
            <h1 className="workboard__title">Front Desk</h1>
          </div>

          <div className="deskpanel">
            <div className="action__bar">
              {/* <div className="event-calendar"> */}

              <div className="calendar__view">
                <form className="calendar__form">
                  <div className="form__set">
                    <input type="date" value={selectedDate} disabled />
                    <button
                      type="button" className="big__calender"
                      onClick={() => { setShowDate((prev) => !prev) }}
                    >{!showDate ? <span className="icon-date"></span> : <IoCloseSharp />}
                    </button>
                  </div>


                </form>
                {/* </div> */}
                {showDate && (
                  <div className="calendar-container">
                    <Calendar

                      defaultView={Views.MONTH}
                      views={{ month: true }}
                      localizer={localizer}
                      onNavigate={(e) => {
                        handleSelectedDate(moment(e).format("YYYY-MM-DD"));
                      }}
                      selectable={true}
                      onDrillDown={(e) => {
                        setShowDate(false);
                        handleSelectedDate(moment(e).format("YYYY-MM-DD"));
                      }}
                      date={selectedDate}
                      // min={todayInKathmandu}
                      components={{
                        dateCellWrapper: customDateCellWrapper,
                        // timeSlotWrapper: customRowContent
                      }}
                    />
                  </div>
                )}
              </div>
              <ul class="action__sub-nav">
                <li><NavLink to="/guest-list">Guest List</NavLink></li>
              </ul>
            </div>


            <ul className="form__action action__status-btn">
              {/* <li>
                    <button
                      className={`button ${selectedRoomStatus.length === 0 ? "tag-primary active" : "tag-primary"
                        }`}
                      onClick={() => handleRoomStatusChange("All")}
                    >
                      All
                    </button>
                  </li> */}
              <li>
                <button
                  className={`button ${selectedRoomStatus.includes("Vacant")
                    ? "tag-success active"
                    : "tag-success"
                    }`}
                  onClick={() => handleRoomStatusChange("Vacant")}
                >
                  Vacant
                </button>
              </li>
              <li>
                <button
                  className={`button ${selectedRoomStatus.includes("Occupied")
                    ? "tag-info active"
                    : "tag-info"
                    }`}
                  onClick={() => handleRoomStatusChange("Occupied")}
                >
                  Occupied
                </button>
              </li>
              <li>
                <button
                  className={`button ${selectedRoomStatus.includes("Reserved")
                    ? "tag-warning active"
                    : "tag-warning"
                    }`}
                  onClick={() => handleRoomStatusChange("Reserved")}
                >
                  Reserved
                </button>
              </li>
              <li>
                <button
                  className={`button ${selectedRoomStatus.includes("Disordered")
                    ? "tag-danger active"
                    : "tag-danger"
                    }`}
                  onClick={() => handleRoomStatusChange("Disordered")}
                >
                  Disordered
                </button>
              </li>
              <li>
                <button
                  className={`button ${selectedRoomStatus.includes("Out of Order")
                    ? "tag-danger active"
                    : "tag-danger"
                    }`}
                  onClick={() => handleRoomStatusChange("Out of Order")}
                >
                  Out of Order
                </button>
              </li>
            </ul>

            {/* <div className="filter__options">
                <ul className="form__action action__status-btn">
                  <li>
                    <button
                      className={`button ${selectedRoomStatus === "Vacant" ? "tag-success active" : "tag-success"
                        }`}
                      onClick={() => handleRoomStatusChange("Vacant")}
                    >
                      Vacant
                    </button>
                  </li>
                  <li>
                    <button
                      className={`button ${selectedRoomStatus === "Occupied" ? "tag-info active" : "tag-info"
                        }`}
                      onClick={() => handleRoomStatusChange("Occupied")}
                    >
                      Occupied
                    </button>
                  </li>
                  <li>
                    <button
                      className={`button ${selectedRoomStatus === "Reserved" ? "tag-warning active" : "tag-warning"
                        }`}
                      onClick={() => handleRoomStatusChange("Reserved")}
                    >
                      Reserved
                    </button>
                  </li>
                  <li>
                    <button
                      className={`button ${selectedRoomStatus === "Disordered" ? "tag-danger active" : "tag-danger"
                        }`}

                      onClick={() => handleRoomStatusChange("Disordered")}
                    >
                      Disordered
                    </button>
                  </li>
                  <li>
                    <button
                      className={`button ${selectedRoomStatus === "Out of Order" ? "tag-danger active" : "tag-danger"
                        }`}
                      onClick={() => handleRoomStatusChange("Out of Order")}
                    >
                      Out of Order
                    </button>
                  </li>
                </ul>
              </div> */}

            <div className="row frontdesk">
              {filteredData.map((item, i) => {
                const roomStatus = getRoomStatus(item);
                const stayDetails = calculateStay(item);

                return (
                  <div
                    className="col xs-6 md-4 lg-3"
                    key={i}
                    onClick={() => handleRoomClick(item)}
                  >
                    <div
                      className={`roomitem ${roomStatus === "Out of Order" ||
                        roomStatus === "Disordered"
                        ? "disorder"
                        : roomStatus.toLowerCase()
                        }`}
                    >
                      <div className="roomitem__information">

                        <div className="roomitem__stay-info">
                          {item.occupancy_stay && <>
                            <span className="roomitem__stay-num">{item.occupancy_stay}</span>
                            <span className="roomitem__stay-days">{item.occupancy_stay === 1 ? 'Day' :
                              'Days'}</span>
                          </>
                          }
                        </div>

                        <ul className="roomitem__service">
                          {item.service_icons && item.service_icons.length > 0
                            ? item.service_icons.map((icon, index) => (
                              <li key={index}>
                                <span className={icon}></span>
                              </li>
                            ))
                            : ""}
                        </ul>
                      </div>
                      <div className="roomitem__details">
                        <strong className="roomitem__number">
                          {item.room_number}
                        </strong>

                        <div className="roomitem__info">
                          <h2 className="roomitem__title">
                            {roomStatus === "Occupied" && (
                              <>
                                {item.occupancy_guest_fname &&
                                  item.occupancy_guest_lname
                                  ? `${item.occupancy_guest_fname.toUpperCase()} ${item.occupancy_guest_lname.toUpperCase()}`
                                  : ""}
                              </>
                            )}
                            {roomStatus === "Reserved" && (
                              <>{item.booking_guest_name.toUpperCase()}</>
                            )}
                          </h2>
                          <span className="roomitem__stay">

                            {roomStatus === "Disordered" && <>Ready to Clean</>}
                            {roomStatus === "Out of Order" && <>N/A</>}
                          </span>
                        </div>

                      </div>
                      <div className="roomitem__status-info">

                        <span className="roomitem__category">{item.category_name}</span>
                        <span className="roomitem__status">{roomStatus}</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="zpanel">
            <div className="zpanel__action">
              <button className="zpanel--close" onClick={closeZpanel}>
                Close
              </button>
            </div>
            <div
              className={`zpanel__box ${getRoomStatus(selectedRoom) === "Out of Order" ||
                getRoomStatus(selectedRoom) === "Disordered"
                ? "disorder"
                : getRoomStatus(selectedRoom).toLowerCase()
                }`}
            >
              <span className="zpanel__status">
                {getRoomStatus(selectedRoom)}
              </span>
              <span className="zpanel__number">{selectedRoom.room_number}</span>

              {getRoomStatus(selectedRoom) === "Vacant" && (
                <div>
                  <span className="zpanel__meta">Ready to Clean</span>

                  {
                    !isFuture &&

                    <ul className="zpanel__service">
                      <li>
                        <dl>
                          <dt>
                            <span className="icon-cleaning"></span>
                          </dt>
                          <dd>
                            <label className="switch">
                              <input
                                onChange={(check) =>
                                  handleCheckChange("ic", check)
                                }
                                checked={isOnIconCleaning}
                                type="checkbox"
                              ></input>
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
                              <input
                                onChange={(check) =>
                                  handleCheckChange("im", check)
                                }
                                checked={isOnIconMaintanance}
                                type="checkbox"
                              ></input>
                              <span className="slider"></span>
                            </label>
                            <span className="lbl">Repair</span>
                          </dd>
                        </dl>
                      </li>
                    </ul>}


                  <ul className="zpanel__control">
                    {
                      !isFuture &&
                      <li>
                        <NavLink
                          to="/check-in"
                          state={{
                            roomNumber: selectedRoom.room_number,
                            roomId: selectedRoom.room_id,
                            roomRate: selectedRoom.room_rate
                          }}
                        >
                          Check in
                        </NavLink>
                      </li>
                    }

                    <li>
                      <NavLink
                        to="/guest-booking"
                        state={{ date: selectedDate, roomId: selectedRoom }}
                      >
                        Reserve
                      </NavLink>
                    </li>
                  </ul>
                </div>
              )}

              {getRoomStatus(selectedRoom) === "Occupied" && (
                <div>
                  <h2 className="zpanel__title">
                    {selectedRoom.occupancy_guest_fname.toUpperCase() +
                      " " +
                      selectedRoom.occupancy_guest_lname.toUpperCase()}
                  </h2>
                  <span className="zpanel__meta">
                    {calculateStay(selectedRoom)}
                  </span>
                  {
                    !isFuture &&

                    <ul className="zpanel__service">
                      <li>
                        <dl>
                          <dt>
                            <span className="icon-cleaning"></span>
                          </dt>
                          <dd>
                            <label className="switch">
                              <input
                                onChange={(check) =>
                                  handleCheckChange("ic", check)
                                }
                                checked={isOnIconCleaning}
                                type="checkbox"
                              ></input>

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
                              <input
                                onChange={(check) =>
                                  handleCheckChange("im", check)
                                }
                                checked={isOnIconMaintanance}
                                type="checkbox"
                              ></input>

                              <span className="slider"></span>
                            </label>
                            <span className="lbl">Repair</span>
                          </dd>
                        </dl>
                      </li>
                    </ul>}
                  <ul className="zpanel__control">
                    <li>
                      <NavLink
                        target="_blank"
                        to={`/guest-details?guestID=${selectedRoom.occupancy_guest_id}&occupancyID=${selectedRoom.occupancy_id}`}
                      >
                        Details
                      </NavLink>
                    </li>

                    {!isFuture && <> <li>
                      <button
                        type="button"
                        onClick={() => {
                          setExtendStay(true);
                        }}
                      >
                        Extend Stay
                      </button>
                    </li>

                      <li>

                        <button
                          type="button"
                          onClick={() => {
                            navigate('/checkout', { state: { selectedRoom } })
                          }}
                        >
                          Checkout
                        </button>
                      </li> </>}
                  </ul>
                  {extendStay && (
                    <form className="general--form zpanel__occupied">
                      <div className="form__module">
                        <label htmlFor="extend-days" className="form__label">
                          Number of Days you want to extend here stay:
                        </label>
                        <div className="form__set">
                          <select
                            name="days"
                            id="extend-days"
                            value={endDate || ""} // set to empty string if endDate is not set
                            onChange={(e) => setEndDate(e.target.value)}
                          >
                            <option value="" disabled>Please Select days</option>
                            <option value="1">1</option>
                            <option value="2">2</option>
                            <option value="3">3</option>
                            <option value="4">4</option>
                            <option value="5">5</option>
                            <option value="6">6</option>
                            <option value="7">7</option>
                            <option value="8">8</option>
                            <option value="9">9</option>
                            <option value="10">10</option>
                          </select>
                        </div>
                      </div>
                      <ul className="zpanel__control">
                        <li>
                          <button
                            onClick={() => {

                              setExtendStay(false);
                            }}
                            type="button"
                          >
                            Cancel
                          </button>
                        </li>
                        <li>
                          <button onClick={() => handleExtend()} type="button">
                            Extend
                          </button>
                        </li>
                      </ul>
                    </form>
                  )}

                </div>
              )}

              {getRoomStatus(selectedRoom) === "Reserved" && (
                <div>
                  <h2 className="zpanel__title">
                    {selectedRoom.booking_guest_name.toUpperCase()}
                  </h2>
                  <span className="zpanel__meta">
                    {calculateStay(selectedRoom)}
                  </span>

                  {!isFuture && <ul className="zpanel__service">
                    <li>
                      <dl>
                        <dt>
                          <span className="icon-cleaning"></span>
                        </dt>
                        <dd>
                          <label className="switch">
                            <input
                              onChange={(check) =>
                                handleCheckChange("ic", check)
                              }
                              checked={isOnIconCleaning}
                              type="checkbox"
                            ></input>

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
                            <input
                              onChange={(check) =>
                                handleCheckChange("im", check)
                              }
                              checked={isOnIconMaintanance}
                              type="checkbox"
                            ></input>

                            <span className="slider"></span>
                          </label>
                          <span className="lbl">Repair</span>
                        </dd>
                      </dl>
                    </li>
                  </ul>}
                  <ul className="zpanel__control">
                    <li>
                      <NavLink
                        target="_blank" to={`/reservation-details?bookingId=${selectedRoom.booking_id}`} >
                        Details
                      </NavLink>
                    </li>
                    {!isFuture &&
                      <li>
                        <NavLink
                          to="/check-in"
                          state={{
                            roomNumber: selectedRoom.room_number,
                            roomId: selectedRoom.room_id,
                            roomRate: selectedRoom.room_rate,
                            bookingID: selectedRoom.booking_id

                          }}
                        >
                          Check in
                        </NavLink>
                      </li>}
                    <li>
                      <button
                        type="button"
                        onClick={handleCancelReservation}
                      >
                        Cancel
                      </button>
                    </li>
                  </ul>
                </div>
              )}

              {getRoomStatus(selectedRoom) === "Out of Order" && (
                <div>
                  <span className="zpanel__meta">N/A</span>
                  {!isFuture && <>


                    <ul className="zpanel__service">
                      <li>
                        <dl>
                          <dt>
                            <span className="icon-cleaning"></span>
                          </dt>
                          <dd>
                            <label className="switch">
                              <input
                                onChange={(check) =>
                                  handleCheckChange("ic", check)
                                }
                                checked={isOnIconCleaning}
                                type="checkbox"
                              ></input>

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
                              <input
                                onChange={(check) =>
                                  handleCheckChange("im", check)
                                }
                                checked={isOnIconMaintanance}
                                type="checkbox"
                              ></input>

                              <span className="slider"></span>
                            </label>
                            <span className="lbl">Repair</span>
                          </dd>
                        </dl>
                      </li>
                    </ul>
                    <ul className="zpanel__control">
                      <li>
                        <button
                          type="button"
                          onClick={() => {
                            Swal.fire({
                              title: "Are you sure?",
                              text: "You want to ready the room!",
                              icon: "confirmation",
                              showCancelButton: true,
                              confirmButtonColor: "#3085d6",
                              cancelButtonColor: "#d33",
                              confirmButtonText: "Yes, i want!",
                            }).then((result) => {
                              if (result.isConfirmed) {
                                handleCheckChange('icim')

                                Swal.fire({
                                  title: "Ready!",
                                  text: "The room is ready",
                                  icon: "success",
                                });
                              }
                            });
                          }}
                        >
                          Ready Room
                        </button>
                      </li>
                    </ul></>}
                </div>
              )}

              {getRoomStatus(selectedRoom) === "Disordered" && (
                <div>
                  <span className="zpanel__meta">Ready to Clean</span>
                  {!isFuture && <>
                    <ul className="zpanel__service">
                      <li>
                        <dl>
                          <dt>
                            <span className="icon-cleaning"></span>
                          </dt>
                          <dd>
                            <label className="switch">
                              <input
                                onChange={(check) =>
                                  handleCheckChange("ic", check)
                                }
                                checked={isOnIconCleaning}
                                type="checkbox"
                              ></input>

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
                              <input
                                onChange={(check) =>
                                  handleCheckChange("im", check)
                                }
                                checked={isOnIconMaintanance}
                                type="checkbox"
                              ></input>

                              <span className="slider"></span>
                            </label>
                            <span className="lbl">Repair</span>
                          </dd>
                        </dl>
                      </li>
                    </ul>
                    <ul className="zpanel__control">

                      <li>
                        <button
                          type="button"
                          onClick={() => {
                            Swal.fire({
                              title: "Are you sure?",
                              text: "You want to ready the room!",
                              icon: "confirmation",
                              showCancelButton: true,
                              confirmButtonColor: "#3085d6",
                              cancelButtonColor: "#d33",
                              confirmButtonText: "Yes, i want!",
                            }).then((result) => {
                              if (result.isConfirmed) {
                                handleCheckChange('icim')
                                Swal.fire({
                                  title: "Ready!",
                                  text: "Room is ready now.",
                                  icon: "success",
                                });
                              }
                            });
                          }}
                        >
                          Ready Room
                        </button>
                      </li>
                    </ul></>}
                </div>
              )}
            </div>
          </div>

        </section>
      
  
  );
};

export default Frontdesk;
