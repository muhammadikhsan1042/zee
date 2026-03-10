import { Icon } from "@pensiel/supports/v1";
import classNames from "classnames";
import { ChangeEvent, FunctionComponent, memo, useRef } from "react";
import { t } from "@shared/utilities";
import { dispatchRedux, showModalAction } from "@shared/redux";
import { confirmationModalActionKey } from "@shared/components/Modal";

import * as styles from "./Option.module.css";
import { imageEditorModalActionKey } from "./Action.partial";

export const imageEditorModalOptionKey = "image-editor-modal-option";

const OptionPartial: FunctionComponent = memo(() => {
  const inputRef = useRef<HTMLInputElement>(null);

  const handleUpload = () => inputRef.current?.click();

  const handleChangeInput = (e: ChangeEvent<HTMLInputElement>) => {
    const image = e.currentTarget.files?.[0];
    if (!image) {
      return;
    }

    const reader = new FileReader();

    reader.onload = (ev) => {
      dispatchRedux(
        showModalAction({
          id: imageEditorModalActionKey,
          props: { src: ev.target?.result },
        }),
      );
    };

    reader.readAsDataURL(image);
  };

  const handleDelete = () => {
    dispatchRedux(showModalAction({ id: confirmationModalActionKey }));
  };

  return (
    <div className={styles["zee-image-editor__option-content"]}>
      <button
        className={classNames(
          styles["zee-image-editor__option-content__choice"],
          styles["zee-image-editor__option-content__choice--add"],
        )}
        onClick={handleUpload}
        type="button"
      >
        <Icon
          id="zee-image-editor__upload-image-icon"
          name="add-image"
          color="#048a11"
          size={36}
        />
        <span>{t("GLOBAL.IMAGE.UPLOAD")}</span>
      </button>
      <button
        className={classNames(
          styles["zee-image-editor__option-content__choice"],
          styles["zee-image-editor__option-content__choice--delete"],
        )}
        onClick={handleDelete}
        type="button"
      >
        <Icon
          id="zee-image-editor__trash-icon"
          name="trash"
          color="#b60000"
          size={36}
        />
        <span>{t("GLOBAL.IMAGE.DELETE")}</span>
      </button>
      <input
        ref={inputRef}
        onChange={handleChangeInput}
        className={styles["zee-image-editor__option-content__input-file"]}
        type="file"
      />
    </div>
  );
});

export default OptionPartial;
