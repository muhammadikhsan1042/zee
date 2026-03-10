import { FunctionComponent, JSX } from "react";

export type ConfirmationModalProps = {
    header: string;
    positiveTitle: string;
    negativeTitle?: string;
    onPositiveClick?: () => void;
    onNagativeClick?: () => void;
    onClose?: () => void;
    text: string | JSX.Element;
};

export type ConfirmationModalCompoennt = FunctionComponent<ConfirmationModalProps>;
