import { useLocation, useNavigate } from "react-router-dom";
import FooterLogin from "../../component/Footer/FooterLogin";
import Header from "../../component/Header/Header";
import Sidebar from "../../component/navbar/Sidebar";
import Button from "../../component/button/Button";
import Swal from "sweetalert2";
import axiosInstance from "../access/axiosInstance";

import { toast } from "react-toastify";
import CheckoutTable from "../../component/frontdesk/CheckoutTable";
import { useState } from "react";
const Checkout = () => {
  const navigate = useNavigate();
  const location = useLocation();
  console.log("Selected Room", location.state);
  const selectedRoom = location.state.selectedRoom;
  const occupancy_id = location.state.selectedRoom.occupancy_id;
  const [isCheckoutChange , setIsCheckoutChange] =useState(false)
  const handleLateCheckoutChange =(checked)=>{
    setIsCheckoutChange(checked)
  }

  const handleDetails = async () => {
  
    console.log('checkout Change status',isCheckoutChange)
    console.log("Button Clicked");
    try {
      const response = await axiosInstance.patch(
        `/front_desk/check_out?occupancy_id=${occupancy_id}&late_check_out=${isCheckoutChange}`,
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      if (response.status === 200) {
        toast.success("Successfully checkout");
        navigate("/frontdesk");
      }
    } catch (error) {
      console.error(error);
      Swal.fire({
        title: "Error!",
        text: "Something went wrong while checking out.",
        icon: "error",
      });
    }
  };
  return (
 
     
     
       
        <section className="workboard">
          <div className="workboard__heading">
            <h1 className="workboard__title">Checkout Summary</h1>
          </div>
          <div className="workpanel checkoutpanel">
            <form className="general--form checkoutpanel__form">
              <div className="row">
                <div className="col xs-12 sx-6">
                  <div className="form__module">
                    <label htmlFor="" className="form__label">
                      Guest Name
                    </label>
                    <div className="form__set">
                      <input
                        type="text"
                        id=""
                        disabled={true}
                        value={selectedRoom.occupancy_guest_fname}
                      />
                    </div>
                  </div>
                </div>
                <div className="col xs-12 sx-6">
                  <div className="form__module">
                    <label htmlFor="" className="form__label">
                      Address
                    </label>
                    <div className="form__set">
                      <input type="text" id="" disabled={true} value={selectedRoom.occupancy_guest_address} />
                    </div>
                  </div>
                </div>
                <div className="col xs-12 sx-6 sm-4">
                  <div className="form__module">
                    <label htmlFor="" className="form__label">
                      Room No
                    </label>
                    <div className="form__set">
                      <input
                        type="text"
                        id=""
                        disabled={true}
                        value={selectedRoom.room_number}
                      />
                    </div>
                  </div>
                </div>
                <div className="col xs-12 sx-6 sm-4">
                  <div className="form__module">
                    <label htmlFor="" className="form__label">
                      Invoice No
                    </label>
                    <div className="form__set">
                      <input type="text" disabled={true} id=""  />
                    </div>
                  </div>
                </div>
                <div className="col xs-12 sx-6 sm-4">
                  <div className="form__module">
                    <label htmlFor="" className="form__label">
                      Pax
                    </label>
                    <div className="form__set">
                      <input type="text" disabled={true} id="" value={selectedRoom.occupancy_pax} />
                    </div>
                  </div>
                </div>
              </div>
            </form>
            <div className="tbl-wrap checkoutpanel__table">
              <CheckoutTable onLateCheckoutChange={handleLateCheckoutChange} occupancy_id={occupancy_id} />
              </div>
              <ul className="form__action checkoutpanel__action">
                
                <li>
                  <Button
                    type="button"
                    className="button primary-line"
                    label="Cancel"
                    onClick={() => navigate('/frontdesk')}
                  />
                </li>
                <li>
            <Button
  type="button"
  onClick={() => {
    Swal.fire({
      title: "Are you sure?",
      text: "You want to checkout!",
      icon: "question", 
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, I want!",
    }).then((result) => {
      if (result.isConfirmed) {
        handleDetails();
        Swal.fire({
          title: "Checkout Successfully",
          text: "Guest Checkout Successfully",
          icon: "success",
        });
      }
    });
  }}
  label="Confirm Checkout"
  className="button primary-tint"
/>

                </li>
              </ul>
            
          </div>
          
        </section>
      
    

  );
};

export default Checkout;
