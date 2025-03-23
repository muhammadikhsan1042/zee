import { SocialMediaPosition, SocialMediaProps } from "@pensiel/template";
import { FunctionComponent } from "react";

export type MainSocialMediaProps = {
    ids: string[];
    socialMediaPosition: SocialMediaPosition;
    socialMedia: SocialMediaProps[]
};

export type MainSocialMediaComponent = FunctionComponent<MainSocialMediaProps>;
