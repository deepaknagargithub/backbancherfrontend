import React from "react";
import ReactDOM from "react-dom/client";

//Global Styling
import "./index.css";

//Routing
import { Provider } from "react-redux";

//Routing
import { BrowserRouter } from "react-router-dom";

//Error Boundary
import { ErrorBoundary } from "./pages/error";

//Theme
import { ThemeProvider } from "./theme/ThemeProvider";

//Main Component
import App from "./App";

//Redux
import { store } from "./redux/store/store";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <ErrorBoundary>
      <BrowserRouter>
        <Provider store={store}>
          <ThemeProvider>
            <App />
          </ThemeProvider>
        </Provider>
      </BrowserRouter>
    </ErrorBoundary>
  </React.StrictMode>
);
