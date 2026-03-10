import { Button, Modal } from "@pensiel/supports/v1";
import { memo } from "react";

import { ConfirmationModalCompoennt } from "./Confirmation.type";
import * as styles from "./Confirmation.module.css";

export const confirmationModalActionKey = "confirmation-modal-action";

const ConfirmationModal: ConfirmationModalCompoennt = memo(
  ({
    header,
    negativeTitle,
    positiveTitle,
    onNagativeClick,
    onPositiveClick,
    onClose,
    text,
  }) => (
    <Modal.Container
      id="zee-confirmation-modal"
      background="black"
      size="small"
      onOutsideClick={onClose}
    >
      <Modal.Header
        id="zee-confirmation-modal__header"
        header={header}
        onClose={onClose}
      />
      <div className={styles["zee-confirmation-modal__confirmation-text"]}>
        <span> {text} </span>
      </div>
      <div className={styles["zee-confirmation-modal__button-container"]}>
        {negativeTitle && (
          <Button
            id="zee-confirmation-modal__negative-button"
            className={styles["zee-confirmation-modal__button"]}
            type="button"
            variant="outline"
            color="gray"
            size="sm"
            onClick={onNagativeClick}
          >
            {negativeTitle}
          </Button>
        )}
        <Button
          id="zee-confirmation-modal__positive-button"
          className={styles["zee-confirmation-modal__button"]}
          type="button"
          color="green"
          size="sm"
          onClick={onPositiveClick}
        >
          {positiveTitle}
        </Button>
      </div>
    </Modal.Container>
  ),
);

export default ConfirmationModal;
