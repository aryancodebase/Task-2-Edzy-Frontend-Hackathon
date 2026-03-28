import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { FormProvider } from "./context/FormContext.tsx";
import AppRoutes from "./routes/AppRotues.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <FormProvider>
      <AppRoutes />
    </FormProvider>
  </StrictMode>,
);
