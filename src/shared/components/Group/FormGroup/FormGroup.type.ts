import { FunctionComponent, PropsWithChildren, ReactNode } from "react";

type FormGroupProps = {
  title: string;
  hint ?: ReactNode;
};

export type FormGroupComponent = FunctionComponent<
  PropsWithChildren<
    FormGroupProps
  >
>;
