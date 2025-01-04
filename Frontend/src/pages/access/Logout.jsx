import { useEffect } from "react"
import { useNavigate } from "react-router-dom"
import { toast } from "react-toastify"
import Login from "./Login"




const Logout = () => {

    const navigate = useNavigate()
    
        // localStorage.removeItem('token')
        // localStorage.removeItem('usrname')
        // localStorage.removeItem('pwd')
        // localStorage.removeItem('role')
        // localStorage.removeItem('firstLogin')

        localStorage.removeItem('user')
        console.log('user removed')
        toast.error("Logout Successfully")
        navigate('/login')
  
     return (
     <Login/>
     )  
     



}

export default Logout
