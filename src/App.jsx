import { useState } from "react";

import Contact from "./pages/Contact";
import Home from "./pages/Home";
import Navbar from "./components/Navbar";

import "./App.css";

function App() {
	// const count = 0
	const [countBeer, setCountBeer] = useState(42);

	return (
		<>
			<Navbar />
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
			<Home />
			{/* <Contact /> */}
		</>
	);
}

export default App;
