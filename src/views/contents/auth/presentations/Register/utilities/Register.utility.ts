import { useCallback } from "react";
import network from "views/networks";
import { SnackbarEvent, snackbarEvent, t } from "@shared/utilities";
import { debounce } from "@pensiel/supports/v1";
import { ROUTES } from "@shared/static/abstracts";
import { useNavigate } from "react-router-dom";
import { resolvePathRoute } from "@shared/utilities/Path";
import { responseErrorMessage } from "@shared/utilities/ErrorHandle";
import { useSelector } from "react-redux";
import { isLoadingSelector } from "@shared/redux/System/System.selector";
import { dispatchRedux } from "@shared/redux/Provider.redux";
import { addPipelineAction, removePipelineAction } from "@shared/redux/System/System.action";
import {
  FormRegisterValue,
} from "./Register.model";

const { auth } = network;

const usernameDebounce = debounce(
  async (value: string, resolve: (_value: string | boolean | PromiseLike<string | boolean>) => void) => {
    try {
      await auth.CheckUsername(value);
      resolve(true);
    } catch (error: any) {
      const message = responseErrorMessage(error);
      resolve(message);
    }
  },
  500,
);

const emailDebounce = debounce(
  async (value: string, resolve: (_value: string | boolean | PromiseLike<string | boolean>) => void) => {
    try {
      await auth.CheckEmail(value);
      resolve(true);
    } catch (error: any) {
      const message = responseErrorMessage(error);
      resolve(message);
    }
  },
  500,
);

export const useRegisterPage = () => {
  const identity = useRegisterPage.name;

  const { dispatch } = snackbarEvent();
  const navigate = useNavigate();
  const isLoading = useSelector(isLoadingSelector(identity));

  const handleSubmit = useCallback(async (f: FormRegisterValue) => {
    dispatchRedux(addPipelineAction(useRegisterPage.name));

    const snackbar: SnackbarEvent = {
      color: "green",
      content: t("AUTH.REGISTER.INTRODUCE"),
    };

    try {
      const result = await auth.SignUp(f);
      snackbar.content = result.data.message;

      navigate(resolvePathRoute(
        ROUTES.AUTH.INDEX,
        ROUTES.AUTH.CONFIRMATION,
      ), {
        state: {
          access: true,
          email: f.email,
        },
      });
    } catch (error: any) {
      snackbar.color = "red";
      snackbar.content = responseErrorMessage(error);
    } finally {
      dispatchRedux(removePipelineAction(useRegisterPage.name));
      dispatch(snackbar);
    }
  }, []);

  const validateUsername = (value: string) => {
    const promise = new Promise<boolean | string>((resolve) => {
      usernameDebounce(value, resolve);
    });

    return promise;
  };

  const validateEmail = (value: string) => {
    const promise = new Promise<boolean | string>((resolve) => {
      emailDebounce(value, resolve);
    });

    return promise;
  };

  return {
    isLoading,
    handleSubmit,
    validateEmail,
    validateUsername,
  };
};
