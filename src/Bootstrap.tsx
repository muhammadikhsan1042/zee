import { Suspense, Notification, StartedComponent } from "@shared/components";
import { Form, stacker } from "@pensiel/supports/v1";
import { createRoot } from "react-dom/client";
import { MainRoutes } from "./views";

import ReduxProvider from "@shared/redux/Provider.redux";
import ContextProvider from "@shared/contexts";
import { enableMapSet } from "immer";
import * as styles from "./Bootstrap.module.css";

const providers = [
  Suspense,
  ReduxProvider,
  ContextProvider,
  Form.Provider,
  StartedComponent,
  Notification,
  MainRoutes,
];

const AppProvider = stacker(...providers);

enableMapSet();

const bootstrap = async () => {
  await import("@pensiel/supports/v1");

  const container = document.createElement("div");
  container.setAttribute("class", styles["zee-main-container"]);
  document.body.appendChild(container);

  const root = createRoot(container);
  root.render(<AppProvider />);
};

bootstrap();
