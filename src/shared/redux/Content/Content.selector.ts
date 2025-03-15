import { createSelector } from "@reduxjs/toolkit";
import { store } from "../Provider.redux";

export const contentSelector = createSelector(store.getState, (state) => state.content);
