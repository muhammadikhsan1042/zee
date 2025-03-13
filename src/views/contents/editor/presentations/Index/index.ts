import { BreadcrumbProps } from "@shared/components";
import { ROUTES } from "@shared/static/abstracts";
import { FunctionComponent, lazy } from "react";

export const breadcrumb: BreadcrumbProps = {
  title: "Editor",
  crumbs: [
    {
      id: "editor",
      crumb: "Editor",
      path: ROUTES.APPEARANCE.INDEX,
    },
  ],
};

export const Content = lazy(() => import("./Index.editor"));

export const Proponent: FunctionComponent = () => "hallo";
