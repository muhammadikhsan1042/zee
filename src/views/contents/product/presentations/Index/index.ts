import { BreadcrumbProps } from "@shared/components";
import { ROUTES } from "@shared/static/abstracts";
import { t } from "@shared/utilities";
import { lazy, FunctionComponent } from "react";

export const breadcrumb: BreadcrumbProps = {
  title: "Editor",
  crumbs: [
    {
      id: "editor",
      crumb: t("SIDEBAR.EDITOR"),
      path: ROUTES.EDITOR.INDEX,
    },
    {
      id: "product",
      crumb: t("SIDEBAR.PRODUCT"),
      path: ROUTES.PRODUCT.INDEX,
    },
  ],
};

export const Content = lazy(() => import("./Index.product"));

export const Proponent: FunctionComponent = () => "yee";
