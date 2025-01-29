import { FunctionComponent, memo } from "react";
import { AuthContentLeftLayout } from "@shared/layouts/Auth";
import { ERRORMESSAGE, ROUTES } from "@shared/static/abstracts";
import { Form, REGEX, Button } from "@pensiel/supports/v1";
import { Link } from "react-router-dom";
import { t, resolvePathRoute } from "@shared/utilities";
import styles from "./ForgotPassword.module.css";
import { useForgotPasswordUtility } from "./utilities/ForgotPassword.utility";

const ForgotPasswordAuth : FunctionComponent = memo(
  () => {
    const { handleSubmit } = useForgotPasswordUtility();

    return (
      <AuthContentLeftLayout className={styles["zee-auth-forgot-password-page"]}>
        <div className={styles["zee-auth-forgot-password-page__introduce"]}>
          <h1>{t("AUTH.FORGOTPASSWORD.TITLE")}</h1>
          <span>{t("AUTH.FORGOTPASSWORD.INTRODUCE")}</span>
        </div>
        <Form onSubmit={handleSubmit}>
          <Form.TextController
            id="email-form"
            type="email"
            name="email"
            label={t("GLOBAL.EMAIL")}
            autoComplete="off"
            rules={{
              required: {
                value: true,
                message: ERRORMESSAGE.REQUIRED.format(
                  t("GLOBAL.EMAIL"),
                ),
              },
              pattern: {
                value: REGEX.EMAIL,
                message: ERRORMESSAGE.INVALID.format(
                  t("GLOBAL.EMAIL"),
                ),
              },
            }}
          />
          <Form.ButtonController
            id="button-login"
            type="submit"
            size="sm"
            color="blue"
            loading={false}
            className={styles["zee-auth-forgot-password-page__button-register"]}
          >
            {t("AUTH.FORGOTPASSWORD.ACTIONBUTTON")}
          </Form.ButtonController>
        </Form>
        <div>
          <Link to={resolvePathRoute(ROUTES.AUTH.INDEX, ROUTES.AUTH.LOGIN)}>
            <Button
              id="button-back"
              type="button"
              size="sm"
              color="green"
              variant="outline"
              className={styles["zee-auth-forgot-password-page__button-back"]}
            >
              {t("GLOBAL.BACK")}
            </Button>
          </Link>
        </div>
      </AuthContentLeftLayout>
    );
  },
);

export default ForgotPasswordAuth;
