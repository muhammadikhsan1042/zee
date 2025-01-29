import { Portal } from "@pensiel/supports/v1";
import { Fragment, memo } from "react";
import { NavLink } from "react-router-dom";

import { t, resolvePathRoute } from "@shared/utilities";
import { ROUTES } from "@shared/static/abstracts";
import { BreadcrumbComponent } from "./Breadcrumb.type";

import styles from "./Breadcrumb.module.css";

const Breadcrumb: BreadcrumbComponent = memo(
  ({
    title,
    crumbs,
  }) => {
    const to: string[] = [];

    const items = [
      { id: "home", crumb: t("GLOBAL.HOME"), path: ROUTES.INDEX },
      ...crumbs,
    ];

    return (
      <Portal query="#gpfHbfbWzY4Kg1NRIDnl">
        <div className={styles["zee-breadcrumb-local-component"]}>
          <div>
            <span className={styles["zee-breadcrumb-local-component__title"]}>
              {title}
            </span>
          </div>
          <div
            className={styles["zee-breadcrumb-local-component__crumbs"]}
          >
            {
              items.map(({ id, path, crumb }, i) => {
                to.push(path);

                return (
                  <Fragment key={`${id}`}>
                    {
                      i >= 1 && (
                        <span className={styles["zee-breadcrumb-local-component__crumb-separator"]}>
                          /
                        </span>
                      )
                    }
                    <NavLink
                      className={styles["zee-breadcrumb-local-component__crumb-item"]}
                      to={resolvePathRoute(...to)}
                      end
                    >
                      {crumb}
                    </NavLink>
                  </Fragment>
                );
              })
            }
          </div>
        </div>
      </Portal>
    );
  },
);

export default Breadcrumb;
