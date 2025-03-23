import { FunctionComponent, PropsWithChildren } from "react";

export type BlockContextStore = {
    ids: string[]
};

export type BlockContextProviderProps = BlockContextStore;

export type BlockContextProviderComponent = FunctionComponent<PropsWithChildren<BlockContextProviderProps>>;
