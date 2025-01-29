import { FunctionComponent, PropsWithChildren } from "react";

type ImportExport = {
  title: string;
  onClick: () => void;
};

export type ProponentActionProps = {
  importAction ?: ImportExport;
  exportAction ?: ImportExport;
};

export type ProponentActionComponent = FunctionComponent<
  PropsWithChildren<
    ProponentActionProps
  >
>;
