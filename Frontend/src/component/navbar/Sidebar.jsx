import React from 'react'
import Links from './Links'

const Sidebar = () => {
	return (
		<>
			<aside className="worksidebar">
				<form className="general--form pnlsearch__form">
					<div className="form__set">
						<input type="text" />
					</div>
					<button type="submit"><span className="icon-search"></span></button>
				</form>
				<Links></Links>
			</aside>
		</>
	)
}

export default Sidebar
