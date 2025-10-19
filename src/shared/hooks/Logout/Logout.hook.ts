import { LocalStorage, snackbarEvent } from "@shared/utilities";
import { responseErrorMessage } from "@shared/utilities/ErrorHandle";
import network from "@views/networks";

const { auth } = network;
export const useLogoutUtility = () => {
  const { dispatch } = snackbarEvent();

  const handleLogout = async () => {
    try {
      await auth.SignOut();
      LocalStorage.removeIdentifier();
      window.location.href = "/";
    } catch (error) {
      dispatch({
        color: "red",
        content: responseErrorMessage(error),
      });
    }
  };

  return handleLogout;
};
