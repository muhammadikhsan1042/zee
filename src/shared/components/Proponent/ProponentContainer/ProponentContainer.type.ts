import { FunctionComponent, PropsWithChildren, ReactNode } from "react";

export type ProponentContainerProps = {
  action?: ReactNode,
};

export type ProponentContainerComponent = FunctionComponent<
  PropsWithChildren<
    ProponentContainerProps
  >
>;
