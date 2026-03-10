import { LocalStorage, snackbarEvent } from "@shared/utilities";
import { useCallback } from "react";
import network from "@views/networks";
import { responseErrorMessage } from "@shared/utilities/ErrorHandle";
import { useLocation } from "react-router-dom";
import { PFormLogin } from "./Login.model";

export const useLoginUtility = () => {
  const { dispatch } = snackbarEvent();
  const location = useLocation();

  const handleSubmit = useCallback(async (e: PFormLogin) => {
    try {
      await network.auth.SignIn({
        username: e.email,
        password: e.password,
      });

      LocalStorage.setIdentifier();
      const back = location.state?.back;
      if (back) window.location.href = back;
      else window.location.reload();
    } catch (err) {
      dispatch({
        color: "red",
        content: responseErrorMessage(err),
      });
    }
  }, []);

  return { handleSubmit };
};
