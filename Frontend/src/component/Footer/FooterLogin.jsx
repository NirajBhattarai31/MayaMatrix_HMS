import React from 'react'
import { NavLink } from 'react-router-dom'

const FooterLogin = () => {
	return (
		<>
			<footer className="site__footer">
				<span className="copy">
					&copy; All Rights Reserved. Powered By:&nbsp;
					<NavLink
						to="https://laxmisoft.com.np"
						target="_blank"
						title="Laxmi Soft Pvt. Ltd."
					>
						<img
							src="images/logo.svg"
							width="30"
							alt="Laxmi Soft Pvt. Ltd."
						/>
					</NavLink>
				</span>
			</footer>
		</>
	)
}

export default FooterLogin
