import { ROUTES } from "@shared/static/abstracts";
import { SIDEBARMENU } from "@shared/static/constants";
import { t } from "@shared/utilities";
import { FunctionComponent, memo } from "react";
import { Link } from "react-router-dom";
import { clickElement, Icon } from "@pensiel/supports/v1";
import { useLogoutUtility } from "@shared/hooks";
import { MenuItemPartial } from "./partials";
import * as styles from "./Sidebar.module.css";

const SidebarLayout : FunctionComponent = memo(
  () => {
    const handleLogout = useLogoutUtility();

    return (
      <div className={styles["zee-sidebar-layout"]}>
        <div className={styles["zee-sidebar-layout__brand"]}>
          <Link to={ROUTES.INDEX}>
            <img
              src={`
                https://res.cloudinary.com/cloudinary-zeerdas-assets/image/upload/v1720275286/pensiel/assets/brand/pensiel-icon-low.png
              `}
              alt="Z"
            />
          </Link>
        </div>
        <div className={styles["zee-sidebar-layout__menu"]}>
          {
            SIDEBARMENU
              .map((v) => <MenuItemPartial key={v.id} {...v} />)
          }
        </div>
        <div
          className={styles["zee-sidebar-layout__logout"]}
          {...clickElement(handleLogout)}
        >
          <div className={styles["zee-sidebar-layout__logout-icon"]}>
            <Icon id="zee-sidebar-layout__icon-logout" name="logout" size={24} />
          </div>
          <div className={styles["zee-sidebar-layout__logout-label"]}>
            <span>
              { t("SIDEBAR.LOGOUT") }
            </span>
          </div>
        </div>
      </div>
    );
  },
);

export default SidebarLayout;
