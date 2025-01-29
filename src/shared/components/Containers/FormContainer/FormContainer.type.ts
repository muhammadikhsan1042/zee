import { FunctionComponent, PropsWithChildren, ReactNode } from "react";

export type ContainerFormProps = {
  proponent?: ReactNode;
};

export type ContainerFormComponent = FunctionComponent<
  PropsWithChildren<
    ContainerFormProps
  >
>;
