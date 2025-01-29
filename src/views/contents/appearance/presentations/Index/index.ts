import { BreadcrumbProps } from "@shared/components";
import { ROUTES } from "@shared/static/abstracts";
import { FunctionComponent, lazy } from "react";

export const breadcrumb: BreadcrumbProps = {
  title: "Appearance",
  crumbs: [
    {
      id: "appearance",
      crumb: "Appearance",
      path: ROUTES.APPEARANCE.INDEX,
    },
  ],
};

export const Content = lazy(() => import("./Index.appearance"));

export const Proponent: FunctionComponent = () => "hallo";
