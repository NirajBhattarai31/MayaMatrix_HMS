import React from 'react';
import { NavLink, Navigate } from 'react-router-dom';

const Links = () => {
  const userRole = localStorage.getItem("role");

  return (
    <nav className="site__nav">
     

        {userRole === "admin" && (
          <ul>
             <li>
          <div className="knav">
            <NavLink to="/dashboard">
              <span className="icon-dashboard"></span>
              <span className="txt">Dashboard</span>
            </NavLink>
            <button type="button">
              <span className="icon-arrow-right"></span>
            </button>
          </div>
        </li>
            <li>
              <div className="knav">
                <NavLink to="/frontdesk">
                  <span className="icon-frontdesk"></span>
                  <span className="txt">Front Desk</span>
                </NavLink>
                <button type="button">
                  <span className="icon-arrow-right"></span>
                </button>
              </div>
            </li>
            <li>
              <div className="knav">
                <NavLink to="/add-purchase">
                  <span className="icon-inventory"></span>
                  <span className="txt">Inventory</span>
                </NavLink>
                <button type="button">
                  <span className="icon-arrow-right"></span>
                </button>
              </div>
            </li>
          </ul>
        )}

        {userRole === "front_desk" && (
			<ul>
         <li>
          <div className="knav">
            <NavLink to="/dashboard">
              <span className="icon-dashboard"></span>
              <span className="txt">Dashboard</span>
            </NavLink>
            <button type="button">
              <span className="icon-arrow-right"></span>
            </button>
          </div>
        </li>
          <li>
            <div className="knav">
              <NavLink to="/frontdesk">
                <span className="icon-frontdesk"></span>
                <span className="txt">Front Desk</span>
              </NavLink>
              <button type="button">
                <span className="icon-arrow-right"></span>
              </button>
            </div>
          </li>
		  </ul>
        )}

        {userRole === "inventory" && (
			<ul>
          <li>
            <div className="knav">
              <NavLink to="/add-purchase">
                <span className="icon-inventory"></span>
                <span className="txt">Inventory</span>
              </NavLink>
              <button type="button">
                <span className="icon-arrow-right"></span>
              </button>
            </div>
          </li>
		  </ul>
        )}
     
    </nav>
  );
};

export default Links;
