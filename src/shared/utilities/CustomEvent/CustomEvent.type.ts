import { SnackbarColor } from "@pensiel/supports/v1";
import { ReactNode } from "react";

export type SnackbarEvent = {
    color: SnackbarColor;
    content: ReactNode;
}
