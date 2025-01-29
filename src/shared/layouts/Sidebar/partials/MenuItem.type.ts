import { IconName } from "@pensiel/supports/v1";
import { FunctionComponent } from "react";

type SubMenuItem = {
  index?: boolean;
  path?: string;
  label: string;
}

export type MenuItemProps = {
  id: string;
  path: string;
  icon: IconName;
  item: SubMenuItem[]
};

export type MenuItemComponent = FunctionComponent<MenuItemProps>;
