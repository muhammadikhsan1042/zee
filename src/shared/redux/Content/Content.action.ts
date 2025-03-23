import { createAction } from "@reduxjs/toolkit";
import {
  BlockContent,
  BlocksList,
  SocialMediaPosition,
  SocialMediaProps,
  StyleObject,
} from "@pensiel/template";
import { ContentStore } from "./Content.type";

export const initContentAction = createAction<ContentStore>("content/initial-value");

export const styleContentAction = createAction<StyleObject>("content/update-style");

export const themesContentAction = createAction<Record<BlocksList, string>>("content/update-themes");

export const sortSocialMediaContentAction = createAction<{ ids: string[], props: { socialMedia: SocialMediaProps[] } }>("content/sorting-social-media");

export const updatePropsSocialMediaContentAction = createAction<{ ids: string[], props: SocialMediaProps }>("content/update-props-social-media");

export const updateSocialMediaPositionContentAction = createAction<{ ids: string[], props: { position: SocialMediaPosition } }>("content/update-social-media-position");

export const updatePropsBlockAction = createAction<{ ids: string[] } & Pick<BlockContent, "props">>("content/update-props-block");

export const sortContentAction = createAction<{ ids: string[], content: BlockContent[] }>("content/sort-content");
