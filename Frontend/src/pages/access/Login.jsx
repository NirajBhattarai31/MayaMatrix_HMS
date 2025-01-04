import axios from "axios";
import React, { useState, useEffect, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import FooterLogin from "../../component/Footer/FooterLogin";
import LoginLogo from "../../component/sitelogo/LoginLogo";
import Button from "../../component/button/Button";
import axiosInstance from "./axiosInstance";
import StorageContext from "../../context/storage/StorageContext";
import { useSelector, useDispatch } from "react-redux";
import { loginUser } from "../../features/userSlice";

const Login = () => {

  const user = useSelector((state)=>state.user.user)


  


  const dispatch = useDispatch();
  // const { setUserRole } = useContext(StorageContext);
  const [isLoading, setIsLoading] = useState(false);
  const [username, setUsername] = useState(
    () => localStorage.getItem("usrname") || ""
  );
  const [password, setPassword] = useState(
    () => localStorage.getItem("pwd") || ""
  );
  const [remember, setRemember] = useState(
    () => localStorage.getItem("remember") === "true"
  );

  const navigateTo = useNavigate();
  useEffect(() => {
    const data = JSON.parse(localStorage.getItem('user'))
    const token = data?.access_token
    const role = data?.role

    if (token) {
      axiosInstance.defaults.headers.common[
        "Authorization"
      ] = `Bearer ${token}`;

      if (role) {
        if (localStorage.getItem("firstLogin") === "true") {
          navigateTo(`/reset-password`);
        } else if (role === "inventory") {
          navigateTo("/add-purchase");
        } else {
          navigateTo("/dashboard");
          console.log('autologin')
        }
      }
    }
  }, []);

  

  const handleSubmit = async (e) => {
    console.log("clicked");
    e.preventDefault();
    const data = { username, password };
      dispatch(loginUser(data));
  };

  useEffect(()=>{
    const data = JSON.parse(localStorage.getItem('user'))
    const token = data?.access_token
    if(token){
      console.log('auto login')
      navigateTo('/dashboard')
      return
    }

  },[user])


  return (
    <div id="wrapper">
      <div className="tpl--access">
        <main className="site__main">
          <div className="access__portal">
            <LoginLogo />
            <form
              className="general--form access__form login__form"
              onSubmit={handleSubmit}
            >
              <div className="form__module">
                <label htmlFor="logEmail" className="form__label">
                  Username
                </label>
                <div className="form__set">
                  <input
                    type="text"
                    id="logEmail"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    required
                  />
                </div>
              </div>
              <div className="form__module">
                <label htmlFor="logPassword" className="form__label">
                  Password
                </label>
                <div className="form__set">
                  <input
                    type="password"
                    id="logPassword"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                </div>
              </div>
              <div className="form__optionset">
                <div className="form__option">
                  <input
                    type="checkbox"
                    id="logAcsRemember"
                    checked={remember}
                    onChange={() => setRemember(!remember)}
                  />
                  <label htmlFor="logAcsRemember">Remember Me</label>
                </div>
              </div>
              <ul className="form__action">
                <li>
                  {/* { isLoading ? (
                  <Button type="submit" disabled={isLoading} className="button primary-tint" label="Logging" />
                ):(
                  <Button type="submit"  className="button primary-tint" label="Login" />
                )      
                } */}
                  <Button
                    type="submit"
                    disabled={isLoading}
                    className="button primary-tint"
                    label={isLoading ? "Logging..." : "Login"}
                  />
                </li>
              </ul>
            </form>
          </div>
        </main>
        <FooterLogin />
      </div>
    </div>
  );
};

export default Login;
