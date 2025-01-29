import { DropdownMenuProps } from "@shared/layouts/Header/partials/DropdownMenu.type";
import { ROUTES } from "../abstracts";

export const HEADERMENU : DropdownMenuProps[] = [
  {
    id: "account-settings",
    label: "Account Settings",
    url: ROUTES.INDEX,
    icon: "user",
  },
];
