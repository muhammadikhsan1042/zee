import { BreadcrumbProps } from "@shared/components";
import { ROUTES } from "@shared/static/abstracts";
import { t } from "@shared/utilities";
import { lazy } from "react";

export const breadcrumb: BreadcrumbProps = {
  title: "Editor",
  crumbs: [
    {
      id: "editor",
      crumb: t("MENU.EDITOR.INDEX"),
      path: ROUTES.EDITOR.INDEX,
    },
    {
      id: "product",
      crumb: t("MENU.PRODUCT.PHYSICAL.INDEX"),
      path: ROUTES.PRODUCT.PHYSICAL.INDEX,
    },
    {
      id: "create-product",
      crumb: t("MENU.PRODUCT.PHYSICAL.CREATE"),
      path: ROUTES.PRODUCT.PHYSICAL.CREATE,
    },
  ],
};

export const Content = lazy(() => import("./Create.physical"));

export const Proponent = lazy(() => import("./Create.proponent"));

export const Action = lazy(() => import("./Create.action"));