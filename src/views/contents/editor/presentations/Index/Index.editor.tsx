import { Preview, useRenderContent } from "@pensiel/template";
import {
  FunctionComponent, memo,
  useMemo,
} from "react";

const IndexEditor: FunctionComponent = memo(
  () => {
    const content = useRenderContent({
      style: {},
      themes: {
        "content-main": "main-basic",
        "content-container": "container-stack",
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
                name: "facebook",
                url: "https://www.instagram.com/muhmmdkhsn",
              },
              {
                name: "instagram",
                url: "https://www.instagram.com/muhmmdkhsn",
              },
              {
                name: "instagram",
                url: "https://www.instagram.com/muhmmdkhsn",
              },
              {
                name: "instagram",
                url: "https://www.instagram.com/muhmmdkhsn",
              },
              {
                name: "instagram",
                url: "https://www.instagram.com/muhmmdkhsn",
              },
              {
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
              key: "content-container",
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
    });

    const key = useMemo(() => Math.random(), [content]);

    return (
      <div className="h-full w-full flex gap-2">
        <div className="flex-1" />
        <Preview key={key} content={content} />
      </div>
    );
  },
);

export default IndexEditor;
