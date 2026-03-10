import { FunctionComponent, memo } from "react";
import { Outlet } from "react-router-dom";

import { HeaderLayout } from "../Header";
import { SidebarLayout } from "../Sidebar";

import * as styles from "./Dashboard.module.css";
import { dispatchEventScrollElement } from "@pensiel/supports/v1";

const DashboardLayout: FunctionComponent = memo(() => (
  <div
    ref={dispatchEventScrollElement}
    className={styles["zee-dashboard-layout"]}
  >
    <header className={styles["zee-dashboard-layout__header"]}>
      <HeaderLayout />
    </header>
    <section
      id="gpfHbfbWzY4Kg1NRIDnl"
      className={styles["zee-dashboard-layout__breadcrumb"]}
    />
    <aside className={styles["zee-dashboard-layout__sidebar"]}>
      <SidebarLayout />
    </aside>
    <section
      id="ALsb3s9t8vhq0C8eItbf"
      className={styles["zee-dashboard-layout__proponent"]}
    />
    <main className={styles["zee-dashboard-layout__main"]}>
      <Outlet />
    </main>
  </div>
));

export default DashboardLayout;
