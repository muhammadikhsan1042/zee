import {
  FunctionComponent, memo, useMemo, useState,
} from "react";
import { AuthContentLeftLayout } from "@shared/layouts/Auth";
import { ERRORMESSAGE, ROUTES } from "@shared/static/abstracts";
import {
  Form,
  REGEX,
  Button,
  Icon,
} from "@pensiel/supports/v1";
import { t, resolvePathRoute } from "@shared/utilities";
import { Link } from "react-router-dom";
import { useRegisterPage } from "./utilities";
import styles from "./Register.module.css";

const RegisterAuth : FunctionComponent = memo(
  () => {
    const {
      isLoading,
      handleSubmit,
      validateUsername,
      validateEmail,
    } = useRegisterPage();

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
      <AuthContentLeftLayout className={styles["zee-auth-register-page"]}>
        <div className={styles["zee-auth-register-page__introduce"]}>
          <h1>{t("AUTH.REGISTER.TITLE")}</h1>
          <span>{t("AUTH.REGISTER.INTRODUCE")}</span>
        </div>
        <Form onSubmit={handleSubmit}>
          <Form.TextController
            id="zee-register__username-form"
            type="text"
            name="username"
            label={t("GLOBAL.USERNAME")}
            autoComplete="off"
            rules={{
              required: {
                value: true,
                message: ERRORMESSAGE.REQUIRED.format(
                  t("GLOBAL.USERNAME"),
                ),
              },
              minLength: {
                value: 6,
                message: ERRORMESSAGE.MINLENGTH.format(
                  t("GLOBAL.USERNAME"),
                  6,
                ),
              },
              pattern: {
                value: REGEX.USERNAME,
                message: ERRORMESSAGE.USERNAME,
              },
              validate: {
                exist: validateUsername,
              },
            }}
          />
          <Form.TextController
            id="zee-register__email-form"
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
              validate: {
                exist: validateEmail,
              },
            }}
          />
          <Form.TextController
            id="zee-register__password-form"
            type={passwordType}
            name="password"
            label={t("GLOBAL.PASSWORD")}
            autoComplete="off"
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
              pattern: {
                value: REGEX.PASSWORD,
                message: ERRORMESSAGE.PASSWORD,
              },
            }}
          />
          <Form.ButtonController
            id="zee-register__button-register"
            type="submit"
            size="sm"
            color="blue"
            className={styles["zee-auth-register-page__button-register"]}
            loading={isLoading}
          >
            {t("AUTH.REGISTER.TITLE")}
          </Form.ButtonController>
        </Form>
        <div>
          <Link to={resolvePathRoute(ROUTES.AUTH.INDEX, ROUTES.AUTH.LOGIN)}>
            <Button
              id="zee-register__button-back"
              type="button"
              size="sm"
              color="green"
              variant="outline"
              className={styles["zee-auth-register-page__button-back"]}
              disabled={isLoading}
            >
              {t("AUTH.REGISTER.BACKBUTTON")}
            </Button>
          </Link>
        </div>
      </AuthContentLeftLayout>
    );
  },
);

export default RegisterAuth;
