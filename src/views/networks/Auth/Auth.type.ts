import { Response } from "@shared/static/types";

export type SignInData = {
    username: string
    password: string
}

export type SignInResponse = Response;

export type SignUpData = {
    username: string
    email: string
    password: string
}

export type SignUpResponse = Response;

export type ConfirmationEmailResponse = Response;

export type CurrentUserResponseData = {
    username: string;
    email: string;
    expired_verification: Date;
    secondary_id: string;
    created_at: Date;
    updated_at: Date;
}

export type CurrentUserResponse = Response<CurrentUserResponseData>;

export type ForgotPasswordResponse = Response;
