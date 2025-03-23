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
        label: t("SIDEBAR.HOME"),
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
        label: t("SIDEBAR.EDITOR"),
      },
      {
        path: ROUTES.EDITOR.PRODUCT,
        label: t("SIDEBAR.PRODUCT"),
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
        label: t("SIDEBAR.ANALYTICS"),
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
        label: t("SIDEBAR.APPEARANCE"),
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
        label: t("SIDEBAR.SETTINGS"),
      },
    ],
  },
];
