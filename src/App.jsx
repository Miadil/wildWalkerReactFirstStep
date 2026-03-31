import { useState } from "react";
import { Outlet } from "react-router";

import Navbar from "./components/Navbar";

import "./App.css";

function App() {
	// const count = 0
	const [countBeer, setCountBeer] = useState(42);

	return (
		<>
			<Navbar />
			<main>
				<Outlet />
			</main>
			{/* {countBeer}
			<button onClick={() => setCountBeer(countBeer + 1)} type="button">
				add one beer
			</button>
			<button onClick={() => setCountBeer(countBeer + 6)} type="button">
				add six beer
			</button>
			<button onClick={() => setCountBeer(countBeer - 1)} type="button">
				one beer drunk
			</button> */}
			{/* <Home /> */}
			{/* <Contact /> */}
		</>
	);
}

export default App;
