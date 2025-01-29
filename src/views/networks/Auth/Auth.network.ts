import { ENDPOINT_V1 } from "@shared/static/constants";
import { abortController } from "@pensiel/supports/v1";
import {
  ConfirmationEmailResponse,
  CurrentUserResponse,
  ForgotPasswordResponse,
  SignInData, SignInResponse, SignUpData, SignUpResponse,
} from "./Auth.type";
import CustomNetwork from "../Custom.network";

class AuthNetwork extends CustomNetwork {
  constructor() {
    super("/auth", ENDPOINT_V1);
  }

  public SignIn(credential: SignInData) {
    const { signal } = abortController();
    return this.get<SignInResponse>("", { auth: credential, signal });
  }

  public SignUp(data: SignUpData) {
    const { signal } = abortController();
    return this.post<SignUpResponse>("", data, { signal });
  }

  public SignOut() {
    const { signal } = abortController();
    return this.delete("", { signal });
  }

  public ConfirmationEmail(id: string) {
    const { signal } = abortController();
    return this.patch<ConfirmationEmailResponse>(`/${id}/confirmation`, {}, { signal });
  }

  public CheckEmail(email: string) {
    return this.get(`/check/email/${email}`);
  }

  public CheckUsername(username: string) {
    return this.get(`/check/username/${username}`);
  }

  public CurrentUser() {
    return this.get<CurrentUserResponse>("/who-i-am");
  }

  public ForgotPassword(email: string) {
    return this.patch<ForgotPasswordResponse>("/forgot-password", { email });
  }
}

export default new AuthNetwork();
