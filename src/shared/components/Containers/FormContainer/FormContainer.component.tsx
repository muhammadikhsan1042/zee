import { memo } from "react";
import { ContainerFormComponent } from "./FormContainer.type";

import styles from "./FormContainer.module.css";

const ContainerForm: ContainerFormComponent = memo(
  ({ children, proponent }) => (
    <div className={styles["zee-container-form-local-compoenent"]}>
      { proponent }
      { children }
    </div>
  ),
);

export default ContainerForm;
