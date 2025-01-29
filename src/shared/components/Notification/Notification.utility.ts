import { snackbarEvent } from "@shared/utilities";
import { SnackbarColor } from "@pensiel/supports/v1";
import { useState, ReactNode, useEffect } from "react";

export const useNotification = () => {
  const [isShow, setShow] = useState<boolean>(false);
  const [content, setContent] = useState<ReactNode>();
  const [color, setColor] = useState<SnackbarColor>("green");

  const { listener, remove } = snackbarEvent();

  useEffect(() => {
    listener(({ detail }) => {
      setShow(true);
      setContent(detail.content);
      setColor(detail.color);
      setTimeout(() => {
        setShow(false);
      }, 2500);
    });

    return () => {
      remove();
    };
  }, []);

  return { isShow, content, color };
};
