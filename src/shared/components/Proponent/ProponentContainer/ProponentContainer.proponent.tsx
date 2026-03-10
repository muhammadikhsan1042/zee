import { Portal } from "@pensiel/supports/v1";
import { memo } from "react";

import * as styles from "./ProponentContainer.module.css";
import { ProponentContainerComponent } from "./ProponentContainer.type";

const ProponentContainer: ProponentContainerComponent = memo(
  ({ children, action }) => (
    <Portal query="#ALsb3s9t8vhq0C8eItbf">
      <div
        id="A6jP9yZk4sQb7tRm"
        className={styles["zee-proponent-container-local-component"]}
      >
        <div
          className={styles["zee-proponent-container-local-component__content"]}
        >
          {children}
        </div>
      </div>
    </Portal>
  ),
);

export default ProponentContainer;
