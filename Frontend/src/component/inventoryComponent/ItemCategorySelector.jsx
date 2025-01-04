// import React, { useState } from "react";
// import { NavLink, useLocation } from "react-router-dom";

// const PathName = ({ children }) => {
// 	const location = useLocation();

// 	const titles = {
// 		"/add-purchase": "Add Purchase",
// 		"/add-sales": "Add Sales",
// 		"/add-item": "Add Items",
// 		"/inventory-report": "Inventory Reports",
// 		"/inventory-stock": "Inventory Stocks",
// 	};

// 	const currentTitle = titles[location.pathname] || "Inventory Report";

// 	return (
// 		<>
// 			<div className="workboard__heading">
// 				<h1 className="workboard__title">{currentTitle}</h1>
// 			</div>
// 			<div className="inventorypanel">
// 				<div className="inventorypanel__form-panel">
// 					<ul className="inventorypanel__title">
// 						<li className={`${location.pathname === "/add-purchase" ? 'active': ''}`}>
// 							<NavLink to="/add-purchase">Add Purchase</NavLink>
// 						</li>
// 						<li className={`${location.pathname === "/add-sales" ? 'active': ''}`}>
// 							<NavLink to="/add-sales">Add Sales</NavLink>
// 						</li>
// 						<li className={`${location.pathname === "/add-item" ? 'active': ''}`}>
// 							<NavLink to="/add-item">Add Items</NavLink>
// 						</li>
// 						<li className={`${location.pathname === "/inventory-report" ? 'active': ''}`}>
// 							<NavLink to="/inventory-report">Inventory Reports</NavLink>
// 						</li>
// 						<li className={`${location.pathname === "/inventory-stock" ? 'active': ''}`}>
// 							<NavLink to="/inventory-stock">Inventory Stocks</NavLink>
// 						</li>
// 					</ul >
// 					{children}
// 				</div>

// 			</div>
// 		</>
// 	);
// };

// export default PathName;


import React from "react";
import Select from 'react-dropdown-select'

export const ItemCategory = ({ options }) => {
	<Select
		multi
		options={options}
		onChange={(values) => {
			this.onChange(values)
		}} />
}