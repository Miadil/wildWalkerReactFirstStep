import { Link } from "react-router";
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
				<Link to="/">
					<li className="nav-li">Home</li>
				</Link>
				<Link to="/contact">
					<li className="nav-li">Contact</li>
				</Link>
				<Link to="/articles">
					<li className="nav-li">Articles</li>
				</Link>
			</ul>
		</nav>
	);
}

export default Navbar;
