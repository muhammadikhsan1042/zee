import { FunctionComponent } from "react";

export type ConfirmationModalProps = {
    header: string;
    positiveTitle: string;
    negativeTitle?: string;
    onPositiveClick?: () => void;
    onNagativeClick?: () => void;
    onClose?: () => void;
};

export type ConfirmationModalCompoennt = FunctionComponent<ConfirmationModalProps>;
