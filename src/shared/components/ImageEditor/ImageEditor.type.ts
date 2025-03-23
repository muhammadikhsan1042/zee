import { FunctionComponent } from "react";
import { ImageEditorModalProps } from "./partials/Modal.type";

export type ImageEditorProps = {
    src?: string;
    placeholder: string
} & ImageEditorModalProps;

export type ImageEditorComponent = FunctionComponent<ImageEditorProps>;
