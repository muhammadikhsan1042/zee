import { createContext } from "react";
import { BlockContextStore } from "./Block.type";

const initialValue: BlockContextStore = {
  ids: [],
};

export const BlockContext = createContext<BlockContextStore>(initialValue);
