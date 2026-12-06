
import React from "react";
import ReactDOM from "react-dom/client";

import { Provider } from "react-redux";
import { QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter } from "react-router-dom";

import App from "./App";

import { store } from "./app/store";
import { queryClient } from "./app/queryClient";
import { AuthProvider } from "./context/AuthContext";

import { createPersistenceSubscription } from "./app/persistence";

import "./index.css";

createPersistenceSubscription(store);

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <Provider store={store}>
      <QueryClientProvider client={queryClient}>
        <AuthProvider>
          <BrowserRouter>
            <App />
          </BrowserRouter>
        </AuthProvider>
      </QueryClientProvider>
    </Provider>
  </React.StrictMode>
);
