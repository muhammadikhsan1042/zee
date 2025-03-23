import { createReducer } from "@reduxjs/toolkit";
import { LocalStorage } from "@shared/utilities";
import { SystemStore } from "./System.type";
import {
  showModalAction,
  addPipelineAction,
  currentUserAction,
  removePipelineAction,
  resetSystemStateAction,
  hideModalAction,
} from "./System.action";

const identifier = LocalStorage.getIdentifier();
const initialState : SystemStore = {
  pipeline: {
    self: [],
    global: [],
  },
  session: {
    identifier,
    access: !!identifier,
  },
  modal: {},
};

export const systemReducer = createReducer<SystemStore>(initialState, (builder) => {
  builder
    .addCase(addPipelineAction, (state, { payload }) => {
      if (typeof payload === "string") {
        state.pipeline.self.push(payload);
        return state;
      }

      const { target = "self", identity } = payload;
      state.pipeline[target].push(identity);
      return state;
    })
    .addCase(removePipelineAction, (state, { payload }) => {
      if (typeof payload === "string") {
        state.pipeline.self = state.pipeline.self.delete(payload);
        return state;
      }

      const { target = "self", identity } = payload;
      state.pipeline[target] = state.pipeline[target].delete(identity);
      return state;
    })
    .addCase(currentUserAction.pending, (state) => {
      state.pipeline.global.push(currentUserAction.name);
      return state;
    })
    .addCase(showModalAction, (state, { payload }) => {
      state.modal = payload;
    })
    .addCase(hideModalAction, (state) => {
      state.modal = {};
    })
    .addCase(currentUserAction.fulfilled, (state, { payload }) => {
      state.pipeline.global = state.pipeline.global.delete(currentUserAction.name);
      state.session.user = payload.data;
      return state;
    })
    .addCase(currentUserAction.rejected, (state) => {
      state.pipeline.global = state.pipeline.global.delete(currentUserAction.name);
      return state;
    })
    .addCase(resetSystemStateAction, () => systemReducer.getInitialState());
});
