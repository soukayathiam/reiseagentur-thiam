import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import "@fontsource-variable/fraunces";
import "@fontsource-variable/inter";
import "./index.css";
import App from "./App";
import { LangProvider } from "./i18n";
import { VoucherProvider } from "./voucher";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <BrowserRouter>
      <LangProvider>
        <VoucherProvider>
          <App />
        </VoucherProvider>
      </LangProvider>
    </BrowserRouter>
  </React.StrictMode>,
);
