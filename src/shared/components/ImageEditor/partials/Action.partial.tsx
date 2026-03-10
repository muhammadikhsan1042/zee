import { ImageCrop } from "@pensiel/supports/v1";
import { modalSelector } from "@shared/redux";
import { memo } from "react";
import { useSelector } from "react-redux";

import * as styles from "./Action.module.css";
import { ImageEditorActionComponent } from "./Action.type";

export const imageEditorModalActionKey = "image-editor-modal-action";

const ActionPartial: ImageEditorActionComponent = memo(({ onComplate }) => {
  const modal = useSelector(modalSelector);

  return (
    <div className={styles["zee-image-editor__action-crop"]}>
      <ImageCrop
        id="zee-image-editor__action-partial"
        src={modal.props?.src ?? ""}
        onComplete={onComplate}
        aspect={1}
      />
    </div>
  );
});

export default ActionPartial;
