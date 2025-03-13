import { FunctionComponent, memo } from "react";
import { AuthContentLeftLayout } from "@shared/layouts/Auth";
import { Navigate, useLocation } from "react-router-dom";
import { resolvePathRoute, t } from "@shared/utilities";
import { ROUTES } from "@shared/static/abstracts";
import * as styles from "./Confirm.module.css";

const ConfirmAuth : FunctionComponent = memo(
  () => {
    const location = useLocation();
    const { access = false, email = "" } = location.state ?? {};

    if (!access) {
      return (
        <Navigate to={resolvePathRoute(
          ROUTES.ERROR.INDEX,
          ROUTES.ERROR.NOACCESS,
        )}
        />
      );
    }

    return (
      <AuthContentLeftLayout>
        <div className={styles["zee-auth-confirm-page"]}>
          <div className={styles["zee-auth-confirm-page__introduce"]}>
            <h1>{t("AUTH.CONFIRM.TITLE")}</h1>
          </div>
          <div className={styles["zee-auth-confirm-page__content"]}>
            <p>
              {t("AUTH.CONFIRM.ANNOUNCE")} <span>({email})</span>.
            </p>
            <p>
              {t("AUTH.CONFIRM.EXPLAIN")}
            </p>
          </div>
        </div>
      </AuthContentLeftLayout>
    );
  },
);

export default ConfirmAuth;
