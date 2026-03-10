import { ImagePreview } from "@pensiel/supports/v1";
import { memo, useTransition } from "react";
import { dispatchRedux, showModalAction } from "@shared/redux";

import { ImageEditorComponent } from "./ImageEditor.type";
import { ModalPartial } from "./partials";
import { imageEditorModalOptionKey } from "./partials/Option.partial";

const ImageEditor: ImageEditorComponent = memo(
  ({ src, placeholder, onChange, onDelete }) => {
    const [_, startTransition] = useTransition();

    const handleCLick = () =>
      startTransition(() => {
        dispatchRedux(showModalAction({ id: imageEditorModalOptionKey }));
      });

    return (
      <>
        <ImagePreview.Circle
          src={src}
          placeholder={placeholder.charAt(0)}
          onClick={handleCLick}
        />
        <ModalPartial onChange={onChange} onDelete={onDelete} />
      </>
    );
  },
);

export default ImageEditor;
