import React from 'react'

const LoginLogo = () => {
	const subdomain = window.location.hostname.split('.')[0];
  	const logoPath = `/images/${subdomain}/logo.png`;

	return (
		<>
			<div className="site-logo">
				<a href="login.html">
					<img
						src={logoPath}
						alt="laxmisoft"
						width="155"
						height="60"
						onError={(e) => {
							e.target.onerror = null;
							e.target.src = "images/logo.png"
						}}
					/>
				</a>
			</div>
		</>
	)
}

export default LoginLogo
