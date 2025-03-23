import { FocusEvent } from "react";

export const handleFocus = (e: FocusEvent<HTMLInputElement, Element>) => {
  const { target } = e;
  target.selectionStart = target.value.length;
  target.selectionEnd = target.value.length;
};

export const handleBlur = (e: FocusEvent<HTMLInputElement, Element>) => {
  const { target } = e;
  target.selectionStart = 0;
  target.selectionEnd = 0;
};
