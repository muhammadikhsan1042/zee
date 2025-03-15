import { createReducer } from "@reduxjs/toolkit";
import { RenderContentParams } from "@pensiel/template";
import { ContentStore } from "./Content.type";
import {
  addSocialMediaContentStateAction,
  initContentStateAction,
  styleContentStateAction,
  themesContentStateAction,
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
      key: "content-main",
      props: {
        socialMediaPosition: "top",
        socialMedia: [
          {
            key: "content-instagram",
            name: "facebook",
            url: "https://www.instagram.com/muhmmdkhsn",
          },
          {
            key: "content-instagram",
            name: "instagram",
            url: "https://www.instagram.com/muhmmdkhsn",
          },
          {
            key: "content-instagram",
            name: "instagram",
            url: "https://www.instagram.com/muhmmdkhsn",
          },
          {
            key: "content-instagram",
            name: "instagram",
            url: "https://www.instagram.com/muhmmdkhsn",
          },
          {
            key: "content-instagram",
            name: "instagram",
            url: "https://www.instagram.com/muhmmdkhsn",
          },
          {
            key: "content-instagram",
            name: "instagram",
            url: "https://www.instagram.com/muhmmdkhsn",
          },
        ],
      },
      children: [
        {
          id: "xplkss",
          key: "content-link",
          props: {
            thumbnail: "https://ugc.production.linktr.ee/510dfdef-6ead-4d01-99fc-6a28f960f45f_maxresdefault.jpeg?io=true&size=thumbnail-stack-v1_0",
            link: "https://gemini.google.com/app/f744274ee92bbd2c",
            title: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Nam aut facilis, optio quod quidem officia blanditiis consectetur deserunt, voluptatem nobis pariatur non tenetur consequatur omnis eligendi. At omnis vero perspiciatis!",
          },
        },
        {
          id: "xplks2",
          key: "content-link",
          props: {
            link: "https://gemini.google.com/app/f744274ee92bbd2c",
            title: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Nam aut facilis, optio quod quidem officia blanditiis consectetur deserunt, voluptatem nobis pariatur non tenetur consequatur omnis eligendi. At omnis vero perspiciatis!",
          },
        },
        {
          id: "xplks3",
          key: "content-collection",
          props: {
            title: "Product",
          },
          children: [
            {
              id: "xplk4s",
              key: "content-link",
              props: {
                thumbnail: "https://ugc.production.linktr.ee/510dfdef-6ead-4d01-99fc-6a28f960f45f_maxresdefault.jpeg?io=true&size=thumbnail-stack-v1_0",
                link: "https://gemini.google.com/app/f744274ee92bbd2c",
                title: "Gemini",
                subTitle: "Gemini is a search engine that indexes the web and provides relevant results.",
              },
            },
            {
              id: "xplkgs",
              key: "content-link",
              props: {
                link: "https://gemini.google.com/app/f744274ee92bbd2c",
                title: "Gemini",
              },
            },
          ],
        },
      ],
    },
  ],
};

export const contentReducer = createReducer<ContentStore>(initialState, (builder) => {
  builder
    .addCase(initContentStateAction, (_, { payload }) => payload)
    .addCase(styleContentStateAction, (state, { payload }) => {
      state.style = payload;
      return state;
    })
    .addCase(themesContentStateAction, (state, { payload }) => {
      state.themes = payload;
      return state;
    })
    .addCase(addSocialMediaContentStateAction, (state, { payload }) => {
      const [main] = state.contents;
      if (main.key !== "content-main") return state;
      const { socialMedia = [] } = main.props ?? {};
      socialMedia.push(payload);
      main.props = {
        ...main.props,
        socialMedia,
      };

      return {
        ...state,
        contents: [main],
      };
    });
});
