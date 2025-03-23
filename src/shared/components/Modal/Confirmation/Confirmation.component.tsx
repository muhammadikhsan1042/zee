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
  }) => (
    <Modal.Container id="zee-confirmation-modal" background="black" size="small" onOutsideClick={onClose}>
      <Modal.Header id="zee-confirmation-modal__header" header={header} onClose={onClose} />
      <div className={styles["zee-confirmation-modal__button-container"]}>
        <Button id="zee-confirmation-modal__positive-button" type="button" color="green" onClick={onPositiveClick}>
          {positiveTitle}
        </Button>
        {
          negativeTitle && (
            <Button id="zee-confirmation-modal__negative-button" type="button" variant="outline" color="gray" onClick={onNagativeClick}>
              {negativeTitle}
            </Button>
          )
        }
      </div>
    </Modal.Container>
  ),
);

export default ConfirmationModal;
