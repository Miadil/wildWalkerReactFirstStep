import reactLogo from "../assets/react.svg";

import "./Navbar.css";

function Navbar() {
	return (
		<nav className="nav-globalNavbar">
			<img
				src={reactLogo}
				alt="chicken codes school logo"
				className="nav-img"
			/>
			<ul className="nav-ul">
				<li className="nav-li">Home</li>
				<li className="nav-li">Contact</li>
			</ul>
		</nav>
	);
}

export default Navbar;
