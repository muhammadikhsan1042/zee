import { createSelector } from "@reduxjs/toolkit";
import { store } from "../Provider.redux";

const systemSelector = createSelector(store.getState, (state) => state.system);
export const isGlobalLoadingSelector = createSelector(systemSelector, (state) => state.pipeline.global.length > 0);
export const isLoadingSelector = (identity: string) => createSelector(systemSelector, (state) => state.pipeline.self.has(identity));

export const sessionSelector = createSelector(systemSelector, (state) => state.session);
export const sessionUserSelector = createSelector(sessionSelector, (state) => state.user);

export const modalSelector = createSelector(systemSelector, (state) => state.modal);
