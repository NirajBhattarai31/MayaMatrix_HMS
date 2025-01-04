import React, { useEffect, useState } from "react";
import axios from "axios";
import Linechart from "../../component/Dashboard/Linechart";
import Inventorytable from "../../component/Dashboard/Inventorytable";
import Header from "../../component/Header/Header";
import FooterLogin from "../../component/Footer/FooterLogin";
import axiosInstance from "../access/axiosInstance";
import Sidebar from "../../component/navbar/Sidebar";
const Dashboard = () => {
  const [data, setData] = useState([]);
  useEffect(() => {
    const showDashboard = async () => {
      try {
        const result = await axiosInstance.get("/dashboard");

        setData(result.data);
        console.log(result.data);
      } catch (error) {
        console.log(error);
      }
    };
    showDashboard();
  }, []);

  console.log(data);

  return (
    <>
  
 
          <section className="dashboard">
            <div className="dashboard__heading">
              <h1 className="dashboard__title">Dashboard</h1>
            </div>
            <div className="dashboardpanel">
              <div className="row dashboard">
                <div className="col xs-6 sx-6 md-6 lg-3">
                  <div className="roomdetails vacant">
                    <div className="roomdetails__icon">
                      <span className="icon-done"></span>
                      <button type="button">
                        <span className="icon-menu"></span>
                      </button>
                    </div>
                    <div className="roomdetails__info">
                      <h2 className="roomdetails__title">Room Available</h2>
                      <span className="roomdetails__room-info">
                        {data.room_available}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="col xs-6 sx-6 md-6 lg-3">
                  <div className="roomdetails occupied">
                    <div className="roomdetails__icon">
                      <span className="icon-done"></span>
                      <button type="button">
                        <span className="icon-menu"></span>
                      </button>
                    </div>
                    <div className="roomdetails__info">
                      <h2 className="roomdetails__title">Room Occupied</h2>
                      <span className="roomdetails__room-info">
                        {data.room_occupied}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="col xs-6 sx-6 md-6 lg-3">
                  <div className="roomdetails checkin">
                    <div className="roomdetails__icon">
                      <span className="icon-done"></span>
                      <button type="button">
                        <span className="icon-menu"></span>
                      </button>
                    </div>
                    <div className="roomdetails__info">
                      <h2 className="roomdetails__title">Total Check-In</h2>
                      <span className="roomdetails__room-info">
                        {data.total_check_in}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="col xs-6 sx-6 md-6 lg-3">
                  <div className="roomdetails checkout">
                    <div className="roomdetails__icon">
                      <span className="icon-done"></span>
                      <button type="button">
                        <span className="icon-menu"></span>
                      </button>
                    </div>
                    <div className="roomdetails__info">
                      <h2 className="roomdetails__title">Total Check-Out</h2>
                      <span className="roomdetails__room-info">
                        {data.total_check_out}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="col xs-6 sm-6 md-6 lg-4">
                  <div className="roomdetails dirty">
                    <div className="roomdetails__icon">
                      <span className="icon-cleaning"></span>
                    </div>
                    <div className="roomdetails__info">
                      <h2 className="roomdetails__title">Dirty Room</h2>
                      <span className="roomdetails__room-info">
                        {data.dirty_rooms}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="col xs-6 sm-6 md-6 lg-4">
                  <div className="roomdetails maintenance">
                    <div className="roomdetails__icon">
                      <span className="icon-maintanance"></span>
                    </div>
                    <div className="roomdetails__info">
                      <h2 className="roomdetails__title">Maintenance Room</h2>
                      <span className="roomdetails__room-info">
                        {data.maintenance_rooms}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="col xs-12 sx-6 md-6 lg-4">
                  <div className="roomdetails cash">
                    <div className="cash__info">
                      <h2 className="cash__title">Cash in Counter</h2>
                      <span className="cash__currency">Rs.</span>
                      <span className="cash__total-cash">
                        {data.cash_in_counter}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="dashboardpanel__heading">
                <h2 className="dashboardpanel__title">Inventory Stock</h2>
              </div>
              <div className="tbl-wrap dashboard__wrap">
                <Inventorytable />
              </div>
            </div>
          </section>
          <div className="dashboard-zpanel">
            <div className="dashboard-zpanel__chart">
              <h2 className="dashboard-zpanel__chart-heading">
                Room Sales Chart
              </h2>
              <div className="dashboard-zpanel__chart--design">
                <Linechart data={data.room_sales_chart} />
              </div>
            </div>
            <div className="dashboard-zpanel__list">
              <h2 className="dashboard-zpanel__list-heading">
                Checkout Details
              </h2>
              <div className="tbl-twrap">
			  <table className="list-table">
  <tbody>
    {data.checkout_alert_data && Array.isArray(data.checkout_alert_data) && data.checkout_alert_data.length > 0 ? (
      <>
        <tr>
          <th className="dbName">Name</th>
          <th className="dbRoom-no">Room No</th>
        </tr>
        {data.checkout_alert_data.map((item, index) => {
			const rowClass = item.is_extensible ? 'inventorypanel__status--in' : 'inventorypanel__status--out';
          return (
            <tr key={index} className={rowClass}>
              <td>{item.guest_name}</td>
              <td>{item.room_number}</td>
            </tr>
          );
        })}
      </>
    ) : (
      <tr>
        <td colSpan="2">No checkouts today</td>
      </tr>
    )}
  </tbody>
</table>
              </div>


            </div>
          </div>

    </>
  );
};
export default Dashboard;
