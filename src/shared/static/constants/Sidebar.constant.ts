import { t } from "@shared/utilities";
import { MenuItemProps } from "@shared/layouts/Sidebar/partials/MenuItem.type";
import { ROUTES } from "../abstracts";

export const SIDEBARMENU : MenuItemProps[] = [
  {
    id: "home",
    icon: "home",
    path: ROUTES.INDEX,
    item: [
      {
        index: true,
        label: t("MENU.HOME.INDEX"),
      },
    ],
  },
  {
    id: "editor",
    icon: "editor",
    path: ROUTES.EDITOR.INDEX,
    item: [
      {
        index: true,
        label: t("MENU.EDITOR.INDEX"),
      },
      {
        path: ROUTES.PRODUCT.PHYSICAL.INDEX,
        label: t("MENU.PRODUCT.PHYSICAL.INDEX"),
      },
    ],
  },
  {
    id: "analytics",
    icon: "analytic",
    path: ROUTES.ANALYTICS.INDEX,
    item: [
      {
        index: true,
        label: t("MENU.ANALYTICS.INDEX"),
      },
    ],
  },
  {
    id: "appearance",
    icon: "appearance",
    path: ROUTES.APPEARANCE.INDEX,
    item: [
      {
        index: true,
        label: t("MENU.APPEARANCE.INDEX"),
      },
    ],
  },
  {
    id: "settings",
    icon: "setting",
    path: ROUTES.SETTING.INDEX,
    item: [
      {
        index: true,
        label: t("MENU.SETTINGS.INDEX"),
      },
    ],
  },
];
