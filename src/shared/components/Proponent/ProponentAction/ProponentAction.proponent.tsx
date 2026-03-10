import { Button, Portal } from "@pensiel/supports/v1";
import { memo } from "react";

import * as styles from "./ProponentAction.module.css";
import { ProponentActionComponent } from "./ProponentAction.type";

const ProponentAction: ProponentActionComponent = memo(
  ({ children, importAction, exportAction }) => (
    <Portal query="#A6jP9yZk4sQb7tRm">
      <div className={styles["zee-proponent-action-local-component"]}>
        {importAction && (
          <Button
            color="green"
            type="button"
            id="zee-proponent-action-local-component__import-action"
            onClick={importAction.onClick}
          >
            {importAction.title}
          </Button>
        )}
        {children}
        {exportAction && (
          <Button
            color="orange"
            type="button"
            id="zee-proponent-action-local-component__export-action"
            onClick={exportAction.onClick}
          >
            {exportAction.title}
          </Button>
        )}
      </div>
    </Portal>
  ),
);

export default ProponentAction;
