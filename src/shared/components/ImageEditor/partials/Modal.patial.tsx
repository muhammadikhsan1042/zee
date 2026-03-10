import { Modal } from "@pensiel/supports/v1";
import { memo, useMemo } from "react";
import { modalSelector, dispatchRedux, hideModalAction } from "@shared/redux";
import { useSelector } from "react-redux";
import { confirmationModalActionKey } from "@shared/components/Modal/Confirmation/Confirmation.component";
import { ConfirmationModal } from "@shared/components/Modal";
import { t } from "@shared/utilities";

import OptionPartial, { imageEditorModalOptionKey } from "./Option.partial";
import ActionPartial, { imageEditorModalActionKey } from "./Action.partial";
import { ImageEditorModalComponent } from "./Modal.type";

const ModalPartial: ImageEditorModalComponent = memo(
  ({ onChange, onDelete }) => {
    const modal = useSelector(modalSelector);
    const handleClose = () => dispatchRedux(hideModalAction());

    const handleComplate = (r: string | null) => {
      onChange(r);
      handleClose();
    };

    const handlePositiveClick = () => {
      onDelete();
      handleClose();
    };

    const render = useMemo(() => {
      switch (modal?.id) {
        case imageEditorModalActionKey:
          return (
            <Modal.Container
              id="zee-image-editor__modal"
              background="black"
              size="medium"
            >
              <Modal.Header
                id="zee-image-editor__modal-header"
                header="Avatar Profile"
                onClose={handleClose}
              />
              <ActionPartial onComplate={handleComplate} />
            </Modal.Container>
          );
        case imageEditorModalOptionKey:
          return (
            <Modal.Container
              id="zee-image-editor__modal"
              background="black"
              size="small"
              onOutsideClick={handleClose}
            >
              <Modal.Header
                id="zee-image-editor__modal-header"
                header="Avatar Profile"
                onClose={handleClose}
              />
              <OptionPartial />
            </Modal.Container>
          );
        case confirmationModalActionKey:
          return (
            <ConfirmationModal
              text="Apakah kamu yakin akan menghapus gambar ini?"
              header="Delete Avatar"
              positiveTitle={`${t("GLOBAL.YES")}, ${t("GLOBAL.DELETE")}`}
              negativeTitle={`${t("GLOBAL.NO")}`}
              onPositiveClick={handlePositiveClick}
              onClose={handleClose}
              onNagativeClick={handleClose}
            />
          );
        default:
          return <></>;
      }
    }, [modal]);

    return render;
  },
);

export default ModalPartial;
