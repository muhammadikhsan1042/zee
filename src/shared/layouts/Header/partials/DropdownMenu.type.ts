import { IconName } from "@pensiel/supports/v1";
import { FunctionComponent } from "react";

export type DropdownMenuProps = {
  id: string;
  icon : IconName;
  label: string;
  url: string;
};

export type DropdownMenuComponent = FunctionComponent<DropdownMenuProps>;
