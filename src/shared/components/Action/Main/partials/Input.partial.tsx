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
import { MainInputPartialComponent } from "./Input.type";

const MainInputPartial: MainInputPartialComponent = memo(({
  value,
  ids,
  className,
  dispatchKey,
  validation,
}) => {
  const defaultValue = useRef<string>(value);

  const { dispatch } = snackbarEvent();

  const [state, setState] = useState({
    placeholder: !value,
    condition: value ? "exist" : "empty",
  });

  const onInput = (e: FormEvent<HTMLHeadingElement>) => {
    let text = e.currentTarget.textContent ?? "";

    if (validation?.maxLength && text.length > validation.maxLength) {
      dispatch({
        color: "red",
        content: ERRORMESSAGE.MAXLENGTH.format(
          "Text",
          validation.maxLength,
        ),
      });

      // eslint-disable-next-line no-param-reassign
      e.currentTarget.textContent = e.currentTarget.textContent?.slice(0, validation.maxLength) ?? "";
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

  const onFocus = () => {
    setState((prev) => ({ condition: prev.condition, placeholder: false }));
  };

  const onBlur = (e: FocusEvent<HTMLHeadingElement, Element>) => {
    const text = e.currentTarget.textContent ?? "";

    // eslint-disable-next-line no-param-reassign
    e.target.innerHTML = text.trim();

    setState((prev) => ({
      condition: text.length === 0 ? "empty" : prev.condition,
      placeholder: text.length === 0,
    }));
  };

  const onKeyDown = (e: KeyboardEvent<HTMLHeadingElement>) => {
    if (e.key === "Enter") e.preventDefault();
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
        className={className}
        onInput={onInput}
        onKeyDown={onKeyDown}
        onFocus={onFocus}
        onBlur={onBlur}
        contentEditable
        suppressContentEditableWarning
      >
        {text()}
      </h1>
    );
  }, [state, hint]);

  return renderSubHeadline;
});

export default MainInputPartial;
