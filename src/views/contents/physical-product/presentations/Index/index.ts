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
  ],
};

export const Content = lazy(() => import("./Index.physical"));

export const Proponent = lazy(() => import("./Index.proponent"));

export const Action = lazy(() => import("./Index.action"));