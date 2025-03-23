import { FunctionComponent } from "react";

export type ImageEditorActionProps = {
    onComplate: (_result: string | null) => void
};

export type ImageEditorActionComponent = FunctionComponent<ImageEditorActionProps>;
