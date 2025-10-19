import { createAction, createAsyncThunk } from "@reduxjs/toolkit";
import network from "@views/networks";
import { CurrentUserResponse } from "@views/networks/Auth";
import { SystemModal, SystemPipelineAction } from "./System.type";

export const addPipelineAction = createAction<SystemPipelineAction>("system/insert-pipeline");
export const resetSystemStateAction = createAction("system/reset-state");
export const removePipelineAction = createAction<SystemPipelineAction>("system/delete-pipeline");

export const showModalAction = createAction<SystemModal>("system/show-modal");
export const hideModalAction = createAction("system/hide-modal");

export const currentUserAction = createAsyncThunk<CurrentUserResponse>("system/current-user", async () => {
  const { auth } = network;
  const resp = await auth.CurrentUser();
  return resp.data;
});
