import { memo } from "react";
import * as styles from "./DataGridContainer.module.css";
import { ContainerDataGridComponent } from "./DataGridContainer.type";

const ContainerDataGrid: ContainerDataGridComponent = memo(
  ({
    children,
    proponent,
    search,
  }) => (
    <div className={styles["zee-containers-data-grid-local-component"]}>
      { proponent }
      { search }
      { children }
    </div>
  ),
);

export default ContainerDataGrid;
