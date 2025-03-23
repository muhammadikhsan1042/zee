import { FunctionComponent } from "react";
import { ImageEditorActionProps } from "./Action.type";

export type ImageEditorModalProps = {
    onChange: ImageEditorActionProps["onComplate"];
    onDelete: () => void
};
export type ImageEditorModalComponent = FunctionComponent<ImageEditorModalProps>;
