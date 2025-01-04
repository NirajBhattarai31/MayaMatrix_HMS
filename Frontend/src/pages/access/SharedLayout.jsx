import { Outlet } from "react-router-dom"
import Sidebar from "../../component/navbar/Sidebar"
import Header from "../../component/Header/Header"
import FooterLogin from "../../component/Footer/FooterLogin"
const SharedLayout = () => {
  return (
    <div id= 'wrapper'>
  <Header/>
  <main id="site__main" className="site__main">
  <Sidebar/>
  <Outlet/>
  </main>
  <FooterLogin/>
    </div>
  )
}

export default SharedLayout


