import React from "react";
import { NavLink, useLocation } from "react-router-dom";

const PathName = ({ children }) => {
	const location = useLocation();
	const role = localStorage.getItem('role')
	console.log(role)
	const titles = {
		"/add-purchase": "Add Purchase",
		"/add-sales": "Add Sales",
		"/add-item": "Add Product",
		"/inventory-report": "Inventory Reports",
		"/inventory-stock": "Inventory Stocks",
	};

	const currentTitle = titles[location.pathname] || "Inventory Reports";

	const childComponent = React.Children.toArray(children);
	return (
		<>
			<div className="workboard__heading">
				<h1 className="workboard__title">{currentTitle}</h1>
			</div>
			<div className="inventorypanel">
				<div className="inventorypanel__nav-bar">

					<div className="inventorypanel__site-nav">
						<ul className="inventorypanel__title">
							<li className={`${location.pathname === "/add-purchase" ? 'active' : ''}`}>
								<NavLink to="/add-purchase">Purchase</NavLink>
							</li>
							<li className={`${location.pathname === "/add-sales" ? 'active' : ''}`}>
								<NavLink to="/add-sales">Sales</NavLink>
							</li>
							{role === 'admin' && <li className={`${location.pathname === "/add-item" ? 'active' : ''}`}>
								<NavLink to="/add-item">Product</NavLink>
							</li>}
							<li className={`${location.pathname === "/inventory-report" ? 'active' : ''}`}>
								<NavLink to="/inventory-report">Reports</NavLink>
							</li>
							<li className={`${location.pathname === "/inventory-stock" ? 'active' : ''}`}>
								<NavLink to="/inventory-stock">Stocks</NavLink>
							</li>
						</ul >
					</div>
					{childComponent[0]}
				</div>
				{childComponent[1]}
				{childComponent[2]}
			</div>
		</>
	);
};

export default PathName;


