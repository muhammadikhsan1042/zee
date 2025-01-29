import { RESPONSEMESSAGE } from "@shared/static/abstracts";

export const responseErrorMessage = (error: any): string => {
  const message = error?.response?.data?.message ?? RESPONSEMESSAGE.TRYAGAIN;
  return message;
};
