import { FunctionComponent, PropsWithChildren, ReactNode } from "react";

export type ContainerDataGridProps = {
  proponent?: ReactNode;
  search?: ReactNode;
};

export type ContainerDataGridComponent = FunctionComponent<
  PropsWithChildren<
    ContainerDataGridProps
  >
>;
