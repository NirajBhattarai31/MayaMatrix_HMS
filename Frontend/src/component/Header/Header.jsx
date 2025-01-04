import React, { useEffect, useState } from 'react';
import { IoPlayForwardCircleSharp } from 'react-icons/io5';
import { useDispatch } from 'react-redux';
import { NavLink, useNavigate } from 'react-router-dom';
import { logout } from '../../features/userSlice';

const Header = () => {
	const navigate = useNavigate()
	
	const [isDropdownOpen, setIsDropdownOpen] = useState(false);
	const [navActive, setNavActive] = useState(false)

	const toggleDropdown = () => {
		setIsDropdownOpen((previousState) => !previousState);
	};

	const toggleMenu = () => {
		setNavActive((previousClass) => !previousClass)
	}

	const closeDropdown = () => {
		setIsDropdownOpen(false);
	};

	useEffect(() => {
		if (navActive) {
			document.body.classList.add("nav--active")
		}
		else {
			document.body.classList.remove("nav--active")
		}
		
		return () => {
			document.body.classList.remove("nav-active");
		};
	}, [navActive])

	useEffect(() => {
	
	
		const handleOutsideClick = (event) => {
	
		  if (!event.target.closest('.jsxNav') && !event.target.closest('.worksidebar')) {
			document.body.classList.remove("nav--active")
		  }
		  if (!event.target.closest('.profile-flutter') && !event.target.closest('#profile__drop ')) {
			closeDropdown()
		  }
		 
		  return () =>{ document.removeEventListener('click', handleOutsideClick) }
		  
		};
	
		document.addEventListener('click', handleOutsideClick)
	
	  }, [navActive,isDropdownOpen])

	const subdomain = window.location.hostname.split('.')[0];
  	const logoPath = `/images/${subdomain}/logo.png`;
	const dispatch = useDispatch()
	return (
		<header className="site__header">
			<div className="site__logo">
				<NavLink to="/login">
					<img
						src={logoPath}
						alt="laxmisoft"
						width="155"
						height="60"
						onError={(e) => {
							e.target.onerror = null;
							e.target.src = "/images/logo.png";
						}}
					/>
				</NavLink>
			</div>
			<div className="site__header-frame">
				<div className="site__header-action">
					<ul>
						<li className={`profile-flutter ${isDropdownOpen ? "flutter--drop" : ""}`}>
							{console.log(isDropdownOpen)}
							<button
								className="badge"
								type="button"
								onClick={toggleDropdown}
								aria-expanded={isDropdownOpen}
								aria-haspopup="true"
							>
								<span className="icon-profile"></span>
							</button>
							{isDropdownOpen && (
								<div
								id='dropdown'
									className="site__header-action--drop profile__drop "
									onMouseLeave={closeDropdown}
								>
									<ul>
										<li>
											<NavLink to="/profile">Change Password</NavLink>
										</li>
										<li>
											{/* <button onClick={() => navigate('/logout')}>Logout</button> */}
											<button onClick={()=>{dispatch(logout());navigate('/login')}}>Logout</button>
										</li>
									</ul>
								</div>
							)}
						</li>
						<li>
							<button type="button" className="jsxNav" onClick={toggleMenu}>
								<span className="bar"></span>
							</button>
						</li>
					</ul>
				</div>
			</div>
		</header >
	);
};

export default Header;