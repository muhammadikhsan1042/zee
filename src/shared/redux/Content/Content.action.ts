import { createAction } from "@reduxjs/toolkit";
import { BlocksList, SocialMediaProps, StyleObject } from "@pensiel/template";
import { ContentStore } from "./Content.type";

export const initContentStateAction = createAction<ContentStore>("content/initial-value");

export const styleContentStateAction = createAction<StyleObject>("content/update-style");

export const themesContentStateAction = createAction<Record<BlocksList, string>>("content/update-themes");

export const addSocialMediaContentStateAction = createAction<SocialMediaProps>("content/add-social-media");
