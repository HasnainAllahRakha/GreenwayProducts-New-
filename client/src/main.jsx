import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { Provider } from "react-redux";
import { RouterProvider } from "react-router-dom";
import router from "./Routes/Route.jsx";
import { store } from "./redux/store/store.js";

import "./index.css";

createRoot(document.getElementById("root")).render(
	<StrictMode>
		<BrowserRouter>
			<Provider store={store}>
			<RouterProvider router={router} />
			</Provider>
		</BrowserRouter>
	</StrictMode>
);
