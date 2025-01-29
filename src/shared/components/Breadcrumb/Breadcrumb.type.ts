import { FunctionComponent } from "react";

type BreadcrumbItem = {
  id: string;
  crumb: string;
  path: string;
}

export type BreadcrumbProps = {
  title: string;
  crumbs: BreadcrumbItem[];
};

export type BreadcrumbComponent = FunctionComponent<BreadcrumbProps>;
