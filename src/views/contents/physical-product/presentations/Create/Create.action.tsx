import { FunctionComponent, useCallback } from "react";
import { Proponent } from "@shared/components";
import { Button, Form } from "@pensiel/supports/v1";
import { useNavigate } from "react-router-dom";

const ActionCreateProduct: FunctionComponent = () => {
  const router = useNavigate();

  const handleBackClick = useCallback(() => {
    router(-1);
  }, []);

  return (
    <Proponent.Action>
      <Button
        id="zee-create-physical-product"
        type="button"
        color="gray"
        onClick={handleBackClick}
      >
        Kembali
      </Button>
      <Form.ButtonController
        id="zee-create-physical-product"
        type="button"
        color="green"
        ariaTargetSubmit="zee-create-physical-product"
      >
        Simpan
      </Form.ButtonController>
    </Proponent.Action>
  );
};

export default ActionCreateProduct;
