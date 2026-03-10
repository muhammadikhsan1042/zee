import { snackbarEvent } from "@shared/utilities";
import network from "@views/networks";
import { responseErrorMessage } from "@shared/utilities/ErrorHandle";
import { PFormForgotPassword } from "./ForgotPassword.model";

const { auth } = network;

export const useForgotPasswordUtility = () => {
  const { dispatch } = snackbarEvent();

  const handleSubmit = async ({ email }: PFormForgotPassword) => {
    try {
      const resp = await auth.ForgotPassword(email);
      dispatch({
        color: "green",
        content: resp.data.message ?? "",
      });
    } catch (resp: any) {
      dispatch({
        color: "red",
        content: responseErrorMessage(resp),
      });
    }
  };

  return { handleSubmit };
};
