import { AxiosResponse } from "axios";

export type ResponseStatus = "success" | "error";

export type Response<T = undefined> = {
    readonly message: string;
    readonly data ?: T;
}

export type HttpResponse<T = undefined> = AxiosResponse<Response<T>>;
