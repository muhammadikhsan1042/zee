import {
  FunctionComponent, memo, useMemo, useState,
} from "react";
import { AuthContentRightLayout } from "@shared/layouts/Auth";
import { ERRORMESSAGE, ROUTES } from "@shared/static/abstracts";
import {
  Form, REGEX, Button, Icon,
} from "@pensiel/supports/v1";
import { t, resolvePathRoute } from "@shared/utilities";
import { Link } from "react-router-dom";
import styles from "./Login.module.css";
import { useLoginUtility } from "./utilities";

const LoginAuth : FunctionComponent = memo(
  () => {
    const { handleSubmit } = useLoginUtility();

    const [isSecret, setIsSecret] = useState<boolean>(true);

    const passwordType = useMemo(() => (isSecret ? "password" : "text"), [isSecret]);

    const endAdornment = useMemo(() => {
      const handleClick = () => setIsSecret((prev) => !prev);
      if (isSecret) {
        return (<Icon id="zee-aut-login-page__password-field__icon-open-eye" name="open-eye" size={18} onClick={handleClick} />);
      }

      return (<Icon id="zee-aut-login-page__password-field__icon-open-eye" name="secret-eye" size={18} onClick={handleClick} />);
    }, [isSecret]);

    return (
      <AuthContentRightLayout className={styles["zee-auth-login-page"]}>
        <div className={styles["zee-auth-login-page__introduce"]}>
          <h1>{t("AUTH.LOGIN.TITLE")}</h1>
          <span>{t("AUTH.LOGIN.INTRODUCE")}</span>
        </div>
        <Form onSubmit={handleSubmit}>
          <Form.TextController
            id="email-form"
            type="text"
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
          <Form.TextController
            id="password-form"
            name="password"
            label={t("GLOBAL.PASSWORD")}
            autoComplete="off"
            type={passwordType}
            endAdornment={endAdornment}
            rules={{
              required: {
                value: true,
                message: ERRORMESSAGE.REQUIRED.format(
                  t("GLOBAL.PASSWORD"),
                ),
              },
              minLength: {
                value: 8,
                message: ERRORMESSAGE.MINLENGTH.format(
                  t("GLOBAL.PASSWORD"),
                  8,
                ),
              },
            }}
          />
          <div className={styles["zee-auth-login-page__optional"]}>
            <span className={styles["zee-auth-login-page__forgot-password"]}>
              <Link to={resolvePathRoute(ROUTES.AUTH.INDEX, ROUTES.AUTH.FORGOT)}> {t("AUTH.LOGIN.FORGOTPASSWORD")} </Link>
            </span>
          </div>
          <Form.ButtonController
            id="button-login"
            type="submit"
            size="sm"
            color="blue"
            loading={false}
            className={styles["zee-auth-login-page__button-login"]}
          >
            {t("AUTH.LOGIN.TITLE")}
          </Form.ButtonController>
        </Form>
        <div>
          <Link to={resolvePathRoute(ROUTES.AUTH.INDEX, ROUTES.AUTH.REGISTER)}>
            <Button
              id="button-register"
              type="button"
              size="sm"
              color="green"
              variant="outline"
              className={styles["zee-auth-login-page__button-register"]}
            >
              {t("AUTH.LOGIN.REGISTERBUTTON")}
            </Button>
          </Link>
        </div>
      </AuthContentRightLayout>
    );
  },
);

export default LoginAuth;
