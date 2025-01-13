import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { Provider } from "react-redux";
import AppRouter from "./Routes/Route.jsx";
import { store } from "./redux/store/store.js";

import "./index.css";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <StrictMode>
      <Provider store={store}>
        <AppRouter />
      </Provider>
    </StrictMode>
  </StrictMode>
);
