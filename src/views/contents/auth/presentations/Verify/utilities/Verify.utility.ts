import { SnackbarEvent, snackbarEvent, t } from "@shared/utilities";
import { useEffect } from "react";
import { useLoaderData } from "react-router-dom";

export const useVerifyPage = () => {
  const valid = useLoaderData();
  const { dispatch } = snackbarEvent();

  useEffect(() => {
    const snackbar: SnackbarEvent = {
      color: "green",
      content: t("AUTH.VERIFY.SUCCESS"),
    };

    if (!valid) {
      snackbar.color = "red";
      snackbar.content = t("AUTH.VERIFY.FAIL");
    }

    dispatch(snackbar);
  }, [valid]);
};
