import { customEvent } from "@pensiel/supports/v1";
import { SnackbarEvent } from "./CustomEvent.type";

export const snackbarEvent = () => customEvent<SnackbarEvent>("snackbar");

export const unAuthorizedEvent = () => customEvent<undefined>("unauthorized");
