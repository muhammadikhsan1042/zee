import { FunctionComponent } from "react";

export type MainInputPartialProps = {
    value?: string;
    ids: string[];
    className: string;
    dispatchKey: string;
    validation?: {
        maxLength: number,
    },
};

export type MainInputPartialComponent = FunctionComponent<MainInputPartialProps>;
