import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router";

// page components
import App from "./App.jsx";
import Articles from "./pages/Articles.jsx";
import ArticleDetails from "./pages/ArticleDetails.jsx";
import Contact from "./pages/Contact.jsx";
import Home from "./pages/Home.jsx";

import "./index.css";
// router creation

const router = createBrowserRouter([
	{
		element: <App />,
		children: [
			{
				path: "/",
				element: <Home />,
			},
			{
				path: "/contact",
				element: <Contact />,
			},
			{
				path: "/articles",
				element: <Articles />,
			},
			{
				path: "/articles/:id",
				element: <ArticleDetails />,
			},
		],
	},
]);

// rendering

const rootElement = document.getElementById("root");

if (rootElement != null) {
	createRoot(rootElement).render(<RouterProvider router={router} />);
}

// createRoot(document.getElementById('root')).render(
//   <StrictMode>
//     <App />
//   </StrictMode>,
// )
