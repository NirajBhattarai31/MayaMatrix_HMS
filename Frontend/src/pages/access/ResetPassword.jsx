import React, { useState } from "react";
import { useNavigate} from "react-router-dom";
import { toast } from "react-toastify";
import FooterLogin from "../../component/Footer/FooterLogin";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import axios from "axios";
import axiosInstance from "./axiosInstance";

const ResetPassword = () => {
  
  const [pwdNew, setPwdNew] = useState("");
  const [pwdConfirm, setPwdConfirm] = useState("");
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
const accessToken = localStorage.getItem('token')
  let navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = {
      pwdNew,
      pwdConfirm,
    };
    if (pwdNew !== pwdConfirm) {
      toast.error("password does not match");
      return;
    }
console.log(pwdNew , accessToken)
    try {
   const result = await axiosInstance.patch(`/change_password`,JSON.stringify(pwdNew),{
	headers: {
    'content-type':'application/json',
		Authorization: `Bearer ${accessToken}`,
	  },
   })


      toast.success("Successfully updated");
      navigate("/logout");
  
    } catch (error) {
      toast.error(error.response.data.detail[0].msg);
	

    }
  };

	return (
		<>
			<div id="wrapper">
				<div className="tpl--access">
					<main className="site__main">
						<div className="access__portal">
							<form
								className="general--form access__form login__form"
								onSubmit={handleSubmit}>
								<div className="access__form-title">
									<h1 className="form-heading">Enter a New Password</h1>
									<h2 className="sub-heading">Update Password</h2>
								</div>
								<div className="form__module">
									<label htmlFor="pwdNew" className="form__label">New Password<sup>*</sup></label>
									<div className="form__set">
										<input
											type={showNewPassword ? "text" : "password"}
											id="pwdNew"
											value={pwdNew}
											title="Enter password of 8 length"
											pattern="^.{8,}$"
											onChange={(e) => {
												setPwdNew(e.target.value)
											}}
										/>
									
									</div>
								</div>
								<div className="form__module">
									<label htmlFor="pwdConfirm" className="form__label">Confirm Password<sup>*</sup></label>
									<div className="form__set">
										<input
											type={showConfirmPassword ? "text" : "password"}
											id="pwdConfirm"
											title="Enter password of 8 length"
											pattern="^.{8,}$"
											value={pwdConfirm}
											onChange={(e) => {
												setPwdConfirm(e.target.value)
											}}
										/>
									
									</div>
								</div>
								<ul className="form__action">
									<li><button type="button" className="button primary-line" onClick={() => {
										navigate("/logout")
									}}>Cancel</button>
									</li>
									<li><input type="submit" className="button primary-tint" value='Update' /></li>
								</ul>
							</form>
						</div>
					</main>
					<FooterLogin></FooterLogin>
				</div>
			</div>
		</>
	)
}

export default ResetPassword;
