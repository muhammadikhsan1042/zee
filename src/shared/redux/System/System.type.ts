import { CurrentUserResponseData } from "@views/networks/Auth";

export type SystemPipelineTarget = "self" | "global";

export type SystemPipelineAction = string | {
    target?: SystemPipelineTarget;
    identity: string
};

export type SystemPipeline = string;

export type SystemUserData = Pick<CurrentUserResponseData, "email" | "username" | "secondary_id">;

export type SystemModal = {
    id?: string;
    props?: Record<string, any>
}

export type SystemStore = {
    pipeline: {
        // eslint-disable-next-line no-unused-vars
        [K in SystemPipelineTarget]: Array<SystemPipeline>
    };
    session: {
        identifier: string | null;
        access: boolean;
        user?: SystemUserData;
    }
    modal: SystemModal
}
