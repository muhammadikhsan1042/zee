import { createSelector } from "@reduxjs/toolkit";
import { findBlocks } from "@shared/utilities";
import { store } from "../Provider.redux";

export const contentSelector = createSelector(store.getState, (state) => state.content);

export const currentBlockContentSelector = (ids: string[]) => createSelector(store.getState, (state) => findBlocks(state.content.contents, ids));
