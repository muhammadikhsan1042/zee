import { lazy } from "react";

export * from "./Confirmation.component";
export const ConfirmationModal = lazy(() => import("./Confirmation.component"));
