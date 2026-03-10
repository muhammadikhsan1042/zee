import { snackbarEvent, t } from "@shared/utilities";
import {
  FocusEvent,
  FormEvent,
  KeyboardEvent,
  memo,
  useMemo,
  useRef,
  useState,
} from "react";
import { dispatchRedux, updatePropsBlockAction } from "@shared/redux";
import { ERRORMESSAGE } from "@shared/static/abstracts";
import classNames from "classnames";

import { MainInputPartialComponent } from "./Input.type";
import * as styles from "./Input.module.css";

const MainInputPartial: MainInputPartialComponent = memo(
  ({ value, ids, className, dispatchKey, validation }) => {
    const defaultValue = useRef<string>(value);

    const { dispatch } = snackbarEvent();

    const [state, setState] = useState({
      placeholder: !value,
      condition: value ? "exist" : "empty",
    });

    const handleInput = (e: FormEvent<HTMLHeadingElement>) => {
      let text = e.currentTarget.textContent ?? "";

      if (validation?.maxLength && text.length > validation.maxLength) {
        dispatch({
          color: "red",
          content: ERRORMESSAGE.MAXLENGTH.format("Text", validation.maxLength),
        });

        e.currentTarget.textContent =
          e.currentTarget.textContent?.slice(0, validation.maxLength) ?? "";
        text = e.currentTarget.textContent ?? "";
        e.currentTarget.blur();
      }

      dispatchRedux(
        updatePropsBlockAction({
          ids,
          props: { [dispatchKey]: text.secure() },
        }),
      );
    };

    const handleFocus = () => {
      setState((prev) => ({ condition: prev.condition, placeholder: false }));
    };

    const handleBlur = (e: FocusEvent<HTMLHeadingElement, Element>) => {
      const text = e.currentTarget.textContent ?? "";

      e.target.innerHTML = text.trim();

      setState((prev) => ({
        condition: text.length === 0 ? "empty" : prev.condition,
        placeholder: text.length === 0,
      }));
    };

    const handleKeyDown = (e: KeyboardEvent<HTMLHeadingElement>) => {
      if (e.key === "Enter") {
        e.preventDefault();
      }
    };

    const hint = useMemo(() => {
      if (dispatchKey === "subHeadline") {
        return t("EDITOR.MAIN.ADDBIO");
      }

      return t("EDITOR.MAIN.BRAND");
    }, [dispatchKey]);

    const renderSubHeadline = useMemo(() => {
      const { condition, placeholder } = state;

      const text = () => {
        if (condition === "exist") {
          return defaultValue.current;
        }

        return placeholder ? hint : "";
      };

      return (
        <h1
          role="presentation"
          aria-label="headline"
          className={classNames(className, styles["zee-main-action__input"])}
          onInput={handleInput}
          onKeyDown={handleKeyDown}
          onFocus={handleFocus}
          onBlur={handleBlur}
          contentEditable
          suppressContentEditableWarning
        >
          {text()}
        </h1>
      );
    }, [state, hint]);

    return renderSubHeadline;
  },
);

export default MainInputPartial;
