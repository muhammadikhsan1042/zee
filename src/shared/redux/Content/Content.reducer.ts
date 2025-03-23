import { createReducer } from "@reduxjs/toolkit";
import { RenderContentParams, SocialMedia, socialMediaPrefix } from "@pensiel/template";
import { findBlocks } from "@shared/utilities";
import { ContentStore } from "./Content.type";
import {
  updatePropsBlockAction,
  initContentAction,
  styleContentAction,
  themesContentAction,
  sortSocialMediaContentAction,
  updatePropsSocialMediaContentAction,
  updateSocialMediaPositionContentAction,
  sortContentAction,
} from "./Content.action";

const initialState: RenderContentParams = {
  style: {},
  themes: {
    "content-main": "main-basic",
    "content-collection": "collection-stack",
    "content-link": "link-basic",
    "content-image": "image-basic",
    "content-video": "",
    "content-instagram": "",
    "content-tiktok": "",
  },
  mode: "preview",
  contents: [
    {
      id: "xplks",
      block: "content-main",
      props: {
        headline: "Toko Rugi",
        image: "https://images.unsplash.com/photo-1728041781089-e7b9458421cd?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        subHeadline: "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Provident quaerat praesentium dolorem ratione aliquam ducimus",
        socialMediaPosition: "top",
        socialMedia: Object.keys(socialMediaPrefix).map((key) => ({
          id: String.random(8),
          name: key as SocialMedia,
        })),
      },
      children: [
        {
          id: "xplkss",
          block: "content-link",
          props: {
            thumbnail: "https://ugc.production.linktr.ee/510dfdef-6ead-4d01-99fc-6a28f960f45f_maxresdefault.jpeg?io=true&size=thumbnail-stack-v1_0",
            link: "https://gemini.google.com/app/f744274ee92bbd2c",
            title: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Nam aut facilis, optio quod quidem officia blanditiis consectetur deserunt, voluptatem nobis pariatur non tenetur consequatur omnis eligendi. At omnis vero perspiciatis!",
          },
        },
        {
          id: "xplks2",
          block: "content-link",
          props: {
            link: "https://gemini.google.com/app/f744274ee92bbd2c",
            title: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Nam aut facilis, optio quod quidem officia blanditiis consectetur deserunt, voluptatem nobis pariatur non tenetur consequatur omnis eligendi. At omnis vero perspiciatis!",
          },
        },
        {
          id: "xplks3",
          block: "content-collection",
          props: {
            title: "Product",
          },
          children: [
            {
              id: "xplk4s",
              block: "content-link",
              props: {
                thumbnail: "https://ugc.production.linktr.ee/510dfdef-6ead-4d01-99fc-6a28f960f45f_maxresdefault.jpeg?io=true&size=thumbnail-stack-v1_0",
                link: "https://gemini.google.com/app/f744274ee92bbd2c",
                title: "Gemini",
                subTitle: "Gemini is a search engine that indexes the web and provides relevant results.",
              },
            },
            {
              id: "xplkgs",
              block: "content-link",
              props: {
                link: "https://gemini.google.com/app/f744274ee92bbd2c",
                title: "Gemini",
              },
            },
          ],
        },
        {
          id: "xplks2x",
          block: "content-link",
          props: {
            link: "https://gemini.google.com/app/f744274ee92bbd2c",
            title: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Nam aut facilis, optio quod quidem officia blanditiis consectetur deserunt, voluptatem nobis pariatur non tenetur consequatur omnis eligendi. At omnis vero perspiciatis!",
          },
        },
      ],
    },
  ],
};

export const contentReducer = createReducer<ContentStore>(initialState, (builder) => {
  builder
    .addCase(initContentAction, (_, { payload }) => payload)
    .addCase(styleContentAction, (state, { payload }) => {
      state.style = payload;
      return state;
    })
    .addCase(themesContentAction, (state, { payload }) => {
      state.themes = payload;
      return state;
    })
    .addCase(updatePropsBlockAction, (state, { payload }) => {
      const { ids, props } = payload;

      const content = findBlocks(state.contents, ids);
      if (!content) return state;

      content.props = {
        ...(content?.props ?? {}),
        ...(props ?? {}),
      };

      return state;
    })
    .addCase(updatePropsSocialMediaContentAction, (state, { payload }) => {
      const { ids, props } = payload;

      const content = findBlocks(state.contents, ids);
      if (!content) return state;

      const { socialMedia = [] } = content.props ?? {};

      for (let index = 0; index < socialMedia.length; index += 1) {
        const item = socialMedia[index];
        if (item.name === props.name) {
          socialMedia[index] = props;
          break;
        }
      }
      return state;
    })
    .addCase(updateSocialMediaPositionContentAction, (state, { payload }) => {
      const { ids, props } = payload;

      const content = findBlocks(state.contents, ids);
      if (!content) return state;

      content.props = {
        ...content.props,
        socialMediaPosition: props.position,
      };

      return state;
    })
    .addCase(sortSocialMediaContentAction, (state, { payload }) => {
      const { ids, props } = payload;

      const content = findBlocks(state.contents, ids);
      if (!content) return state;

      content.props = {
        ...content.props,
        socialMedia: props?.socialMedia ?? [],
      };

      return state;
    })
    .addCase(sortContentAction, (state, { payload }) => {
      const { ids, content } = payload;

      const cnt = findBlocks(state.contents, ids);
      if (!cnt) return state;
      cnt.children = content;

      return state;
    });
});
