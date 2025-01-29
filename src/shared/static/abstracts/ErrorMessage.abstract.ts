import { t } from "@shared/utilities";

export abstract class ERRORMESSAGE {
  static readonly REQUIRED = t("ERROR.REQUIRED");

  static readonly INVALID = t("ERROR.INVALID");

  static readonly MINLENGTH = t("ERROR.MINLENGTH");

  static readonly MAXLENGTH = t("ERROR.MAXLENGTH");

  static readonly PASSWORD = t("ERROR.PASSWORD");

  static readonly USERNAME = t("ERROR.USERNAME");
}
